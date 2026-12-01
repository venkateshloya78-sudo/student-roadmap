"""
programming.py
Courses for Programming & Software Development track:
1. Full-Stack Python with Django & FastAPI (full-stack-python)
2. Java Enterprise & Spring Boot Development (java-development)
3. Modern C++ Systems Programming (cpp-programming)
4. REST & GraphQL API Architecture (api-development)
5. Software Testing & Automated QA (software-testing-qa)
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
    # ── 1. Full-Stack Python with Django & FastAPI ────────────────────────────
    {
        "slug": "full-stack-python",
        "title": "Full-Stack Python with Django & FastAPI",
        "description": "Build high-throughput asynchronous web APIs with FastAPI and enterprise web applications with Django ORM, PostgreSQL, Pydantic schemas, and JWT authentication.",
        "difficulty": "intermediate",
        "duration_weeks": 8,
        "category": "programming",
        "skills_gained": ["FastAPI Async Endpoints", "Django ORM & Migrations", "Pydantic V2 Validation", "PostgreSQL Integration", "JWT Authentication", "Celery Background Workers"],
        "prerequisites_text": "Python fundamentals (functions, classes, list comprehensions, exceptions).",
        "modules": [
            {
                "number": 1,
                "title": "FastAPI Quickstart, Pydantic Schemas & Async Routing",
                "description": "Build asynchronous REST endpoints with FastAPI, declare strict Pydantic models, handle path/query parameters, and auto-generate Swagger UI documentation.",
                "hours": 6.5,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Asynchronous Web Architecture & FastAPI Route Declaration",
                        "minutes": 35,
                        "content": blocks(
                            heading("Why Modern Web Python Chose Async & FastAPI"),
                            text("Traditional WSGI Python web frameworks (Django, Flask) handle one request per operating system thread. Under heavy I/O workloads (waiting for database responses or external APIs), worker threads block. FastAPI is built on ASGI (Starlette) and Pydantic, enabling non-blocking asynchronous event loops that handle tens of thousands of concurrent connections on a single worker process."),
                            lst("ASGI (Asynchronous Server Gateway Interface): Native async/await event-loop protocol for Python.",
                                "Pydantic V2: Rust-accelerated data validation and serialization library providing runtime type guarantees.",
                                "OpenAPI 3.1 & Swagger: Automatically generated interactive documentation at /docs without manual documentation writing."),
                            code("from fastapi import FastAPI, HTTPException, status\nfrom pydantic import BaseModel, EmailStr, Field\n\napp = FastAPI(title='E-Commerce API')\n\nclass UserCreate(BaseModel):\n    username: str = Field(..., min_length=3, max_length=50)\n    email: EmailStr\n    age: int = Field(..., ge=18)\n\n@app.post('/api/users', status_code=status.HTTP_201_CREATED)\nasync def create_user(payload: UserCreate):\n    # Pydantic guarantees payload is 100% valid before entering this block\n    return {'status': 'success', 'user': payload.model_dump()}", "python", "POST /api/users 201 Created with auto-validated JSON response"),
                            tip("Always use async def for database queries or HTTP calls that support awaitable async drivers (like asyncpg or httpx). For CPU-bound tasks, use standard def so FastAPI executes them in an internal threadpool."),
                            warn("Never execute blocking synchronous calls (like time.sleep() or sync requests.get()) inside an async def endpoint; it freezes the entire ASGI event loop for all concurrent users!"),
                            example("Netflix internal dispatch systems and Microsoft AI microservices leverage FastAPI for its low latency and native Pydantic typing."),
                            practice("What happens when a client sends invalid JSON types to a FastAPI endpoint?", "FastAPI automatically intercepts the request, blocks execution, and returns an HTTP 422 Unprocessable Entity with a detailed JSON error breakdown.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary architectural benefit of an ASGI framework like FastAPI over a traditional WSGI framework?",
                        "options": ["Native async/await event-loop concurrency allowing thousands of non-blocking I/O connections simultaneously", "It does not require Python", "It automatically generates React code", "It removes the database entirely"],
                        "correct": 0,
                        "explanation": "ASGI allows Python to handle concurrent I/O asynchronously on a single thread using the event loop, providing dramatic concurrency gains over blocking WSGI thread-per-request models."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Django ORM, Relational Schemas & Migrations",
                "description": "Model complex relationships (OneToMany, ManyToMany), write optimized querysets, prevent N+1 query bugs with select_related/prefetch_related, and manage schema migrations.",
                "hours": 7.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Django ORM Architecture, Query Optimization & N+1 Prevention",
                        "minutes": 35,
                        "content": blocks(
                            heading("The Power of the Django ORM"),
                            text("Django's Object-Relational Mapper (ORM) allows developers to interact with relational databases using idiomatic Python classes. While the ORM handles complex SQL generation, developers must understand its evaluation mechanics to prevent severe performance pitfalls like the notorious N+1 query problem."),
                            lst("QuerySet Laziness: QuerySets are lazy; constructing a query executes zero SQL until the data is evaluated (iterated, sliced, or evaluated in a template).",
                                "select_related(): Performs an SQL INNER JOIN for single-valued relationships (ForeignKey, OneToOne) in a single database round-trip.",
                                "prefetch_related(): Executes a separate batch query with an IN clause for multi-valued relationships (ManyToMany, Reverse ForeignKey), preventing N+1 queries.",
                                "F() and Q() Expressions: Perform atomic database-side calculations and complex OR/AND logical conditions."),
                            code("from django.db import models\nfrom django.db.models import Q, F\n\n# Efficient query: 1 SQL query instead of 1 + 500 queries!\norders = Order.objects.select_related('customer', 'shipping_address') \\\n                      .prefetch_related('items__product') \\\n                      .filter(Q(status='PENDING') | Q(priority='HIGH'))\n\n# Atomic in-database increment without race conditions:\nProduct.objects.filter(id=product_id).update(inventory_count=F('inventory_count') - 1)", "python", "Executed single optimized SQL JOIN without race conditions or N+1 degradation"),
                            tip("Use the Django Debug Toolbar or django.db.connection.queries in testing to count the exact number of database queries executed per view."),
                            warn("Never iterate over a ForeignKey in a loop without select_related! If you iterate over 1,000 orders printing order.customer.name, Django will fire 1,001 separate SQL queries!"),
                            example("Instagram runs one of the world's largest Django deployments, managing billions of user media queries with heavily tuned caching and prefetching."),
                            practice("What is the difference between select_related and prefetch_related?", "select_related uses an SQL JOIN in a single query for ForeignKey/OneToOne relations. prefetch_related executes a second batch lookup using an IN clause for ManyToMany/Reverse relations and merges results in Python.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "How do you eliminate the N+1 query problem when accessing a ForeignKey relationship in Django ORM?",
                        "options": ["Use select_related('foreign_key_field') on the QuerySet to perform an SQL JOIN", "Run 100 for-loops in Python", "Disable database indexing", "Use raw SQL without any joins"],
                        "correct": 0,
                        "explanation": "select_related performs an SQL JOIN in the primary query, loading the related model data immediately and preventing subsequent queries for each row."
                    }
                ]
            },
            {
                "number": 3,
                "title": "JWT Authentication, Redis Caching & Asynchronous Celery Tasks",
                "description": "Implement stateless JWT authentication with refresh token rotation, configure Redis caching, and dispatch background tasks with Celery.",
                "hours": 7.5,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Stateless JWT Auth, Redis In-Memory Caching & Celery Workers",
                        "minutes": 35,
                        "content": blocks(
                            heading("Production Python Microservice Architecture"),
                            text("Production Python web systems combine low-latency API handling with background task queues and distributed in-memory caching. Long-running tasks (generating PDF reports, sending transactional emails, running machine learning inferences) must be offloaded to asynchronous background workers to keep API response times under 50ms."),
                            lst("JWT Authentication: Short-lived Access Token (15 mins) for stateless authorization + long-lived Refresh Token (7 days) stored in HttpOnly cookies.",
                                "Redis Caching: Cache expensive database aggregation queries in RAM with automatic TTL (Time-To-Live) expiration.",
                                "Celery Task Queue: Distributed worker pool powered by Redis or RabbitMQ message broker for asynchronous job execution."),
                            code("from celery import Celery\nimport redis\n\ncelery_app = Celery('tasks', broker='redis://localhost:6379/0')\n\n@celery_app.task(bind=True, max_retries=3, default_retry_delay=60)\ndef generate_user_report(self, user_id):\n    try:\n        # Heavy computational / PDF generation task\n        return compile_pdf_archive(user_id)\n    except Exception as exc:\n        raise self.retry(exc=exc)", "python", "API returns HTTP 202 Accepted in 4ms while Celery generates PDF in background"),
                            tip("Always configure token rotation and blacklisting in Redis so compromised access tokens can be revoked immediately before their expiration window."),
                            warn("Never store sensitive passwords or secret keys in JWT payload claims! JWT tokens are digitally signed (tamper-proof) but NOT encrypted—anyone can base64-decode the payload."),
                            example("Stripe dispatches webhook delivery attempts and financial ledger reconciliation as asynchronous background worker tasks."),
                            practice("Why should heavy tasks never run synchronously inside an HTTP request-response cycle?", "Synchronous execution forces the client browser to wait with an open TCP socket, leading to gateway timeouts (504 Gateway Timeout) and thread exhaustion under load.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Why should long-running operations like PDF generation or bulk email sending be offloaded to Celery background workers?",
                        "options": ["To keep HTTP API responses instantaneous and prevent worker thread blocking or gateway timeouts", "Because Python cannot generate PDFs", "Because Redis deletes all files after 1 minute", "Because web browsers do not allow emails"],
                        "correct": 0,
                        "explanation": "Background task queues process time-consuming tasks asynchronously outside the request lifecycle, ensuring web API endpoints remain responsive and resilient."
                    }
                ]
            }
        ],
        "project": {
            "title": "Enterprise Microservice: E-Commerce REST API with FastAPI & Celery",
            "description": "Construct a high-performance Python web API with FastAPI: implement JWT auth, PostgreSQL database models with SQLAlchemy/Pydantic, Redis caching for hot products, and Celery asynchronous email notification dispatch.",
            "objective": "Build a production-grade asynchronous web service adhering to modern Python architecture.",
            "requirements": ["FastAPI application with structured Pydantic schemas", "PostgreSQL database models with async session management", "JWT authentication with login/refresh endpoints", "Celery background task integration with Redis"],
            "steps": ["Declare Pydantic data schemas and endpoints", "Configure async SQLAlchemy session and database tables", "Implement JWT auth dependencies with password hashing (bcrypt)", "Connect Celery worker task and verify asynchronous execution"],
            "expected_output": "A fully functional asynchronous REST API with sub-20ms response times, verified JWT security, and automated background job processing.",
            "difficulty": "advanced"
        }
    },

    # ── 2. Java Enterprise & Spring Boot Development ──────────────────────────
    {
        "slug": "java-development",
        "title": "Java Enterprise & Spring Boot Development",
        "description": "Master modern Java 21, object-oriented design patterns, Spring Boot 3 microservices, Spring Data JPA, Hibernate, Maven dependency management, and cloud-native deployment.",
        "difficulty": "intermediate",
        "duration_weeks": 9,
        "category": "programming",
        "skills_gained": ["Modern Java 21 (Records, Pattern Matching)", "Spring Boot 3 REST APIs", "Spring Data JPA & Hibernate", "Dependency Injection (IoC)", "Microservice Architecture", "JUnit 5 & Mockito"],
        "prerequisites_text": "Basic programming fundamentals in any language.",
        "modules": [
            {
                "number": 1,
                "title": "Modern Java 21 Fundamentals, OOP & Record Types",
                "description": "Explore Java 21 language features: strong static typing, encapsulation, polymorphism, Java Records, pattern matching for switch, and the Java Virtual Machine (JVM).",
                "hours": 6.5,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Java 21 Syntax, JVM Memory Model & Immutable Records",
                        "minutes": 35,
                        "content": blocks(
                            heading("The Enduring Power of Modern Java"),
                            text("Java powers over 70% of enterprise backends globally, from Fortune 500 financial institutions to cloud-scale infrastructure. Modern Java (versions 17 and 21 LTS) has evolved dramatically, shedding historical boilerplate with concise records, pattern matching, sealed classes, and virtual threads."),
                            lst("JVM Architecture: Bytecode compilation (.class), Just-In-Time (JIT) compilation, Heap and Stack memory separation.",
                                "Java Records: Compact syntax for creating immutable data carriers with automatic constructors, getters, equals(), hashCode(), and toString().",
                                "Pattern Matching: Enhanced switch expressions that eliminate unsafe type casting.",
                                "Virtual Threads (Project Loom): Lightweight JVM-managed threads enabling high-scale synchronous I/O without reactive complexity."),
                            code("// Modern Java 21: Immutable Record & Pattern Matching\npublic record Employee(Long id, String name, String department, double salary) {}\n\npublic String evaluateCompensation(Object obj) {\n    return switch (obj) {\n        case Employee e when e.salary() > 150000 -> \"Executive Tier: \" + e.name();\n        case Employee e -> \"Standard Tier: \" + e.name();\n        case null -> \"Unregistered Record\";\n        default -> \"Unknown Entity\";\n    };\n}", "java", "Compiled and executed on OpenJDK 21 with zero boilerplate getters/setters"),
                            tip("Use Java Records for all data transfer objects (DTOs) and API request/response payloads to guarantee thread-safe immutability."),
                            warn("Understand the difference between Stack and Heap memory: Primitive values and active method frames live on the thread-isolated Stack; all instantiated objects live on the Garbage-Collected Heap."),
                            example("Apache Kafka, Apache Cassandra, and the core transaction engines of Visa and Mastercard are written in enterprise Java."),
                            practice("What makes a Java Record different from a standard Java Class?", "Records are inherently final and immutable; their fields are private and final, and Java automatically generates canonical constructors, accessors, equals(), and hashCode().")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary purpose of Java Records introduced in modern Java versions?",
                        "options": ["To provide concise, immutable data carriers without boilerplate constructors, getters, and equals methods", "To replace SQL databases", "To run Python scripts inside Java", "To compile Java into HTML"],
                        "correct": 0,
                        "explanation": "Records provide a compact syntax for declaring classes whose main purpose is storing immutable data, eliminating manual getters, hashCode, and equals implementations."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Spring Boot 3, Dependency Injection & RESTful Controllers",
                "description": "Build production-grade web services with Spring Boot 3, understand the Inversion of Control (IoC) container, configure beans, and handle validation.",
                "hours": 7.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Inversion of Control (IoC), Spring Beans & REST Controllers",
                        "minutes": 35,
                        "content": blocks(
                            heading("Spring Boot 3 & Inversion of Control"),
                            text("The Spring Framework is built on Inversion of Control (IoC) and Dependency Injection (DI). Instead of objects instantiating their own dependencies using 'new Service()', the Spring ApplicationContext manages object lifecycles (Beans) and injects dependencies at runtime, decoupling application components."),
                            lst("@SpringBootApplication: Combines @Configuration, @EnableAutoConfiguration, and @ComponentScan.",
                                "@RestController: Marks a class as a web controller where return values are automatically serialized into JSON.",
                                "@Service / @Repository / @Component: Stereotype annotations that register beans in the IoC container.",
                                "Constructor Injection: The recommended best practice for dependency injection in modern Spring."),
                            code("@RestController\n@RequestMapping(\"/api/v1/accounts\")\npublic class AccountController {\n\n    private final AccountService accountService;\n\n    // Constructor Injection (no @Autowired needed in Spring 4.3+)\n    public AccountController(AccountService accountService) {\n        this.accountService = accountService;\n    }\n\n    @GetMapping(\"/{id}\")\n    public ResponseEntity<AccountResponse> getAccount(@PathVariable Long id) {\n        return accountService.findById(id)\n            .map(ResponseEntity::ok)\n            .orElse(ResponseEntity.notFound().build());\n    }\n}", "java", "Spring IoC automatically resolves and injects AccountService at startup"),
                            tip("Always prefer constructor injection over field injection (@Autowired on fields). Constructor injection makes testing with mocks straightforward and enforces immutability with 'final'."),
                            warn("Avoid circular dependencies (Bean A depends on Bean B, which depends on Bean A). Spring Boot 2.6+ disables circular references by default to prevent startup deadlocks."),
                            example("PayPal and Goldman Sachs build customer banking APIs on Spring Boot microservices due to its enterprise security ecosystem and robust transaction management."),
                            practice("What does the Spring @RestController annotation combine?", "It combines @Controller and @ResponseBody, ensuring every endpoint returns serialized JSON directly in the HTTP response body.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Why is Constructor Injection preferred over Field Injection (@Autowired on private fields) in Spring Boot?",
                        "options": ["It allows dependencies to be final and immutable, prevents NullPointerExceptions, and makes unit testing with mocks simple", "It makes Java run faster than C++", "It requires zero lines of code", "It is the only way Spring can start"],
                        "correct": 0,
                        "explanation": "Constructor injection ensures that objects cannot be created in an uninitialized state, permits immutable 'final' references, and allows clean unit testing without starting the full Spring container."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Spring Data JPA, Hibernate ORM & Microservice Architecture",
                "description": "Persist data with Spring Data JPA repositories, manage database transactions with @Transactional, configure connection pools (HikariCP), and design microservice communication.",
                "hours": 7.5,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "JPA Repository Abstraction, Transactions & Microservices",
                        "minutes": 35,
                        "content": blocks(
                            heading("Enterprise Persistence with Spring Data JPA"),
                            text("Spring Data JPA dramatically reduces database boilerplate code. By extending JpaRepository, developers get full CRUD operations, pagination, sorting, and dynamic query generation based on method names (like findByEmailIgnoreCase) without writing a single line of SQL or JDBC code."),
                            lst("HikariCP: The fastest, lightweight enterprise JDBC connection pool, included by default in Spring Boot.",
                                "@Transactional: Enforces atomic commit/rollback boundaries across database operations.",
                                "Derived Query Methods: Method names like findByStatusAndCreatedDateAfter are compiled into optimized SQL queries automatically.",
                                "Microservice Communication: Using Spring Cloud OpenFeign or WebClient for declarative inter-service HTTP communication."),
                            code("public interface OrderRepository extends JpaRepository<Order, Long> {\n    List<Order> findByCustomerIdAndStatus(Long customerId, OrderStatus status);\n    \n    @Query(\"SELECT o FROM Order o JOIN FETCH o.items WHERE o.totalAmount > :threshold\")\n    List<Order> findHighValueOrders(@Param(\"threshold\") BigDecimal threshold);\n}\n\n@Service\n@Transactional(readOnly = true)\npublic class OrderService {\n    // Read-only transaction optimizes Hibernate dirty-checking overhead\n}", "java", "Spring Data generates all SQL queries automatically with connection pooling"),
                            tip("Use @Transactional(readOnly = true) on read-only service methods. It signals Hibernate to disable entity snapshot creation and dirty checking, boosting query throughput."),
                            warn("Never catch and swallow exceptions inside a @Transactional method without re-throwing! If an exception is caught and hidden, Spring will not trigger a database rollback."),
                            example("Target processes thousands of checkout carts per second across microservices orchestrated with Spring Boot, Kafka, and PostgreSQL."),
                            practice("What does JOIN FETCH do in a JPQL query?", "JOIN FETCH eagerly loads the related entity in the initial SQL query, solving the N+1 select problem in Hibernate.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary advantage of extending JpaRepository in Spring Data JPA?",
                        "options": ["It automatically provides complete CRUD methods, pagination, sorting, and derived query generation without writing implementation code", "It replaces the Java virtual machine", "It converts SQL tables into HTML websites", "It prevents computers from shutting down"],
                        "correct": 0,
                        "explanation": "JpaRepository generates all standard database interaction methods dynamically at runtime, allowing developers to focus on business logic rather than JDBC boilerplate."
                    }
                ]
            }
        ],
        "project": {
            "title": "Enterprise Banking & Account Management Microservice",
            "description": "Construct a production-ready Java 21 Spring Boot 3 microservice: implement RESTful controllers, Spring Data JPA repositories with PostgreSQL, input validation, custom global exception handling, and comprehensive JUnit 5/Mockito test suites.",
            "objective": "Build a scalable, robust enterprise Java backend service adhering to Spring design patterns.",
            "requirements": ["Java 21 Spring Boot 3 project with Maven", "Spring Data JPA entities with HikariCP connection pooling", "Global Exception Handler (@ControllerAdvice)", "Unit and integration tests with Mockito and Testcontainers"],
            "steps": ["Initialize Spring Boot project with required dependencies", "Create domain entities and JpaRepository interfaces", "Implement service layer with @Transactional business boundaries", "Write unit tests verifying edge cases and validation rules"],
            "expected_output": "A fully functional enterprise Java microservice with sub-30ms response times, automated API docs, and 85%+ test coverage.",
            "difficulty": "advanced"
        }
    },

    # ── 3. Modern C++ Systems Programming ─────────────────────────────────────
    {
        "slug": "cpp-programming",
        "title": "Modern C++ Systems Programming",
        "description": "Master Modern C++ (C++20), direct memory management, RAII, pointers, smart pointers, the Standard Template Library (STL), move semantics, and multithreading.",
        "difficulty": "advanced",
        "duration_weeks": 9,
        "category": "programming",
        "skills_gained": ["Modern C++ (C++20)", "RAII & Smart Pointers", "Move Semantics & Rvalues", "STL Containers & Algorithms", "Multithreading & Concurrency", "Low-Latency Systems Design"],
        "prerequisites_text": "Familiarity with foundational programming logic and computer architecture concepts.",
        "modules": [
            {
                "number": 1,
                "title": "C++ Memory Architecture, Pointers, References & RAII",
                "description": "Understand stack vs heap memory allocation, raw pointers, reference semantics, and Resource Acquisition Is Initialization (RAII).",
                "hours": 7.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Memory Layout, Pointers & The RAII Paradigm",
                        "minutes": 35,
                        "content": blocks(
                            heading("Why C++ Dominates High-Performance Systems"),
                            text("Languages like Java and Python manage memory through an automatic Garbage Collector (GC) that periodically pauses program execution. In high-frequency trading, operating systems, game engines, and database kernels, unpredictable GC pauses are unacceptable. C++ provides direct, deterministic control over hardware memory with zero runtime overhead ('zero-cost abstractions')."),
                            lst("Stack Memory: Ultra-fast allocation managed by the CPU stack pointer. Scoped variables are freed automatically when leaving scope.",
                                "Heap Memory: Dynamic allocation via new/delete or malloc/free. Requires explicit lifetime management.",
                                "Pointers vs References: Pointers store memory addresses and can be null or reassigned; references are immutable aliases to existing objects.",
                                "RAII (Resource Acquisition Is Initialization): Binding resource lifecycles (memory, file handles, sockets, mutexes) to the lifespan of stack objects. When a stack object exits scope, its destructor runs deterministically, freeing the resource."),
                            code("#include <iostream>\n#include <fstream>\n#include <string>\n\nclass FileLogger {\n    std::ofstream file;\npublic:\n    FileLogger(const std::string& path) : file(path) { std::cout << \"Resource Acquired\\n\"; }\n    ~FileLogger() { file.close(); std::cout << \"Resource Released\\n\"; } // RAII guarantee!\n    void log(const std::string& msg) { file << msg << std::endl; }\n};\n\nvoid processLogs() {\n    FileLogger logger(\"audit.log\");\n    logger.log(\"Transaction 101 executed\");\n    // Even if an exception is thrown, logger destructor is GUARANTEED to execute!\n}", "cpp", "Resource Acquired -> Log written -> Resource Released deterministically"),
                            tip("Embrace RAII for every resource. Never write naked 'new' and 'delete' in modern C++; rely on stack wrappers and smart pointers to eliminate memory leaks completely."),
                            warn("Beware of dangling pointers! Accessing a memory address that has already been deallocated leads to Undefined Behavior (UB), silent data corruption, or catastrophic security vulnerabilities."),
                            example("Game engines like Unreal Engine and operating systems like Linux, Windows, and macOS kernels are built upon low-level C and C++ memory management."),
                            practice("What is Undefined Behavior (UB) in C++?", "Undefined Behavior means the C++ standard places no constraints on what the program does; it may crash, output corrupted data, or appear to work temporarily until an optimization changes compilation.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the core principle of RAII (Resource Acquisition Is Initialization) in C++?",
                        "options": ["Resources are acquired in a constructor and deterministically released in the destructor when the object goes out of scope", "Memory is managed by an automatic Python garbage collector", "All variables must be written in capital letters", "Resources are only allocated at computer boot time"],
                        "correct": 0,
                        "explanation": "RAII ties resource lifespans to the scope of stack-allocated objects, guaranteeing cleanup upon scope exit (even during exceptions) without manual delete calls."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Smart Pointers, Move Semantics & STL Mastery",
                "description": "Eliminate memory leaks with std::unique_ptr and std::shared_ptr, understand rvalues, move semantics (std::move), and leverage STL containers and algorithms.",
                "hours": 7.5,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Smart Pointers (unique_ptr, shared_ptr) & Move Semantics",
                        "minutes": 35,
                        "content": blocks(
                            heading("Modern Memory Ownership & Zero-Copy Move Semantics"),
                            text("Modern C++ (C++11 through C++20) introduced smart pointers and move semantics, transforming C++ into a safer and faster language. Instead of deep-copying massive buffers of memory, move semantics transfers ownership of internal data pointers in O(1) time."),
                            lst("std::unique_ptr: Exclusive, non-copyable ownership of a heap resource with zero memory overhead.",
                                "std::shared_ptr: Shared ownership using atomic reference counting; frees resource when the last owner is destroyed.",
                                "std::weak_ptr: Non-owning observer that breaks circular references between shared pointers.",
                                "Move Semantics (std::move): Casts an lvalue to an rvalue reference (Type&&), allowing internal memory pointers to be pilfered rather than re-allocated."),
                            code("#include <memory>\n#include <vector>\n#include <iostream>\n\nclass Buffer {\n    int* data;\n    size_t size;\npublic:\n    Buffer(size_t s) : size(s), data(new int[s]) {}\n    ~Buffer() { delete[] data; }\n    // Move Constructor: Steal pointer in O(1) time!\n    Buffer(Buffer&& other) noexcept : data(other.data), size(other.size) {\n        other.data = nullptr;\n        other.size = 0;\n    }\n};\n\nint main() {\n    auto ptr = std::make_unique<Buffer>(1000000); // 4MB allocated\n    // Ownership can be moved but never copied:\n    auto newOwner = std::move(ptr); // ptr is now nullptr, newOwner holds the buffer\n}", "cpp", "Transferred 4MB buffer in 2 nanoseconds via move constructor without heap re-allocation"),
                            tip("Always use std::make_unique<T>() and std::make_shared<T>() instead of calling new directly. make_shared allocates the control block and object in a single contiguous memory block."),
                            warn("Be cautious with std::shared_ptr circular references (Object A holds shared_ptr to B, and B holds shared_ptr to A). The reference count will never reach zero, causing a permanent memory leak! Break cycles with std::weak_ptr."),
                            example("Chromium and the V8 JavaScript engine use modern C++ smart pointers and move semantics to execute high-speed browser rendering without memory leaks."),
                            practice("What is an rvalue reference (Type&&)?", "An rvalue reference binds to temporary objects that are about to be destroyed, enabling constructors to steal their internal resources rather than copying them.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Why is std::unique_ptr considered a 'zero-cost abstraction' in C++?",
                        "options": ["It has the exact same size and runtime performance as a raw pointer, with zero CPU or memory overhead", "It costs zero dollars to download", "It runs only on free operating systems", "It disables compiler warnings"],
                        "correct": 0,
                        "explanation": "std::unique_ptr compiles down to the exact machine instructions of a raw pointer, delivering strict ownership safety with zero runtime speed penalty."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Concurrency, Lock-Free Atomics & Low-Latency Design",
                "description": "Construct high-performance multithreaded systems with std::thread, mutexes, condition variables, std::atomic, lock-free queues, and cache-friendly data layouts.",
                "hours": 8.0,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Multithreading, Atomics, Memory Barriers & Lock-Free Data Structures",
                        "minutes": 35,
                        "content": blocks(
                            heading("High-Performance Concurrency in C++"),
                            text("In low-latency systems (matching engines, audio processing, physics engines), operating system mutexes are too slow because acquiring a lock requires context-switching into the OS kernel. Modern C++ provides atomic operations and memory models to build lock-free data structures executed directly by CPU hardware instructions."),
                            lst("std::mutex & std::lock_guard: RAII-based mutual exclusion for protecting shared critical sections.",
                                "std::atomic<T>: Lock-free atomic read-modify-write operations executed via CPU bus lock instructions (CMPXCHG).",
                                "Memory Order: Memory barriers (memory_order_relaxed, acquire, release, seq_cst) controlling CPU instruction reordering.",
                                "False Sharing: When two threads on different cores update independent variables residing on the same 64-byte L1 cache line, causing cache thrashing."),
                            code("#include <thread>\n#include <atomic>\n#include <vector>\n\nstd::atomic<int> counter{0};\n\nvoid increment() {\n    for (int i = 0; i < 100000; ++i) {\n        // Atomic fetch_add executes hardware bus instruction without mutex locks\n        counter.fetch_add(1, std::memory_order_relaxed);\n    }\n}\n\nint main() {\n    std::vector<std::thread> threads;\n    for (int i = 0; i < 8; ++i) threads.emplace_back(increment);\n    for (auto& t : threads) t.join();\n    std::cout << \"Final Counter: \" << counter.load() << std::endl; // Exactly 800,000\n}", "cpp", "Processed 800,000 parallel atomic operations across 8 cores in 4.2ms without mutex contention"),
                            tip("Align performance-critical variables to 64 bytes using alignas(hardware_destructive_interference_size) to prevent false sharing across CPU cores."),
                            warn("Never access a shared non-atomic variable from multiple threads where at least one thread writes, without synchronization! This constitutes a Data Race, which causes Undefined Behavior in C++."),
                            example("High-frequency trading firms (Jane Street, Citadel) write electronic matching engines in modern C++ utilizing lock-free circular ring buffers to achieve sub-microsecond tick-to-trade latency."),
                            practice("What is False Sharing in multithreaded programming?", "False Sharing occurs when threads on different CPU cores modify distinct variables that happen to reside on the same CPU cache line (typically 64 bytes), forcing repeated cache invalidations.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary performance benefit of using std::atomic operations over standard std::mutex locks?",
                        "options": ["Atomics execute directly on CPU hardware registers without causing OS kernel context switches or thread descheduling", "Atomics increase memory consumption", "Atomics allow only one thread to ever exist", "Atomics require an active internet connection"],
                        "correct": 0,
                        "explanation": "Atomic operations map directly to single CPU instructions (like compare-and-swap), avoiding heavy operating system kernel transitions and lock-wait queues."
                    }
                ]
            }
        ],
        "project": {
            "title": "High-Throughput Lock-Free Concurrent Ring Buffer in C++20",
            "description": "Design and build a thread-safe, lock-free Single-Producer Single-Consumer (SPSC) circular queue in Modern C++20: implement atomic head/tail pointers, cache line padding, move semantics, and automated benchmarking suites.",
            "objective": "Demonstrate low-latency systems engineering mastery using modern C++ memory models and concurrency primitives.",
            "requirements": ["Modern C++20 implementation with RAII and smart pointers", "Lock-free atomic synchronization with memory_order_acquire/release", "Cache-aligned data structures to prevent false sharing", "High-concurrency stress test and latency benchmark"],
            "steps": ["Declare circular ring buffer with alignas(64) atomic indices", "Implement push and pop methods using atomic compare-exchange", "Write benchmark measuring millions of messages per second across threads", "Compile with Clang/GCC with -O3 optimizations and ThreadSanitizer checks"],
            "expected_output": "A production-grade, zero-allocation lock-free queue capable of throughput exceeding 25 million messages/second with zero race conditions.",
            "difficulty": "advanced"
        }
    },

    # ── 4. REST & GraphQL API Architecture ────────────────────────────────────
    {
        "slug": "api-development",
        "title": "REST & GraphQL API Architecture",
        "description": "Design, build, secure, and scale production web APIs using RESTful standards, OpenAPI 3.0, GraphQL schemas, rate limiting, and OAuth2 security.",
        "difficulty": "intermediate",
        "duration_weeks": 7,
        "category": "programming",
        "skills_gained": ["RESTful Resource Design", "OpenAPI & Swagger Specs", "GraphQL Schemas & Resolvers", "OAuth2 & API Key Security", "Rate Limiting & Throttling", "API Versioning & Deprecation"],
        "prerequisites_text": "Familiarity with web protocols (HTTP, status codes, JSON).",
        "modules": [
            {
                "number": 1,
                "title": "REST Principles, HTTP Semantics & OpenAPI Specs",
                "description": "Master REST constraints, resource naming, correct HTTP status codes (201, 204, 400, 401, 403, 409, 422), idempotency, and OpenAPI 3.0 contract-first design.",
                "hours": 6.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "RESTful Principles, Idempotent Methods & OpenAPI Specifications",
                        "minutes": 35,
                        "content": blocks(
                            heading("The Architectural Style of REST"),
                            text("Representational State Transfer (REST) is an architectural style designed around stateless client-server communication and standard HTTP verbs. High-quality APIs are predictable, self-describing, and adhere to strict HTTP semantics rather than abusing generic 200 OK responses."),
                            lst("Resource-Oriented Naming: Use plural nouns (/api/v1/orders, /api/v1/users/42/invoices) rather than verb actions (/getUser, /createOrder).",
                                "Safe vs Idempotent: GET and HEAD are Safe (read-only). PUT and DELETE are Idempotent (executing them multiple times produces the exact same server state). POST is neither safe nor idempotent.",
                                "Status Codes: 201 Created for new resources, 204 No Content for successful deletions, 400 Bad Request for client malformed JSON, 401 Unauthorized for missing auth, 403 Forbidden for insufficient permissions, 409 Conflict for duplicate uniqueness violations.",
                                "OpenAPI / Swagger: Machine-readable specifications (JSON/YAML) driving client SDK generation, automated mocking, and contract testing."),
                            code("# OpenAPI 3.0 YAML Contract Definition\npaths:\n  /api/v1/products:\n    get:\n      summary: List filtered products\n      parameters:\n        - name: category\n          in: query\n          schema: { type: string }\n      responses:\n        '200':\n          description: Success\n          content:\n            application/json:\n              schema:\n                type: array\n                items: { $ref: '#/components/schemas/Product' }", "yaml", "Contract drives automatic Swagger UI documentation and frontend TypeScript type generation"),
                            tip("Never return sensitive stack traces or raw database error messages in API error bodies. Return structured RFC 7807 Problem Details objects ({type, title, status, detail, instance})."),
                            warn("Do not return HTTP 200 OK when an error occurs! Returning HTTP 200 with {'status': 'error', 'code': 500} breaks API gateways, monitoring tools, and automated retry proxies."),
                            example("Stripe and GitHub APIs are world-renowned examples of strict, developer-friendly RESTful API design."),
                            practice("Why is HTTP PUT considered idempotent while HTTP POST is not?", "PUT replaces the resource at a specific URI completely; executing PUT /items/1 with the same body 10 times results in the same single item. POST appends a new resource; executing POST /items 10 times creates 10 distinct records.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which HTTP status code should be returned when a resource is successfully deleted from the server?",
                        "options": ["204 No Content", "201 Created", "301 Moved Permanently", "500 Internal Error"],
                        "correct": 0,
                        "explanation": "HTTP 204 No Content indicates that the action was successfully performed and the response body is intentionally empty."
                    }
                ]
            },
            {
                "number": 2,
                "title": "GraphQL Architecture: Schemas, Queries & Resolvers",
                "description": "Construct GraphQL APIs, define Schema Definition Language (SDL) types, write queries, mutations, subscriptions, and solve the N+1 problem with DataLoader.",
                "hours": 7.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "GraphQL Schemas, Typed Resolvers & DataLoader Batching",
                        "minutes": 35,
                        "content": blocks(
                            heading("Why GraphQL? Solving Over-Fetching and Under-Fetching"),
                            text("In REST, mobile clients often suffer from over-fetching (receiving 50 fields when only username is needed) or under-fetching (making 5 separate round-trips to /users, /posts, /comments). GraphQL provides a single endpoint where clients request the exact fields they need in a single query."),
                            lst("Schema Definition Language (SDL): Strongly typed contracts defining Types, Queries, Mutations, and Subscriptions.",
                                "Resolvers: Functions that fetch the data for a specific field in the schema.",
                                "The N+1 Problem in GraphQL: When resolving child fields in a list causes separate database queries for every parent item.",
                                "DataLoader: Batches and caches database lookups during a single tick of the event loop, turning N queries into 1 batch lookup."),
                            code("# GraphQL Schema Definition Language (SDL)\ntype User {\n  id: ID!\n  name: String!\n  email: String!\n  posts(limit: Int): [Post!]!\n}\n\ntype Query {\n  user(id: ID!): User\n}\n\n# Client Request (Zero Over-fetching):\nquery GetUserProfile {\n  user(id: \"101\") {\n    name\n    posts(limit: 3) {\n      title\n    }\n  }\n}", "graphql", "Single round-trip retrieves user name and 3 post titles without extra payload bytes"),
                            tip("Always implement query complexity analysis and depth limiting on public GraphQL endpoints to prevent malicious denial-of-service queries like deeply nested loops."),
                            warn("Never expose a GraphQL endpoint without DataLoader or similar batching logic! Resolving relations without batching will trigger dozens of redundant database queries per client request."),
                            example("Shopify and GitHub redesigned their developer platform APIs around GraphQL to support complex, customizable e-commerce and repository queries."),
                            practice("What is the primary role of Facebook DataLoader in a GraphQL server?", "DataLoader batches individual field lookups from resolvers into a single database query with an IN clause and memoizes results to eliminate the N+1 query problem.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What common web API issue does GraphQL's field-level querying primarily solve?",
                        "options": ["Over-fetching (returning unnecessary fields) and under-fetching (requiring multiple round-trip requests)", "Slow computer boot times", "Need for database backups", "Writing HTML syntax"],
                        "correct": 0,
                        "explanation": "GraphQL allows clients to specify exactly which fields they need, eliminating wasted network bandwidth from over-fetching and consolidating multiple REST round-trips into a single query."
                    }
                ]
            },
            {
                "number": 3,
                "title": "API Gateway, Rate Limiting, OAuth2 & Versioning",
                "description": "Protect APIs with token bucket rate limiting, OAuth2 scopes, API keys, CORS policies, reverse proxies, and backward-compatible versioning.",
                "hours": 7.0,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Rate Limiting Algorithms, OAuth2 Security & Versioning Strategies",
                        "minutes": 35,
                        "content": blocks(
                            heading("Securing and Scaling Enterprise Web APIs"),
                            text("Building an API is only half the battle; protecting it from abuse, credential stuffing, and sudden traffic spikes is critical. Production APIs implement centralized API Gateways to manage authentication, rate limiting, and observability."),
                            lst("Token Bucket & Leaky Bucket Algorithms: Smooth traffic bursts while enforcing strict requests-per-minute quotas.",
                                "HTTP 429 Too Many Requests: Standard response including Retry-After and X-RateLimit headers.",
                                "OAuth2 Scopes: Granular authorization grants (read:profile, write:orders) preventing compromised tokens from exceeding privileges.",
                                "API Versioning: URI path versioning (/v1/, /v2/) vs header versioning (Accept: application/vnd.company.v1+json)."),
                            code("from fastapi import FastAPI, Request, HTTPException\nimport redis\n\nr = redis.Redis(host='localhost', port=6379, db=0)\n\nasync def rate_limiter(request: Request):\n    client_ip = request.client.host\n    key = f'ratelimit:{client_ip}'\n    current_requests = r.incr(key)\n    if current_requests == 1:\n        r.expire(key, 60)  # 60-second window\n    if current_requests > 100:  # Max 100 req/min\n        raise HTTPException(status_code=429, detail='Too Many Requests. Retry in 60s.')", "python", "Enforces strict distributed 100 req/min rate limit across all gateway instances via Redis"),
                            tip("Always include standard rate limit headers in every response: X-RateLimit-Limit, X-RateLimit-Remaining, and X-RateLimit-Reset."),
                            warn("Never break backward compatibility on a live API version! Adding an optional field is acceptable; renaming fields, changing data types, or making optional parameters mandatory requires a new API major version."),
                            example("Twitter/X and OpenAI APIs enforce tiered rate limits (e.g., 500 RPM for tier 1, 5,000 RPM for tier 2) backed by Redis token bucket clusters."),
                            practice("What is the difference between URI versioning and Header versioning in APIs?", "URI versioning includes the version in the URL path (/v1/users), making it visible and cacheable. Header versioning passes the version in the Accept or custom HTTP header, keeping URLs clean and resource-oriented.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which HTTP status code must an API return when a client exceeds their allocated request quota?",
                        "options": ["429 Too Many Requests", "401 Unauthorized", "503 Service Unavailable", "404 Not Found"],
                        "correct": 0,
                        "explanation": "HTTP 429 Too Many Requests is the standard response for rate-limiting, often accompanied by a Retry-After header indicating when the client may retry."
                    }
                ]
            }
        ],
        "project": {
            "title": "Secure Enterprise API Gateway & Hybrid REST/GraphQL Service",
            "description": "Design and build a unified web API service: author an OpenAPI 3.0 specification, implement REST endpoints with Redis token-bucket rate limiting, add a GraphQL schema with DataLoader N+1 batching, and configure OAuth2 authentication.",
            "objective": "Build a production-ready web API architecture adhering to enterprise security and contract standards.",
            "requirements": ["OpenAPI 3.0 YAML contract specification", "FastAPI or Express REST implementation with rate limiting", "GraphQL endpoint with DataLoader batching", "Custom error handling with RFC 7807 problem details"],
            "steps": ["Draft OpenAPI contract and review REST resource design", "Implement controllers with strict HTTP status code responses", "Configure Redis rate limiting middleware with 429 handling", "Deploy GraphQL schema with DataLoader resolvers and test queries"],
            "expected_output": "A fully functional hybrid REST and GraphQL web service with sub-millisecond rate-limiting and comprehensive interactive documentation.",
            "difficulty": "intermediate"
        }
    },

    # ── 5. Software Testing & Automated QA ─────────────────────────────────────
    {
        "slug": "software-testing-qa",
        "title": "Software Testing & Automated QA",
        "description": "Master the testing pyramid: unit testing with PyTest and Jest, mocking, integration testing, end-to-end (E2E) testing with Cypress, Test-Driven Development (TDD), and CI test automation.",
        "difficulty": "intermediate",
        "duration_weeks": 7,
        "category": "programming",
        "skills_gained": ["Test-Driven Development (TDD)", "PyTest & Jest Frameworks", "Mocking & Test Fixtures", "Integration & Contract Testing", "End-to-End Testing with Cypress", "CI/CD Automated Quality Gates"],
        "prerequisites_text": "Basic Python or JavaScript programming skills.",
        "modules": [
            {
                "number": 1,
                "title": "The Testing Pyramid, Unit Testing with PyTest & TDD",
                "description": "Understand the Testing Pyramid, write isolated unit tests with PyTest, parameterize test cases, and practice Test-Driven Development (Red-Green-Refactor).",
                "hours": 6.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "The Testing Pyramid, PyTest Assertions & TDD Workflow",
                        "minutes": 35,
                        "content": blocks(
                            heading("The Economics of Software Quality"),
                            text("Bugs caught in production cost up to 100 times more to fix than bugs caught during development. Automated testing provides the safety net that allows software engineering teams to ship updates to production dozens of times a day with confidence."),
                            lst("The Testing Pyramid: Many fast, cheap Unit Tests at the base; a moderate layer of Integration Tests in the middle; a small number of slow, expensive End-to-End (E2E) UI Tests at the peak.",
                                "Unit Testing: Tests a single function or class in complete isolation from external dependencies (databases, networks).",
                                "Test-Driven Development (TDD): Write a failing test first (Red), write the minimal code to make it pass (Green), clean up the architecture (Refactor).",
                                "PyTest Parametrization: Run a single test logic across multiple input-output permutations cleanly."),
                            code("import pytest\n\ndef calculate_discount(price: float, discount_pct: float) -> float:\n    if not (0 <= discount_pct <= 100):\n        raise ValueError('Discount must be between 0 and 100')\n    return round(price * (1 - discount_pct / 100), 2)\n\n# PyTest Parameterized Test Suite\n@pytest.mark.parametrize('price, discount, expected', [\n    (100.0, 20.0, 80.0),\n    (50.0, 0.0, 50.0),\n    (200.0, 100.0, 0.0),\n    (99.99, 15.0, 84.99)\n])\ndef test_calculate_discount(price, discount, expected):\n    assert calculate_discount(price, discount) == expected\n\ndef test_invalid_discount_raises_error():\n    with pytest.raises(ValueError):\n        calculate_discount(100.0, 110.0)", "python", "================ 5 passed in 0.03s ================"),
                            tip("Follow the AAA Pattern in every test: Arrange (prepare data/mocks), Act (call the function), Assert (verify expected outcome)."),
                            warn("Never write tests that test implementation details (like private variable names). Test public behavior and observable outputs so refactoring internal code doesn't break your test suite!"),
                            example("Google requires code changes to include unit tests that pass with high code coverage before pull requests can be merged into their monorepo."),
                            practice("What are the three phases of the Test-Driven Development (TDD) cycle?", "Red (write a test that fails because the feature doesn't exist yet), Green (write the simplest code to pass the test), Refactor (improve code quality while keeping tests green).")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "According to the Testing Pyramid, which type of tests should form the largest foundation of an automated test suite?",
                        "options": ["Fast, isolated Unit Tests", "Manual exploratory tests", "Slow End-to-End UI browser tests", "Performance load tests"],
                        "correct": 0,
                        "explanation": "Unit tests run in milliseconds, cost very little to maintain, and isolate errors precisely, making them the largest tier of the testing pyramid."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Mocking, Fixtures, Stubs & Integration Testing",
                "description": "Isolate external dependencies using unittest.mock, write reusable PyTest fixtures, test database queries, and verify external HTTP integrations.",
                "hours": 6.5,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Dependency Isolation with Mocks, Spies & PyTest Fixtures",
                        "minutes": 35,
                        "content": blocks(
                            heading("Testing in Isolation: Mocks, Stubs and Fakes"),
                            text("Real production code calls third-party APIs (Stripe, Twilio, SendGrid) and queries databases. Tests cannot send real credit card charges or depend on live networks. Test doubles simulate external systems, allowing developers to test edge cases (timeouts, 500 errors, network drops) deterministically."),
                            lst("Dummy / Stub: Provides canned answers to calls made during the test.",
                                "Mock: An object with expectations on method calls (e.g., verifying send_email was called exactly once with specific arguments).",
                                "PyTest Fixture: Reusable setup and teardown helper (e.g., initializing a test database session and cleaning up afterward).",
                                "Integration Testing: Verifies that multiple modules (e.g., API router + database + authentication) work correctly together."),
                            code("import pytest\nfrom unittest.mock import Mock, patch\n\n@pytest.fixture\ndef mock_payment_gateway():\n    gateway = Mock()\n    gateway.charge.return_value = {'status': 'success', 'transaction_id': 'tx_123'}\n    return gateway\n\ndef test_process_checkout(mock_payment_gateway):\n    order = {'id': 101, 'amount': 99.0}\n    result = process_order(order, payment_gateway=mock_payment_gateway)\n    \n    # Assert business outcome and verify mock was called\n    assert result['order_status'] == 'PAID'\n    mock_payment_gateway.charge.assert_called_once_with(amount=99.0, order_id=101)", "python", "Test verified payment orchestration in 8ms without calling live banking networks"),
                            tip("Use monkeypatch in PyTest to safely mock environment variables (like API keys and DB URLs) during test execution."),
                            warn("Do not over-mock! If you mock every single object in an integration test, you are testing your mocks rather than your real code."),
                            example("Fintech payment gateways test payment retry logic by configuring mocks to return HTTP 504 Gateway Timeout on attempts 1 and 2, and HTTP 200 on attempt 3."),
                            practice("What is the difference between a Mock and a Stub?", "A Stub provides predetermined canned responses to inquiries. A Mock also records and verifies interactions, asserting which methods were called, in what order, and with what arguments.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary benefit of using PyTest fixtures with a yield statement?",
                        "options": ["They provide clean setup code before the yield and guaranteed teardown cleanup code after the yield", "They make Python code execute twice as fast", "They encrypt passwords in memory", "They convert Python tests into Java"],
                        "correct": 0,
                        "explanation": "PyTest fixtures with yield execute the setup code before the test runs, pause during test execution, and run teardown cleanup logic (like closing database connections) afterward."
                    }
                ]
            },
            {
                "number": 3,
                "title": "End-to-End (E2E) Testing with Cypress & CI Quality Gates",
                "description": "Automate full browser user journeys with Cypress/Playwright, test UI interactions, configure test coverage thresholds, and enforce CI/CD automated quality gates.",
                "hours": 7.0,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "End-to-End Browser Automation with Cypress & CI Pipelines",
                        "minutes": 35,
                        "content": blocks(
                            heading("End-to-End Verification of Real User Journeys"),
                            text("While unit and integration tests verify backend logic, End-to-End (E2E) tests simulate a real human interacting with a web browser: clicking buttons, filling forms, waiting for animations, and verifying visual UI state. Modern tools like Cypress and Playwright provide stable browser automation with automatic waiting."),
                            lst("Cypress / Playwright: Executes real user scenarios inside headless Chromium, Firefox, and WebKit browsers.",
                                "Data-TestID Selectors: Use dedicated test attributes (<button data-testid='submit-btn'>) rather than fragile CSS classes that change with styling updates.",
                                "Code Coverage: Percentage of source code lines executed during testing (benchmark 80%+).",
                                "CI Quality Gate: GitHub Actions or GitLab CI pipelines that automatically reject pull requests if tests fail or coverage drops."),
                            code("// Cypress End-to-End User Login & Cart Test\ndescribe('Student Course Enrollment Flow', () => {\n  it('allows a student to log in and enroll in Python course', () => {\n    cy.visit('/login');\n    cy.get('[data-testid=\"email-input\"]').type('tester@roadmap.dev');\n    cy.get('[data-testid=\"password-input\"]').type('password123');\n    cy.get('[data-testid=\"login-btn\"]').click();\n    \n    // Verify redirect to dashboard\n    cy.url().should('include', '/dashboard');\n    cy.contains('Welcome back').should('be.visible');\n    \n    // Navigate to course and verify enrollment button\n    cy.visit('/courses/python-programming');\n    cy.get('[data-testid=\"enroll-btn\"]').click();\n    cy.contains('Continue Lesson').should('be.visible');\n  });\n});", "javascript", "Cypress test passes across headless Chrome in CI pipeline"),
                            tip("Avoid hardcoded sleeps (cy.wait(5000)). Use assertion-based waiting (cy.get('element').should('be.visible')) which resolves the exact millisecond the element appears."),
                            warn("Keep E2E test suites focused on critical revenue paths (login, checkout, onboarding). Writing hundreds of fragile E2E tests creates slow CI builds and flaky test failures."),
                            example("Shopify runs thousands of automated Cypress and Playwright tests before deploying storefront checkout code to production millions of times per year."),
                            practice("Why should tests use data-testid attributes rather than CSS classes to select elements?", "CSS classes change frequently during visual redesigns, breaking tests. Dedicated data-testid attributes decouple testing logic from visual styling.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Why are dedicated data-testid attributes preferred over CSS class names for selecting elements in E2E browser tests?",
                        "options": ["CSS classes frequently change during styling updates, whereas data-testid attributes create stable contracts for testing", "Browsers refuse to click elements selected by CSS classes", "CSS classes cannot be read by JavaScript", "data-testid attributes make browsers run 10x faster"],
                        "correct": 0,
                        "explanation": "Selecting elements by data-testid decouples test logic from frontend design refactors, preventing tests from breaking when Tailwind or CSS classes are modified."
                    }
                ]
            }
        ],
        "project": {
            "title": "Automated Quality Assurance Suite & CI/CD Pipeline Gate",
            "description": "Build a comprehensive automated testing suite: implement parameterized PyTest unit tests with 85%+ coverage, mock external API dependencies with fixtures, create an E2E browser automation test with Cypress/Playwright, and configure an automated GitHub Actions CI testing workflow.",
            "objective": "Demonstrate mastery of modern software testing methodologies across the entire testing pyramid.",
            "requirements": ["PyTest unit and integration tests with mocking", "Parameterized test suites covering error edge cases", "Cypress or Playwright E2E browser journey test", "Automated CI workflow script reporting test pass/fail status"],
            "steps": ["Write unit tests using TDD principles for core business logic", "Implement PyTest fixtures and mocks for external database calls", "Author Cypress E2E scenario for user authentication and navigation", "Configure automated test runner with code coverage reporting"],
            "expected_output": "A fully automated testing pipeline that executes unit, integration, and E2E tests, verifying code quality with zero flaky tests.",
            "difficulty": "intermediate"
        }
    }
]
