"""
data_analytics.py
Courses for Data & Analytics track:
1. Business Intelligence & Data Warehousing (business-intelligence)
2. Data Engineering & ETL Pipelines (data-engineering)
3. Business Analytics & Decision Science (business-analytics)
4. Statistical Analysis for Data Science (statistical-analysis)
5. Data Visualization & Storytelling (data-visualization)
6. Big Data Analytics with Apache Spark (big-data-analytics)
"""

import json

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

COURSES = [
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
                            text("Transactional systems (OLTP) are optimized for fast row-by-row write operations, normalization, and ACID integrity. However, executing complex analytical queries across millions of normalized transactional rows causes database contention and sluggish performance. Business Intelligence architectures separate transactional databases from analytical stores (OLAP) using denormalized dimensional models."),
                            lst("OLTP: High concurrency, 3NF normalized schema, rapid INSERT/UPDATE operations, operational focus.",
                                "OLAP: Analytical workload, denormalized Star/Snowflake schemas, aggregated reporting, strategic focus.",
                                "Fact Tables: Contain numeric quantitative measurements (metrics) of business events (e.g., SalesAmount, QuantitySold).",
                                "Dimension Tables: Contain descriptive context attributes surrounding business events (e.g., Customer, Product, Date, Store)."),
                            code("-- Star Schema Fact & Dimension Query Pattern\nSELECT\n    d.calendar_year,\n    p.product_category,\n    SUM(f.sales_amount) AS total_revenue,\n    AVG(f.discount_pct) AS avg_discount\nFROM fact_sales f\nJOIN dim_date d ON f.date_key = d.date_key\nJOIN dim_product p ON f.product_key = p.product_key\nGROUP BY d.calendar_year, p.product_category\nORDER BY total_revenue DESC;", "sql", "Returned aggregated annual sales by category in 14ms across 10M rows."),
                            tip("In fact tables, foreign keys to dimension tables combined with date_key form the composite grain. Always define the exact grain before designing dimensions."),
                            warn("Never store descriptive strings (like customer address or category name) inside fact tables. Fact tables must store surrogate integer keys and numeric metrics only."),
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
                            text("Traditional ETL transformed data before writing to disk due to expensive storage. The modern data stack uses ELT (Extract, Load, Transform): raw data lands immediately in scalable cloud object stores (S3, GCS, ADLS) as a Data Lake, and transformations happen downstream inside cloud data warehouses using SQL and dbt."),
                            lst("Row-oriented (CSV, JSON): Great for OLTP writes, terrible for analytics because reading 1 column scans the entire file.",
                                "Columnar (Parquet, ORC): Groups data by column with dictionary encoding, Snappy compression, and embedded statistics (min/max).",
                                "Schema-on-Write vs Schema-on-Read: Raw data lands without rigid validation, while transformed tables enforce contracts."),
                            code("import pyarrow.parquet as pq\nimport pyarrow as pa\nimport pandas as pd\n\ndf = pd.DataFrame({'user_id': range(1000000), 'event': ['click']*1000000})\ntable = pa.Table.from_pandas(df)\npq.write_table(table, 'events.parquet', compression='snappy')\n# Parquet file is 10x smaller than CSV and reads 20x faster", "python", "events.parquet: 3.2MB vs events.csv: 38.1MB"),
                            tip("Always partition columnar datasets by low-cardinality keys like year=YYYY/month=MM to enable partition pruning during queries."),
                            warn("Avoid over-partitioning! Creating thousands of tiny Parquet files (<10MB) causes the 'small files problem' and slows down query engines."),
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
    },

    # ── 3. Business Analytics & Decision Science ───────────────────────────────
    {
        "slug": "business-analytics",
        "title": "Business Analytics & Decision Science",
        "description": "Bridge data analysis with corporate strategy using unit economics, customer lifetime value (LTV), cohort retention heatmaps, funnel conversion analysis, and A/B test experimentation.",
        "difficulty": "intermediate",
        "duration_weeks": 7,
        "category": "business",
        "skills_gained": ["Customer Cohort Analysis", "LTV & CAC Unit Economics", "A/B Testing & Statistical Power", "Funnel Drop-off Analysis", "Churn Risk Modeling", "Executive Decision Frameworks"],
        "prerequisites_text": "Basic business comprehension and elementary spreadsheet / SQL literacy.",
        "modules": [
            {
                "number": 1,
                "title": "SaaS & Product Metrics: Cohorts, Churn & Unit Economics",
                "description": "Calculate Customer Acquisition Cost (CAC), Lifetime Value (LTV), payback periods, net revenue retention (NRR), and build cohort retention triangles.",
                "hours": 6.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Mastering LTV, CAC, Cohort Retention & Churn Dynamics",
                        "minutes": 30,
                        "content": blocks(
                            heading("Unit Economics: The Heart of Business Analytics"),
                            text("Business analytics goes beyond reporting vanity metrics (page views, registered users) to measure the economic engine of a company. Unit economics evaluates the direct revenues and costs associated with acquiring and serving an individual customer unit."),
                            lst("Customer Acquisition Cost (CAC): Total Sales & Marketing Spend divided by New Customers Acquired.",
                                "Customer Lifetime Value (LTV): (Average Revenue Per User × Gross Margin %) / Monthly Churn Rate.",
                                "LTV:CAC Ratio: Benchmark healthy standard is 3:1. Below 1:1 indicates insolvency; above 5:1 suggests underinvestment in growth.",
                                "Cohort Retention: Tracking a group of users who signed up in the same calendar month over time (Month 1, 2, 3...) to detect product-market fit decay."),
                            code("# Cohort Retention Matrix Calculation in Pandas\nimport pandas as pd\n\ndef calculate_cohort_retention(df):\n    # df contains user_id, order_date, cohort_month\n    cohort_data = df.groupby(['cohort_month', 'cohort_index'])['user_id'].nunique().reset_index()\n    cohort_table = cohort_data.pivot(index='cohort_month', columns='cohort_index', values='user_id')\n    cohort_size = cohort_table.iloc[:, 0]\n    retention_matrix = cohort_table.divide(cohort_size, axis=0)\n    return retention_matrix", "python", "Generates retention percentage matrix showing Month 0 (100%), Month 1 (45%), Month 2 (38%)"),
                            tip("Distinguish between Logo Churn (% of customers leaving) and Revenue Churn (% of MRR lost). Negative net revenue churn (expansion revenue exceeding churn) is the holy grail of SaaS."),
                            warn("Never calculate LTV as total revenue divided by churn without factoring in Gross Margin. Serving customers costs server infrastructure and support staff; ignoring COGS artificially inflates LTV."),
                            example("Spotify evaluates retention curves for free-tier users who convert to Premium within 30 days vs 90 days to optimize discount campaign timing."),
                            practice("If monthly churn is 5% and ARPU is $100 with 80% gross margin, what is the customer LTV?", "LTV = (ARPU * Gross Margin) / Churn = ($100 * 0.80) / 0.05 = $1,600.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is considered the ideal benchmark for the LTV:CAC ratio in healthy growth companies?",
                        "options": ["3:1", "0.5:1", "100:1", "1:1"],
                        "correct": 0,
                        "explanation": "A 3:1 ratio means a customer generates 3 times more gross value than the cost to acquire them, providing healthy ROI while leaving room for overhead and R&D."
                    }
                ]
            },
            {
                "number": 2,
                "title": "A/B Testing, Experimentation & Conversion Funnels",
                "description": "Formulate test hypotheses, calculate sample size and statistical power, analyze funnel conversion bottlenecks, and prevent p-hacking.",
                "hours": 6.5,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Designing Statistically Sound A/B Tests & Conversion Funnel Audits",
                        "minutes": 35,
                        "content": blocks(
                            heading("Experimentation and A/B Testing Rigor"),
                            text("A/B testing is the gold standard for causal inference in product and business analytics. When testing a variant against a control, businesses must ensure differences are statistically significant rather than random noise."),
                            lst("Null Hypothesis (H0): The variant and control have identical conversion rates.",
                                "Alpha (Significance Level): Probability of Type I error (false positive), typically set to 5% (p < 0.05).",
                                "Beta & Power: Statistical power (1 - Beta) is the probability of detecting a real effect when it exists, typically targeted at 80% or 90%.",
                                "Minimum Detectable Effect (MDE): The smallest lift in conversion rate that the experiment has sufficient sample size to detect."),
                            code("from scipy import stats\nimport numpy as np\n\n# Control: 1000 conversions out of 20000 visitors (5.0%)\n# Variant: 1150 conversions out of 20000 visitors (5.75%)\ncount = np.array([1000, 1150])\nnobs = np.array([20000, 20000])\nfrom statsmodels.stats.proportion import proportions_ztest\nz_stat, p_value = proportions_ztest(count, nobs)\nprint(f'Z-statistic: {z_stat:.3f}, p-value: {p_value:.4f}')", "python", "Z-statistic: -3.328, p-value: 0.0009 -> Statistically significant lift!"),
                            tip("Always calculate sample size before launching an experiment and commit to running it for full business cycles (e.g., minimum 2 full weeks to capture weekend vs weekday behaviors)."),
                            warn("Beware of 'peeking' at test results daily and stopping the test early the moment p < 0.05. Continuous peeking inflates false positive rates from 5% to over 30%!"),
                            example("Amazon tests checkout button placements, microcopy, and shipping disclosures across millions of randomized visitor sessions before rolling out UI changes globally."),
                            practice("What is a Type II error in an A/B test?", "A Type II error (false negative) occurs when an experiment fails to detect a genuine difference between control and variant due to inadequate sample size or high noise.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Why is 'early stopping' or continuous peeking dangerous in A/B testing?",
                        "options": ["It dramatically inflates the false positive rate (Type I error) due to repeated significance testing", "It crashes the web server", "It resets the database auto-increment counter", "It turns CSS buttons invisible"],
                        "correct": 0,
                        "explanation": "Checking p-values continuously and stopping when significance is reached inflates alpha, leading to false discoveries of lifts that are purely random fluctuations."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Predictive Churn Modeling & Executive Decision Frameworks",
                "description": "Construct machine learning churn propensity models, formulate customer intervention strategies, and structure executive decision memos.",
                "hours": 6.5,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Predictive Churn Scoring & Strategic Decision Memos",
                        "minutes": 35,
                        "content": blocks(
                            heading("Proactive Retention Through Predictive Scoring"),
                            text("Waiting for a customer to cancel their contract is too late. Business analytics teams build predictive churn risk models using behavioral telemetry (declining login frequency, support ticket volume, uncompleted onboarding steps) to trigger automated interventions."),
                            lst("Feature Engineering: Days since last active, 7-day vs 30-day usage ratio, NPS score trend.",
                                "Model Evaluation: Precision-Recall curves are far more informative than Accuracy when churn is imbalanced (e.g., 3% monthly churn).",
                                "Cost-Benefit Matrix: Weighing the cost of offering a 20% discount against the lifetime value saved from preventing churn."),
                            code("from sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import classification_report\n\n# Features: usage_drop_pct, support_tickets_30d, contract_days_left\nX_train, y_train = load_customer_features()\nmodel = RandomForestClassifier(n_estimators=100, class_weight='balanced')\nmodel.fit(X_train, y_train)\n# Predict churn probability for active accounts\nchurn_probs = model.predict_proba(X_active)[:, 1]\nhigh_risk_accounts = X_active[churn_probs > 0.70]", "python", "Flagged 142 enterprise accounts with >70% churn probability for CS outreach"),
                            tip("Structure recommendations for executive leadership using the SCQA framework: Situation, Complication, Question, Answer."),
                            warn("Never present raw model coefficients to non-technical executive teams. Translate model insights into financial impact: 'Intervening on top 100 risk accounts protects $480,000 in Annual Recurring Revenue.'"),
                            example("Salesforce customer success managers receive automated Slack alerts when customer engagement scores drop by 25% over a 14-day rolling window."),
                            practice("Why is Accuracy a misleading metric for evaluating churn prediction models?", "If only 2% of users churn, a naive model that predicts nobody ever churns achieves 98% accuracy while being completely useless for retention.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "In highly imbalanced datasets like customer churn, which evaluation metric is superior to simple Accuracy?",
                        "options": ["Area Under the Precision-Recall Curve (PR-AUC) and F1-Score", "Raw count of negative predictions", "Speed of training execution in seconds", "Number of columns in the CSV"],
                        "correct": 0,
                        "explanation": "PR-AUC and F1-score evaluate how well the model identifies the minority class of interest (churners) without being deceived by the majority class."
                    }
                ]
            }
        ],
        "project": {
            "title": "SaaS Product Growth Audit & Executive Decision Strategy",
            "description": "Analyze a rich SaaS dataset: compute cohort retention triangles, evaluate CAC payback periods, run statistical A/B test evaluations, and construct a predictive churn risk scoring model.",
            "objective": "Deliver an actionable executive-level business analytics review with verified financial calculations.",
            "requirements": ["Cohort retention heatmap matrix", "LTV, CAC, and Net Retention calculations", "Z-test A/B experiment evaluation", "Executive decision memo with financial recommendations"],
            "steps": ["Extract user activity logs and group into cohort months", "Calculate monthly retention percentages and graph heatmap", "Evaluate A/B testing experiment statistical power", "Author executive recommendations with projected revenue preservation"],
            "expected_output": "A comprehensive business analytics dossier featuring cohort heatmaps, unit economic benchmarks, and a high-impact executive presentation deck.",
            "difficulty": "intermediate"
        }
    },

    # ── 4. Statistical Analysis for Data Science ───────────────────────────────
    {
        "slug": "statistical-analysis",
        "title": "Statistical Analysis for Data Science",
        "description": "Master probability distributions, hypothesis testing, ANOVA, linear and logistic regression modeling, and Bayesian inference for rigorous data science.",
        "difficulty": "intermediate",
        "duration_weeks": 8,
        "category": "data",
        "skills_gained": ["Hypothesis Testing (t-test, chi-square)", "Probability Distributions", "ANOVA & Multiple Comparisons", "Ordinary Least Squares Regression", "Logistic Classification", "Bayesian Inference"],
        "prerequisites_text": "Basic algebra and introductory Python or R programming.",
        "modules": [
            {
                "number": 1,
                "title": "Probability Distributions, Sampling & Central Limit Theorem",
                "description": "Understand discrete and continuous distributions (Normal, Binomial, Poisson), standard error, confidence intervals, and the Central Limit Theorem.",
                "hours": 6.5,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Distributions, Central Limit Theorem & Confidence Intervals",
                        "minutes": 35,
                        "content": blocks(
                            heading("Foundational Probability and Distributions"),
                            text("Statistics provides the mathematical framework for distinguishing genuine patterns from random variation. Understanding probability density functions (PDFs) and cumulative distribution functions (CDFs) is critical for interpreting machine learning algorithms and experimental findings."),
                            lst("Normal (Gaussian) Distribution: Governed by mean (mu) and variance (sigma^2). The 68-95-99.7 empirical rule.",
                                "Binomial Distribution: Models the number of successes in n independent Bernoulli trials with probability p.",
                                "Poisson Distribution: Models the count of events occurring within a fixed interval of time or space (e.g., website server requests per second).",
                                "Central Limit Theorem (CLT): Regardless of the underlying population distribution, the distribution of sample means approaches a Normal distribution as sample size N grows (typically N >= 30)."),
                            code("import numpy as np\nimport scipy.stats as stats\n\n# Verify Central Limit Theorem via simulation\npopulation = np.random.exponential(scale=2.0, size=100000)\nsample_means = [np.mean(np.random.choice(population, size=50)) for _ in range(1000)]\n\n# Calculate 95% Confidence Interval for the mean\nmean = np.mean(sample_means)\nsem = stats.sem(sample_means)\nci_lower, ci_upper = stats.t.interval(0.95, df=len(sample_means)-1, loc=mean, scale=sem)\nprint(f'Sample Mean: {mean:.3f}, 95% CI: [{ci_lower:.3f}, {ci_upper:.3f}]')", "python", "Sample Mean: 1.998, 95% CI: [1.981, 2.016]"),
                            tip("A 95% confidence interval does NOT mean there is a 95% chance the population mean lies within that specific interval. It means that if we repeated the sampling 100 times, 95 of the computed intervals would contain the true parameter."),
                            warn("Never assume normality without testing! Use Q-Q plots, Shapiro-Wilk, or Kolmogorov-Smirnov tests before applying parametric statistical techniques."),
                            example("Medical researchers rely on the Central Limit Theorem when evaluating drug trial blood pressure improvements across heterogeneous patient populations."),
                            practice("What happens to the margin of error in a confidence interval when you quadruple sample size N?", "The standard error is inversely proportional to sqrt(N). Quadrupling sample size cuts the margin of error exactly in half.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "According to the Central Limit Theorem, what happens to the distribution of sample means as sample size increases?",
                        "options": ["It converges toward a normal distribution regardless of the population distribution shape", "It becomes perfectly uniform", "It turns into an exponential distribution", "Its variance doubles with every sample"],
                        "correct": 0,
                        "explanation": "The CLT states that the sampling distribution of the mean will approach normality as sample size increases, enabling parametric inference on non-normal populations."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Hypothesis Testing: T-Tests, Chi-Square & ANOVA",
                "description": "Perform two-sample t-tests, paired tests, Chi-Square contingency tests, one-way and two-way ANOVA, and control family-wise error rates.",
                "hours": 7.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Parametric & Non-Parametric Hypothesis Testing in Python",
                        "minutes": 35,
                        "content": blocks(
                            heading("Hypothesis Testing Framework"),
                            text("Hypothesis testing quantifies whether empirical evidence is strong enough to reject a null hypothesis of no effect. Selecting the correct statistical test depends on the data type (categorical vs continuous), number of groups, and distribution assumptions."),
                            lst("Independent Two-Sample T-Test: Compares the means of two independent continuous groups (e.g., test scores of Group A vs Group B).",
                                "Paired T-Test: Compares dependent measurements from the same subjects (e.g., pre-test vs post-test).",
                                "One-Way ANOVA: Tests whether means differ across three or more groups without inflating Type I error.",
                                "Chi-Square Test of Independence: Tests association between two categorical variables (e.g., gender vs voting preference)."),
                            code("from scipy import stats\n\n# ANOVA Example: Test response latency across 3 server regions\nregion_us = [45, 52, 48, 55, 50]\nregion_eu = [58, 62, 59, 65, 61]\nregion_ap = [72, 75, 78, 70, 74]\n\nf_stat, p_val = stats.f_oneway(region_us, region_eu, region_ap)\nprint(f'ANOVA F-statistic: {f_stat:.2f}, p-value: {p_val:.6f}')\n# If p < 0.05, follow with Tukey HSD post-hoc test to locate pair differences", "python", "ANOVA F-statistic: 72.48, p-value: 0.000001 -> Significant regional latency disparity!"),
                            tip("When running multiple comparisons after ANOVA, always apply post-hoc corrections like Tukey HSD or Bonferroni to avoid false discovery inflation."),
                            warn("If your continuous data severely violates normality or has extreme outliers, switch from the t-test to the non-parametric Mann-Whitney U test."),
                            example("Pharmaceutical companies use paired t-tests to evaluate patient cholesterol levels before and after taking a statin medication."),
                            practice("When should you use a Chi-Square test instead of a T-test?", "Use Chi-Square when both independent and dependent variables are categorical (counts/frequencies), whereas T-tests require a continuous numeric dependent variable.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Why should you use ANOVA instead of running multiple independent T-tests when comparing four groups?",
                        "options": ["Running multiple t-tests compounds the family-wise error rate, drastically increasing false positive probability", "T-tests cannot be computed in Python", "ANOVA gives negative p-values", "ANOVA does not require computers"],
                        "correct": 0,
                        "explanation": "Testing 4 groups requires 6 separate t-tests; at a 5% alpha per test, the overall chance of at least one false positive increases to approximately 26%. ANOVA tests all groups simultaneously at alpha = 5%."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Linear, Multiple & Logistic Regression Modeling",
                "description": "Estimate OLS models, verify Gauss-Markov assumptions, diagnose multicollinearity (VIF), interpret odds ratios in logistic regression, and evaluate goodness-of-fit.",
                "hours": 7.5,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "OLS Regression Diagnostics & Logistic Regression Inference",
                        "minutes": 35,
                        "content": blocks(
                            heading("Linear Regression & Gauss-Markov Assumptions"),
                            text("Ordinary Least Squares (OLS) regression models the linear relationship between independent variables (X) and a continuous target (Y). Under the Gauss-Markov theorem, OLS estimators are BLUE (Best Linear Unbiased Estimators) if core assumptions hold."),
                            lst("Linearity: The relationship between X and the mean of Y is linear.",
                                "Homoscedasticity: The variance of residuals is constant across all levels of X (test with Breusch-Pagan).",
                                "No Multicollinearity: Independent variables are not highly correlated (check Variance Inflation Factor VIF < 5).",
                                "Normality of Residuals: Residuals are approximately normally distributed around zero."),
                            code("import statsmodels.api as sm\nimport statsmodels.formula.api as smf\n\n# Fit multiple linear regression model with statsmodels\nmodel = smf.ols('salary ~ experience_years + education_level + coding_score', data=df).fit()\nprint(model.summary())\n# Inspect R-squared, F-statistic, p-values (P > |t|), and 95% confidence intervals", "python", "R-squared: 0.842, Adj. R-squared: 0.838, experience_years coeff: +4520.50 (p < 0.001)"),
                            tip("Always check Adjusted R-squared rather than standard R-squared when comparing multiple models; regular R-squared will increase mechanically whenever any variable is added, even pure noise."),
                            warn("In Logistic Regression, coefficients represent the log-odds of the outcome. To make them interpretable, exponentiate the coefficient (e^beta) to compute the Odds Ratio."),
                            example("Real estate valuation algorithms use multiple regression with VIF checks to price homes based on square footage, bedroom count, school district ratings, and age."),
                            practice("What does a Variance Inflation Factor (VIF) of 15 indicate?", "A VIF > 10 indicates severe multicollinearity, meaning that independent variable is highly redundant and inflates the standard error of regression coefficients.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the consequence of severe multicollinearity among independent variables in an OLS regression model?",
                        "options": ["Standard errors of the coefficients become artificially large, making individual variables appear statistically insignificant", "The model predictions become 100% wrong", "The intercept term disappears", "The data points are deleted automatically"],
                        "correct": 0,
                        "explanation": "Multicollinearity does not bias overall predictions, but it inflates coefficient variance and standard errors, making it difficult to isolate the true effect of individual predictors."
                    }
                ]
            }
        ],
        "project": {
            "title": "Econometric & Statistical Inference Study on Global Labor Markets",
            "description": "Perform comprehensive statistical analysis on an empirical dataset: test population distributions, evaluate multi-group variance with ANOVA and Tukey HSD, and build a diagnosed OLS regression model.",
            "objective": "Demonstrate mastery of statistical testing, regression diagnostics, and academic-grade data interpretation.",
            "requirements": ["Normality and distribution goodness-of-fit testing", "One-way ANOVA with post-hoc Tukey HSD", "Multiple OLS regression model with VIF and residual diagnostics", "Formal statistical findings report"],
            "steps": ["Load dataset and evaluate distributional properties with Q-Q plots", "Execute hypothesis tests with significance thresholds", "Fit multiple regression model and inspect VIF multicollinearity", "Write conclusions summarizing effect sizes and confidence bounds"],
            "expected_output": "A documented statistical analysis report with verified p-values, regression diagnostic plots, and clear causal vs correlational boundaries.",
            "difficulty": "advanced"
        }
    },

    # ── 5. Data Visualization & Storytelling ───────────────────────────────────
    {
        "slug": "data-visualization",
        "title": "Data Visualization & Storytelling",
        "description": "Craft persuasive, publication-ready visual narratives using the Grammar of Graphics, Seaborn, Plotly interactive graphics, information hierarchy, and cognitive design principles.",
        "difficulty": "beginner",
        "duration_weeks": 6,
        "category": "data",
        "skills_gained": ["Grammar of Graphics", "Seaborn & Matplotlib", "Plotly Interactive Charts", "Color Theory & Accessibility", "Visual Hierarchy", "Executive Dashboard Storytelling"],
        "prerequisites_text": "Basic Python familiarity (lists, dictionaries, and pandas DataFrames).",
        "modules": [
            {
                "number": 1,
                "title": "Cognitive Design Principles, Gestalt Laws & Chart Selection",
                "description": "Master pre-attentive visual attributes, Gestalt principles of grouping, color accessibility (WCAG), and selecting the right chart for the analytical objective.",
                "hours": 5.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Visual Perception, Pre-Attentive Attributes & Chart Taxonomy",
                        "minutes": 30,
                        "content": blocks(
                            heading("The Science of Visual Perception"),
                            text("Data visualization is not about decorating numbers; it is about encoding data into visual signals that the human visual cortex decodes in under 200 milliseconds. Skilled visualizers leverage pre-attentive attributes—length, position, color hue, and size—to direct viewer attention without cognitive fatigue."),
                            lst("Position along a common scale: The most accurately perceived visual encoding (bar charts, scatter plots).",
                                "Length: Highly accurate for comparing relative quantities (horizontal bar charts).",
                                "Area and Angle: Poor perceptual accuracy (pie charts, radar charts, bubble charts). Avoid pie charts with >3 slices.",
                                "Color Hue vs Color Intensity: Use hue for categorical labels (blue=North, orange=South) and saturation/luminance for sequential continuous metrics."),
                            code("import matplotlib.pyplot as plt\nimport seaborn as sns\n\n# Clean, uncluttered visual encoding with Seaborn\nsns.set_theme(style='whitegrid', font='sans-serif')\nfig, ax = plt.subplots(figsize=(8, 4.5))\nsns.barplot(data=df, x='revenue', y='department', palette='Blues_r', ax=ax)\nax.set_title('Q3 Department Revenue ($M) - Engineering Leads Growth', fontsize=12, fontweight='bold')\nax.spines[['top', 'right']].set_visible(False)  # Remove chartjunk", "python", "Generates high-contrast, accessible horizontal bar chart ready for presentation"),
                            tip("Always replace generic titles like 'Sales by Region' with takeaway titles: 'Europe Outperformed Americas by 32% in Q4'."),
                            warn("Never use dual Y-axes with different scales on the same visual. Viewers naturally misinterpret crossing lines as meaningful intersection points."),
                            example("The Financial Times Visual Journalism team publishes a widely acclaimed 'Visual Vocabulary' guide mapping analytical tasks (deviation, correlation, distribution) to recommended chart types."),
                            practice("Why are horizontal bar charts preferable to vertical column charts when comparing categories with long text labels?", "Horizontal bar charts allow category names to be read naturally left-to-right without requiring tilted 45-degree or vertical 90-degree text.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "According to research on human graphical perception (Cleveland & McGill), which visual encoding is decoded with the highest accuracy?",
                        "options": ["Position along a common scale", "Area of a circle", "Color saturation", "Angle of a pie slice"],
                        "correct": 0,
                        "explanation": "Human vision decodes position along a common scale with the highest accuracy, making standard bar charts and scatter plots far more legible than pie charts or bubble charts."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Interactive Data Visualizations with Plotly & Dashboards",
                "description": "Build responsive, interactive charts with Plotly Express, customize tooltips, configure cross-filtering, and design multi-panel visual layouts.",
                "hours": 6.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Building Dynamic Web Graphics & Tooltips with Plotly",
                        "minutes": 35,
                        "content": blocks(
                            heading("Interactive Visualization with Plotly"),
                            text("While static charts (Matplotlib, Seaborn) excel in print and academic papers, web-based analytics demands interactivity: zooming, panning, interactive hover tooltips, and dynamic filtering. Plotly outputs hardware-accelerated D3.js and WebGL visualizations directly from Python."),
                            lst("Plotly Express (px): High-level concise API for rapid exploratory visualization.",
                                "Plotly Graph Objects (go): Low-level imperative control for customized composite charts.",
                                "Hover Templates: Craft informative hover tooltips showing context, exact numbers, and formatted currency/percentages."),
                            code("import plotly.express as px\n\nfig = px.scatter(\n    df,\n    x='gdp_per_capita',\n    y='life_expectancy',\n    size='population',\n    color='continent',\n    hover_name='country',\n    log_x=True,\n    size_max=60,\n    title='Global Prosperity vs Life Expectancy (2025)'\n)\nfig.update_layout(template='plotly_white', hovermode='closest')\nfig.write_html('global_health.html')", "python", "Renders interactive Hans Rosling-style gapminder scatter plot in HTML"),
                            tip("Use log-scaled axes when visualizing variables that span multiple orders of magnitude (like company valuations or population sizes)."),
                            warn("Avoid interactive clutter! Providing 15 dropdowns and sliders overwhelms users; provide 1-2 intuitive filters and clean default views."),
                            example("The New York Times interactive graphics desk creates scroll-driven Plotly and D3 visualizations that guide readers through complex elections and economic shifts."),
                            practice("What is the benefit of hovermode='x unified' in Plotly multi-line charts?", "It displays a single consolidated tooltip comparing all line values simultaneously at the user's cursor position along the x-axis.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary architectural advantage of Plotly visualizations over static Matplotlib charts?",
                        "options": ["Plotly renders interactive D3/WebGL graphics in browsers with built-in zooming, panning, and tooltips", "Plotly can only be used inside Excel", "Plotly removes the need for data analysis", "Plotly converts numbers into PDF files"],
                        "correct": 0,
                        "explanation": "Plotly compiles Python declarations into interactive JavaScript that runs in modern browsers with dynamic tooltips, zooming, and responsive layouts."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Executive Data Storytelling & Dashboard Composition",
                "description": "Structure narrative data stories using the Barbara Minto Pyramid Principle, eliminate chartjunk, and design cohesive executive dashboard layouts.",
                "hours": 5.5,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "The Pyramid Principle, Narrative Arc & Visual Hierarchy",
                        "minutes": 35,
                        "content": blocks(
                            heading("Storytelling with Data: From Charts to Decisions"),
                            text("A collection of charts is not a data story. Executives do not want to hunt through 20 graphs to find an answer. Effective data storytellers structure their delivery using the Pyramid Principle: lead with the core answer or recommendation first, followed by supporting arguments, backed by structured visual data."),
                            lst("Headline First: State the conclusion in the dashboard header rather than an ambiguous label.",
                                "Visual Hierarchy: Place primary high-priority KPIs at top-left (F-shaped reading pattern) and supporting breakdown visuals below.",
                                "Decluttering: Eliminate redundant gridlines, 3D effects, dark borders, and repetitive axis ticks.",
                                "Intentional Color: Use gray as the baseline palette and apply a single vibrant accent color (e.g., bright blue or coral) exclusively to highlight the focal data point."),
                            code("# Narrative Visual Highlighting Pattern\ncolors = ['#cbd5e1'] * len(categories)\ncolors[target_category_idx] = '#2563eb'  # Highlight key competitor in vibrant blue\n\nfig, ax = plt.subplots(figsize=(10, 5))\nsns.barplot(x=categories, y=market_shares, palette=colors, ax=ax)\nax.annotate('Our Product: +42% Market Share Gain',\n            xy=(target_category_idx, market_shares[target_category_idx]),\n            xytext=(target_category_idx, market_shares[target_category_idx] + 5),\n            arrowprops=dict(facecolor='#2563eb', shrink=0.05))", "python", "All non-essential bars muted in slate gray; critical breakthrough highlighted in blue"),
                            tip("Edward Tufte's Data-to-Ink ratio: Maximize the proportion of ink used to present actual data; eliminate decorative ink that conveys no information."),
                            warn("Never use red and green together to indicate bad and good without secondary visual indicators (like +/- symbols or icons). Color-blind users cannot distinguish red-green contrast."),
                            example("McKinsey and BCG presentation decks follow the Pyramid Principle, where every slide's action-title states the strategic conclusion proved by the chart below."),
                            practice("What is an 'Action Title' on a dashboard or slide?", "An action title summarizes the strategic insight (e.g., 'Customer Churn Spiked 14% Following Price Increase') rather than naming the chart ('Churn Rate 2025').")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What does Edward Tufte's 'Data-to-Ink Ratio' principle advocate?",
                        "options": ["Maximizing the ink devoted to displaying actual data while removing decorative, non-informative elements", "Using as much colored ink as possible to make charts look festive", "Printing all charts on paper rather than digital screens", "Always using 3D bar graphs"],
                        "correct": 0,
                        "explanation": "Tufte argues that good visualization design maximizes data ink and ruthlessly eliminates chartjunk, background patterns, and unnecessary borders that distract from analytical insight."
                    }
                ]
            }
        ],
        "project": {
            "title": "Interactive Executive Market Intelligence Storyboard",
            "description": "Design and publish a responsive, narrative data visualization dashboard using Plotly. Implement color accessibility, clear visual hierarchy, pre-attentive callouts, and executive action headlines.",
            "objective": "Transform a complex multidimensional dataset into an intuitive, persuasive visual narrative.",
            "requirements": ["Multi-visual dashboard layout using Seaborn or Plotly", "Color-blind safe palette with intentional accent highlighting", "Action-oriented takeaway headlines for every visual", "Interactive hover tooltips and drill-down support"],
            "steps": ["Select analytical dataset and identify the core narrative takeaway", "Draft visual wireframe establishing top-left to bottom-right hierarchy", "Implement charts with muted baseline colors and focal highlights", "Package into a presentation-ready HTML report"],
            "expected_output": "A polished, interactive visual intelligence dashboard with zero chartjunk and clear, decision-oriented storytelling.",
            "difficulty": "beginner"
        }
    },

    # ── 6. Big Data Analytics with Apache Spark ────────────────────────────────
    {
        "slug": "big-data-analytics",
        "title": "Big Data Analytics with Apache Spark",
        "description": "Process and analyze massive distributed datasets with Apache Spark, PySpark DataFrames, Spark SQL, lazy evaluation DAGs, cluster optimization, and caching strategies.",
        "difficulty": "advanced",
        "duration_weeks": 8,
        "category": "data",
        "skills_gained": ["Apache Spark Core", "PySpark DataFrames", "Spark SQL", "Resilient Distributed Datasets (RDDs)", "Broadcast Joins & Shuffling", "Cluster Performance Tuning"],
        "prerequisites_text": "Intermediate Python and SQL skills, with basic understanding of distributed systems.",
        "modules": [
            {
                "number": 1,
                "title": "Distributed Computing Principles & Spark Core Architecture",
                "description": "Understand driver programs, cluster managers (YARN, K8s), executor nodes, RDD lineage, and Spark's lazy evaluation execution model.",
                "hours": 6.5,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Apache Spark Cluster Architecture & Lazy Evaluation",
                        "minutes": 35,
                        "content": blocks(
                            heading("The Need for Distributed Computing"),
                            text("When datasets grow beyond the RAM of a single physical server (terabytes to petabytes), single-node tools like pandas crash with Out-Of-Memory (OOM) errors. Apache Spark solves this by distributing data and computations across a cluster of commodity worker machines in parallel."),
                            lst("Driver Node: Coordinates the application, maintains SparkSession, compiles DAG execution plans.",
                                "Cluster Manager: Allocates hardware resources (YARN, Kubernetes, Standalone).",
                                "Executor Nodes: Worker JVM processes that run tasks and store cached partition blocks.",
                                "Transformations vs Actions: Transformations (map, filter, groupBy) are lazy and build a lineage DAG; only Actions (count, collect, write) trigger cluster computation."),
                            code("from pyspark.sql import SparkSession\n\n# Initialize local PySpark session\nspark = SparkSession.builder \\\n    .appName('BigDataAnalytics') \\\n    .config('spark.executor.memory', '4g') \\\n    .getOrCreate()\n\n# Read 100M row partitioned dataset lazily\ndf = spark.read.parquet('s3://bigdata-lake/transactions/')\n# Transformation (lazy - does not compute yet):\nfiltered_df = df.filter(df.amount > 1000).groupBy('merchant_id').count()\n# Action (triggers execution plan across cluster):\nfiltered_df.show(5)", "python", "Spark catalyst optimizer generates physical plan and processes 100M rows in 18s"),
                            tip("Never call df.collect() on a massive dataset! It attempts to pull all distributed partitions into the single Driver node's RAM, causing an instant driver OOM crash."),
                            warn("Be cautious with df.toPandas() on production clusters. Only convert aggregated summary data to pandas after shrinking the dataset with filters and groupBy."),
                            example("Spotify uses Apache Spark to compute personalized Discover Weekly recommendation matrices across billions of daily song streaming events."),
                            practice("What is the difference between narrow transformations and wide transformations in Spark?", "Narrow transformations (filter, map) execute within a single partition without network transfer; wide transformations (groupBy, join) require shuffling data across worker nodes over the network.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary consequence of Spark's 'lazy evaluation' model?",
                        "options": ["Transformations are not computed immediately; Spark builds an execution DAG and optimizes the entire pipeline before running an Action", "Spark executes code slower than Python", "Spark deletes variables after 5 minutes", "Spark can only process one row per minute"],
                        "correct": 0,
                        "explanation": "Lazy evaluation allows the Catalyst Optimizer to analyze the entire dependency graph, prune unnecessary columns, and combine operations into an optimal physical execution plan."
                    }
                ]
            },
            {
                "number": 2,
                "title": "PySpark DataFrames, Spark SQL & Window Functions",
                "description": "Perform large-scale data manipulation with PySpark DataFrames, write Spark SQL queries, handle nested JSON/Array schemas, and calculate distributed window metrics.",
                "hours": 7.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "High-Performance PySpark Transformations & Window Analytics",
                        "minutes": 35,
                        "content": blocks(
                            heading("PySpark DataFrames & Catalyst Optimizer"),
                            text("While RDDs were Spark's original abstraction, modern Spark applications exclusively use DataFrames. PySpark DataFrames are statically typed, schema-aware distributed collections optimized under the hood by Spark's Catalyst Optimizer and Tungsten bytecode generation engine."),
                            lst("Spark SQL: Query DataFrames directly with ANSI SQL syntax by creating temporary views.",
                                "Window Functions: Compute running totals, rankings, and lead/lag intervals partitioned across cluster nodes without collapsing rows.",
                                "Exploding Nested Schemas: Flattening complex JSON objects and arrays into tabular rows."),
                            code("from pyspark.sql import functions as F\nfrom pyspark.sql.window import Window\n\n# Define window partition: Rank purchases per customer by amount\nwindow_spec = Window.partitionBy('customer_id').orderBy(F.col('amount').desc())\n\nranked_df = df.withColumn('rank', F.dense_rank().over(window_spec)) \\\n              .filter(F.col('rank') <= 3)\n\n# Calculate running 7-day spend using rangeBetween\ntime_window = Window.partitionBy('customer_id').orderBy(F.col('timestamp').cast('long')) \\\n                    .rangeBetween(-7 * 86400, 0)\ndf_with_moving_avg = df.withColumn('7d_running_avg', F.avg('amount').over(time_window))", "python", "Evaluates rolling 7-day distributed window metrics across 50 million customers in parallel"),
                            tip("Use F.col('name') instead of df['name'] or df.name for consistent programmatic column references in complex joins."),
                            warn("Avoid defining window functions without a partitionBy clause on massive tables! A window without partitionBy forces all cluster data into a single executor node, destroying parallelism."),
                            example("Mastercard uses PySpark window functions to calculate instantaneous cardholder transaction frequency over 1-minute and 5-minute rolling windows for real-time fraud scoring."),
                            practice("What does the PySpark explode() function do?", "It takes a column containing an array or map and unrolls each element into a separate row, replicating the surrounding row attributes.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What happens if you define a Spark Window specification with an orderBy clause but NO partitionBy clause on a 100-million row table?",
                        "options": ["All 100 million rows are routed to a single executor node, causing massive network shuffle and likely an Out-Of-Memory failure", "Spark automatically splits the data into 100 clusters", "The query runs 10 times faster", "Spark deletes the column"],
                        "correct": 0,
                        "explanation": "Without partitionBy, Spark must order the entire dataset globally, which requires moving all partitions over the network into a single executor, creating a severe bottleneck."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Spark Cluster Optimization, Shuffling & Broadcast Joins",
                "description": "Diagnose data skew, configure adaptive query execution (AQE), optimize broadcast hash joins, manage partition sizing, and debug Spark UI DAG stages.",
                "hours": 7.5,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Tuning Spark UI, Shuffle Partitions, Skew & Broadcast Joins",
                        "minutes": 35,
                        "content": blocks(
                            heading("Mastering Spark Performance and Cluster Tuning"),
                            text("A poorly tuned Spark job can take 4 hours and cost hundreds of dollars in cloud compute; with proper optimization, the exact same job can finish in 6 minutes. The two greatest enemies in distributed computing are Network Shuffling and Data Skew."),
                            lst("Broadcast Hash Join: When joining a massive table with a small dimension table (<10MB), broadcast the small table to every executor, completely eliminating expensive network shuffle.",
                                "Data Skew: When one partition key (e.g., null or a viral user) contains 90% of records, one worker node gets stuck working while all others sit idle.",
                                "Adaptive Query Execution (AQE): Enabled by default in Spark 3.0+; dynamically coalesces shuffle partitions, switches join strategies, and handles skew at runtime.",
                                "Caching (persist / cache): Keep frequently reused DataFrames in memory (MEMORY_AND_DISK_SER) rather than recomputing the DAG from scratch."),
                            code("# Force a Broadcast Hash Join in PySpark\nfrom pyspark.sql.functions import broadcast\n\n# fact_events: 500GB, dim_merchants: 15MB\noptimized_join = fact_events.join(\n    broadcast(dim_merchants),\n    fact_events.merchant_id == dim_merchants.merchant_id,\n    'inner'\n)\n# Eliminates SortMergeJoin and zero bytes transferred over shuffle network!", "python", "Spark UI shows 0 bytes shuffle read/write for the broadcast dimension join"),
                            tip("Inspect the Spark Web UI (port 4040) 'Stages' tab: look for stages where the 'Max' task duration is 100x the 'Median' task duration; this is the definitive signature of data skew."),
                            warn("Always unpersist() cached DataFrames when you are finished using them in a workflow to release JVM executor heap memory."),
                            example("Target optimizes holiday sales aggregation by salting skewed department keys with random prefixes to distribute load evenly across 500 Spark worker nodes."),
                            practice("What is 'salting' in Apache Spark?", "Salting is an optimization technique where a random integer key is appended to skewed keys to distribute them across multiple distinct partitions, preventing single-worker bottlenecks.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "When should you use a Broadcast Hash Join instead of a standard Sort-Merge Join in Apache Spark?",
                        "options": ["When joining a large table with a relatively small table that can easily fit in executor memory (<10-50MB)", "Only when both tables have more than 1 billion rows", "When you want to avoid using CPU cores", "When the data is stored in CSV format only"],
                        "correct": 0,
                        "explanation": "Broadcasting the small table sends a copy to every worker node, allowing workers to perform fast local hash joins without shuffling the multi-gigabyte large table across the network."
                    }
                ]
            }
        ],
        "project": {
            "title": "Large-Scale Telemetry Processing Engine with PySpark",
            "description": "Construct a distributed big data analytics pipeline in PySpark: process simulated multi-million row log telemetry, calculate rolling user session metrics with window functions, optimize broadcast joins, and eliminate data skew.",
            "objective": "Build a production-tuned Apache Spark data processing application with verified execution efficiency.",
            "requirements": ["PySpark script processing partitioned Parquet data", "Window functions calculating rolling session metrics", "Broadcast join implementation with dimension tables", "Performance benchmark comparing unoptimized vs optimized execution plans"],
            "steps": ["Initialize SparkSession with configured memory parameters", "Read partitioned dataset and execute filtering and window ranking", "Apply broadcast hint to dimension lookups", "Export aggregated results and analyze execution plan via explain()"],
            "expected_output": "A fully functional PySpark pipeline that processes distributed data with minimal shuffle overhead and sub-minute execution runtime.",
            "difficulty": "advanced"
        }
    }
]
