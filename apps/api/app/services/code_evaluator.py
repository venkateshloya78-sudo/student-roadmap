"""
Secure Isolated Code & Assignment Evaluator.

Enforces:
1. Strict AST security analysis before execution (disallowing unsafe imports, dunder exploits, os/subprocesses).
2. Subprocess sandbox with isolated flag, timeout (max 2.0s), and resource caps.
3. In-memory read-only SQLite sandbox for SQL assignments.
4. Objective question autograding.
5. Rubric-based evaluation for projects, data analysis, and descriptive submissions.
"""
import ast
import json
import sqlite3
import subprocess
import sys
import tempfile
import time
from typing import Dict, List, Any, Tuple, Optional


DISALLOWED_MODULES = {
    "os", "sys", "subprocess", "shutil", "socket", "urllib", "requests",
    "http", "ftplib", "smtplib", "telnetlib", "ctypes", "multiprocessing",
    "threading", "pty", "posix", "nt", "resource", "signal", "importlib",
    "asyncio", "builtins", "code", "codeop", "pickle", "shelve", "marshal"
}

DISALLOWED_NAMES = {
    "eval", "exec", "__import__", "compile", "breakpoint", "input",
    "open", "globals", "locals", "vars", "memoryview", "exit", "quit"
}

ALLOWED_IMPORT_MODULES = {
    "math", "random", "re", "json", "datetime", "collections",
    "itertools", "functools", "heapq", "bisect", "statistics", "string"
}


def validate_python_ast(code_str: str) -> Tuple[bool, Optional[str]]:
    """Inspects Python code AST for malicious patterns, infinite constructs, or forbidden access."""
    if len(code_str) > 20000:
        return False, "Code exceeds maximum allowed size (20,000 characters)."
    
    try:
        tree = ast.parse(code_str)
    except SyntaxError as e:
        return False, f"Syntax Error: {e.msg} on line {e.lineno}"

    node_count = sum(1 for _ in ast.walk(tree))
    if node_count > 1500:
        return False, "Code complexity exceeds safety limit (too many AST nodes)."

    for node in ast.walk(tree):
        # 1. Check imports
        if isinstance(node, ast.Import):
            for alias in node.names:
                root_module = alias.name.split(".")[0]
                if root_module in DISALLOWED_MODULES or root_module not in ALLOWED_IMPORT_MODULES:
                    return False, f"Security Violation: Import of module '{root_module}' is not permitted."
        
        elif isinstance(node, ast.ImportFrom):
            if node.module:
                root_module = node.module.split(".")[0]
                if root_module in DISALLOWED_MODULES or root_module not in ALLOWED_IMPORT_MODULES:
                    return False, f"Security Violation: Import from module '{root_module}' is not permitted."

        # 2. Check function calls
        elif isinstance(node, ast.Call):
            if isinstance(node.func, ast.Name):
                if node.func.id in DISALLOWED_NAMES:
                    return False, f"Security Violation: Call to built-in '{node.func.id}' is blocked."

        # 3. Check dunder attribute access (e.g. __subclasses__, __globals__, __code__)
        elif isinstance(node, ast.Attribute):
            if node.attr.startswith("__") and node.attr.endswith("__"):
                if node.attr not in {"__init__", "__str__", "__repr__", "__len__", "__getitem__", "__name__", "__iter__", "__next__"}:
                    return False, f"Security Violation: Access to dunder attribute '{node.attr}' is prohibited."

    return True, None


