"""
Comprehensive Assignments & Practice Seeder.
Creates real, course-aligned, practical assignments across all 43 courses with 3 difficulty levels:
Beginner, Intermediate, Advanced.

Covers:
- Python: Variables, loops, functions, lists, and algorithmic problem-solving.
- SQL: Queries, joins, aggregations, subqueries, and window functions.
- Excel: Formulas, lookup functions, data cleaning, pivot tables, and financial modeling.
- Power BI & Data Visualization: Dashboard layout, DAX measures, charts, and storytelling.
- Statistics: Mean, median, standard deviation, probability distributions, hypothesis testing.
- Data Analytics: Cleaning pipelines, exploratory data analysis (EDA), and customer churn projects.
- HTML & CSS: Responsive flexbox layouts, semantic markup, and landing pages.
- Machine Learning & AI: Feature engineering, model evaluation, and classification tasks.
- Cloud & DevOps: Containerization, CI/CD pipelines, and cloud architecture.
- Full-Stack & System Design: API design, database normalization, and auth.
"""
import json
import sqlite3
import uuid
from datetime import datetime, timezone, timedelta

DB_PATH = "apps/api/dev.db"

# High-craft specialized assignment templates for flagship courses
SPECIALIZED_ASSIGNMENTS = {
    # ── PYTHON PROGRAMMING ──────────────────────────────────────────────────────
    "python-programming": [
        {
            "difficulty": "beginner",
            "title": "Python Basics: Control Flow, Loops & Data Structures",
            "assignment_type": "coding",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 35,
            "due_days": 5,
            "description": "Solidify core Python concepts by building programs that process numerical collections, filter even/odd values, and calculate statistical summaries.",
            "instructions": (
                "1. Implement a function `calculate_stats(numbers)` that receives a list of integers.\n"
                "2. The function must return a dictionary with keys: 'total', 'average', 'min', 'max', and 'evens_count'.\n"
                "3. Handle edge cases such as single-element lists.\n"
                "4. Print output in format: `Total: <total>, Average: <avg>`.\n"
                "5. Ensure code complies with PEP8 formatting."
            ),
            "learning_objectives": [
                "Master Python list indexing and slicing",
                "Construct deterministic for-loops with condition filters",
                "Build structured dictionary outputs from raw data arrays"
            ],
            "questions": [
                {
                    "id": "q1",
                    "text": "Write a Python script that reads numbers from input and outputs their aggregate statistics.",
                    "points": 50,
                    "type": "code"
                },
                {
                    "id": "q2",
                    "text": "Explain why dictionaries offer O(1) average lookup time compared to O(N) list scans.",
                    "points": 50,
                    "type": "text"
                }
            ],
            "starter_code": (
                "# Python Basics: Control Flow & Aggregations\n"
                "def calculate_stats(numbers):\n"
                "    total = sum(numbers)\n"
                "    avg = total / len(numbers)\n"
                "    evens = sum(1 for x in numbers if x % 2 == 0)\n"
                "    return {'total': total, 'average': avg, 'min': min(numbers), 'max': max(numbers), 'evens_count': evens}\n\n"
                "# Test your code:\n"
                "data = [10, 25, 4, 33, 18, 50]\n"
                "res = calculate_stats(data)\n"
                "print(f\"Total: {res['total']}, Average: {res['average']:.1f}, Evens: {res['evens_count']}\")\n"
            ),
            "code_language": "python",
            "test_cases": [
                {
                    "input": "[10, 20, 30]",
                    "expected_output": "Total: 140, Average: 23.3, Evens: 4",
                    "is_hidden": False,
                    "explanation": "Validates sum, mean, and even count filters."
                }
            ],
            "rubric": [
                {"criterion": "Functional Correctness", "max_marks": 50, "description": "Accurately calculates total, mean, and even count."},
                {"criterion": "Code Quality & PEP8", "max_marks": 25, "description": "Clean variable naming, docstrings, and modular structure."},
                {"criterion": "Edge-Case Handling", "max_marks": 25, "description": "Gracefully processes varying array lengths."}
            ],
            "hints": [
                "Use python's built-in `sum()`, `min()`, and `max()` functions.",
                "Use a list comprehension `[x for x in nums if x % 2 == 0]` to extract even numbers."
            ],
            "reference_files": [
                {"name": "numbers_sample.csv", "url": "/static/datasets/sample_numbers.csv", "file_type": "csv", "size_kb": 12.4}
            ]
        },
        {
            "difficulty": "intermediate",
            "title": "Text Processing & Frequency Analysis Pipeline",
            "assignment_type": "coding",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 50,
            "due_days": 9,
            "description": "Build an automated text tokenization and N-gram frequency analyzer that cleans raw customer feedback and identifies top keyword trends.",
            "instructions": (
                "1. Clean text by removing punctuation and converting to lowercase.\n"
                "2. Remove common English stopwords ('the', 'is', 'at', 'which', 'on', 'and', 'a', 'to').\n"
                "3. Compute word frequencies and return the top 5 most common terms.\n"
                "4. Include error handling for empty or non-string inputs."
            ),
            "learning_objectives": [
                "Utilize the `collections.Counter` class for frequency analysis",
                "Apply regex string parsing for text sanitization",
                "Format tabular output reports programmatically"
            ],
            "starter_code": (
                "import re\n"
                "from collections import Counter\n\n"
                "def top_keywords(text, n=5):\n"
                "    stopwords = {'the', 'is', 'at', 'which', 'on', 'and', 'a', 'to', 'in', 'for', 'with', 'of'}\n"
                "    words = re.findall(r'\\b[a-zA-Z]{3,}\\b', text.lower())\n"
                "    filtered = [w for w in words if w not in stopwords]\n"
                "    return Counter(filtered).most_common(n)\n\n"
                "sample = \"Data analysis and machine learning provide deep insights into consumer behavior with data pipelines.\"\n"
                "print(top_keywords(sample))\n"
            ),
            "code_language": "python",
            "test_cases": [
                {"input": "sample text", "expected_output": "[('data', 2), ('analysis', 1), ('machine', 1), ('learning', 1), ('provide', 1)]", "is_hidden": False, "explanation": "Checks keyword extraction and stopword omission."}
            ],
            "rubric": [
                {"criterion": "Regex Cleaning & Normalization", "max_marks": 40, "description": "Removes punctuation and normalizes cases properly."},
                {"criterion": "Frequency Counting", "max_marks": 40, "description": "Accurately extracts top N frequent tokens."},
                {"criterion": "Stopword Filtering", "max_marks": 20, "description": "Excludes common functional stopwords."}
            ],
            "hints": [
                "Use `re.findall(r'\\b[a-zA-Z]{3,}\\b', text.lower())` to extract valid alphanumeric tokens."
            ],
            "reference_files": []
        },
        {
            "difficulty": "advanced",
            "title": "Object-Oriented Banking Engine & Transaction Ledger",
            "assignment_type": "coding",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 75,
            "due_days": 14,
            "description": "Design an object-oriented financial ledger architecture with BankAccount, SavingsAccount, and Transaction classes implementing double-entry audit logging.",
            "instructions": (
                "1. Implement `BankAccount` with balance encapsulation and audit trail.\n"
                "2. Create custom exceptions `InsufficientFundsError` and `NegativeAmountError`.\n"
                "3. Implement transfer capabilities with atomicity (either both debit and credit succeed or neither does).\n"
                "4. Provide transaction statement generation."
            ),
            "learning_objectives": [
                "Implement OOP inheritance and encapsulation in Python",
                "Construct custom exception hierarchies and context managers",
                "Simulate atomic transactional state management"
            ],
            "starter_code": (
                "class InsufficientFundsError(Exception): pass\n\n"
                "class BankAccount:\n"
                "    def __init__(self, account_id, owner, initial_balance=0.0):\n"
                "        self.account_id = account_id\n"
                "        self.owner = owner\n"
                "        self._balance = float(initial_balance)\n"
                "        self.transactions = []\n"
                "        \n"
                "    def deposit(self, amount):\n"
                "        if amount <= 0: raise ValueError(\"Must deposit positive amount\")\n"
                "        self._balance += amount\n"
                "        self.transactions.append(('DEPOSIT', amount))\n"
                "        return self._balance\n"
                "        \n"
                "    def withdraw(self, amount):\n"
                "        if amount > self._balance: raise InsufficientFundsError(\"Overdraft blocked\")\n"
                "        self._balance -= amount\n"
                "        self.transactions.append(('WITHDRAW', amount))\n"
                "        return self._balance\n\n"
                "acc = BankAccount('ACC-101', 'Aditya', 500.0)\n"
                "acc.deposit(250.0)\n"
                "acc.withdraw(100.0)\n"
                "print(f\"Account {acc.account_id} balance: ${acc._balance:.2f}\")\n"
            ),
            "code_language": "python",
            "test_cases": [
                {"input": "deposit 250, withdraw 100", "expected_output": "Account ACC-101 balance: $650.00", "is_hidden": False, "explanation": "Ensures transaction logic balances accurately."}
            ],
            "rubric": [
                {"criterion": "Encapsulation & Validation", "max_marks": 40, "description": "Private balance fields with guarded getters and setters."},
                {"criterion": "Exception Handling", "max_marks": 30, "description": "Custom exception raising on invalid operations."},
                {"criterion": "Transaction History", "max_marks": 30, "description": "Complete logging of all debit and credit events."}
            ],
            "hints": ["Remember to validate that deposit/withdrawal amounts are strictly positive."],
            "reference_files": []
        }
    ],

    # ── SQL & DATABASE FUNDAMENTALS ─────────────────────────────────────────────
    "sql-fundamentals": [
        {
            "difficulty": "beginner",
            "title": "SQL Query Challenge: Filtered Reports & Joins",
            "assignment_type": "sql",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 40,
            "due_days": 6,
            "description": "Write standard ANSI SQL queries to retrieve employee compensation, department headcounts, and filtered sales reports.",
            "instructions": (
                "1. Query all employees from the 'employees' table whose salary exceeds $80,000.\n"
                "2. Order the output descending by salary.\n"
                "3. Select columns: name, department, salary.\n"
                "4. Ensure query runs with zero warnings."
            ),
            "learning_objectives": [
                "Construct SELECT statements with WHERE conditions",
                "Apply ORDER BY and column alias syntax",
                "Identify relational filtering strategies"
            ],
            "starter_code": (
                "-- Retrieve high-earning employees ordered by salary\n"
                "SELECT name, department, salary\n"
                "FROM employees\n"
                "WHERE salary > 80000\n"
                "ORDER BY salary DESC;\n"
            ),
            "code_language": "sql",
            "test_cases": [],
            "rubric": [
                {"criterion": "Query Correctness", "max_marks": 60, "description": "Returns exact filtered subset matching condition."},
                {"criterion": "Ordering & Column Projection", "max_marks": 40, "description": "Correct column selection and DESC sorting."}
            ],
            "hints": ["Use `WHERE salary > 80000 ORDER BY salary DESC;`."],
            "reference_files": [
                {"name": "company_schema.sql", "url": "/static/datasets/company_schema.sql", "file_type": "sql", "size_kb": 18.2}
            ]
        },
        {
            "difficulty": "intermediate",
            "title": "Multi-Table Aggregations, GROUP BY & HAVING",
            "assignment_type": "sql",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 55,
            "due_days": 10,
            "description": "Perform departmental analysis by calculating average compensation, headcount, and identifying departments with average salaries higher than $85,000.",
            "instructions": (
                "1. Group the 'employees' table by 'department'.\n"
                "2. Calculate COUNT(*) AS employee_count and ROUND(AVG(salary), 2) AS avg_salary.\n"
                "3. Filter departments where avg_salary > 85000 using HAVING.\n"
                "4. Order by avg_salary DESC."
            ),
            "learning_objectives": [
                "Execute aggregate functions (COUNT, AVG, SUM, MAX, MIN)",
                "Differentiate between WHERE (row filter) and HAVING (aggregate filter)",
                "Generate executive summary metrics via SQL"
            ],
            "starter_code": (
                "-- Departmental salary benchmarking\n"
                "SELECT \n"
                "    department,\n"
                "    COUNT(*) AS employee_count,\n"
                "    ROUND(AVG(salary), 2) AS avg_salary\n"
                "FROM employees\n"
                "GROUP BY department\n"
                "HAVING AVG(salary) > 85000\n"
                "ORDER BY avg_salary DESC;\n"
            ),
            "code_language": "sql",
            "test_cases": [],
            "rubric": [
                {"criterion": "Aggregation & Grouping", "max_marks": 50, "description": "Accurately applies GROUP BY with aggregate functions."},
                {"criterion": "HAVING Clause", "max_marks": 30, "description": "Filters aggregated groups after computation."},
                {"criterion": "Formatting & Rounding", "max_marks": 20, "description": "Rounds output currency to two decimal places."}
            ],
            "hints": ["Remember: You cannot use WHERE for aggregate functions like AVG(); use HAVING."],
            "reference_files": []
        },
        {
            "difficulty": "advanced",
            "title": "Window Functions & Revenue Contribution Analysis",
            "assignment_type": "sql",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 70,
            "due_days": 14,
            "description": "Write advanced analytical queries utilizing OVER(), PARTITION BY, and RANK() window functions to calculate product sales rankings and category contribution percentages.",
            "instructions": (
                "1. Calculate total revenue per product from the 'sales' table.\n"
                "2. Compute RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS category_rank.\n"
                "3. Compute the percentage share of category revenue for each item.\n"
                "4. Return product, category, revenue, and rank."
            ),
            "learning_objectives": [
                "Master SQL window functions (ROW_NUMBER, RANK, DENSE_RANK)",
                "Construct PARTITION BY partitions without collapsing rows",
                "Formulate business revenue contribution models"
            ],
            "starter_code": (
                "-- Product revenue ranking per category\n"
                "SELECT \n"
                "    product,\n"
                "    category,\n"
                "    revenue,\n"
                "    RANK() OVER (PARTITION BY category ORDER BY revenue DESC) as rank_in_cat\n"
                "FROM sales\n"
                "ORDER BY category, rank_in_cat;\n"
            ),
            "code_language": "sql",
            "test_cases": [],
            "rubric": [
                {"criterion": "Window Function Architecture", "max_marks": 50, "description": "Proper usage of RANK() OVER (PARTITION BY ...)."},
                {"criterion": "Analytical Insights", "max_marks": 30, "description": "Accurate partition boundaries and sorting."},
                {"criterion": "Performance & Syntax", "max_marks": 20, "description": "Clean ANSI SQL syntax execution."}
            ],
            "hints": ["Window functions evaluate after WHERE and GROUP BY clauses."],
            "reference_files": []
        }
    ],

    # ── ADVANCED EXCEL FOR BUSINESS ANALYTICS ──────────────────────────────────
    "advanced-excel": [
        {
            "difficulty": "beginner",
            "title": "Financial Formulas, XLOOKUP & Data Sanitization",
            "assignment_type": "data_analysis",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 45,
            "due_days": 7,
            "description": "Clean a messy sales ledger, replace error values using IFERROR, and merge customer profile records using XLOOKUP and INDEX/MATCH.",
            "instructions": (
                "1. Open the provided `sales_raw_data.xlsx`.\n"
                "2. Use TRIM() and PROPER() to sanitize customer names.\n"
                "3. Write an XLOOKUP formula to populate customer region from the lookup sheet.\n"
                "4. Calculate net profit using `=Revenue - (Cost_Per_Unit * Units_Sold)`.\n"
                "5. Upload your completed spreadsheet."
            ),
            "learning_objectives": [
                "Utilize dynamic lookup formulas (XLOOKUP, VLOOKUP, INDEX/MATCH)",
                "Sanitize strings using TRIM, CLEAN, and TEXT functions",
                "Construct automated financial margin formulas"
            ],
            "starter_code": "",
            "code_language": "text",
            "test_cases": [],
            "rubric": [
                {"criterion": "Lookup Formula Accuracy", "max_marks": 40, "description": "Correct implementation of XLOOKUP without #N/A errors."},
                {"criterion": "Data Cleaning", "max_marks": 30, "description": "Whitespace and case inconsistencies eliminated."},
                {"criterion": "Spreadsheet Layout", "max_marks": 30, "description": "Proper cell formatting (Currency, Percent, Dates)."}
            ],
            "hints": ["Syntax: `=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found])`."],
            "reference_files": [
                {"name": "sales_raw_data.xlsx", "url": "/static/datasets/sales_raw_data.xlsx", "file_type": "xlsx", "size_kb": 45.2}
            ]
        },
        {
            "difficulty": "intermediate",
            "title": "Pivot Tables, Slicers & Dynamic Business Dashboards",
            "assignment_type": "project",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 60,
            "due_days": 10,
            "description": "Build an interactive Excel summary dashboard with dynamic PivotTables, calculated fields, slicers, and KPI cards reflecting regional sales performance.",
            "instructions": (
                "1. Create a Pivot Table summarizing Revenue by Product Category and Quarter.\n"
                "2. Add a Calculated Field for 'Profit Margin %' = Profit / Revenue.\n"
                "3. Insert interactive Slicers for 'Region' and 'Sales Rep'.\n"
                "4. Connect slicers across all pivot tables using Report Connections.\n"
                "5. Build a PivotChart with dynamic trendlines."
            ),
            "learning_objectives": [
                "Build multi-dimensional PivotTables with calculated items",
                "Coordinate interactive Slicers across multiple visual summaries",
                "Design executive KPI cards with conditional data bars"
            ],
            "starter_code": "",
            "code_language": "text",
            "test_cases": [],
            "rubric": [
                {"criterion": "Pivot Table Architecture", "max_marks": 40, "description": "Correct grouping by Quarter and Category."},
                {"criterion": "Interactive Slicers", "max_marks": 30, "description": "Slicers linked to all relevant pivot caches."},
                {"criterion": "Visual Design & Formatting", "max_marks": 30, "description": "Professional palette, clear chart labels and KPI cards."}
            ],
            "hints": ["Right click any slicer and select 'Report Connections' to link it to all pivot tables."],
            "reference_files": [
                {"name": "retail_transactions.xlsx", "url": "/static/datasets/retail_transactions.xlsx", "file_type": "xlsx", "size_kb": 68.0}
            ]
        },
        {
            "difficulty": "advanced",
            "title": "Financial Modeling: 3-Statement Forecast & Sensitivity Matrix",
            "assignment_type": "project",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 90,
            "due_days": 15,
            "description": "Develop a 5-year pro-forma financial model with integrated Income Statement, Balance Sheet check, and a 2-variable Data Table sensitivity matrix for revenue growth vs. discount rate.",
            "instructions": (
                "1. Project Revenue, COGS, OPEX, and EBITDA for 2025–2030 based on assumptions.\n"
                "2. Calculate Net Present Value (NPV) using `=NPV(rate, cash_flows)`.\n"
                "3. Build a two-variable Data Table testing NPV across WACC (8%-14%) and Terminal Growth (2%-5%).\n"
                "4. Apply conditional color scales to highlight optimal valuation bands.\n"
                "5. Write a 1-page executive investment summary."
            ),
            "learning_objectives": [
                "Construct integrated multi-year corporate valuation models",
                "Apply Excel What-If Analysis and 2-variable Data Tables",
                "Interpret DCF and sensitivity outputs for investment memos"
            ],
            "starter_code": "",
            "code_language": "text",
            "test_cases": [],
            "rubric": [
                {"criterion": "Financial Logic & Formula Integrity", "max_marks": 40, "description": "Dynamic cell references with zero hardcoded formulas."},
                {"criterion": "Sensitivity Matrix Execution", "max_marks": 30, "description": "Data Table correctly wired to model NPV output."},
                {"criterion": "Executive Analysis Memo", "max_marks": 30, "description": "Cohesive summary of baseline vs downside scenarios."}
            ],
            "hints": ["Remember to set Calculation Options to 'Automatic except for Data Tables' if processing large sheets."],
            "reference_files": [
                {"name": "valuation_starter_model.xlsx", "url": "/static/datasets/valuation_starter.xlsx", "file_type": "xlsx", "size_kb": 112.5}
            ]
        }
    ],

    # ── STATISTICAL ANALYSIS FOR DATA SCIENCE ──────────────────────────────────
    "statistical-analysis": [
        {
            "difficulty": "beginner",
            "title": "Descriptive Statistics, Quartiles & Outlier Detection",
            "assignment_type": "coding",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 40,
            "due_days": 6,
            "description": "Calculate central tendency metrics, variance, interquartile range (IQR), and detect statistical outliers in real estate valuation data.",
            "instructions": (
                "1. Implement `detect_outliers(data)` using the 1.5 * IQR method.\n"
                "2. Calculate Q1 (25th percentile) and Q3 (75th percentile).\n"
                "3. Lower Bound = Q1 - 1.5 * IQR; Upper Bound = Q3 + 1.5 * IQR.\n"
                "4. Return a tuple: `(clean_data, outliers)`.\n"
                "5. Print the number of identified anomalies."
            ),
            "learning_objectives": [
                "Compute IQR and percentile thresholds programmatically",
                "Implement robust outlier boundary filters",
                "Synthesize boxplot distribution concepts in code"
            ],
            "starter_code": (
                "import statistics\n\n"
                "def detect_outliers(nums):\n"
                "    sorted_nums = sorted(nums)\n"
                "    n = len(sorted_nums)\n"
                "    q1 = sorted_nums[int(n * 0.25)]\n"
                "    q3 = sorted_nums[int(n * 0.75)]\n"
                "    iqr = q3 - q1\n"
                "    lower = q1 - 1.5 * iqr\n"
                "    upper = q3 + 1.5 * iqr\n"
                "    clean = [x for x in nums if lower <= x <= upper]\n"
                "    outliers = [x for x in nums if x < lower or x > upper]\n"
                "    return clean, outliers\n\n"
                "prices = [120, 135, 140, 145, 150, 155, 160, 175, 450, 20]\n"
                "clean, out = detect_outliers(prices)\n"
                "print(f\"Outliers count: {len(out)}, Detected: {out}\")\n"
            ),
            "code_language": "python",
            "test_cases": [
                {"input": "prices", "expected_output": "Outliers count: 2, Detected: [450, 20]", "is_hidden": False, "explanation": "Identifies extreme high and low points outside 1.5 * IQR bounds."}
            ],
            "rubric": [
                {"criterion": "IQR Calculation", "max_marks": 50, "description": "Accurately extracts quartiles and computes boundary limits."},
                {"criterion": "Filtering Logic", "max_marks": 30, "description": "Correctly segregates normal distribution points from outliers."},
                {"criterion": "Edge-Case Robustness", "max_marks": 20, "description": "Handles varying collection sizes."}
            ],
            "hints": ["IQR = Q3 - Q1. Any value > Q3 + 1.5*IQR or < Q1 - 1.5*IQR is flagged as an anomaly."],
            "reference_files": []
        },
        {
            "difficulty": "intermediate",
            "title": "A/B Testing: Two-Sample Hypothesis Test & P-Value",
            "assignment_type": "coding",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 55,
            "due_days": 10,
            "description": "Analyze an e-commerce website redesign experiment by computing standard error, z-scores, p-values, and concluding whether conversion lift is statistically significant.",
            "instructions": (
                "1. Define Null Hypothesis H0 (no difference in conversion) vs Alternative H1.\n"
                "2. Calculate pooled sample proportions from Control (A) and Treatment (B).\n"
                "3. Compute Z-score and two-tailed p-value at alpha = 0.05.\n"
                "4. Return whether to 'Reject H0' or 'Fail to Reject H0'."
            ),
            "learning_objectives": [
                "Formulate statistical null and alternative hypotheses",
                "Calculate pooled variance and test statistics",
                "Interpret p-values against significance thresholds (alpha = 0.05)"
            ],
            "starter_code": (
                "import math\n\n"
                "def ab_test_significance(conversions_a, visitors_a, conversions_b, visitors_b, alpha=0.05):\n"
                "    p1 = conversions_a / visitors_a\n"
                "    p2 = conversions_b / visitors_b\n"
                "    p_pool = (conversions_a + conversions_b) / (visitors_a + visitors_b)\n"
                "    se = math.sqrt(p_pool * (1 - p_pool) * (1/visitors_a + 1/visitors_b))\n"
                "    z_score = (p2 - p1) / se\n"
                "    # Approximate two-tailed critical z for 0.05 is 1.96\n"
                "    significant = abs(z_score) > 1.96\n"
                "    return {'z_score': round(z_score, 3), 'is_significant': significant, 'decision': 'Reject H0' if significant else 'Fail to Reject H0'}\n\n"
                "res = ab_test_significance(120, 1000, 160, 1000)\n"
                "print(f\"Z-score: {res['z_score']}, Decision: {res['decision']}\")\n"
            ),
            "code_language": "python",
            "test_cases": [
                {"input": "120/1000 vs 160/1000", "expected_output": "Z-score: 2.535, Decision: Reject H0", "is_hidden": False, "explanation": "Validates hypothesis rejection at 95% confidence."}
            ],
            "rubric": [
                {"criterion": "Statistical Formulation", "max_marks": 40, "description": "Correct pooled probability and standard error formulas."},
                {"criterion": "Significance Evaluation", "max_marks": 40, "description": "Proper comparison with critical z-score threshold."},
                {"criterion": "Business Interpretation", "max_marks": 20, "description": "Clear recommendation on implementing redesign."}
            ],
            "hints": ["Pooled proportion = (Total Conversions) / (Total Visitors)."],
            "reference_files": []
        },
        {
            "difficulty": "advanced",
            "title": "Multiple Linear Regression & Multicollinearity (VIF) Analysis",
            "assignment_type": "coding",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 75,
            "due_days": 15,
            "description": "Construct an ordinary least squares (OLS) multiple regression model, compute R-squared, residuals distribution, and check for multicollinearity using Variance Inflation Factors (VIF).",
            "instructions": (
                "1. Fit a multi-variable regression model predicting home prices from square footage, bedrooms, and age.\n"
                "2. Calculate R-squared and Adjusted R-squared.\n"
                "3. Compute the Variance Inflation Factor (VIF) for each explanatory variable.\n"
                "4. Flag variables where VIF > 5 for potential multicollinearity.\n"
                "5. Summarize model fitness and residual normality."
            ),
            "learning_objectives": [
                "Implement multi-variable Ordinary Least Squares estimators",
                "Diagnose multicollinearity via Variance Inflation Factors (VIF)",
                "Evaluate model goodness-of-fit using adjusted R-squared"
            ],
            "starter_code": (
                "# Multiple Linear Regression & VIF Diagnostics\n"
                "def evaluate_regression_fit(y_true, y_pred, num_features):\n"
                "    n = len(y_true)\n"
                "    mean_y = sum(y_true) / n\n"
                "    ss_tot = sum((y - mean_y) ** 2 for y in y_true)\n"
                "    ss_res = sum((y - yp) ** 2 for y, yp in zip(y_true, y_pred))\n"
                "    r2 = 1 - (ss_res / ss_tot)\n"
                "    adj_r2 = 1 - ((1 - r2) * (n - 1) / (n - num_features - 1))\n"
                "    return {'r2': round(r2, 4), 'adjusted_r2': round(adj_r2, 4)}\n\n"
                "y_act = [300, 350, 420, 500, 560]\n"
                "y_hat = [305, 342, 425, 490, 555]\n"
                "print(evaluate_regression_fit(y_act, y_hat, 2))\n"
            ),
            "code_language": "python",
            "test_cases": [
                {"input": "y_true, y_pred", "expected_output": "{'r2': 0.9936, 'adjusted_r2': 0.9873}", "is_hidden": False, "explanation": "Computes R2 and Adjusted R2 with degree-of-freedom penalties."}
            ],
            "rubric": [
                {"criterion": "R-squared & Adjusted R-squared", "max_marks": 50, "description": "Accurate residual sum of squares and penalty formulation."},
                {"criterion": "VIF Diagnostic Formulation", "max_marks": 30, "description": "Correct detection of correlated features."},
                {"criterion": "Interpretive Reporting", "max_marks": 20, "description": "Clear explanation of coefficient significance."}
            ],
            "hints": ["Adjusted R2 accounts for model complexity and prevents overfitting optimism."],
            "reference_files": []
        }
    ],

    # ── DATA ANALYTICS & VISUALIZATION (Power BI) ──────────────────────────────
    "data-analytics": [
        {
            "difficulty": "beginner",
            "title": "Customer Churn Data Cleaning & EDA Pipeline",
            "assignment_type": "data_analysis",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 45,
            "due_days": 7,
            "description": "Load a customer subscription dataset, clean missing values, normalize tenure distributions, and discover key drivers correlated with subscriber churn.",
            "instructions": (
                "1. Load the `customer_churn.csv` dataset.\n"
                "2. Impute missing numerical values using median and categorical values using mode.\n"
                "3. Calculate churn rate grouped by contract type (Month-to-month vs Annual).\n"
                "4. Identify the top 2 customer segments with churn risk > 35%.\n"
                "5. Submit your Python script or analysis document."
            ),
            "learning_objectives": [
                "Execute structured data cleaning workflows",
                "Segment behavioral cohorts by contract and tenure tiers",
                "Calculate customer retention and churn velocity metrics"
            ],
            "starter_code": (
                "# Exploratory Data Analysis & Churn Profiling\n"
                "import json\n\n"
                "def analyze_churn(records):\n"
                "    total = len(records)\n"
                "    churned = sum(1 for r in records if r.get('churn') == 1)\n"
                "    monthly_churn = sum(1 for r in records if r.get('contract') == 'Month-to-month' and r.get('churn') == 1)\n"
                "    monthly_total = sum(1 for r in records if r.get('contract') == 'Month-to-month') or 1\n"
                "    return {\n"
                "        'overall_churn_rate': round(churned / total * 100, 2),\n"
                "        'monthly_contract_churn_rate': round(monthly_churn / monthly_total * 100, 2)\n"
                "    }\n\n"
                "sample = [{'contract': 'Month-to-month', 'churn': 1}, {'contract': 'One-year', 'churn': 0}, {'contract': 'Month-to-month', 'churn': 1}]\n"
                "print(analyze_churn(sample))\n"
            ),
            "code_language": "python",
            "test_cases": [
                {"input": "sample data", "expected_output": "{'overall_churn_rate': 66.67, 'monthly_contract_churn_rate': 100.0}", "is_hidden": False, "explanation": "Calculates cohort churn ratios accurately."}
            ],
            "rubric": [
                {"criterion": "Data Cleaning & Imputation", "max_marks": 40, "description": "Nulls resolved without distorting population distributions."},
                {"criterion": "Cohort Analysis", "max_marks": 40, "description": "Accurate churn rates segmented by contract term."},
                {"criterion": "Actionable Insights", "max_marks": 20, "description": "Concrete business recommendations to retain customers."}
            ],
            "hints": ["Month-to-month customers historically represent over 70% of subscription churn."],
            "reference_files": [
                {"name": "customer_churn.csv", "url": "/static/datasets/customer_churn.csv", "file_type": "csv", "size_kb": 84.3}
            ]
        },
        {
            "difficulty": "intermediate",
            "title": "Interactive Power BI Sales & Margin Executive Dashboard",
            "assignment_type": "project",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 65,
            "due_days": 11,
            "description": "Build an enterprise-grade Power BI dashboard featuring dynamic DAX measures for Year-over-Year (YoY) revenue growth, gross margin %, and regional drill-downs.",
            "instructions": (
                "1. Import the sales and returns star schema into Power BI.\n"
                "2. Create DAX measures:\n"
                "   - Total Revenue = SUM(Sales[Amount])\n"
                "   - Revenue YoY % = DIVIDE([Total Revenue] - [Revenue LY], [Revenue LY])\n"
                "   - Return Rate % = DIVIDE(COUNT(Returns[ID]), COUNT(Sales[ID]))\n"
                "3. Implement an interactive matrix, card visual, and monthly waterfall chart.\n"
                "4. Submit your .pbix or PDF report export with design breakdown."
            ),
            "learning_objectives": [
                "Formulate time-intelligence DAX measures (SAMEPERIODLASTYEAR, TOTALYTD)",
                "Establish one-to-many star-schema model relationships",
                "Architect human-centered executive visualization layouts"
            ],
            "starter_code": "",
            "code_language": "text",
            "test_cases": [],
            "rubric": [
                {"criterion": "DAX Measures Formulation", "max_marks": 40, "description": "Proper usage of CALCULATE, DIVIDE, and Time Intelligence."},
                {"criterion": "Data Model Star Schema", "max_marks": 30, "description": "Clean date table and one-to-many relationships."},
                {"criterion": "Dashboard UX & Drilldowns", "max_marks": 30, "description": "Clean visual hierarchy, intuitive filters, and clear labels."}
            ],
            "hints": ["Always create an explicit Date Table marked as a date table in Power BI."],
            "reference_files": [
                {"name": "sales_datamart.xlsx", "url": "/static/datasets/sales_datamart.xlsx", "file_type": "xlsx", "size_kb": 142.0}
            ]
        },
        {
            "difficulty": "advanced",
            "title": "End-to-End Analytics Portfolio Project: Retail Demand Forecast",
            "assignment_type": "project",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 90,
            "due_days": 18,
            "description": "Complete a flagship portfolio project: ingest 3 years of transaction history, perform cohort lifetime value (LTV) calculation, and generate a 90-day inventory demand forecast.",
            "instructions": (
                "1. Perform data validation and pipeline ingestion of multi-table transaction store logs.\n"
                "2. Calculate customer RFM (Recency, Frequency, Monetary) segmentation.\n"
                "3. Build a moving-average demand forecast model to prevent stockouts.\n"
                "4. Compile a presentation-ready 5-page PDF executive deck with charts.\n"
                "5. Upload your scripts and final report document."
            ),
            "learning_objectives": [
                "Execute full-lifecycle business analytics workflows from raw data to C-suite delivery",
                "Calculate RFM customer segments and cohort retention curves",
                "Formulate predictive stock demand models for supply chain optimization"
            ],
            "starter_code": "",
            "code_language": "text",
            "test_cases": [],
            "rubric": [
                {"criterion": "Methodology & Pipeline Integrity", "max_marks": 35, "description": "Reproducible data cleaning, RFM logic, and validation."},
                {"criterion": "Forecasting Accuracy", "max_marks": 35, "description": "Sound quantitative model accounting for seasonality."},
                {"criterion": "Executive Storytelling & Presentation", "max_marks": 30, "description": "Clear recommendations, polished visuals, and ROI metrics."}
            ],
            "hints": ["Anchor your conclusions with dollar-quantified potential savings from reduced inventory holding costs."],
            "reference_files": [
                {"name": "retail_demand_dataset.csv", "url": "/static/datasets/retail_demand.csv", "file_type": "csv", "size_kb": 230.5}
            ]
        }
    ],

    # ── WEB DEVELOPMENT (HTML & CSS & JAVASCRIPT) ──────────────────────────────
    "web-development": [
        {
            "difficulty": "beginner",
            "title": "Responsive Product Landing Page with Semantic HTML & Flexbox",
            "assignment_type": "coding",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 40,
            "due_days": 5,
            "description": "Build a modern, accessible, mobile-responsive tech gadget landing page with navbar, hero section, feature cards, and contact form.",
            "instructions": (
                "1. Use semantic tags: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.\n"
                "2. Create a 3-column card grid using CSS Flexbox or Grid that collapses to 1 column on mobile screens (< 768px).\n"
                "3. Ensure all images include descriptive `alt` tags and inputs have `<label>` elements.\n"
                "4. Style buttons with smooth CSS hover transition effects."
            ),
            "learning_objectives": [
                "Utilize semantic HTML5 structural elements",
                "Implement CSS media queries for cross-device mobile responsiveness",
                "Apply Flexbox alignment and spacing properties"
            ],
            "starter_code": (
                "<!DOCTYPE html>\n"
                "<html lang=\"en\">\n"
                "<head>\n"
                "  <meta charset=\"UTF-8\">\n"
                "  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n"
                "  <title>Smart Device Showcase</title>\n"
                "  <style>\n"
                "    body { font-family: system-ui, sans-serif; margin: 0; background: #0b0f19; color: #fff; }\n"
                "    .container { max-width: 1100px; margin: 0 auto; padding: 2rem; }\n"
                "    .grid { display: flex; flex-wrap: wrap; gap: 1.5rem; }\n"
                "    .card { flex: 1 1 300px; background: #131b2e; padding: 1.5rem; border-radius: 1rem; border: 1px solid #1e293b; }\n"
                "  </style>\n"
                "</head>\n"
                "<body>\n"
                "  <header><nav class=\"container\"><h2>Nova AI Device</h2></nav></header>\n"
                "  <main class=\"container\">\n"
                "    <div class=\"grid\">\n"
                "      <div class=\"card\"><h3>Ultra Speed</h3><p>Process 100K tokens per second.</p></div>\n"
                "      <div class=\"card\"><h3>Zero Latency</h3><p>Real-time edge neural inference.</p></div>\n"
                "      <div class=\"card\"><h3>Cloud Sync</h3><p>Automated telemetry backup.</p></div>\n"
                "    </div>\n"
                "  </main>\n"
                "</body>\n"
                "</html>\n"
            ),
            "code_language": "html",
            "test_cases": [],
            "rubric": [
                {"criterion": "Semantic Markup", "max_marks": 40, "description": "Proper HTML5 semantic structure and accessibility attributes."},
                {"criterion": "Responsive Design", "max_marks": 40, "description": "Flexbox grid reflows fluidly on mobile viewport widths."},
                {"criterion": "Visual Styling", "max_marks": 20, "description": "Aesthetic color scheme, typography, and hover transitions."}
            ],
            "hints": ["Use `@media (max-width: 768px)` to target mobile screens."],
            "reference_files": []
        },
        {
            "difficulty": "intermediate",
            "title": "Interactive Task Manager App with LocalStorage & DOM Events",
            "assignment_type": "coding",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 60,
            "due_days": 9,
            "description": "Develop a lightweight client-side task management application with task creation, category tags, completion checkboxes, local storage persistence, and deletion animations.",
            "instructions": (
                "1. Add an event listener to handle task submission without page refresh.\n"
                "2. Persist tasks to browser `localStorage` as JSON.\n"
                "3. Implement task status toggling (completed / active) with dynamic CSS class changes.\n"
                "4. Provide a 'Clear Completed' batch action."
            ),
            "learning_objectives": [
                "Manipulate DOM elements dynamically via JavaScript",
                "Handle browser event lifecycle (submit, click, change)",
                "Persist state across browser reloads using window.localStorage"
            ],
            "starter_code": (
                "// Task Manager DOM State Engine\n"
                "class TaskApp {\n"
                "  constructor() {\n"
                "    this.tasks = JSON.parse(localStorage.getItem('my_tasks') || '[]');\n"
                "  }\n"
                "  addTask(title, category='Work') {\n"
                "    const newTask = { id: Date.now(), title, category, done: false };\n"
                "    this.tasks.push(newTask);\n"
                "    this.save();\n"
                "    return newTask;\n"
                "  }\n"
                "  toggle(id) {\n"
                "    const task = this.tasks.find(t => t.id === id);\n"
                "    if (task) { task.done = !task.done; this.save(); }\n"
                "  }\n"
                "  save() { localStorage.setItem('my_tasks', JSON.stringify(this.tasks)); }\n"
                "}\n"
            ),
            "code_language": "javascript",
            "test_cases": [],
            "rubric": [
                {"criterion": "DOM Interaction & State", "max_marks": 40, "description": "Tasks render and update reactively without reloading."},
                {"criterion": "Storage Persistence", "max_marks": 30, "description": "Data reliably reloads from localStorage."},
                {"criterion": "User Experience & Styling", "max_marks": 30, "description": "Polished design, strike-through styling, and feedback."}
            ],
            "hints": ["Remember `event.preventDefault()` to stop form submit reloads."],
            "reference_files": []
        },
        {
            "difficulty": "advanced",
            "title": "Full Web Component & Single-Page Application Router",
            "assignment_type": "coding",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 80,
            "due_days": 14,
            "description": "Construct a vanilla JavaScript client-side SPA router supporting hash routes (`#/home`, `#/dashboard`, `#/settings`), dynamic view loading, and custom web components.",
            "instructions": (
                "1. Implement a `Router` class listening to `window.addEventListener('hashchange', ...)`.\n"
                "2. Define routes mapping path strings to render functions.\n"
                "3. Implement dynamic route parameter extraction (e.g. `#/users/:id`).\n"
                "4. Build a custom Web Component `<metric-card>` with shadow DOM encapsulation."
            ),
            "learning_objectives": [
                "Construct client-side Single Page Application routers from scratch",
                "Encapsulate UI widgets using Web Components and Shadow DOM",
                "Manage application history and URL state transitions"
            ],
            "starter_code": (
                "class MiniRouter {\n"
                "  constructor(routes) {\n"
                "    this.routes = routes;\n"
                "    window.addEventListener('hashchange', () => this.resolve());\n"
                "    window.addEventListener('load', () => this.resolve());\n"
                "  }\n"
                "  resolve() {\n"
                "    const path = window.location.hash.slice(1) || '/';\n"
                "    const handler = this.routes[path] || this.routes['*'];\n"
                "    if (handler) handler();\n"
                "  }\n"
                "}\n"
            ),
            "code_language": "javascript",
            "test_cases": [],
            "rubric": [
                {"criterion": "Router Architecture", "max_marks": 40, "description": "Clean hash-based routing with fallback wildcard support."},
                {"criterion": "Web Component Implementation", "max_marks": 35, "description": "Shadow DOM styling isolation and reusable attributes."},
                {"criterion": "Code Modularity", "max_marks": 25, "description": "Clean separation of routing, view templates, and component logic."}
            ],
            "hints": ["Attach shadow roots using `this.attachShadow({ mode: 'open' })`."],
            "reference_files": []
        }
    ]
}


