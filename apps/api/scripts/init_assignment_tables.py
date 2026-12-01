import sqlite3
import os

db_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "dev.db")
print("Connecting to db at:", db_path)

conn = sqlite3.connect(db_path)
c = conn.cursor()

c.execute("SELECT name FROM sqlite_master WHERE type='table'")
tables = [r[0] for r in c.fetchall()]
print("Current tables:", len(tables), "tables found.")

if "assignments" not in tables:
    print("Creating assignments table...")
    c.execute("""
    CREATE TABLE assignments (
        id VARCHAR(36) PRIMARY KEY,
        course_id VARCHAR(36),
        course_slug VARCHAR NOT NULL,
        course_title VARCHAR NOT NULL,
        category VARCHAR NOT NULL,
        title VARCHAR NOT NULL,
        slug VARCHAR NOT NULL UNIQUE,
        description TEXT NOT NULL,
        instructions TEXT NOT NULL,
        difficulty VARCHAR NOT NULL,
        assignment_type VARCHAR NOT NULL,
        max_marks INTEGER NOT NULL DEFAULT 100,
        passing_marks INTEGER NOT NULL DEFAULT 60,
        estimated_minutes INTEGER NOT NULL DEFAULT 45,
        due_date DATETIME,
        learning_objectives_json TEXT NOT NULL DEFAULT '[]',
        questions_json TEXT NOT NULL DEFAULT '[]',
        starter_code TEXT,
        code_language VARCHAR DEFAULT 'python',
        test_cases_json TEXT DEFAULT '[]',
        rubric_json TEXT DEFAULT '[]',
        hints_json TEXT DEFAULT '[]',
        sample_solution TEXT,
        reference_files_json TEXT DEFAULT '[]',
        is_published BOOLEAN DEFAULT 1,
        created_by VARCHAR(36),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    """)

if "assignment_submissions" not in tables:
    print("Creating assignment_submissions table...")
    c.execute("""
    CREATE TABLE assignment_submissions (
        id VARCHAR(36) PRIMARY KEY,
        assignment_id VARCHAR(36) NOT NULL,
        user_id VARCHAR(36) NOT NULL,
        status VARCHAR NOT NULL DEFAULT 'draft',
        submission_type VARCHAR NOT NULL DEFAULT 'code',
        content_text TEXT,
        code_solution TEXT,
        code_language VARCHAR,
        uploaded_files_json TEXT DEFAULT '[]',
        answers_json TEXT DEFAULT '{}',
        test_results_json TEXT DEFAULT '[]',
        score FLOAT,
        max_score FLOAT DEFAULT 100.0,
        percentage FLOAT,
        passed BOOLEAN,
        feedback TEXT,
        criterion_scores_json TEXT DEFAULT '[]',
        mistakes_explanation TEXT,
        improvement_suggestions TEXT,
        recommended_topics_json TEXT DEFAULT '[]',
        evaluated_by VARCHAR DEFAULT 'pending',
        evaluated_at DATETIME,
        submitted_at DATETIME,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    """)
    c.execute("CREATE INDEX IF NOT EXISTS ix_submission_user_assignment ON assignment_submissions (user_id, assignment_id);")

conn.commit()
conn.close()
print("Tables initialization completed successfully.")
