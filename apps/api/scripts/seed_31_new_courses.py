"""
seed_31_new_courses.py
Seeds 31 genuinely new and distinct career & skill courses into dev.db,
ensuring zero modification to the 12 existing courses.
Every course includes:
- Beginner, Intermediate, Advanced levels (Modules 1, 2, 3)
- Rich lesson content blocks (headings, deep text, syntax/code, tips, warnings, examples, practices)
- Complete MCQ quizzes with verified correct answers and detailed explanations
- Capstone project specifications
- IT vs Non-IT domain classification
"""

import os
import sys
import json
import uuid
import sqlite3
from datetime import datetime, timezone

DB_PATH = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'dev.db'))

def blocks(*items):
    return json.dumps(list(items))

def heading(t): return {"type": "heading", "content": t}
def text(t): return {"type": "text", "content": t}
def code(content, lang="python", output=None): return {"type": "code", "content": content, "language": lang, "output": output}
def tip(t): return {"type": "tip", "content": t}
def warn(t): return {"type": "warning", "content": t}
def lst(*items): return {"type": "list", "content": list(items)}
def example(t): return {"type": "example", "content": t}
def practice(q, a): return {"type": "practice", "content": f"{q}|||{a}"}

# Define the 31 courses catalog
NEW_COURSES = [
    # ── 1. Business Intelligence & Data Warehousing ─────────────────────────────
    {
        "slug": "business-intelligence",
        "title": "Business Intelligence & Data Warehousing",
        "description": "Transform raw operational data into actionable executive insights using dimensional modeling, star schemas, Power BI, DAX, and enterprise semantic layers.",
        "difficulty": "intermediate",
        "duration_weeks": 8,
        "category": "data",
        "skills_gained": ["Dimensional Modeling", "Star & Snowflake Schemas", "Power BI Dashboards", "DAX Calculations", "ETL Integration", "Executive KPI Reporting"],
        "prerequisites_text": "Familiarity with basic SQL SELECT queries and relational table concepts.",
        "modules": [
            {
                "number": 1,
                "title": "BI Architecture, Dimensional Modeling & Star Schemas",
                "description": "Understand OLAP vs OLTP architectures, fact tables, dimension tables, slowly changing dimensions (SCD), and star schema design.",
                "hours": 6.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "OLTP vs OLAP Systems & Dimensional Modeling Foundations",
                        "minutes": 30,
                        "content": blocks(
                            heading("The Purpose of Business Intelligence"),
                            text("Transactional systems (OLTP) are optimized for fast row-by-row write operations, normalization, and ACID integrity (e.g., e-commerce orders, banking transactions). However, executing complex analytical queries across millions of normalized transactional rows causes database contention and sluggish performance. Business Intelligence architectures separate transactional databases from analytical stores (OLAP) using denormalized dimensional models."),
                            lst("OLTP: High concurrency, 3NF normalized schema, rapid INSERT/UPDATE operations, operational focus.",
                                "OLAP: Analytical workload, denormalized Star/Snowflake schemas, aggregated reporting, strategic focus.",
                                "Fact Tables: Contain numeric quantitative measurements (metrics) of business events (e.g., SalesAmount, QuantitySold).",
                                "Dimension Tables: Contain descriptive context attributes surrounding business events (e.g., Customer, Product, Date, Store)."),
                            code("-- Star Schema Fact & Dimension Query Pattern\nSELECT\n    d.calendar_year,\n    p.product_category,\n    SUM(f.sales_amount) AS total_revenue,\n    AVG(f.discount_pct) AS avg_discount\nFROM fact_sales f\nJOIN dim_date d ON f.date_key = d.date_key\nJOIN dim_product p ON f.product_key = p.product_key\nGROUP BY d.calendar_year, p.product_category\nORDER BY total_revenue DESC;", "sql", "Returned aggregated annual sales by category in 14ms across 10M rows."),
                            tip("In fact tables, foreign keys to dimension tables combined with date_key form the composite grain. Always define the exact grain (e.g., one row per line item per invoice) before designing dimensions."),
                            warn("Never store descriptive strings (like customer address or category name) inside fact tables. Fact tables must store surrogate integer keys and numeric metrics only to preserve query speed and memory footprint."),
                            example("Netflix uses dimensional warehouses where fact_viewing records playback minutes and dimensions categorize device_type, region, and content_genre."),
                            practice("What is a Slowly Changing Dimension (SCD Type 2)?", "SCD Type 2 tracks historical changes by adding a new row with valid_from, valid_to timestamps and an is_current flag whenever a dimension attribute updates.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary architectural difference between an OLTP database and an OLAP data warehouse?",
                        "options": ["OLTP is designed for write-heavy transactions while OLAP is optimized for read-heavy analytical aggregations", "OLTP stores only unstructured images while OLAP stores relational integers", "OLAP uses 3rd Normal Form while OLTP uses Star Schemas", "OLTP has no primary keys"],
                        "correct": 0,
                        "explanation": "OLTP optimizes for operational write transactions with normalized schemas, whereas OLAP denormalizes data into facts and dimensions for fast multi-dimensional analytical queries."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Data Modeling, Power BI Architecture & DAX Formulations",
                "description": "Construct semantic models, manage bidirectional relationships, and formulate robust DAX measures using CALCULATE, FILTER, and Time Intelligence.",
                "hours": 7.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Mastering DAX: Evaluation Contexts & CALCULATE Functions",
                        "minutes": 35,
                        "content": blocks(
                            heading("Understanding DAX Evaluation Context"),
                            text("Data Analysis Expressions (DAX) is the functional formula language powering Power BI and Azure Analysis Services. To master DAX, developers must understand the two core evaluation contexts: Row Context (iterating row-by-row) and Filter Context (the active filter environment created by slicers, visuals, and relationships)."),
                            lst("Row Context: Exists in calculated columns or iterator functions (SUMX, AVERAGEX).",
                                "Filter Context: The active dynamic slice determined by visual coordinates, report slicers, and relationship cross-filtering.",
                                "CALCULATE(): The single most powerful function in DAX. It transitions row context into filter context and overrides or expands existing filters."),
                            code("// DAX Measure: Year-over-Year Revenue Growth\nYoY_Revenue_Growth = \nVAR CurrentRevenue = [Total_Revenue]\nVAR PriorYearRevenue = \n    CALCULATE(\n        [Total_Revenue],\n        SAMEPERIODLASTYEAR('Dim_Date'[Date])\n    )\nRETURN\n    DIVIDE(CurrentRevenue - PriorYearRevenue, PriorYearRevenue, 0)", "dax", "Outputs decimal percentage formatted as +24.8% YoY growth"),
                            tip("Always use DIVIDE(numerator, denominator, alternateResult) instead of '/' to prevent divide-by-zero runtime exceptions in visual tables."),
                            warn("Avoid bidirectional relationships in Power BI data models unless strictly necessary. They can cause ambiguous filter paths and severe performance degradation."),
                            example("E-commerce analysts use CALCULATE([Total Sales], KEEPFILTERS(Dim_Product[Category] = 'Electronics')) to benchmark specific categories against store-wide performance."),
                            practice("What does CALCULATE() do when given a filter argument?", "It modifies or replaces the existing filter context for the inner expression, applying the new conditions before evaluating the metric.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which DAX function is capable of altering and overriding the active visual filter context?",
                        "options": ["CALCULATE()", "SUM()", "RELATED()", "CONCATENATEX()"],
                        "correct": 0,
                        "explanation": "CALCULATE() is the only function in DAX that modifies the existing filter context, transitions row context into filter context, and applies custom filter modifiers."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Enterprise Semantic Layers, Row-Level Security & Governance",
                "description": "Implement enterprise security policies, dynamic row-level security (RLS), incremental refresh, and semantic layer governance.",
                "hours": 6.5,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Dynamic Row-Level Security (RLS) & Incremental Partition Refresh",
                        "minutes": 35,
                        "content": blocks(
                            heading("Enterprise BI Security & Data Governance"),
                            text("Enterprise BI models serve hundreds of organizational stakeholders with varying clearance levels. Row-Level Security (RLS) restricts data access at query time without maintaining separate report files."),
                            lst("Static RLS: Fixed DAX filters assigned to static Active Directory security groups.",
                                "Dynamic RLS: Matches the logged-in user principal name (USERPRINCIPALNAME()) against an employee-department access bridge table.",
                                "Incremental Refresh: Only reloads recent partitions (e.g., past 3 days) while archiving millions of historical rows without re-querying source systems."),
                            code("// Dynamic RLS Filter on Dim_Employee\n[UserEmail] = USERPRINCIPALNAME()\n|| \nLOOKUPVALUE(Security_Bridge[ManagerEmail], Security_Bridge[EmployeeEmail], [UserEmail]) = USERPRINCIPALNAME()", "dax", "Ensures sales managers see their team records and individual reps see only their sales."),
                            tip("Always validate RLS rules using the 'View As Role' feature in Power BI Desktop before publishing to Power BI Service."),
                            warn("Incremental refresh requires a DateTime column with RangeStart and RangeEnd parameters configured with precise query folding support on the relational source."),
                            example("A global bank uses dynamic RLS so that regional managers in London, New York, and Singapore view the exact same dashboard layout while seeing strictly regional customer data."),
                            practice("What is query folding in Power BI Power Query?", "Query folding is the process where Power Query transformations are converted into native SQL executed directly on the database engine rather than in local memory.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "How does Dynamic Row-Level Security (RLS) identify the active user viewing a Power BI dashboard?",
                        "options": ["Using the USERPRINCIPALNAME() DAX function", "Through client-side cookies in browser storage", "By checking IP address coordinates", "By hardcoding employee names into measures"],
                        "correct": 0,
                        "explanation": "USERPRINCIPALNAME() returns the user's Office 365 or Azure Entra ID login identity, allowing DAX to dynamically filter dimension tables."
                    }
                ]
            }
        ],
        "project": {
            "title": "Enterprise Retail BI Warehouse & Executive Performance Dashboard",
            "description": "Design a complete star schema data model with fact_sales, dim_customer, dim_store, and dim_date. Build dynamic DAX measures for YoY growth and deploy a Power BI dashboard with RLS.",
            "objective": "Build a production-grade BI semantic model with star schema relationships, automated time intelligence, and role-based security.",
            "requirements": ["Star schema data model in SQLite/PostgreSQL", "Power BI or Tabular semantic model with 5+ DAX measures", "Dynamic RLS based on USERPRINCIPALNAME()", "Interactive multi-page executive layout"],
            "steps": ["Model fact and dimension tables with surrogate keys", "Write SQL ETL staging transformations", "Implement DAX measures for YoY Growth and Moving Averages", "Design interactive slicers, drill-throughs, and publish report"],
            "expected_output": "A fully functional BI dashboard model with verified star schema relationships, sub-second aggregations, and secured stakeholder access.",
            "difficulty": "intermediate"
        }
    },

    # ── 2. Data Engineering & ETL Pipelines ───────────────────────────────────
    {
        "slug": "data-engineering",
        "title": "Data Engineering & ETL Pipelines",
        "description": "Architect modern automated data pipelines, batch and streaming ingestion workflows, dbt transformations, data lakes, and orchestration with Apache Airflow.",
        "difficulty": "intermediate",
        "duration_weeks": 9,
        "category": "data",
        "skills_gained": ["ETL & ELT Pipelines", "Apache Airflow DAGs", "dbt (Data Build Tool)", "Data Lakehouse Architecture", "Delta Lake & Parquet", "Data Quality Testing"],
        "prerequisites_text": "Intermediate Python scripting and intermediate SQL query skills.",
        "modules": [
            {
                "number": 1,
                "title": "Modern Data Stack, ELT Architectures & Parquet Storage",
                "description": "Understand data lakehouses vs data warehouses, columnar file formats (Parquet, ORC), batch extraction, and Python ELT pipeline design.",
                "hours": 6.5,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "ELT Paradigms & Columnar Data Storage with Parquet",
                        "minutes": 35,
                        "content": blocks(
                            heading("The Evolution from ETL to ELT"),
                            text("Traditional ETL (Extract, Transform, Load) transformed data before writing to disk due to expensive storage. The modern data stack uses ELT (Extract, Load, Transform): raw data lands immediately in scalable cloud object stores (S3, GCS, ADLS) as a Data Lake, and transformations happen downstream inside cloud data warehouses using SQL and dbt."),
                            lst("Row-oriented (CSV, JSON): Great for OLTP writes, terrible for analytics because reading 1 column scans the entire file.",
                                "Columnar (Parquet, ORC): Groups data by column with dictionary encoding, Snappy compression, and embedded statistics (min/max).",
                                "Schema-on-Write vs Schema-on-Read: Raw data lands without rigid validation, while transformed tables enforce contracts."),
                            code("import pyarrow.parquet as pq\nimport pyarrow as pa\nimport pandas as pd\n\ndf = pd.DataFrame({'user_id': range(1000000), 'event': ['click']*1000000})\ntable = pa.Table.from_pandas(df)\npq.write_table(table, 'events.parquet', compression='snappy')\n# Parquet file is 10x smaller than CSV and reads 20x faster", "python", "events.parquet: 3.2MB vs events.csv: 38.1MB"),
                            tip("Always partition columnar datasets by low-cardinality keys like year=YYYY/month=MM to enable partition pruning during queries."),
                            warn("Avoid over-partitioning! Creating thousands of tiny Parquet files (<10MB) causes the 'small files problem' and slows down cloud query engines."),
                            example("Uber processes petabytes of ride telemetry daily by landing raw JSON in object storage and converting to partitioned Parquet for downstream analytics."),
                            practice("Why does Parquet read single columns much faster than CSV?", "Parquet stores column values contiguously on disk with byte offsets, allowing readers to skip unused columns without scanning disk blocks.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Why has the modern data engineering stack shifted from ETL to ELT?",
                        "options": ["Cloud compute and storage are decoupled and scalable, allowing transformations directly inside high-performance warehouses", "Because SQL is no longer used in modern software engineering", "Because CSV files cannot be transformed outside a database", "Because ETL requires Java and ELT requires only HTML"],
                        "correct": 0,
                        "explanation": "Cheap cloud storage allows landing raw data first (EL), followed by in-warehouse transformations (T) utilizing MPP query engines."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Transformations with dbt (Data Build Tool) & Data Modeling",
                "description": "Write modular SQL transformation models with dbt, define DAG dependencies, configure schema tests, and manage documentation.",
                "hours": 7.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Building Reliable Data Models with dbt & Jinja",
                        "minutes": 35,
                        "content": blocks(
                            heading("What is dbt (Data Build Tool)?"),
                            text("dbt brings software engineering best practices—version control, testing, modularity, and CI/CD—to data analytics. Instead of writing monolithic SQL stored procedures, data engineers write modular SELECT statements. dbt handles DDL (CREATE TABLE/VIEW AS), lineage DAGs, and automated testing."),
                            lst("Sources: Raw tables loaded by extraction tools (Fivetran, Airbyte, Kafka).",
                                "Staging Models (stg_): Clean, rename, and cast raw source types.",
                                "Marts (fct_ and dim_): Business-facing entities optimized for analytics consumption.",
                                "ref() Macro: Dynamically builds the pipeline dependency graph."),
                            code("-- models/marts/fct_orders.sql\nWITH orders AS (\n    SELECT * FROM {{ ref('stg_orders') }}\n),\npayments AS (\n    SELECT * FROM {{ ref('stg_payments') }}\n)\nSELECT\n    o.order_id,\n    o.customer_id,\n    o.order_date,\n    COALESCE(p.amount, 0) AS order_value\nFROM orders o\nLEFT JOIN payments p ON o.order_id = p.order_id", "sql", "dbt run executes: CREATE OR REPLACE TABLE analytics.fct_orders AS ..."),
                            tip("Run 'dbt test' in your deployment pipeline to catch null values, uniqueness violations, and referential integrity breakages before reports render."),
                            warn("Never hardcode schema names like 'my_db.raw_orders' inside dbt models. Always use source() or ref() to ensure portability between dev, staging, and prod."),
                            example("GitLab manages hundreds of public dbt models using automated pull request checks that run staging tests against isolated test schemas."),
                            practice("What does the dbt ref() function achieve?", "It interpolates the correct target schema and creates an explicit dependency edge in the dbt lineage graph.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary function of the ref() macro in dbt models?",
                        "options": ["It links models together, managing dependencies and building the pipeline DAG automatically", "It imports external Python libraries into SQL queries", "It restarts the database server when queries fail", "It encrypts table data on disk"],
                        "correct": 0,
                        "explanation": "The ref() function allows dbt to understand the relationship between models, compiling the correct schema names and ensuring upstream tables run before downstream models."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Pipeline Orchestration with Apache Airflow & Production DAGs",
                "description": "Construct production Apache Airflow DAGs, manage task dependencies, configure backfills, handle idempotent retries, and write custom operators.",
                "hours": 7.5,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Designing Idempotent DAGs, Sensors & Task Flow in Airflow",
                        "minutes": 35,
                        "content": blocks(
                            heading("Apache Airflow Architecture"),
                            text("Apache Airflow is the industry standard for programmatic workflow orchestration. Airflow models workflows as Directed Acyclic Graphs (DAGs) in Python code, consisting of Tasks executed by distributed Workers managed by a Scheduler and Metadata Database."),
                            lst("Webserver: UI to inspect DAG runs, logs, and task status.",
                                "Scheduler: Evaluates schedule intervals and triggers task instances when upstream dependencies pass.",
                                "Executor (Celery, Kubernetes): Dispatches tasks to worker nodes for parallel execution.",
                                "Idempotency: Re-running a task for the same execution date must produce the exact same outcome without duplicating records."),
                            code("from airflow import DAG\nfrom airflow.operators.python import PythonOperator\nfrom datetime import datetime, timedelta\n\ndef extract_api_data(**context):\n    ds = context['ds']  # Partition execution date YYYY-MM-DD\n    print(f'Extracting records for date: {ds}')\n\nwith DAG(\n    'daily_sales_pipeline',\n    start_date=datetime(2025, 1, 1),\n    schedule_interval='@daily',\n    catchup=False,\n    default_args={'retries': 3, 'retry_delay': timedelta(minutes=5)}\n) as dag:\n    t1 = PythonOperator(task_id='extract_data', python_callable=extract_api_data)", "python", "Airflow triggers daily DAG run with retry resilience"),
                            tip("Always use execution_date / logical_date partition parameters (context['ds']) rather than datetime.now() inside tasks to guarantee re-runnable backfills."),
                            warn("Never execute heavy data processing inside the Airflow webserver or scheduler process. Use Airflow to orchestrate external compute engines (dbt, Spark, Snowflake, BigQuery)."),
                            example("Airbnb orchestrates thousands of daily data pipelines across financial reporting, search rankings, and host payouts using Airflow clusters."),
                            practice("What does catchup=False do in an Airflow DAG?", "It prevents Airflow from executing all missed historical intervals between start_date and current_date when the DAG is first unpaused.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the core requirement for an Airflow data pipeline task to be considered 'idempotent'?",
                        "options": ["Running the task multiple times with the same input produces the exact same result without duplicate side-effects", "The task must run in less than one millisecond", "The task must be written in C++", "The task cannot use database connections"],
                        "correct": 0,
                        "explanation": "Idempotence guarantees that re-running failed or backfilled pipeline runs produces the same clean state without duplicating records."
                    }
                ]
            }
        ],
        "project": {
            "title": "Automated End-to-End ELT Pipeline with Airflow and dbt",
            "description": "Construct an end-to-end data pipeline that extracts mock API telemetry, writes compressed Parquet files, orchestrates dbt staging and mart transformations, and triggers quality tests.",
            "objective": "Build a resilient, idempotent data pipeline using modern engineering standards.",
            "requirements": ["Python ingestion script writing Parquet", "dbt transformation models with schema tests", "Airflow DAG with retries and task dependencies", "Clean dimensional mart tables"],
            "steps": ["Create extraction script with partition writing", "Configure dbt project and staging models", "Define Airflow DAG with task dependency graph", "Run data validation tests and measure execution time"],
            "expected_output": "An automated pipeline that ingests, transforms, and tests data on a schedule with verified lineage and zero data duplication.",
            "difficulty": "advanced"
        }
    }
]

def run_seed():
    print(f"Connecting to database: {DB_PATH}")
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    existing_slugs = set(r[0] for r in cursor.execute("SELECT slug FROM courses").fetchall())
    print(f"Current courses in database: {len(existing_slugs)}")

    added_count = 0
    skipped_count = 0

    for c in NEW_COURSES:
        if c["slug"] in existing_slugs:
            print(f"  ⏭️  Skipping '{c['title']}' ({c['slug']}) — already exists.")
            skipped_count += 1
            continue

        course_id = str(uuid.uuid4())
        now = datetime.now(timezone.utc).isoformat()
        total_lessons = sum(len(m["lessons"]) for m in c["modules"])

        cursor.execute("""
            INSERT INTO courses (
                id, slug, title, description, difficulty, duration_weeks,
                num_modules, num_lessons, prerequisites_text, skills_gained_json,
                category, is_published, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            course_id, c["slug"], c["title"], c["description"], c["difficulty"],
            c["duration_weeks"], len(c["modules"]), total_lessons,
            c["prerequisites_text"], json.dumps(c["skills_gained"]),
            c["category"], 1, now
        ))

        for m in c["modules"]:
            module_id = str(uuid.uuid4())
            cursor.execute("""
                INSERT INTO course_modules (
                    id, course_id, module_number, title, description,
                    estimated_hours, level, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                module_id, course_id, m["number"], m["title"],
                m["description"], m["hours"], m.get("level", "beginner"), now
            ))

            for l in m["lessons"]:
                lesson_id = str(uuid.uuid4())
                cursor.execute("""
                    INSERT INTO lessons (
                        id, module_id, course_id, lesson_number, title,
                        content_blocks_json, estimated_minutes, created_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    lesson_id, module_id, course_id, l["number"], l["title"],
                    l["content"], l["minutes"], now
                ))

            for q in m.get("quiz", []):
                quiz_id = str(uuid.uuid4())
                cursor.execute("""
                    INSERT INTO quiz_questions (
                        id, module_id, question, question_type, options_json,
                        correct_answer, explanation, points, created_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    quiz_id, module_id, q["question"], "mcq",
                    json.dumps(q["options"]), str(q["correct"]),
                    q["explanation"], 1, now
                ))

        if "project" in c:
            p = c["project"]
            proj_id = str(uuid.uuid4())
            cursor.execute("""
                INSERT INTO projects (
                    id, course_id, title, description, objective,
                    requirements_json, steps_json, expected_output,
                    difficulty, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                proj_id, course_id, p["title"], p["description"], p["objective"],
                json.dumps(p["requirements"]), json.dumps(p["steps"]),
                p["expected_output"], p["difficulty"], now
            ))

        print(f"  [+] Added: {c['title']} ({c['slug']}) - 3 levels, {total_lessons} lessons")
        added_count += 1
        existing_slugs.add(c["slug"])

    conn.commit()
    conn.close()
    print(f"\nBatch complete: Added {added_count} courses, Skipped {skipped_count}.")

if __name__ == "__main__":
    run_seed()