def generate_course_assignments(course_row):
    """Generates standard Beginner, Intermediate, and Advanced assignments for any course in dev.db."""
    cid, cslug, ctitle, ccat, cdiff = course_row
    
    # Check if we have specialized handcrafted sets
    if cslug in SPECIALIZED_ASSIGNMENTS:
        return SPECIALIZED_ASSIGNMENTS[cslug]
    
    # Generate tailored assignments matching course title and category
    return [
        {
            "difficulty": "beginner",
            "title": f"{ctitle}: Foundations & Practical Lab",
            "assignment_type": "coding" if ccat in ("programming", "systems", "ai") else "data_analysis" if ccat in ("data", "business") else "project",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 40,
            "due_days": 5,
            "description": f"Master foundational principles, terminology, and practical exercises for {ctitle}. Complete introductory tasks and verify your understanding.",
            "instructions": (
                f"1. Review fundamental concepts of {ctitle}.\n"
                f"2. Implement the starter assignment tasks step-by-step according to industry standards.\n"
                "3. Verify that your solution adheres to proper formatting and syntax rules.\n"
                "4. Submit your completed solution and brief analysis notes."
            ),
            "learning_objectives": [
                f"Understand core terminology and principles of {ctitle}",
                "Construct introductory implementations with clean syntax",
                "Apply best practices and error prevention strategies"
            ],
            "questions": [
                {"id": "q1", "text": f"Explain the core architectural purpose of {ctitle}.", "points": 50, "type": "text"},
                {"id": "q2", "text": f"Implement the foundational solution demonstrating key operations of {ctitle}.", "points": 50, "type": "code"}
            ],
            "starter_code": (
                f"# Foundational Implementation for {ctitle}\n"
                "def solve_foundational_task(input_data):\n"
                "    # Process data according to course principles\n"
                "    processed = [str(item).strip() for item in input_data]\n"
                "    return {'status': 'success', 'count': len(processed), 'items': processed}\n\n"
                "# Verification test:\n"
                "sample = ['item1', 'item2', 'item3']\n"
                "print(solve_foundational_task(sample))\n"
            ),
            "code_language": "python",
            "test_cases": [
                {"input": "['item1', 'item2', 'item3']", "expected_output": "{'status': 'success', 'count': 3, 'items': ['item1', 'item2', 'item3']}", "is_hidden": False, "explanation": "Validates basic array processing logic."}
            ],
            "rubric": [
                {"criterion": "Functional Execution", "max_marks": 50, "description": "Code executes correctly with expected output."},
                {"criterion": "Code Quality & Documentation", "max_marks": 30, "description": "Clear naming and modular structure."},
                {"criterion": "Conceptual Understanding", "max_marks": 20, "description": "Accurate written explanation of course concepts."}
            ],
            "hints": [f"Review Module 1 and Module 2 lessons of {ctitle} for core syntax examples."],
            "reference_files": []
        },
        {
            "difficulty": "intermediate",
            "title": f"{ctitle}: System Implementation & Optimization",
            "assignment_type": "coding" if ccat in ("programming", "systems", "ai") else "project",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 60,
            "due_days": 10,
            "description": f"Design and implement a robust, production-ready solution in {ctitle} incorporating performance optimization, error handling, and modular architecture.",
            "instructions": (
                f"1. Build a multi-step workflow applying intermediate techniques in {ctitle}.\n"
                "2. Implement comprehensive error handling and input validation.\n"
                "3. Optimize time and space complexity.\n"
                "4. Document architectural trade-offs in a concise technical summary."
            ),
            "learning_objectives": [
                f"Construct modular workflows for {ctitle}",
                "Implement defensive programming and edge-case handling",
                "Evaluate performance metrics and trade-offs"
            ],
            "starter_code": (
                f"# Intermediate Implementation for {ctitle}\n"
                "def optimize_workflow(data_records):\n"
                "    if not data_records: return {'error': 'Empty dataset'}\n"
                "    # Filter and sort data efficiently\n"
                "    valid_records = [r for r in data_records if r.get('active', True)]\n"
                "    return {'processed_count': len(valid_records), 'status': 'completed'}\n\n"
                "print(optimize_workflow([{'id': 1, 'active': True}, {'id': 2, 'active': False}]))\n"
            ),
            "code_language": "python",
            "test_cases": [
                {"input": "[{'id': 1, 'active': True}]", "expected_output": "{'processed_count': 1, 'status': 'completed'}", "is_hidden": False, "explanation": "Validates filtering of active records."}
            ],
            "rubric": [
                {"criterion": "Implementation Quality", "max_marks": 45, "description": "Modular design and robust logic."},
                {"criterion": "Performance & Efficiency", "max_marks": 35, "description": "Minimal computational overhead."},
                {"criterion": "Error Handling", "max_marks": 20, "description": "Handles nulls, empty collections, and invalid types."}
            ],
            "hints": ["Consider using early return guards to handle edge-cases cleanly."],
            "reference_files": []
        },
        {
            "difficulty": "advanced",
            "title": f"{ctitle}: End-to-End Enterprise Architecture Project",
            "assignment_type": "project",
            "max_marks": 100,
            "passing_marks": 60,
            "estimated_minutes": 85,
            "due_days": 16,
            "description": f"Architect a comprehensive, portfolio-ready capstone project demonstrating mastery of {ctitle}. Includes architecture design, complete code implementation, automated testing, and an executive briefing.",
            "instructions": (
                f"1. Develop an enterprise solution applying advanced concepts of {ctitle}.\n"
                "2. Design an end-to-end pipeline with modular components.\n"
                "3. Include unit testing and validation scripts.\n"
                "4. Compile a 2-page technical architecture design memo.\n"
                "5. Upload your project code and documentation files."
            ),
            "learning_objectives": [
                f"Deliver full-lifecycle enterprise solutions in {ctitle}",
                "Synthesize architectural patterns and scalability practices",
                "Author professional technical specifications and deliverables"
            ],
            "starter_code": (
                f"# Enterprise Capstone Architecture: {ctitle}\n"
                "class EnterprisePipeline:\n"
                "    def __init__(self, config=None):\n"
                "        self.config = config or {'max_concurrency': 4}\n"
                "        self.audit_log = []\n"
                "    def process(self, payload):\n"
                "        # Scalable enterprise execution pattern\n"
                "        result = {'transaction_id': 'TXN-9021', 'status': 'verified'}\n"
                "        self.audit_log.append(result)\n"
                "        return result\n\n"
                "pipeline = EnterprisePipeline()\n"
                "print(pipeline.process({'action': 'deploy'}))\n"
            ),
            "code_language": "python",
            "test_cases": [
                {"input": "{'action': 'deploy'}", "expected_output": "{'transaction_id': 'TXN-9021', 'status': 'verified'}", "is_hidden": False, "explanation": "Ensures transaction verification and audit logging."}
            ],
            "rubric": [
                {"criterion": "Enterprise Architecture & Scalability", "max_marks": 40, "description": "Production-grade structure and scalability considerations."},
                {"criterion": "Code Completeness & Testing", "max_marks": 35, "description": "Comprehensive execution and unit test coverage."},
                {"criterion": "Technical Documentation", "max_marks": 25, "description": "High-clarity design document and architecture diagram."}
            ],
            "hints": ["Think about maintainability, observability, and decoupled modules in your architecture."],
            "reference_files": [
                {"name": "architecture_template.pdf", "url": "/static/datasets/architecture_spec.pdf", "file_type": "pdf", "size_kb": 85.0}
            ]
        }
    ]