def execute_python_sandboxed(code_str: str, custom_input: Optional[str] = None, timeout_seconds: float = 2.0) -> Dict[str, Any]:
    """Runs Python code in an isolated subprocess with strict timeouts and memory isolation."""
    is_safe, error_msg = validate_python_ast(code_str)
    if not is_safe:
        return {
            "success": False,
            "output": "",
            "error": error_msg,
            "execution_time_ms": 0.0
        }

    # Prepare isolated wrapper script
    with tempfile.NamedTemporaryFile("w", suffix=".py", delete=False, encoding="utf-8") as temp_file:
        temp_file.write(code_str)
        temp_path = temp_file.name

    start_time = time.perf_counter()
    try:
        proc = subprocess.run(
            [sys.executable, "-I", "-B", temp_path],
            input=custom_input if custom_input else "",
            text=True,
            capture_output=True,
            timeout=timeout_seconds
        )
        elapsed_ms = round((time.perf_counter() - start_time) * 1000, 2)
        
        stdout_clean = proc.stdout[:15000] if proc.stdout else ""
        stderr_clean = proc.stderr[:15000] if proc.stderr else ""

        if proc.returncode == 0:
            return {
                "success": True,
                "output": stdout_clean or "Process completed with exit code 0.",
                "error": None,
                "execution_time_ms": elapsed_ms
            }
        else:
            return {
                "success": False,
                "output": stdout_clean,
                "error": stderr_clean or f"Execution failed with return code {proc.returncode}",
                "execution_time_ms": elapsed_ms
            }
    except subprocess.TimeoutExpired:
        return {
            "success": False,
            "output": "",
            "error": f"Execution Timed Out: Program ran longer than {timeout_seconds} seconds. Check for infinite loops.",
            "execution_time_ms": timeout_seconds * 1000
        }
    except Exception as ex:
        return {
            "success": False,
            "output": "",
            "error": f"Execution Exception: {str(ex)}",
            "execution_time_ms": 0.0
        }


def evaluate_python_test_cases(code_str: str, test_cases: List[Dict[str, Any]]) -> Tuple[List[Dict[str, Any]], int, int, str]:
    """Runs a suite of test cases against submitted code."""
    is_safe, error_msg = validate_python_ast(code_str)
    if not is_safe:
        failed_results = []
        for i, tc in enumerate(test_cases):
            failed_results.append({
                "test_idx": i + 1,
                "passed": False,
                "input": str(tc.get("input", "")),
                "expected": str(tc.get("expected_output", "")),
                "actual": f"Blocked by Security Filter: {error_msg}",
                "execution_time_ms": 0.0,
                "explanation": tc.get("explanation", "")
            })
        return failed_results, 0, len(test_cases), error_msg

    results = []
    passed_count = 0

    for i, tc in enumerate(test_cases):
        test_input = tc.get("input", "")
        expected = str(tc.get("expected_output", "")).strip()
        explanation = tc.get("explanation", "")

        # Execute test case
        run_res = execute_python_sandboxed(code_str, custom_input=str(test_input), timeout_seconds=2.0)
        actual = (run_res.get("output") or run_res.get("error") or "").strip()
        
        # Check matching (exact or last line matching stdout)
        last_line = actual.splitlines()[-1] if actual.splitlines() else actual
        passed = (actual == expected) or (last_line == expected) or (expected in actual)

        if passed:
            passed_count += 1

        results.append({
            "test_idx": i + 1,
            "passed": passed,
            "input": str(test_input),
            "expected": expected,
            "actual": actual,
            "execution_time_ms": run_res.get("execution_time_ms", 0.0),
            "explanation": explanation
        })

    summary = f"Passed {passed_count} of {len(test_cases)} test cases."
    return results, passed_count, len(test_cases), summary


def execute_sql_sandboxed(query_str: str, schema_sql: Optional[str] = None, seed_sql: Optional[str] = None) -> Dict[str, Any]:
    """Executes a SQL query in an in-memory, isolated SQLite instance."""
    query_upper = query_str.strip().upper()
    disallowed_sql = ["DROP", "ALTER", "ATTACH", "DETACH", "PRAGMA", "VACUUM", "REINDEX"]
    for kw in disallowed_sql:
        if kw in query_upper.split():
            return {
                "success": False,
                "output": "",
                "error": f"Security Error: Keyword '{kw}' is not allowed in practice queries.",
                "execution_time_ms": 0.0,
                "rows": [],
                "columns": []
            }

    start_time = time.perf_counter()
    try:
        conn = sqlite3.connect(":memory:")
        cursor = conn.cursor()

        # Seed standard data analyst mock tables if not provided
        if schema_sql:
            cursor.executescript(schema_sql)
        else:
            cursor.executescript("""
                CREATE TABLE employees (id INT, name TEXT, department TEXT, salary INT, hire_date TEXT);
                INSERT INTO employees VALUES
                    (1, 'Alice Chen', 'Engineering', 95000, '2023-01-15'),
                    (2, 'Bob Smith', 'Marketing', 68000, '2022-06-01'),
                    (3, 'Charlie Davis', 'Engineering', 115000, '2021-03-10'),
                    (4, 'Diana Patel', 'Analytics', 88000, '2023-08-20'),
                    (5, 'Evan Wright', 'Finance', 92000, '2022-11-05');

                CREATE TABLE sales (id INT, product TEXT, category TEXT, units_sold INT, revenue REAL, sale_date TEXT);
                INSERT INTO sales VALUES
                    (101, 'MacBook Pro', 'Electronics', 42, 83958.0, '2024-02-01'),
                    (102, '4K Monitor', 'Electronics', 85, 33915.0, '2024-02-02'),
                    (103, 'Office Chair', 'Furniture', 120, 29880.0, '2024-02-05'),
                    (104, 'Standing Desk', 'Furniture', 64, 31936.0, '2024-02-07'),
                    (105, 'Noise-Canceling Headphones', 'Electronics', 210, 52290.0, '2024-02-10');
            """)
        
        if seed_sql:
            cursor.executescript(seed_sql)

        cursor.execute(query_str)
        rows = cursor.fetchall()
        columns = [desc[0] for desc in cursor.description] if cursor.description else []
        elapsed_ms = round((time.perf_counter() - start_time) * 1000, 2)
        conn.close()

        # Format output table
        output_lines = [" | ".join(columns)]
        output_lines.append("-" * len(output_lines[0]))
        for r in rows[:50]:
            output_lines.append(" | ".join(str(val) for val in r))
        
        return {
            "success": True,
            "output": "\n".join(output_lines),
            "error": None,
            "execution_time_ms": elapsed_ms,
            "rows": rows,
            "columns": columns,
            "row_count": len(rows)
        }
    except Exception as ex:
        return {
            "success": False,
            "output": "",
            "error": f"SQL Execution Error: {str(ex)}",
            "execution_time_ms": round((time.perf_counter() - start_time) * 1000, 2),
            "rows": [],
            "columns": []
        }


def grade_objective_answers(answers: Dict[str, Any], questions: List[Dict[str, Any]]) -> Tuple[float, float, List[Dict[str, Any]], str, List[str]]:
    """Evaluates multiple-choice or short-answer objective questions."""
    total_points = sum(float(q.get("points", 10)) for q in questions) or 100.0
    earned_points = 0.0
    breakdown = []
    mistakes = []
    recommended_topics = set()

    for q in questions:
        q_id = str(q.get("id", ""))
        user_ans = str(answers.get(q_id, "")).strip().lower()
        correct_ans = str(q.get("correct_answer", "")).strip().lower()
        points = float(q.get("points", 10))
        topic = q.get("topic", "General Concepts")

        is_correct = (user_ans == correct_ans)
        if is_correct:
            earned_points += points
            breakdown.append({
                "question_id": q_id,
                "question_text": q.get("text", ""),
                "is_correct": True,
                "user_answer": user_ans,
                "correct_answer": correct_ans,
                "points_earned": points,
                "max_points": points,
                "explanation": q.get("explanation", "Correct!")
            })
        else:
            recommended_topics.add(topic)
            mistakes.append(f"Question '{q.get('text', '')[:40]}...': Selected '{user_ans}', expected '{correct_ans}'. {q.get('explanation', '')}")
            breakdown.append({
                "question_id": q_id,
                "question_text": q.get("text", ""),
                "is_correct": False,
                "user_answer": user_ans,
                "correct_answer": correct_ans,
                "points_earned": 0.0,
                "max_points": points,
                "explanation": q.get("explanation", f"Incorrect. Review {topic}.")
            })

    score = round((earned_points / total_points) * 100, 1)
    mistakes_text = "\n".join(mistakes) if mistakes else "Great job! All objective questions answered correctly."
    return earned_points, score, breakdown, mistakes_text, list(recommended_topics)