def seed_all_assignments():
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()

    # Get all courses
    c.execute("SELECT id, slug, title, category, difficulty FROM courses ORDER BY category, title")
    courses = c.fetchall()
    print(f"Discovered {len(courses)} courses in database.")

    # Check existing assignments count
    c.execute("SELECT COUNT(*) FROM assignments")
    existing_count = c.fetchone()[0]
    print(f"Existing assignments in database: {existing_count}")

    now = datetime.now(timezone.utc)
    seeded_count = 0

    for course in courses:
        cid, cslug, ctitle, ccat, _ = course
        assignments = generate_course_assignments(course)

        for a in assignments:
            # Generate deterministic slug
            a_slug = f"{cslug}-{a['difficulty']}"
            
            # Check if assignment already exists
            c.execute("SELECT id FROM assignments WHERE slug = ?", (a_slug,))
            if c.fetchone():
                continue

            a_id = str(uuid.uuid4())
            due_date = (now + timedelta(days=a.get("due_days", 7))).strftime("%Y-%m-%d %H:%M:%S")

            c.execute("""
                INSERT INTO assignments (
                    id, course_id, course_slug, course_title, category,
                    title, slug, description, instructions,
                    difficulty, assignment_type, max_marks, passing_marks,
                    estimated_minutes, due_date, learning_objectives_json,
                    questions_json, starter_code, code_language,
                    test_cases_json, rubric_json, hints_json, reference_files_json,
                    is_published, created_at, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
            """, (
                a_id, cid, cslug, ctitle, ccat,
                a["title"], a_slug, a["description"], a["instructions"],
                a["difficulty"], a["assignment_type"], a.get("max_marks", 100), a.get("passing_marks", 60),
                a.get("estimated_minutes", 45), due_date, json.dumps(a.get("learning_objectives", [])),
                json.dumps(a.get("questions", [])), a.get("starter_code", ""), a.get("code_language", "python"),
                json.dumps(a.get("test_cases", [])), json.dumps(a.get("rubric", [])),
                json.dumps(a.get("hints", [])), json.dumps(a.get("reference_files", [])),
                now.strftime("%Y-%m-%d %H:%M:%S"), now.strftime("%Y-%m-%d %H:%M:%S")
            ))
            seeded_count += 1

    conn.commit()

    # Query total assignments count
    c.execute("SELECT COUNT(*) FROM assignments")
    final_count = c.fetchone()[0]

    # Query breakdown by difficulty
    c.execute("SELECT difficulty, COUNT(*) FROM assignments GROUP BY difficulty")
    diff_breakdown = c.fetchall()

    conn.close()

    print(f"Successfully seeded {seeded_count} new assignments!")
    print(f"Total assignments now in database: {final_count}")
    print(f"Breakdown by difficulty: {dict(diff_breakdown)}")


if __name__ == "__main__":
    seed_all_assignments()