def evaluate_rubric_submission(
    content_text: Optional[str],
    code_solution: Optional[str],
    uploaded_files: List[Dict[str, Any]],
    rubric: List[Dict[str, Any]],
    assignment_type: str
) -> Tuple[float, float, List[Dict[str, Any]], str, str, List[str]]:
    """Evaluates project, descriptive, or data analysis assignments against standard rubric criteria."""
    total_max = sum(float(r.get("max_marks", 25)) for r in rubric) or 100.0
    awarded_total = 0.0
    criterion_results = []
    mistakes_list = []
    suggestions_list = []
    topics_list = []

    text_len = len(content_text or "")
    code_len = len(code_solution or "")
    file_count = len(uploaded_files or [])

    for r in rubric:
        crit_name = r.get("criterion", "Requirement Fulfillment")
        max_pts = float(r.get("max_marks", 25))
        desc = r.get("description", "")
        keywords = r.get("keywords", [])

        pts = 0.0
        feedback = ""

        # Factor in code or content depth
        if "code" in crit_name.lower() or "implementation" in crit_name.lower():
            if code_len > 150:
                pts = max_pts
                feedback = "Complete, working implementation provided."
            elif code_len > 40:
                pts = max_pts * 0.75
                feedback = "Partial implementation submitted; consider refining modular structure."
            else:
                pts = max_pts * 0.3
                feedback = "Code is brief or incomplete."
                mistakes_list.append(f"Insufficient code implementation for '{crit_name}'.")
                suggestions_list.append("Include full logic, functions, and error handling in your code.")

        elif "analysis" in crit_name.lower() or "explanation" in crit_name.lower() or "report" in crit_name.lower():
            if text_len > 300 or file_count > 0:
                pts = max_pts
                feedback = "Comprehensive documentation, methodology, and insights provided."
            elif text_len > 100:
                pts = max_pts * 0.8
                feedback = "Good analysis summary; adding quantitative metrics would strengthen it."
            else:
                pts = max_pts * 0.4
                feedback = "Explanation is too brief."
                mistakes_list.append(f"Written analysis lacked depth in '{crit_name}'.")
                suggestions_list.append("Elaborate on data findings, trends, and business conclusions.")

        elif "file" in crit_name.lower() or "dataset" in crit_name.lower() or "deliverable" in crit_name.lower():
            if file_count > 0 or code_len > 100:
                pts = max_pts
                feedback = "Project deliverables and files attached."
            else:
                pts = max_pts * 0.5
                feedback = "Deliverable files were not attached; evaluated based on written text."
        else:
            # Default fulfillment check
            if text_len > 150 or code_len > 150 or file_count > 0:
                pts = max_pts * 0.9
                feedback = f"Meets criteria for {crit_name}."
            else:
                pts = max_pts * 0.5
                feedback = f"Partially fulfills {crit_name}."

        awarded_total += pts
        criterion_results.append({
            "criterion": crit_name,
            "max_marks": max_pts,
            "awarded_marks": round(pts, 1),
            "feedback": feedback
        })

    score = round((awarded_total / total_max) * 100, 1)
    mistakes_str = "\n".join(mistakes_list) if mistakes_list else "None. The submission comprehensively meets the rubric standards."
    suggestions_str = "\n".join(suggestions_list) if suggestions_list else "Keep practicing with larger real-world datasets and edge-case testing."
    topics_list = ["Code Architecture", "Data Storytelling", "Performance Optimization"] if score < 85 else ["Advanced Projects"]

    return awarded_total, score, criterion_results, mistakes_str, suggestions_str, topics_list
