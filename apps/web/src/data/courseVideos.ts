/**
 * courseVideos.ts
 * Curated high-definition video service for course lessons.
 * Provides:
 *  1. TWO VIDEO LEARNING MODES: Complete Course Video & Individual Topic Videos
 *  2. THREE LEARNING LEVELS: Beginner, Intermediate, and Advanced
 *  3. Admin Video Management helper utilities
 *  4. Full backward compatibility for existing lesson video players
 */

export interface VideoChapter {
  timeSeconds: number;
  timeLabel: string;
  title: string;
}

export interface CourseVideoData {
  youtubeId: string;
  title: string;
  channel: string;
  duration: string;
  description: string;
  chapters: VideoChapter[];
  keyTakeaways: string[];
  alternativeVideos?: {
    youtubeId: string;
    title: string;
    channel: string;
    duration: string;
  }[];
}

export interface TopicVideoItem {
  id: string;
  topicNumber: number;
  title: string;
  youtubeId: string;
  channel: string;
  duration: string;
  description: string;
  learningObjectives: string[];
  practicalExercise?: string;
  chapters?: VideoChapter[];
}

export interface CompleteCourseVideo {
  youtubeId: string;
  title: string;
  channel: string;
  duration: string;
  description: string;
  topicsCovered: Array<{
    title: string;
    timestampSeconds: number;
    timestampLabel: string;
  }>;
  keyTakeaways: string[];
}

export interface CourseLevelVideoData {
  level: 'beginner' | 'intermediate' | 'advanced';
  levelLabel: string;
  badge: string;
  completeVideo: CompleteCourseVideo;
  topicVideos: TopicVideoItem[];
}

export interface ComprehensiveCourseVideos {
  courseSlug: string;
  courseTitle: string;
  levels: Record<'beginner' | 'intermediate' | 'advanced', CourseLevelVideoData>;
}

// ─── COMPREHENSIVE COURSE VIDEO CATALOG (12 COURSES × 3 LEVELS) ────────────

export const COMPREHENSIVE_COURSE_VIDEOS: Record<string, ComprehensiveCourseVideos> = {
  "python-programming": {
    "courseSlug": "python-programming",
    "courseTitle": "Python Programming",
    "levels": {
      "beginner": {
        "level": "beginner",
        "levelLabel": "Beginner Level",
        "badge": "Level 1: Foundations",
        "completeVideo": {
          "youtubeId": "kqtD5dpn9C8",
          "title": "Python Tutorial for Beginners - Full In-Depth Lecture",
          "channel": "Programming with Mosh",
          "duration": "1 hr 00 min",
          "description": "Complete beginner walkthrough of Python syntax, data types, logic, and standard library fundamentals.",
          "topicsCovered": [
            {
              "title": "Introduction & Python Setup",
              "timestampSeconds": 0,
              "timestampLabel": "00:00"
            },
            {
              "title": "Variables & Primitive Types",
              "timestampSeconds": 310,
              "timestampLabel": "05:10"
            },
            {
              "title": "Receiving Input & Type Conversions",
              "timestampSeconds": 780,
              "timestampLabel": "13:00"
            },
            {
              "title": "Strings & Formatted Output",
              "timestampSeconds": 1245,
              "timestampLabel": "20:45"
            },
            {
              "title": "Arithmetic Operators & Precedence",
              "timestampSeconds": 1830,
              "timestampLabel": "30:30"
            },
            {
              "title": "Conditional If Statements & Logic",
              "timestampSeconds": 2420,
              "timestampLabel": "40:20"
            },
            {
              "title": "While & For Loops with Exercises",
              "timestampSeconds": 3100,
              "timestampLabel": "51:40"
            }
          ],
          "keyTakeaways": [
            "How the Python bytecode interpreter parses and executes instructions",
            "Distinguishing mutable vs immutable primitive data structures",
            "Writing clean, PEP 8-compliant readable code"
          ]
        },
        "topicVideos": [
          {
            "id": "py-b-1",
            "topicNumber": 1,
            "title": "Topic 1: Introduction to Python & Environment Setup",
            "youtubeId": "YYXdXT2l-Gg",
            "channel": "Corey Schafer",
            "duration": "18 min 20 sec",
            "description": "Learn what makes Python unique, install the Python runtime, and configure VS Code with the official Python extension.",
            "learningObjectives": [
              "Understand Python interpreted architecture",
              "Set up VS Code with virtual environments",
              "Run your first script from terminal"
            ],
            "practicalExercise": "Create a script 'hello_student.py' that prints personalized welcome stats using python system info."
          },
          {
            "id": "py-b-2",
            "topicNumber": 2,
            "title": "Topic 2: Variables, Data Types & Memory Model",
            "youtubeId": "cQT33yu9pY8",
            "channel": "Corey Schafer",
            "duration": "15 min 45 sec",
            "description": "Explore dynamic typing in Python: integers, floats, booleans, and how Python stores variable references in memory.",
            "learningObjectives": [
              "Master integers, floats and decimal operations",
              "Understand type casting and casting pitfalls",
              "Inspect object IDs with id()"
            ],
            "practicalExercise": "Build a currency converter taking user float inputs and computing converted balances."
          },
          {
            "id": "py-b-3",
            "topicNumber": 3,
            "title": "Topic 3: Strings, Slicing & String Methods",
            "youtubeId": "k9TUPpGqYTo",
            "channel": "Corey Schafer",
            "duration": "14 min 30 sec",
            "description": "Deep dive into Python strings: immutable sequence slicing, formatting with f-strings, and string transformation methods.",
            "learningObjectives": [
              "Use index slicing [start:stop:step]",
              "Format text using modern f-strings",
              "Clean inputs using strip, lower, and replace"
            ],
            "practicalExercise": "Implement an email parser that extracts the username and domain host from student email inputs."
          },
          {
            "id": "py-b-4",
            "topicNumber": 4,
            "title": "Topic 4: Conditional Logic & Boolean Operators",
            "youtubeId": "DZwmZ8Usvnk",
            "channel": "Corey Schafer",
            "duration": "16 min 15 sec",
            "description": "Master branching execution flows using if, elif, else, and Boolean comparison operators.",
            "learningObjectives": [
              "Evaluate complex expressions with and, or, not",
              "Understand truthy and falsy values",
              "Avoid nested conditional code smells"
            ],
            "practicalExercise": "Create a student grade & eligibility classification engine based on attendance and test scores."
          },
          {
            "id": "py-b-5",
            "topicNumber": 5,
            "title": "Topic 5: Loops & Iteration Patterns",
            "youtubeId": "6iF8Xb7Z3wQ",
            "channel": "Corey Schafer",
            "duration": "12 min 50 sec",
            "description": "Learn to iterate efficiently over collections using for loops, range generators, while conditions, and break/continue keywords.",
            "learningObjectives": [
              "Use range(), enumerate(), and zip()",
              "Understand loop invariant terminations",
              "Implement break and continue correctly"
            ],
            "practicalExercise": "Write a prime number finder that checks numbers up to 100 with early loop exit optimizations."
          },
          {
            "id": "py-b-6",
            "topicNumber": 6,
            "title": "Topic 6: Functions, Parameters & Variable Scope",
            "youtubeId": "9Os0o3wzS_I",
            "channel": "Corey Schafer",
            "duration": "19 min 40 sec",
            "description": "Modularize code into reusable pure functions. Learn positional arguments, keyword arguments, *args, **kwargs, and LEGB scope.",
            "learningObjectives": [
              "Define functions with type hints and docstrings",
              "Handle flexible arguments with *args and **kwargs",
              "Understand Local, Enclosing, Global, Built-in scope"
            ],
            "practicalExercise": "Build a modular discount calculator that takes product prices and applies conditional tiered tax rates."
          },
          {
            "id": "py-b-7",
            "topicNumber": 7,
            "title": "Topic 7: Hands-on Mini Project - Interactive CLI Tool",
            "youtubeId": "DLn3jOsNRVE",
            "channel": "Tech With Tim",
            "duration": "28 min 10 sec",
            "description": "Put all foundational Python concepts together by building a practical interactive terminal application from scratch.",
            "learningObjectives": [
              "Synthesize variables, loops, conditionals, and functions",
              "Handle erroneous user inputs gracefully",
              "Structure a multi-file Python project"
            ],
            "practicalExercise": "Build a CLI Student Task & Roadmap Tracker with add, list, complete, and save capabilities."
          }
        ]
      },
      "intermediate": {
        "level": "intermediate",
        "levelLabel": "Intermediate Level",
        "badge": "Level 2: Practical Mastery",
        "completeVideo": {
          "youtubeId": "HGOBQPFzWKo",
          "title": "Intermediate Python Programming - Full Course",
          "channel": "freeCodeCamp.org",
          "duration": "5 hr 55 min",
          "description": "Comprehensive intermediate Python course covering OOP, dunder methods, list comprehensions, exceptions, lambda, and itertools.",
          "topicsCovered": [
            {
              "title": "Lists, Tuples, Dictionaries & Sets",
              "timestampSeconds": 0,
              "timestampLabel": "00:00"
            },
            {
              "title": "Collections & Itertools Module",
              "timestampSeconds": 3600,
              "timestampLabel": "1:00:00"
            },
            {
              "title": "Lambda Functions & Map/Filter",
              "timestampSeconds": 7200,
              "timestampLabel": "2:00:00"
            },
            {
              "title": "Exceptions & Custom Error Classes",
              "timestampSeconds": 10800,
              "timestampLabel": "3:00:00"
            },
            {
              "title": "Logging & Code Inspection",
              "timestampSeconds": 14400,
              "timestampLabel": "4:00:00"
            }
          ],
          "keyTakeaways": [
            "Writing object-oriented domain models with encapsulation and inheritance",
            "Leveraging Python's expressive comprehensions for data transformations",
            "Defensive error handling with custom exceptions and context managers"
          ]
        },
        "topicVideos": [
          {
            "id": "py-i-1",
            "topicNumber": 1,
            "title": "Topic 1: Object-Oriented Programming (Classes & Instances)",
            "youtubeId": "ZDa-Z5JzLYM",
            "channel": "Corey Schafer",
            "duration": "23 min 15 sec",
            "description": "Understand object-oriented fundamentals in Python: class definitions, self keyword, __init__ constructor, and instance attributes.",
            "learningObjectives": [
              "Distinguish between class and instance attributes",
              "Model real-world entities cleanly",
              "Enforce state encapsulation"
            ],
            "practicalExercise": "Build a StudentProfile and CourseEnrollment class hierarchy with progress tracking methods."
          },
          {
            "id": "py-i-2",
            "topicNumber": 2,
            "title": "Topic 2: Class Inheritance & Polymorphism",
            "youtubeId": "RSl87lqOXDE",
            "channel": "Corey Schafer",
            "duration": "22 min 40 sec",
            "description": "Inherit behaviors from base classes, use super() effectively, and implement polymorphic method overrides.",
            "learningObjectives": [
              "Use super() to extend parent constructors",
              "Implement method overrides safely",
              "Understand Method Resolution Order (MRO)"
            ],
            "practicalExercise": "Create a User base class with StudentUser and MentorUser subclasses with role-specific access permissions."
          },
          {
            "id": "py-i-3",
            "topicNumber": 3,
            "title": "Topic 3: Comprehensions & Generator Expressions",
            "youtubeId": "3dt4R14JFvc",
            "channel": "Corey Schafer",
            "duration": "19 min 50 sec",
            "description": "Master list, dictionary, and set comprehensions for clean, memory-efficient declarative transformations.",
            "learningObjectives": [
              "Convert imperative loops into readable comprehensions",
              "Understand lazy evaluation with generators",
              "Profile memory usage of list vs generator"
            ],
            "practicalExercise": "Filter and aggregate a list of 10,000 raw roadmap records using clean dictionary and generator expressions."
          },
          {
            "id": "py-i-4",
            "topicNumber": 4,
            "title": "Topic 4: File I/O & Working with JSON/CSV Data",
            "youtubeId": "s_pnvd6bK9o",
            "channel": "Corey Schafer",
            "duration": "24 min 10 sec",
            "description": "Safely read and write file buffers using context managers ('with open'), JSON serialization, and CSV dialect handling.",
            "learningObjectives": [
              "Use context managers for automatic resource cleanup",
              "Serialize/deserialize nested JSON objects",
              "Handle encoding and newline differences"
            ],
            "practicalExercise": "Build a database exporter that reads user progress records and writes formatted summary reports to disk."
          },
          {
            "id": "py-i-5",
            "topicNumber": 5,
            "title": "Topic 5: Exception Handling & Custom Exceptions",
            "youtubeId": "NIWwJbo-9_8",
            "channel": "Corey Schafer",
            "duration": "15 min 20 sec",
            "description": "Implement robust error handling with try, except, else, and finally blocks, and create custom domain exceptions.",
            "learningObjectives": [
              "Catch specific exceptions without suppressing bugs",
              "Use the else and finally clauses correctly",
              "Inherit from Exception to build domain error hierarchies"
            ],
            "practicalExercise": "Create custom InvalidMilestoneError and PrerequisiteUnmetError classes for roadmap milestone validations."
          },
          {
            "id": "py-i-6",
            "topicNumber": 6,
            "title": "Topic 6: Intermediate Capstone - Automated Data Pipeline",
            "youtubeId": "XGf2GcyHPhc",
            "channel": "Tech With Tim",
            "duration": "35 min 00 sec",
            "description": "Build an automated data pipeline script that fetches remote data, transforms records, and saves structured results.",
            "learningObjectives": [
              "Integrate OOP, file I/O, error handling, and requests",
              "Design a clean pipeline architecture",
              "Handle network retry edge cases"
            ],
            "practicalExercise": "Construct an automated career skills aggregator that fetches market data and writes clean schema outputs."
          }
        ]
      },
      "advanced": {
        "level": "advanced",
        "levelLabel": "Advanced Level",
        "badge": "Level 3: Job-Ready / Expert",
        "completeVideo": {
          "youtubeId": "rJk0hNn_R2E",
          "title": "Advanced Python Programming Concepts",
          "channel": "freeCodeCamp.org",
          "duration": "6 hr 12 min",
          "description": "Master decorators, metaclasses, async/await event loops, memory management, multithreading, and GIL internals.",
          "topicsCovered": [
            {
              "title": "Decorators & Higher-Order Functions",
              "timestampSeconds": 0,
              "timestampLabel": "00:00"
            },
            {
              "title": "Custom Context Managers",
              "timestampSeconds": 3600,
              "timestampLabel": "1:00:00"
            },
            {
              "title": "Generators & Memory Profiling",
              "timestampSeconds": 7200,
              "timestampLabel": "2:00:00"
            },
            {
              "title": "Multiprocessing vs Multithreading",
              "timestampSeconds": 10800,
              "timestampLabel": "3:00:00"
            },
            {
              "title": "Asyncio & Event Loop Internals",
              "timestampSeconds": 14400,
              "timestampLabel": "4:00:00"
            }
          ],
          "keyTakeaways": [
            "How Python GIL impacts concurrency across threads vs processes",
            "Writing non-blocking async code using asyncio and coroutines",
            "Architecting enterprise-grade Python packages with typing and unit testing"
          ]
        },
        "topicVideos": [
          {
            "id": "py-a-1",
            "topicNumber": 1,
            "title": "Topic 1: Decorators & Higher-Order Functions",
            "youtubeId": "FsAPt_9B50U",
            "channel": "Corey Schafer",
            "duration": "28 min 45 sec",
            "description": "Learn how decorators wrap and augment function behavior. Master closures, functools.wraps, and parameterized decorators.",
            "learningObjectives": [
              "Understand closures and function objects as first-class citizens",
              "Preserve function metadata with @functools.wraps",
              "Build practical logging, timing, and caching decorators"
            ],
            "practicalExercise": "Build a production @rate_limit and @execution_timer decorator for backend API endpoints."
          },
          {
            "id": "py-a-2",
            "topicNumber": 2,
            "title": "Topic 2: Custom Context Managers (__enter__ / __exit__)",
            "youtubeId": "iba-I4Crm69",
            "channel": "Corey Schafer",
            "duration": "20 min 15 sec",
            "description": "Implement bulletproof resource acquisition and cleanup protocols using class methods and contextlib.contextmanager.",
            "learningObjectives": [
              "Write class-based context managers with __enter__ and __exit__",
              "Handle exception propagation inside context managers",
              "Use the @contextmanager generator decorator"
            ],
            "practicalExercise": "Build a DatabaseTransaction context manager that auto-commits on success and rolls back on unhandled exceptions."
          },
          {
            "id": "py-a-3",
            "topicNumber": 3,
            "title": "Topic 3: Asynchronous Programming with Asyncio",
            "youtubeId": "t5Bo1Je9EmE",
            "channel": "mCoding",
            "duration": "22 min 30 sec",
            "description": "Master non-blocking asynchronous Python: event loops, coroutines, async/await keywords, and concurrent task gathering.",
            "learningObjectives": [
              "Understand the cooperative multitasking event loop",
              "Use asyncio.gather and asyncio.create_task",
              "Avoid blocking the event loop with synchronous calls"
            ],
            "practicalExercise": "Build an asynchronous web scraper that queries 20 skill endpoints concurrently in under 2 seconds."
          },
          {
            "id": "py-a-4",
            "topicNumber": 4,
            "title": "Topic 4: Multithreading, Multiprocessing & The GIL",
            "youtubeId": "IEEhzQoKtQU",
            "channel": "Corey Schafer",
            "duration": "26 min 10 sec",
            "description": "Demystify Python concurrency: the Global Interpreter Lock (GIL), thread pools for I/O bounds, and process pools for CPU bounds.",
            "learningObjectives": [
              "Identify I/O bound vs CPU bound computational tasks",
              "Use concurrent.futures.ThreadPoolExecutor and ProcessPoolExecutor",
              "Prevent race conditions with Locks and Semaphores"
            ],
            "practicalExercise": "Benchmark a heavy image processing task comparing synchronous, threaded, and multiprocess execution."
          },
          {
            "id": "py-a-5",
            "topicNumber": 5,
            "title": "Topic 5: Memory Profiling & High-Performance Optimization",
            "youtubeId": "8qEnExGLZfY",
            "channel": "mCoding",
            "duration": "18 min 50 sec",
            "description": "Profile memory and execution bottlenecks in Python using cProfile, timeit, sys.getsizeof, and slots memory optimizations.",
            "learningObjectives": [
              "Reduce memory footprints by 60% using __slots__ in data classes",
              "Identify hot paths with cProfile and snakeviz",
              "Leverage bisect and collections.deque for O(1) performance"
            ],
            "practicalExercise": "Optimize a roadmap dependency traversal algorithm reducing execution latency by 5x."
          },
          {
            "id": "py-a-6",
            "topicNumber": 6,
            "title": "Topic 6: Advanced Unit Testing & Test-Driven Development",
            "youtubeId": "6tNS--WetLI",
            "channel": "Corey Schafer",
            "duration": "30 min 40 sec",
            "description": "Write enterprise-ready test suites using unittest and pytest: fixtures, mocks, patch decorators, and coverage reports.",
            "learningObjectives": [
              "Structure test suites following AAA (Arrange, Act, Assert)",
              "Isolate external network dependencies using unittest.mock.patch",
              "Measure branch coverage with pytest-cov"
            ],
            "practicalExercise": "Write a complete pytest test suite with fixtures and mocked database calls for student roadmap generators."
          }
        ]
      }
    }
  },
  "sql-fundamentals": {
    "courseSlug": "sql-fundamentals",
    "courseTitle": "SQL & Database Fundamentals",
    "levels": {
      "beginner": {
        "level": "beginner",
        "levelLabel": "Beginner Level",
        "badge": "Level 1: Foundations",
        "completeVideo": {
          "youtubeId": "HXV3zeQKqGY",
          "title": "SQL & Database Fundamentals - Complete Beginner Course",
          "channel": "freeCodeCamp.org",
          "duration": "4 hr 20 min",
          "description": "Full database course covering relational schemas, queries, joins, and aggregates.",
          "topicsCovered": [
            {
              "title": "Introduction to Relational Databases & SQL Syntax",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Database Schemas, Tables & Data Types",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "SELECT Queries & Filtering with WHERE Conditions",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Aggregate Functions: COUNT, SUM, AVG, MIN, MAX",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Multi-Table Joins: INNER, LEFT, RIGHT, FULL OUTER",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            },
            {
              "title": "GROUP BY, HAVING & Result Ordering",
              "timestampSeconds": 3000,
              "timestampLabel": "50:00"
            },
            {
              "title": "Hands-on Project: Student Enrollment Database",
              "timestampSeconds": 3600,
              "timestampLabel": "60:00"
            }
          ],
          "keyTakeaways": [
            "Foundational mental models and terminology for SQL & Database Fundamentals",
            "Writing clean, tested code following industry best practices",
            "Building confidence through hands-on practical exercises"
          ]
        },
        "topicVideos": [
          {
            "id": "sql-fundamentals-b-1",
            "topicNumber": 1,
            "title": "Topic 1: Introduction to Relational Databases & SQL Syntax",
            "youtubeId": "7S_tz1z_5bA",
            "channel": "Programming with Mosh",
            "duration": "18 min",
            "description": "Detailed video walkthrough covering Introduction to Relational Databases & SQL Syntax. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Introduction to Relational Databases & SQL Syntax mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Introduction to Relational Databases & SQL Syntax concepts."
          },
          {
            "id": "sql-fundamentals-b-2",
            "topicNumber": 2,
            "title": "Topic 2: Database Schemas, Tables & Data Types",
            "youtubeId": "HXV3zeQKqGY",
            "channel": "freeCodeCamp.org",
            "duration": "24 min",
            "description": "Detailed video walkthrough covering Database Schemas, Tables & Data Types. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Database Schemas, Tables & Data Types mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Database Schemas, Tables & Data Types concepts."
          },
          {
            "id": "sql-fundamentals-b-3",
            "topicNumber": 3,
            "title": "Topic 3: SELECT Queries & Filtering with WHERE Conditions",
            "youtubeId": "9yeOJ0ZMUYw",
            "channel": "Alex The Analyst",
            "duration": "16 min",
            "description": "Detailed video walkthrough covering SELECT Queries & Filtering with WHERE Conditions. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental SELECT Queries & Filtering with WHERE Conditions mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating SELECT Queries & Filtering with WHERE Conditions concepts."
          },
          {
            "id": "sql-fundamentals-b-4",
            "topicNumber": 4,
            "title": "Topic 4: Aggregate Functions: COUNT, SUM, AVG, MIN, MAX",
            "youtubeId": "4B4xW5BfqJc",
            "channel": "Alex The Analyst",
            "duration": "14 min",
            "description": "Detailed video walkthrough covering Aggregate Functions: COUNT, SUM, AVG, MIN, MAX. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Aggregate Functions: COUNT, SUM, AVG, MIN, MAX mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Aggregate Functions: COUNT, SUM, AVG, MIN, MAX concepts."
          },
          {
            "id": "sql-fundamentals-b-5",
            "topicNumber": 5,
            "title": "Topic 5: Multi-Table Joins: INNER, LEFT, RIGHT, FULL OUTER",
            "youtubeId": "0FEp4_m_Lfg",
            "channel": "Alex The Analyst",
            "duration": "22 min",
            "description": "Detailed video walkthrough covering Multi-Table Joins: INNER, LEFT, RIGHT, FULL OUTER. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Multi-Table Joins: INNER, LEFT, RIGHT, FULL OUTER mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Multi-Table Joins: INNER, LEFT, RIGHT, FULL OUTER concepts."
          },
          {
            "id": "sql-fundamentals-b-6",
            "topicNumber": 6,
            "title": "Topic 6: GROUP BY, HAVING & Result Ordering",
            "youtubeId": "O2_k6zJ1J1s",
            "channel": "Alex The Analyst",
            "duration": "19 min",
            "description": "Detailed video walkthrough covering GROUP BY, HAVING & Result Ordering. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental GROUP BY, HAVING & Result Ordering mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating GROUP BY, HAVING & Result Ordering concepts."
          },
          {
            "id": "sql-fundamentals-b-7",
            "topicNumber": 7,
            "title": "Topic 7: Hands-on Project: Student Enrollment Database",
            "youtubeId": "BPHAr4QGGVE",
            "channel": "Luke Barousse",
            "duration": "30 min",
            "description": "Detailed video walkthrough covering Hands-on Project: Student Enrollment Database. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Hands-on Project: Student Enrollment Database mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Hands-on Project: Student Enrollment Database concepts."
          }
        ]
      },
      "intermediate": {
        "level": "intermediate",
        "levelLabel": "Intermediate Level",
        "badge": "Level 2: Practical Mastery",
        "completeVideo": {
          "youtubeId": "p3qvj9hO_bo",
          "title": "SQL & Database Fundamentals - Complete Intermediate Masterclass",
          "channel": "freeCodeCamp.org",
          "duration": "3 hr 15 min",
          "description": "Intermediate SQL covering subqueries, CTEs, window functions, and indexing.",
          "topicsCovered": [
            {
              "title": "Subqueries & Correlated Subqueries",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Common Table Expressions (WITH CTEs)",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Window Functions: ROW_NUMBER, RANK, DENSE_RANK",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Views & Stored Procedures",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Database Normalization (1NF, 2NF, 3NF)",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            },
            {
              "title": "Intermediate Project: E-Commerce Sales Reporting",
              "timestampSeconds": 3000,
              "timestampLabel": "50:00"
            }
          ],
          "keyTakeaways": [
            "Practical design patterns and real-world implementations in SQL & Database Fundamentals",
            "Optimizing execution performance and handling edge cases",
            "Connecting individual components into comprehensive systems"
          ]
        },
        "topicVideos": [
          {
            "id": "sql-fundamentals-i-1",
            "topicNumber": 1,
            "title": "Topic 1: Subqueries & Correlated Subqueries",
            "youtubeId": "qfyynHBFOsM",
            "channel": "Alex The Analyst",
            "duration": "20 min",
            "description": "Intermediate technical depth on Subqueries & Correlated Subqueries. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Subqueries & Correlated Subqueries implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Subqueries & Correlated Subqueries with tests."
          },
          {
            "id": "sql-fundamentals-i-2",
            "topicNumber": 2,
            "title": "Topic 2: Common Table Expressions (WITH CTEs)",
            "youtubeId": "Q_fO3j3t4hE",
            "channel": "Alex The Analyst",
            "duration": "18 min",
            "description": "Intermediate technical depth on Common Table Expressions (WITH CTEs). Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Common Table Expressions (WITH CTEs) implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Common Table Expressions (WITH CTEs) with tests."
          },
          {
            "id": "sql-fundamentals-i-3",
            "topicNumber": 3,
            "title": "Topic 3: Window Functions: ROW_NUMBER, RANK, DENSE_RANK",
            "youtubeId": "7GzZcK2x5bA",
            "channel": "freeCodeCamp.org",
            "duration": "26 min",
            "description": "Intermediate technical depth on Window Functions: ROW_NUMBER, RANK, DENSE_RANK. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Window Functions: ROW_NUMBER, RANK, DENSE_RANK implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Window Functions: ROW_NUMBER, RANK, DENSE_RANK with tests."
          },
          {
            "id": "sql-fundamentals-i-4",
            "topicNumber": 4,
            "title": "Topic 4: Views & Stored Procedures",
            "youtubeId": "9yeOJ0ZMUYw",
            "channel": "Alex The Analyst",
            "duration": "17 min",
            "description": "Intermediate technical depth on Views & Stored Procedures. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Views & Stored Procedures implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Views & Stored Procedures with tests."
          },
          {
            "id": "sql-fundamentals-i-5",
            "topicNumber": 5,
            "title": "Topic 5: Database Normalization (1NF, 2NF, 3NF)",
            "youtubeId": "Kk4P008F4p0",
            "channel": "Caleb Curry",
            "duration": "22 min",
            "description": "Intermediate technical depth on Database Normalization (1NF, 2NF, 3NF). Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Database Normalization (1NF, 2NF, 3NF) implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Database Normalization (1NF, 2NF, 3NF) with tests."
          },
          {
            "id": "sql-fundamentals-i-6",
            "topicNumber": 6,
            "title": "Topic 6: Intermediate Project: E-Commerce Sales Reporting",
            "youtubeId": "BPHAr4QGGVE",
            "channel": "Luke Barousse",
            "duration": "32 min",
            "description": "Intermediate technical depth on Intermediate Project: E-Commerce Sales Reporting. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Intermediate Project: E-Commerce Sales Reporting implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Intermediate Project: E-Commerce Sales Reporting with tests."
          }
        ]
      },
      "advanced": {
        "level": "advanced",
        "levelLabel": "Advanced Level",
        "badge": "Level 3: Job-Ready / Expert",
        "completeVideo": {
          "youtubeId": "7GzZcK2x5bA",
          "title": "SQL & Database Fundamentals - Advanced Architectural Deep Dive",
          "channel": "freeCodeCamp.org",
          "duration": "4 hr 10 min",
          "description": "Advanced SQL performance, indexing strategies, transactions, and partitioning.",
          "topicsCovered": [
            {
              "title": "ACID Transactions, Savepoints & Isolation Levels",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "B-Tree Indexes & Query Execution Plans (EXPLAIN)",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Partitioning & Sharding at Scale",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Materialized Views & Query Caching",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "High-Concurrency Lock Contention & Deadlocks",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Enterprise scalability and architecture for SQL & Database Fundamentals",
            "Diagnosing subtle concurrency, memory, and performance bugs",
            "Preparing for senior engineering interviews and production operations"
          ]
        },
        "topicVideos": [
          {
            "id": "sql-fundamentals-a-1",
            "topicNumber": 1,
            "title": "Topic 1: ACID Transactions, Savepoints & Isolation Levels",
            "youtubeId": "HXV3zeQKqGY",
            "channel": "freeCodeCamp.org",
            "duration": "25 min",
            "description": "Advanced architectural and production considerations for ACID Transactions, Savepoints & Isolation Levels. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for ACID Transactions, Savepoints & Isolation Levels",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for ACID Transactions, Savepoints & Isolation Levels."
          },
          {
            "id": "sql-fundamentals-a-2",
            "topicNumber": 2,
            "title": "Topic 2: B-Tree Indexes & Query Execution Plans (EXPLAIN)",
            "youtubeId": "Z1k7_250",
            "channel": "Hussein Nasser",
            "duration": "28 min",
            "description": "Advanced architectural and production considerations for B-Tree Indexes & Query Execution Plans (EXPLAIN). Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for B-Tree Indexes & Query Execution Plans (EXPLAIN)",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for B-Tree Indexes & Query Execution Plans (EXPLAIN)."
          },
          {
            "id": "sql-fundamentals-a-3",
            "topicNumber": 3,
            "title": "Topic 3: Partitioning & Sharding at Scale",
            "youtubeId": "9yeOJ0ZMUYw",
            "channel": "Hussein Nasser",
            "duration": "24 min",
            "description": "Advanced architectural and production considerations for Partitioning & Sharding at Scale. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Partitioning & Sharding at Scale",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Partitioning & Sharding at Scale."
          },
          {
            "id": "sql-fundamentals-a-4",
            "topicNumber": 4,
            "title": "Topic 4: Materialized Views & Query Caching",
            "youtubeId": "Q_fO3j3t4hE",
            "channel": "freeCodeCamp.org",
            "duration": "21 min",
            "description": "Advanced architectural and production considerations for Materialized Views & Query Caching. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Materialized Views & Query Caching",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Materialized Views & Query Caching."
          },
          {
            "id": "sql-fundamentals-a-5",
            "topicNumber": 5,
            "title": "Topic 5: High-Concurrency Lock Contention & Deadlocks",
            "youtubeId": "7GzZcK2x5bA",
            "channel": "Hussein Nasser",
            "duration": "30 min",
            "description": "Advanced architectural and production considerations for High-Concurrency Lock Contention & Deadlocks. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for High-Concurrency Lock Contention & Deadlocks",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for High-Concurrency Lock Contention & Deadlocks."
          }
        ]
      }
    }
  },
  "data-analytics": {
    "courseSlug": "data-analytics",
    "courseTitle": "Data Analytics Fundamentals",
    "levels": {
      "beginner": {
        "level": "beginner",
        "levelLabel": "Beginner Level",
        "badge": "Level 1: Foundations",
        "completeVideo": {
          "youtubeId": "r-uOLxNrNk8",
          "title": "Data Analytics Fundamentals - Complete Beginner Course",
          "channel": "Alex The Analyst",
          "duration": "1 hr 18 min",
          "description": "End-to-end data analytics workflow: gathering, cleaning, SQL exploration, and reporting.",
          "topicsCovered": [
            {
              "title": "Overview of Data Analytics & Industry Careers",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Data Cleaning Fundamentals with Excel & Spreadsheets",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Exploratory Data Analysis (EDA) Process",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Data Visualization Best Practices & Chart Types",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Basic Descriptive Statistics for Analysts",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            },
            {
              "title": "Hands-on Project: Comprehensive Analytics Dashboard",
              "timestampSeconds": 3000,
              "timestampLabel": "50:00"
            }
          ],
          "keyTakeaways": [
            "Foundational mental models and terminology for Data Analytics Fundamentals",
            "Writing clean, tested code following industry best practices",
            "Building confidence through hands-on practical exercises"
          ]
        },
        "topicVideos": [
          {
            "id": "data-analytics-b-1",
            "topicNumber": 1,
            "title": "Topic 1: Overview of Data Analytics & Industry Careers",
            "youtubeId": "ua-CiDNNj30",
            "channel": "Ken Jee",
            "duration": "22 min",
            "description": "Detailed video walkthrough covering Overview of Data Analytics & Industry Careers. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Overview of Data Analytics & Industry Careers mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Overview of Data Analytics & Industry Careers concepts."
          },
          {
            "id": "data-analytics-b-2",
            "topicNumber": 2,
            "title": "Topic 2: Data Cleaning Fundamentals with Excel & Spreadsheets",
            "youtubeId": "Oxsg7gHqf6w",
            "channel": "freeCodeCamp.org",
            "duration": "28 min",
            "description": "Detailed video walkthrough covering Data Cleaning Fundamentals with Excel & Spreadsheets. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Data Cleaning Fundamentals with Excel & Spreadsheets mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Data Cleaning Fundamentals with Excel & Spreadsheets concepts."
          },
          {
            "id": "data-analytics-b-3",
            "topicNumber": 3,
            "title": "Topic 3: Exploratory Data Analysis (EDA) Process",
            "youtubeId": "xi0vhXFPeg4",
            "channel": "Alex The Analyst",
            "duration": "25 min",
            "description": "Detailed video walkthrough covering Exploratory Data Analysis (EDA) Process. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Exploratory Data Analysis (EDA) Process mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Exploratory Data Analysis (EDA) Process concepts."
          },
          {
            "id": "data-analytics-b-4",
            "topicNumber": 4,
            "title": "Topic 4: Data Visualization Best Practices & Chart Types",
            "youtubeId": "TmhQCQr_8dQ",
            "channel": "freeCodeCamp.org",
            "duration": "20 min",
            "description": "Detailed video walkthrough covering Data Visualization Best Practices & Chart Types. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Data Visualization Best Practices & Chart Types mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Data Visualization Best Practices & Chart Types concepts."
          },
          {
            "id": "data-analytics-b-5",
            "topicNumber": 5,
            "title": "Topic 5: Basic Descriptive Statistics for Analysts",
            "youtubeId": "xxpc-HPKN28",
            "channel": "StatQuest",
            "duration": "19 min",
            "description": "Detailed video walkthrough covering Basic Descriptive Statistics for Analysts. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Basic Descriptive Statistics for Analysts mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Basic Descriptive Statistics for Analysts concepts."
          },
          {
            "id": "data-analytics-b-6",
            "topicNumber": 6,
            "title": "Topic 6: Hands-on Project: Comprehensive Analytics Dashboard",
            "youtubeId": "qfyynHBFOsM",
            "channel": "Alex The Analyst",
            "duration": "35 min",
            "description": "Detailed video walkthrough covering Hands-on Project: Comprehensive Analytics Dashboard. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Hands-on Project: Comprehensive Analytics Dashboard mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Hands-on Project: Comprehensive Analytics Dashboard concepts."
          }
        ]
      },
      "intermediate": {
        "level": "intermediate",
        "levelLabel": "Intermediate Level",
        "badge": "Level 2: Practical Mastery",
        "completeVideo": {
          "youtubeId": "GPVsHOlPBI8",
          "title": "Data Analytics Fundamentals - Complete Intermediate Masterclass",
          "channel": "freeCodeCamp.org",
          "duration": "4 hr 30 min",
          "description": "Intermediate Analytics with Python Pandas, NumPy, and Tableau dashboards.",
          "topicsCovered": [
            {
              "title": "Pandas DataFrames: Filtering, Grouping & Transforming",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Handling Missing Data, Nulls & Outlier Detection",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Interactive Business Dashboards in Power BI",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Cohort Analysis & Customer Lifetime Value",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Intermediate Project: Financial Market Analysis",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Practical design patterns and real-world implementations in Data Analytics Fundamentals",
            "Optimizing execution performance and handling edge cases",
            "Connecting individual components into comprehensive systems"
          ]
        },
        "topicVideos": [
          {
            "id": "data-analytics-i-1",
            "topicNumber": 1,
            "title": "Topic 1: Pandas DataFrames: Filtering, Grouping & Transforming",
            "youtubeId": "vmEHCJofslg",
            "channel": "Keith Galli",
            "duration": "30 min",
            "description": "Intermediate technical depth on Pandas DataFrames: Filtering, Grouping & Transforming. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Pandas DataFrames: Filtering, Grouping & Transforming implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Pandas DataFrames: Filtering, Grouping & Transforming with tests."
          },
          {
            "id": "data-analytics-i-2",
            "topicNumber": 2,
            "title": "Topic 2: Handling Missing Data, Nulls & Outlier Detection",
            "youtubeId": "xi0vhXFPeg4",
            "channel": "Alex The Analyst",
            "duration": "22 min",
            "description": "Intermediate technical depth on Handling Missing Data, Nulls & Outlier Detection. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Handling Missing Data, Nulls & Outlier Detection implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Handling Missing Data, Nulls & Outlier Detection with tests."
          },
          {
            "id": "data-analytics-i-3",
            "topicNumber": 3,
            "title": "Topic 3: Interactive Business Dashboards in Power BI",
            "youtubeId": "TmhQCQr_8dQ",
            "channel": "freeCodeCamp.org",
            "duration": "35 min",
            "description": "Intermediate technical depth on Interactive Business Dashboards in Power BI. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Interactive Business Dashboards in Power BI implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Interactive Business Dashboards in Power BI with tests."
          },
          {
            "id": "data-analytics-i-4",
            "topicNumber": 4,
            "title": "Topic 4: Cohort Analysis & Customer Lifetime Value",
            "youtubeId": "ua-CiDNNj30",
            "channel": "Luke Barousse",
            "duration": "26 min",
            "description": "Intermediate technical depth on Cohort Analysis & Customer Lifetime Value. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Cohort Analysis & Customer Lifetime Value implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Cohort Analysis & Customer Lifetime Value with tests."
          },
          {
            "id": "data-analytics-i-5",
            "topicNumber": 5,
            "title": "Topic 5: Intermediate Project: Financial Market Analysis",
            "youtubeId": "qfyynHBFOsM",
            "channel": "Alex The Analyst",
            "duration": "40 min",
            "description": "Intermediate technical depth on Intermediate Project: Financial Market Analysis. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Intermediate Project: Financial Market Analysis implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Intermediate Project: Financial Market Analysis with tests."
          }
        ]
      },
      "advanced": {
        "level": "advanced",
        "levelLabel": "Advanced Level",
        "badge": "Level 3: Job-Ready / Expert",
        "completeVideo": {
          "youtubeId": "7O4NYT71vpQ",
          "title": "Data Analytics Fundamentals - Advanced Architectural Deep Dive",
          "channel": "freeCodeCamp.org",
          "duration": "5 hr 15 min",
          "description": "Advanced predictive modeling, statistical hypothesis testing, and automated pipelines.",
          "topicsCovered": [
            {
              "title": "Hypothesis Testing, P-Values & Statistical Significance",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "A/B Testing Methodology for Product Decisions",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Time Series Decomposition & Forecasting",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Automated ETL Pipelines with Airflow",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Executive Data Storytelling & Presentation",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Enterprise scalability and architecture for Data Analytics Fundamentals",
            "Diagnosing subtle concurrency, memory, and performance bugs",
            "Preparing for senior engineering interviews and production operations"
          ]
        },
        "topicVideos": [
          {
            "id": "data-analytics-a-1",
            "topicNumber": 1,
            "title": "Topic 1: Hypothesis Testing, P-Values & Statistical Significance",
            "youtubeId": "xxpc-HPKN28",
            "channel": "StatQuest",
            "duration": "25 min",
            "description": "Advanced architectural and production considerations for Hypothesis Testing, P-Values & Statistical Significance. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Hypothesis Testing, P-Values & Statistical Significance",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Hypothesis Testing, P-Values & Statistical Significance."
          },
          {
            "id": "data-analytics-a-2",
            "topicNumber": 2,
            "title": "Topic 2: A/B Testing Methodology for Product Decisions",
            "youtubeId": "ua-CiDNNj30",
            "channel": "Ken Jee",
            "duration": "28 min",
            "description": "Advanced architectural and production considerations for A/B Testing Methodology for Product Decisions. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for A/B Testing Methodology for Product Decisions",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for A/B Testing Methodology for Product Decisions."
          },
          {
            "id": "data-analytics-a-3",
            "topicNumber": 3,
            "title": "Topic 3: Time Series Decomposition & Forecasting",
            "youtubeId": "7O4NYT71vpQ",
            "channel": "freeCodeCamp.org",
            "duration": "32 min",
            "description": "Advanced architectural and production considerations for Time Series Decomposition & Forecasting. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Time Series Decomposition & Forecasting",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Time Series Decomposition & Forecasting."
          },
          {
            "id": "data-analytics-a-4",
            "topicNumber": 4,
            "title": "Topic 4: Automated ETL Pipelines with Airflow",
            "youtubeId": "r-uOLxNrNk8",
            "channel": "Alex The Analyst",
            "duration": "30 min",
            "description": "Advanced architectural and production considerations for Automated ETL Pipelines with Airflow. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Automated ETL Pipelines with Airflow",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Automated ETL Pipelines with Airflow."
          },
          {
            "id": "data-analytics-a-5",
            "topicNumber": 5,
            "title": "Topic 5: Executive Data Storytelling & Presentation",
            "youtubeId": "ua-CiDNNj30",
            "channel": "Ken Jee",
            "duration": "24 min",
            "description": "Advanced architectural and production considerations for Executive Data Storytelling & Presentation. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Executive Data Storytelling & Presentation",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Executive Data Storytelling & Presentation."
          }
        ]
      }
    }
  },
  "web-development": {
    "courseSlug": "web-development",
    "courseTitle": "Web Development Fundamentals",
    "levels": {
      "beginner": {
        "level": "beginner",
        "levelLabel": "Beginner Level",
        "badge": "Level 1: Foundations",
        "completeVideo": {
          "youtubeId": "nu_pCVPKzTk",
          "title": "Web Development Fundamentals - Complete Beginner Course",
          "channel": "freeCodeCamp.org",
          "duration": "11 hr 30 min",
          "description": "Comprehensive modern web development covering HTML5, CSS3, JavaScript, and responsive design.",
          "topicsCovered": [
            {
              "title": "How the Web Works: HTTP, Browsers & Client-Server",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "HTML5 Semantic Tags & Accessible Document Outline",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "CSS3 Fundamentals: Box Model, Specificity & Selectors",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Responsive Layouts with CSS Flexbox",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Modern Responsive CSS Grid Systems",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            },
            {
              "title": "JavaScript Essentials: Variables, Functions & DOM",
              "timestampSeconds": 3000,
              "timestampLabel": "50:00"
            },
            {
              "title": "Hands-on Project: Responsive Portfolio Website",
              "timestampSeconds": 3600,
              "timestampLabel": "60:00"
            }
          ],
          "keyTakeaways": [
            "Foundational mental models and terminology for Web Development Fundamentals",
            "Writing clean, tested code following industry best practices",
            "Building confidence through hands-on practical exercises"
          ]
        },
        "topicVideos": [
          {
            "id": "web-development-b-1",
            "topicNumber": 1,
            "title": "Topic 1: How the Web Works: HTTP, Browsers & Client-Server",
            "youtubeId": "7_LPdttKXPc",
            "channel": "Fireship",
            "duration": "12 min",
            "description": "Detailed video walkthrough covering How the Web Works: HTTP, Browsers & Client-Server. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental How the Web Works: HTTP, Browsers & Client-Server mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating How the Web Works: HTTP, Browsers & Client-Server concepts."
          },
          {
            "id": "web-development-b-2",
            "topicNumber": 2,
            "title": "Topic 2: HTML5 Semantic Tags & Accessible Document Outline",
            "youtubeId": "pQN-pnXPaVg",
            "channel": "freeCodeCamp.org",
            "duration": "25 min",
            "description": "Detailed video walkthrough covering HTML5 Semantic Tags & Accessible Document Outline. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental HTML5 Semantic Tags & Accessible Document Outline mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating HTML5 Semantic Tags & Accessible Document Outline concepts."
          },
          {
            "id": "web-development-b-3",
            "topicNumber": 3,
            "title": "Topic 3: CSS3 Fundamentals: Box Model, Specificity & Selectors",
            "youtubeId": "1PnVor36_4o",
            "channel": "freeCodeCamp.org",
            "duration": "30 min",
            "description": "Detailed video walkthrough covering CSS3 Fundamentals: Box Model, Specificity & Selectors. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental CSS3 Fundamentals: Box Model, Specificity & Selectors mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating CSS3 Fundamentals: Box Model, Specificity & Selectors concepts."
          },
          {
            "id": "web-development-b-4",
            "topicNumber": 4,
            "title": "Topic 4: Responsive Layouts with CSS Flexbox",
            "youtubeId": "fYq5PXgSsbE",
            "channel": "freeCodeCamp.org",
            "duration": "28 min",
            "description": "Detailed video walkthrough covering Responsive Layouts with CSS Flexbox. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Responsive Layouts with CSS Flexbox mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Responsive Layouts with CSS Flexbox concepts."
          },
          {
            "id": "web-development-b-5",
            "topicNumber": 5,
            "title": "Topic 5: Modern Responsive CSS Grid Systems",
            "youtubeId": "fYq5PXgSsbE",
            "channel": "Kevin Powell",
            "duration": "26 min",
            "description": "Detailed video walkthrough covering Modern Responsive CSS Grid Systems. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Modern Responsive CSS Grid Systems mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Modern Responsive CSS Grid Systems concepts."
          },
          {
            "id": "web-development-b-6",
            "topicNumber": 6,
            "title": "Topic 6: JavaScript Essentials: Variables, Functions & DOM",
            "youtubeId": "W6NZfCO5SIk",
            "channel": "Programming with Mosh",
            "duration": "35 min",
            "description": "Detailed video walkthrough covering JavaScript Essentials: Variables, Functions & DOM. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental JavaScript Essentials: Variables, Functions & DOM mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating JavaScript Essentials: Variables, Functions & DOM concepts."
          },
          {
            "id": "web-development-b-7",
            "topicNumber": 7,
            "title": "Topic 7: Hands-on Project: Responsive Portfolio Website",
            "youtubeId": "krfUjg0S2uI",
            "channel": "Kevin Powell",
            "duration": "45 min",
            "description": "Detailed video walkthrough covering Hands-on Project: Responsive Portfolio Website. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Hands-on Project: Responsive Portfolio Website mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Hands-on Project: Responsive Portfolio Website concepts."
          }
        ]
      },
      "intermediate": {
        "level": "intermediate",
        "levelLabel": "Intermediate Level",
        "badge": "Level 2: Practical Mastery",
        "completeVideo": {
          "youtubeId": "bMknfKXIFA8",
          "title": "Web Development Fundamentals - Complete Intermediate Masterclass",
          "channel": "freeCodeCamp.org",
          "duration": "5 hr 12 min",
          "description": "Intermediate web development with React, TypeScript, state management, and REST APIs.",
          "topicsCovered": [
            {
              "title": "Async JavaScript: Promises, Fetch API & Async/Await",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "React Basics: Components, Props & JSX Syntax",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "React Hooks: useState, useEffect & Custom Hooks",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Tailwind CSS for Rapid Modern UI Development",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Client-Side Routing with React Router v6",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            },
            {
              "title": "Intermediate Project: Interactive Web Application",
              "timestampSeconds": 3000,
              "timestampLabel": "50:00"
            }
          ],
          "keyTakeaways": [
            "Practical design patterns and real-world implementations in Web Development Fundamentals",
            "Optimizing execution performance and handling edge cases",
            "Connecting individual components into comprehensive systems"
          ]
        },
        "topicVideos": [
          {
            "id": "web-development-i-1",
            "topicNumber": 1,
            "title": "Topic 1: Async JavaScript: Promises, Fetch API & Async/Await",
            "youtubeId": "y17RuWkWdn8",
            "channel": "Traversy Media",
            "duration": "25 min",
            "description": "Intermediate technical depth on Async JavaScript: Promises, Fetch API & Async/Await. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Async JavaScript: Promises, Fetch API & Async/Await implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Async JavaScript: Promises, Fetch API & Async/Await with tests."
          },
          {
            "id": "web-development-i-2",
            "topicNumber": 2,
            "title": "Topic 2: React Basics: Components, Props & JSX Syntax",
            "youtubeId": "bMknfKXIFA8",
            "channel": "freeCodeCamp.org",
            "duration": "35 min",
            "description": "Intermediate technical depth on React Basics: Components, Props & JSX Syntax. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze React Basics: Components, Props & JSX Syntax implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing React Basics: Components, Props & JSX Syntax with tests."
          },
          {
            "id": "web-development-i-3",
            "topicNumber": 3,
            "title": "Topic 3: React Hooks: useState, useEffect & Custom Hooks",
            "youtubeId": "bMknfKXIFA8",
            "channel": "freeCodeCamp.org",
            "duration": "30 min",
            "description": "Intermediate technical depth on React Hooks: useState, useEffect & Custom Hooks. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze React Hooks: useState, useEffect & Custom Hooks implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing React Hooks: useState, useEffect & Custom Hooks with tests."
          },
          {
            "id": "web-development-i-4",
            "topicNumber": 4,
            "title": "Topic 4: Tailwind CSS for Rapid Modern UI Development",
            "youtubeId": "1PnVor36_4o",
            "channel": "Traversy Media",
            "duration": "28 min",
            "description": "Intermediate technical depth on Tailwind CSS for Rapid Modern UI Development. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Tailwind CSS for Rapid Modern UI Development implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Tailwind CSS for Rapid Modern UI Development with tests."
          },
          {
            "id": "web-development-i-5",
            "topicNumber": 5,
            "title": "Topic 5: Client-Side Routing with React Router v6",
            "youtubeId": "bMknfKXIFA8",
            "channel": "freeCodeCamp.org",
            "duration": "22 min",
            "description": "Intermediate technical depth on Client-Side Routing with React Router v6. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Client-Side Routing with React Router v6 implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Client-Side Routing with React Router v6 with tests."
          },
          {
            "id": "web-development-i-6",
            "topicNumber": 6,
            "title": "Topic 6: Intermediate Project: Interactive Web Application",
            "youtubeId": "krfUjg0S2uI",
            "channel": "freeCodeCamp.org",
            "duration": "45 min",
            "description": "Intermediate technical depth on Intermediate Project: Interactive Web Application. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Intermediate Project: Interactive Web Application implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Intermediate Project: Interactive Web Application with tests."
          }
        ]
      },
      "advanced": {
        "level": "advanced",
        "levelLabel": "Advanced Level",
        "badge": "Level 3: Job-Ready / Expert",
        "completeVideo": {
          "youtubeId": "843nec-IvW0",
          "title": "Web Development Fundamentals - Advanced Architectural Deep Dive",
          "channel": "freeCodeCamp.org",
          "duration": "6 hr 40 min",
          "description": "Advanced full-stack development with Next.js App Router, SSR, authentication, and edge deploy.",
          "topicsCovered": [
            {
              "title": "Next.js App Router & React Server Components",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Global State Management with Zustand & React Query",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Web Security: XSS, CSRF & Secure Cookie Storage",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Web Performance: Core Web Vitals & Bundle Optimization",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Production Deployment with CI/CD & Vercel",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Enterprise scalability and architecture for Web Development Fundamentals",
            "Diagnosing subtle concurrency, memory, and performance bugs",
            "Preparing for senior engineering interviews and production operations"
          ]
        },
        "topicVideos": [
          {
            "id": "web-development-a-1",
            "topicNumber": 1,
            "title": "Topic 1: Next.js App Router & React Server Components",
            "youtubeId": "843nec-IvW0",
            "channel": "freeCodeCamp.org",
            "duration": "40 min",
            "description": "Advanced architectural and production considerations for Next.js App Router & React Server Components. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Next.js App Router & React Server Components",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Next.js App Router & React Server Components."
          },
          {
            "id": "web-development-a-2",
            "topicNumber": 2,
            "title": "Topic 2: Global State Management with Zustand & React Query",
            "youtubeId": "bMknfKXIFA8",
            "channel": "Traversy Media",
            "duration": "30 min",
            "description": "Advanced architectural and production considerations for Global State Management with Zustand & React Query. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Global State Management with Zustand & React Query",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Global State Management with Zustand & React Query."
          },
          {
            "id": "web-development-a-3",
            "topicNumber": 3,
            "title": "Topic 3: Web Security: XSS, CSRF & Secure Cookie Storage",
            "youtubeId": "7_LPdttKXPc",
            "channel": "Fireship",
            "duration": "24 min",
            "description": "Advanced architectural and production considerations for Web Security: XSS, CSRF & Secure Cookie Storage. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Web Security: XSS, CSRF & Secure Cookie Storage",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Web Security: XSS, CSRF & Secure Cookie Storage."
          },
          {
            "id": "web-development-a-4",
            "topicNumber": 4,
            "title": "Topic 4: Web Performance: Core Web Vitals & Bundle Optimization",
            "youtubeId": "843nec-IvW0",
            "channel": "Kevin Powell",
            "duration": "28 min",
            "description": "Advanced architectural and production considerations for Web Performance: Core Web Vitals & Bundle Optimization. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Web Performance: Core Web Vitals & Bundle Optimization",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Web Performance: Core Web Vitals & Bundle Optimization."
          },
          {
            "id": "web-development-a-5",
            "topicNumber": 5,
            "title": "Topic 5: Production Deployment with CI/CD & Vercel",
            "youtubeId": "krfUjg0S2uI",
            "channel": "Traversy Media",
            "duration": "25 min",
            "description": "Advanced architectural and production considerations for Production Deployment with CI/CD & Vercel. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Production Deployment with CI/CD & Vercel",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Production Deployment with CI/CD & Vercel."
          }
        ]
      }
    }
  },
  "data-structures-algorithms": {
    "courseSlug": "data-structures-algorithms",
    "courseTitle": "Data Structures & Algorithms",
    "levels": {
      "beginner": {
        "level": "beginner",
        "levelLabel": "Beginner Level",
        "badge": "Level 1: Foundations",
        "completeVideo": {
          "youtubeId": "8hly31xKLI0",
          "title": "Data Structures & Algorithms - Complete Beginner Course",
          "channel": "freeCodeCamp.org",
          "duration": "8 hr 15 min",
          "description": "Comprehensive DSA course covering Big-O analysis, linear structures, trees, and graphs.",
          "topicsCovered": [
            {
              "title": "Algorithmic Thinking & Asymptotic Big-O Complexity",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Arrays & Two-Pointer Search Techniques",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Singly & Doubly Linked Lists Architecture",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Stacks, Queues & Monotonic Patterns",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Hash Tables & Collision Resolution Mechanisms",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            },
            {
              "title": "Binary Search & Divide-and-Conquer",
              "timestampSeconds": 3000,
              "timestampLabel": "50:00"
            },
            {
              "title": "Hands-on Practice: Classic Array & String Interview Questions",
              "timestampSeconds": 3600,
              "timestampLabel": "60:00"
            }
          ],
          "keyTakeaways": [
            "Foundational mental models and terminology for Data Structures & Algorithms",
            "Writing clean, tested code following industry best practices",
            "Building confidence through hands-on practical exercises"
          ]
        },
        "topicVideos": [
          {
            "id": "data-structures-algorithms-b-1",
            "topicNumber": 1,
            "title": "Topic 1: Algorithmic Thinking & Asymptotic Big-O Complexity",
            "youtubeId": "v4cd1O4zkGw",
            "channel": "freeCodeCamp.org",
            "duration": "22 min",
            "description": "Detailed video walkthrough covering Algorithmic Thinking & Asymptotic Big-O Complexity. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Algorithmic Thinking & Asymptotic Big-O Complexity mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Algorithmic Thinking & Asymptotic Big-O Complexity concepts."
          },
          {
            "id": "data-structures-algorithms-b-2",
            "topicNumber": 2,
            "title": "Topic 2: Arrays & Two-Pointer Search Techniques",
            "youtubeId": "RBSGKlAvoiM",
            "channel": "freeCodeCamp.org",
            "duration": "26 min",
            "description": "Detailed video walkthrough covering Arrays & Two-Pointer Search Techniques. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Arrays & Two-Pointer Search Techniques mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Arrays & Two-Pointer Search Techniques concepts."
          },
          {
            "id": "data-structures-algorithms-b-3",
            "topicNumber": 3,
            "title": "Topic 3: Singly & Doubly Linked Lists Architecture",
            "youtubeId": "WwfhLC16bis",
            "channel": "freeCodeCamp.org",
            "duration": "28 min",
            "description": "Detailed video walkthrough covering Singly & Doubly Linked Lists Architecture. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Singly & Doubly Linked Lists Architecture mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Singly & Doubly Linked Lists Architecture concepts."
          },
          {
            "id": "data-structures-algorithms-b-4",
            "topicNumber": 4,
            "title": "Topic 4: Stacks, Queues & Monotonic Patterns",
            "youtubeId": "1BxFw34jTfE",
            "channel": "freeCodeCamp.org",
            "duration": "24 min",
            "description": "Detailed video walkthrough covering Stacks, Queues & Monotonic Patterns. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Stacks, Queues & Monotonic Patterns mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Stacks, Queues & Monotonic Patterns concepts."
          },
          {
            "id": "data-structures-algorithms-b-5",
            "topicNumber": 5,
            "title": "Topic 5: Hash Tables & Collision Resolution Mechanisms",
            "youtubeId": "shs0KM3wKv8",
            "channel": "freeCodeCamp.org",
            "duration": "25 min",
            "description": "Detailed video walkthrough covering Hash Tables & Collision Resolution Mechanisms. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Hash Tables & Collision Resolution Mechanisms mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Hash Tables & Collision Resolution Mechanisms concepts."
          },
          {
            "id": "data-structures-algorithms-b-6",
            "topicNumber": 6,
            "title": "Topic 6: Binary Search & Divide-and-Conquer",
            "youtubeId": "fAAZ2cD_L2s",
            "channel": "freeCodeCamp.org",
            "duration": "27 min",
            "description": "Detailed video walkthrough covering Binary Search & Divide-and-Conquer. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Binary Search & Divide-and-Conquer mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Binary Search & Divide-and-Conquer concepts."
          },
          {
            "id": "data-structures-algorithms-b-7",
            "topicNumber": 7,
            "title": "Topic 7: Hands-on Practice: Classic Array & String Interview Questions",
            "youtubeId": "kPRA0W1kECg",
            "channel": "NeetCode",
            "duration": "35 min",
            "description": "Detailed video walkthrough covering Hands-on Practice: Classic Array & String Interview Questions. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Hands-on Practice: Classic Array & String Interview Questions mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Hands-on Practice: Classic Array & String Interview Questions concepts."
          }
        ]
      },
      "intermediate": {
        "level": "intermediate",
        "levelLabel": "Intermediate Level",
        "badge": "Level 2: Practical Mastery",
        "completeVideo": {
          "youtubeId": "BBpAmxU_NQo",
          "title": "Data Structures & Algorithms - Complete Intermediate Masterclass",
          "channel": "NeetCode",
          "duration": "3 hr 45 min",
          "description": "Intermediate structures: Trees, Heaps, Priority Queues, and Graph Traversals.",
          "topicsCovered": [
            {
              "title": "Binary Search Trees (BST) & Tree Traversals (DFS/BFS)",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Heaps, Priority Queues & Heap Sort Algorithm",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Graph Representations & Breadth-First Search (BFS)",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Depth-First Search (DFS) & Topological Sort",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Dijkstra's Shortest Path Algorithm",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            },
            {
              "title": "Intermediate Project: Network Routing Simulator",
              "timestampSeconds": 3000,
              "timestampLabel": "50:00"
            }
          ],
          "keyTakeaways": [
            "Practical design patterns and real-world implementations in Data Structures & Algorithms",
            "Optimizing execution performance and handling edge cases",
            "Connecting individual components into comprehensive systems"
          ]
        },
        "topicVideos": [
          {
            "id": "data-structures-algorithms-i-1",
            "topicNumber": 1,
            "title": "Topic 1: Binary Search Trees (BST) & Tree Traversals (DFS/BFS)",
            "youtubeId": "fAAZ2cD_L2s",
            "channel": "freeCodeCamp.org",
            "duration": "30 min",
            "description": "Intermediate technical depth on Binary Search Trees (BST) & Tree Traversals (DFS/BFS). Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Binary Search Trees (BST) & Tree Traversals (DFS/BFS) implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Binary Search Trees (BST) & Tree Traversals (DFS/BFS) with tests."
          },
          {
            "id": "data-structures-algorithms-i-2",
            "topicNumber": 2,
            "title": "Topic 2: Heaps, Priority Queues & Heap Sort Algorithm",
            "youtubeId": "tWVWeAqZ0WU",
            "channel": "NeetCode",
            "duration": "25 min",
            "description": "Intermediate technical depth on Heaps, Priority Queues & Heap Sort Algorithm. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Heaps, Priority Queues & Heap Sort Algorithm implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Heaps, Priority Queues & Heap Sort Algorithm with tests."
          },
          {
            "id": "data-structures-algorithms-i-3",
            "topicNumber": 3,
            "title": "Topic 3: Graph Representations & Breadth-First Search (BFS)",
            "youtubeId": "tWVWeAqZ0WU",
            "channel": "freeCodeCamp.org",
            "duration": "32 min",
            "description": "Intermediate technical depth on Graph Representations & Breadth-First Search (BFS). Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Graph Representations & Breadth-First Search (BFS) implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Graph Representations & Breadth-First Search (BFS) with tests."
          },
          {
            "id": "data-structures-algorithms-i-4",
            "topicNumber": 4,
            "title": "Topic 4: Depth-First Search (DFS) & Topological Sort",
            "youtubeId": "tWVWeAqZ0WU",
            "channel": "NeetCode",
            "duration": "28 min",
            "description": "Intermediate technical depth on Depth-First Search (DFS) & Topological Sort. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Depth-First Search (DFS) & Topological Sort implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Depth-First Search (DFS) & Topological Sort with tests."
          },
          {
            "id": "data-structures-algorithms-i-5",
            "topicNumber": 5,
            "title": "Topic 5: Dijkstra's Shortest Path Algorithm",
            "youtubeId": "BBpAmxU_NQo",
            "channel": "freeCodeCamp.org",
            "duration": "30 min",
            "description": "Intermediate technical depth on Dijkstra's Shortest Path Algorithm. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Dijkstra's Shortest Path Algorithm implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Dijkstra's Shortest Path Algorithm with tests."
          },
          {
            "id": "data-structures-algorithms-i-6",
            "topicNumber": 6,
            "title": "Topic 6: Intermediate Project: Network Routing Simulator",
            "youtubeId": "kPRA0W1kECg",
            "channel": "NeetCode",
            "duration": "40 min",
            "description": "Intermediate technical depth on Intermediate Project: Network Routing Simulator. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Intermediate Project: Network Routing Simulator implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Intermediate Project: Network Routing Simulator with tests."
          }
        ]
      },
      "advanced": {
        "level": "advanced",
        "levelLabel": "Advanced Level",
        "badge": "Level 3: Job-Ready / Expert",
        "completeVideo": {
          "youtubeId": "oBt53YbR9Kk",
          "title": "Data Structures & Algorithms - Advanced Architectural Deep Dive",
          "channel": "freeCodeCamp.org",
          "duration": "5 hr 10 min",
          "description": "Advanced Dynamic Programming, Memoization, Disjoint Sets, and Trie structures.",
          "topicsCovered": [
            {
              "title": "Dynamic Programming: 1D Memoization & Tabulation",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "2D Dynamic Programming on Grids & Strings",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Trie Data Structure for Prefix Search & Autocomplete",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Disjoint Set Union (Union-Find) & Kruskal's MST",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Bitmask Dynamic Programming & Combinatorics",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Enterprise scalability and architecture for Data Structures & Algorithms",
            "Diagnosing subtle concurrency, memory, and performance bugs",
            "Preparing for senior engineering interviews and production operations"
          ]
        },
        "topicVideos": [
          {
            "id": "data-structures-algorithms-a-1",
            "topicNumber": 1,
            "title": "Topic 1: Dynamic Programming: 1D Memoization & Tabulation",
            "youtubeId": "oBt53YbR9Kk",
            "channel": "freeCodeCamp.org",
            "duration": "35 min",
            "description": "Advanced architectural and production considerations for Dynamic Programming: 1D Memoization & Tabulation. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Dynamic Programming: 1D Memoization & Tabulation",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Dynamic Programming: 1D Memoization & Tabulation."
          },
          {
            "id": "data-structures-algorithms-a-2",
            "topicNumber": 2,
            "title": "Topic 2: 2D Dynamic Programming on Grids & Strings",
            "youtubeId": "oBt53YbR9Kk",
            "channel": "NeetCode",
            "duration": "38 min",
            "description": "Advanced architectural and production considerations for 2D Dynamic Programming on Grids & Strings. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for 2D Dynamic Programming on Grids & Strings",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for 2D Dynamic Programming on Grids & Strings."
          },
          {
            "id": "data-structures-algorithms-a-3",
            "topicNumber": 3,
            "title": "Topic 3: Trie Data Structure for Prefix Search & Autocomplete",
            "youtubeId": "BBpAmxU_NQo",
            "channel": "freeCodeCamp.org",
            "duration": "26 min",
            "description": "Advanced architectural and production considerations for Trie Data Structure for Prefix Search & Autocomplete. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Trie Data Structure for Prefix Search & Autocomplete",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Trie Data Structure for Prefix Search & Autocomplete."
          },
          {
            "id": "data-structures-algorithms-a-4",
            "topicNumber": 4,
            "title": "Topic 4: Disjoint Set Union (Union-Find) & Kruskal's MST",
            "youtubeId": "tWVWeAqZ0WU",
            "channel": "NeetCode",
            "duration": "30 min",
            "description": "Advanced architectural and production considerations for Disjoint Set Union (Union-Find) & Kruskal's MST. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Disjoint Set Union (Union-Find) & Kruskal's MST",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Disjoint Set Union (Union-Find) & Kruskal's MST."
          },
          {
            "id": "data-structures-algorithms-a-5",
            "topicNumber": 5,
            "title": "Topic 5: Bitmask Dynamic Programming & Combinatorics",
            "youtubeId": "oBt53YbR9Kk",
            "channel": "freeCodeCamp.org",
            "duration": "32 min",
            "description": "Advanced architectural and production considerations for Bitmask Dynamic Programming & Combinatorics. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Bitmask Dynamic Programming & Combinatorics",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Bitmask Dynamic Programming & Combinatorics."
          }
        ]
      }
    }
  },
  "git-github": {
    "courseSlug": "git-github",
    "courseTitle": "Git & GitHub Mastery",
    "levels": {
      "beginner": {
        "level": "beginner",
        "levelLabel": "Beginner Level",
        "badge": "Level 1: Foundations",
        "completeVideo": {
          "youtubeId": "RGOj5yH7evk",
          "title": "Git & GitHub Mastery - Complete Beginner Course",
          "channel": "freeCodeCamp.org",
          "duration": "1 hr 08 min",
          "description": "Master distributed version control: staging, commits, branches, and GitHub pull requests.",
          "topicsCovered": [
            {
              "title": "Version Control Fundamentals & The Commit DAG",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Configuring Git & Initializing Local Repositories",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "The Three Trees: Working Directory, Staging & HEAD",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Committing Changes & Viewing Detailed History",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Branching Workflows & Fast-Forward Merging",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            },
            {
              "title": "Pushing to Remote GitHub Repositories",
              "timestampSeconds": 3000,
              "timestampLabel": "50:00"
            },
            {
              "title": "Hands-on Practice: Creating Pull Requests & Resolving Conflicts",
              "timestampSeconds": 3600,
              "timestampLabel": "60:00"
            }
          ],
          "keyTakeaways": [
            "Foundational mental models and terminology for Git & GitHub Mastery",
            "Writing clean, tested code following industry best practices",
            "Building confidence through hands-on practical exercises"
          ]
        },
        "topicVideos": [
          {
            "id": "git-github-b-1",
            "topicNumber": 1,
            "title": "Topic 1: Version Control Fundamentals & The Commit DAG",
            "youtubeId": "8JJ101D3knE",
            "channel": "Fireship",
            "duration": "10 min",
            "description": "Detailed video walkthrough covering Version Control Fundamentals & The Commit DAG. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Version Control Fundamentals & The Commit DAG mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Version Control Fundamentals & The Commit DAG concepts."
          },
          {
            "id": "git-github-b-2",
            "topicNumber": 2,
            "title": "Topic 2: Configuring Git & Initializing Local Repositories",
            "youtubeId": "DVRQoVRzMIY",
            "channel": "Programming with Mosh",
            "duration": "15 min",
            "description": "Detailed video walkthrough covering Configuring Git & Initializing Local Repositories. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Configuring Git & Initializing Local Repositories mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Configuring Git & Initializing Local Repositories concepts."
          },
          {
            "id": "git-github-b-3",
            "topicNumber": 3,
            "title": "Topic 3: The Three Trees: Working Directory, Staging & HEAD",
            "youtubeId": "us8tLmsM1_I",
            "channel": "Traversy Media",
            "duration": "20 min",
            "description": "Detailed video walkthrough covering The Three Trees: Working Directory, Staging & HEAD. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental The Three Trees: Working Directory, Staging & HEAD mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating The Three Trees: Working Directory, Staging & HEAD concepts."
          },
          {
            "id": "git-github-b-4",
            "topicNumber": 4,
            "title": "Topic 4: Committing Changes & Viewing Detailed History",
            "youtubeId": "us8tLmsM1_I",
            "channel": "freeCodeCamp.org",
            "duration": "18 min",
            "description": "Detailed video walkthrough covering Committing Changes & Viewing Detailed History. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Committing Changes & Viewing Detailed History mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Committing Changes & Viewing Detailed History concepts."
          },
          {
            "id": "git-github-b-5",
            "topicNumber": 5,
            "title": "Topic 5: Branching Workflows & Fast-Forward Merging",
            "youtubeId": "e2IbNHi4uCI",
            "channel": "Amigoscode",
            "duration": "22 min",
            "description": "Detailed video walkthrough covering Branching Workflows & Fast-Forward Merging. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Branching Workflows & Fast-Forward Merging mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Branching Workflows & Fast-Forward Merging concepts."
          },
          {
            "id": "git-github-b-6",
            "topicNumber": 6,
            "title": "Topic 6: Pushing to Remote GitHub Repositories",
            "youtubeId": "nhNq2kIvi9s",
            "channel": "freeCodeCamp.org",
            "duration": "20 min",
            "description": "Detailed video walkthrough covering Pushing to Remote GitHub Repositories. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Pushing to Remote GitHub Repositories mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Pushing to Remote GitHub Repositories concepts."
          },
          {
            "id": "git-github-b-7",
            "topicNumber": 7,
            "title": "Topic 7: Hands-on Practice: Creating Pull Requests & Resolving Conflicts",
            "youtubeId": "J_Clau10Few",
            "channel": "Colt Steele",
            "duration": "25 min",
            "description": "Detailed video walkthrough covering Hands-on Practice: Creating Pull Requests & Resolving Conflicts. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Hands-on Practice: Creating Pull Requests & Resolving Conflicts mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Hands-on Practice: Creating Pull Requests & Resolving Conflicts concepts."
          }
        ]
      },
      "intermediate": {
        "level": "intermediate",
        "levelLabel": "Intermediate Level",
        "badge": "Level 2: Practical Mastery",
        "completeVideo": {
          "youtubeId": "DVRQoVRzMIY",
          "title": "Git & GitHub Mastery - Complete Intermediate Masterclass",
          "channel": "Programming with Mosh",
          "duration": "1 hr 09 min",
          "description": "Intermediate Git: interactive rebase, stashing, cherry-picking, and bisect.",
          "topicsCovered": [
            {
              "title": "Rebase vs Merge: Maintaining a Clean Linear History",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Stashing Uncommitted Work & Branch Switching",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Cherry-Picking Commits Across Branches",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Interactive Rebase (git rebase -i) & Squashing",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Debugging Regressions with git bisect",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Practical design patterns and real-world implementations in Git & GitHub Mastery",
            "Optimizing execution performance and handling edge cases",
            "Connecting individual components into comprehensive systems"
          ]
        },
        "topicVideos": [
          {
            "id": "git-github-i-1",
            "topicNumber": 1,
            "title": "Topic 1: Rebase vs Merge: Maintaining a Clean Linear History",
            "youtubeId": "e2IbNHi4uCI",
            "channel": "Amigoscode",
            "duration": "20 min",
            "description": "Intermediate technical depth on Rebase vs Merge: Maintaining a Clean Linear History. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Rebase vs Merge: Maintaining a Clean Linear History implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Rebase vs Merge: Maintaining a Clean Linear History with tests."
          },
          {
            "id": "git-github-i-2",
            "topicNumber": 2,
            "title": "Topic 2: Stashing Uncommitted Work & Branch Switching",
            "youtubeId": "DVRQoVRzMIY",
            "channel": "Programming with Mosh",
            "duration": "15 min",
            "description": "Intermediate technical depth on Stashing Uncommitted Work & Branch Switching. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Stashing Uncommitted Work & Branch Switching implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Stashing Uncommitted Work & Branch Switching with tests."
          },
          {
            "id": "git-github-i-3",
            "topicNumber": 3,
            "title": "Topic 3: Cherry-Picking Commits Across Branches",
            "youtubeId": "J_Clau10Few",
            "channel": "Colt Steele",
            "duration": "16 min",
            "description": "Intermediate technical depth on Cherry-Picking Commits Across Branches. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Cherry-Picking Commits Across Branches implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Cherry-Picking Commits Across Branches with tests."
          },
          {
            "id": "git-github-i-4",
            "topicNumber": 4,
            "title": "Topic 4: Interactive Rebase (git rebase -i) & Squashing",
            "youtubeId": "e2IbNHi4uCI",
            "channel": "Amigoscode",
            "duration": "24 min",
            "description": "Intermediate technical depth on Interactive Rebase (git rebase -i) & Squashing. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Interactive Rebase (git rebase -i) & Squashing implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Interactive Rebase (git rebase -i) & Squashing with tests."
          },
          {
            "id": "git-github-i-5",
            "topicNumber": 5,
            "title": "Topic 5: Debugging Regressions with git bisect",
            "youtubeId": "8JJ101D3knE",
            "channel": "Fireship",
            "duration": "18 min",
            "description": "Intermediate technical depth on Debugging Regressions with git bisect. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Debugging Regressions with git bisect implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Debugging Regressions with git bisect with tests."
          }
        ]
      },
      "advanced": {
        "level": "advanced",
        "levelLabel": "Advanced Level",
        "badge": "Level 3: Job-Ready / Expert",
        "completeVideo": {
          "youtubeId": "nhNq2kIvi9s",
          "title": "Git & GitHub Mastery - Advanced Architectural Deep Dive",
          "channel": "freeCodeCamp.org",
          "duration": "2 hr 15 min",
          "description": "Advanced Git workflows, submodules, monorepos, and GitHub Actions CI/CD automation.",
          "topicsCovered": [
            {
              "title": "Git Submodules & Monorepo Management",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Writing Custom Git Hooks for Linting & Pre-Commit",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Automating Releases with Semantic Versioning & Tags",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "GitHub Actions Workflows for Continuous Integration",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Recovering Lost Commits with git reflog",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Enterprise scalability and architecture for Git & GitHub Mastery",
            "Diagnosing subtle concurrency, memory, and performance bugs",
            "Preparing for senior engineering interviews and production operations"
          ]
        },
        "topicVideos": [
          {
            "id": "git-github-a-1",
            "topicNumber": 1,
            "title": "Topic 1: Git Submodules & Monorepo Management",
            "youtubeId": "nhNq2kIvi9s",
            "channel": "freeCodeCamp.org",
            "duration": "28 min",
            "description": "Advanced architectural and production considerations for Git Submodules & Monorepo Management. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Git Submodules & Monorepo Management",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Git Submodules & Monorepo Management."
          },
          {
            "id": "git-github-a-2",
            "topicNumber": 2,
            "title": "Topic 2: Writing Custom Git Hooks for Linting & Pre-Commit",
            "youtubeId": "8JJ101D3knE",
            "channel": "Fireship",
            "duration": "22 min",
            "description": "Advanced architectural and production considerations for Writing Custom Git Hooks for Linting & Pre-Commit. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Writing Custom Git Hooks for Linting & Pre-Commit",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Writing Custom Git Hooks for Linting & Pre-Commit."
          },
          {
            "id": "git-github-a-3",
            "topicNumber": 3,
            "title": "Topic 3: Automating Releases with Semantic Versioning & Tags",
            "youtubeId": "J_Clau10Few",
            "channel": "Colt Steele",
            "duration": "25 min",
            "description": "Advanced architectural and production considerations for Automating Releases with Semantic Versioning & Tags. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Automating Releases with Semantic Versioning & Tags",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Automating Releases with Semantic Versioning & Tags."
          },
          {
            "id": "git-github-a-4",
            "topicNumber": 4,
            "title": "Topic 4: GitHub Actions Workflows for Continuous Integration",
            "youtubeId": "nhNq2kIvi9s",
            "channel": "freeCodeCamp.org",
            "duration": "35 min",
            "description": "Advanced architectural and production considerations for GitHub Actions Workflows for Continuous Integration. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for GitHub Actions Workflows for Continuous Integration",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for GitHub Actions Workflows for Continuous Integration."
          },
          {
            "id": "git-github-a-5",
            "topicNumber": 5,
            "title": "Topic 5: Recovering Lost Commits with git reflog",
            "youtubeId": "DVRQoVRzMIY",
            "channel": "Programming with Mosh",
            "duration": "20 min",
            "description": "Advanced architectural and production considerations for Recovering Lost Commits with git reflog. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Recovering Lost Commits with git reflog",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Recovering Lost Commits with git reflog."
          }
        ]
      }
    }
  },
  "cloud-computing": {
    "courseSlug": "cloud-computing",
    "courseTitle": "Cloud Computing Fundamentals",
    "levels": {
      "beginner": {
        "level": "beginner",
        "levelLabel": "Beginner Level",
        "badge": "Level 1: Foundations",
        "completeVideo": {
          "youtubeId": "SOTamWNgDKc",
          "title": "Cloud Computing Fundamentals - Complete Beginner Course",
          "channel": "freeCodeCamp.org",
          "duration": "13 hr 50 min",
          "description": "Complete cloud bootcamp covering AWS architecture, IAM, EC2 compute, S3 storage, and VPCs.",
          "topicsCovered": [
            {
              "title": "What is Cloud Computing? IaaS, PaaS, SaaS Models",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Global Cloud Infrastructure: Regions & Availability Zones",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Identity & Access Management (IAM): Users, Roles & Policies",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Compute Services: Amazon EC2 Instances & Key Pairs",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Object & Block Storage: Amazon S3 & EBS Volumes",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            },
            {
              "title": "Virtual Private Cloud (VPC) Subnets & Security Groups",
              "timestampSeconds": 3000,
              "timestampLabel": "50:00"
            },
            {
              "title": "Cloud Capstone: Deploying a Scalable Web Application",
              "timestampSeconds": 3600,
              "timestampLabel": "60:00"
            }
          ],
          "keyTakeaways": [
            "Foundational mental models and terminology for Cloud Computing Fundamentals",
            "Writing clean, tested code following industry best practices",
            "Building confidence through hands-on practical exercises"
          ]
        },
        "topicVideos": [
          {
            "id": "cloud-computing-b-1",
            "topicNumber": 1,
            "title": "Topic 1: What is Cloud Computing? IaaS, PaaS, SaaS Models",
            "youtubeId": "M988_VALKmE",
            "channel": "Fireship",
            "duration": "12 min",
            "description": "Detailed video walkthrough covering What is Cloud Computing? IaaS, PaaS, SaaS Models. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental What is Cloud Computing? IaaS, PaaS, SaaS Models mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating What is Cloud Computing? IaaS, PaaS, SaaS Models concepts."
          },
          {
            "id": "cloud-computing-b-2",
            "topicNumber": 2,
            "title": "Topic 2: Global Cloud Infrastructure: Regions & Availability Zones",
            "youtubeId": "SOTamWNgDKc",
            "channel": "freeCodeCamp.org",
            "duration": "24 min",
            "description": "Detailed video walkthrough covering Global Cloud Infrastructure: Regions & Availability Zones. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Global Cloud Infrastructure: Regions & Availability Zones mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Global Cloud Infrastructure: Regions & Availability Zones concepts."
          },
          {
            "id": "cloud-computing-b-3",
            "topicNumber": 3,
            "title": "Topic 3: Identity & Access Management (IAM): Users, Roles & Policies",
            "youtubeId": "i_4aYj5F0uU",
            "channel": "freeCodeCamp.org",
            "duration": "30 min",
            "description": "Detailed video walkthrough covering Identity & Access Management (IAM): Users, Roles & Policies. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Identity & Access Management (IAM): Users, Roles & Policies mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Identity & Access Management (IAM): Users, Roles & Policies concepts."
          },
          {
            "id": "cloud-computing-b-4",
            "topicNumber": 4,
            "title": "Topic 4: Compute Services: Amazon EC2 Instances & Key Pairs",
            "youtubeId": "dhxR98gY6Hk",
            "channel": "freeCodeCamp.org",
            "duration": "32 min",
            "description": "Detailed video walkthrough covering Compute Services: Amazon EC2 Instances & Key Pairs. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Compute Services: Amazon EC2 Instances & Key Pairs mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Compute Services: Amazon EC2 Instances & Key Pairs concepts."
          },
          {
            "id": "cloud-computing-b-5",
            "topicNumber": 5,
            "title": "Topic 5: Object & Block Storage: Amazon S3 & EBS Volumes",
            "youtubeId": "1_wOQ6-6r90",
            "channel": "freeCodeCamp.org",
            "duration": "28 min",
            "description": "Detailed video walkthrough covering Object & Block Storage: Amazon S3 & EBS Volumes. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Object & Block Storage: Amazon S3 & EBS Volumes mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Object & Block Storage: Amazon S3 & EBS Volumes concepts."
          },
          {
            "id": "cloud-computing-b-6",
            "topicNumber": 6,
            "title": "Topic 6: Virtual Private Cloud (VPC) Subnets & Security Groups",
            "youtubeId": "hiKPPy583cg",
            "channel": "freeCodeCamp.org",
            "duration": "34 min",
            "description": "Detailed video walkthrough covering Virtual Private Cloud (VPC) Subnets & Security Groups. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Virtual Private Cloud (VPC) Subnets & Security Groups mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Virtual Private Cloud (VPC) Subnets & Security Groups concepts."
          },
          {
            "id": "cloud-computing-b-7",
            "topicNumber": 7,
            "title": "Topic 7: Cloud Capstone: Deploying a Scalable Web Application",
            "youtubeId": "2LaAJq1lB1Q",
            "channel": "Simplilearn",
            "duration": "40 min",
            "description": "Detailed video walkthrough covering Cloud Capstone: Deploying a Scalable Web Application. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Cloud Capstone: Deploying a Scalable Web Application mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Cloud Capstone: Deploying a Scalable Web Application concepts."
          }
        ]
      },
      "intermediate": {
        "level": "intermediate",
        "levelLabel": "Intermediate Level",
        "badge": "Level 2: Practical Mastery",
        "completeVideo": {
          "youtubeId": "2LaAJq1lB1Q",
          "title": "Cloud Computing Fundamentals - Complete Intermediate Masterclass",
          "channel": "Simplilearn",
          "duration": "2 hr 45 min",
          "description": "Intermediate Cloud: Serverless Lambda, Load Balancers, Auto-Scaling, and RDS databases.",
          "topicsCovered": [
            {
              "title": "Serverless Compute with AWS Lambda & API Gateway",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Relational Database Service (RDS) & Multi-AZ Failover",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Application Load Balancers (ALB) & Auto-Scaling Groups",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "CloudWatch Monitoring, Alarms & Logs",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Intermediate Capstone: High-Availability Architecture",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Practical design patterns and real-world implementations in Cloud Computing Fundamentals",
            "Optimizing execution performance and handling edge cases",
            "Connecting individual components into comprehensive systems"
          ]
        },
        "topicVideos": [
          {
            "id": "cloud-computing-i-1",
            "topicNumber": 1,
            "title": "Topic 1: Serverless Compute with AWS Lambda & API Gateway",
            "youtubeId": "eOBq__h4OJ4",
            "channel": "Fireship",
            "duration": "24 min",
            "description": "Intermediate technical depth on Serverless Compute with AWS Lambda & API Gateway. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Serverless Compute with AWS Lambda & API Gateway implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Serverless Compute with AWS Lambda & API Gateway with tests."
          },
          {
            "id": "cloud-computing-i-2",
            "topicNumber": 2,
            "title": "Topic 2: Relational Database Service (RDS) & Multi-AZ Failover",
            "youtubeId": "SOTamWNgDKc",
            "channel": "freeCodeCamp.org",
            "duration": "28 min",
            "description": "Intermediate technical depth on Relational Database Service (RDS) & Multi-AZ Failover. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Relational Database Service (RDS) & Multi-AZ Failover implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Relational Database Service (RDS) & Multi-AZ Failover with tests."
          },
          {
            "id": "cloud-computing-i-3",
            "topicNumber": 3,
            "title": "Topic 3: Application Load Balancers (ALB) & Auto-Scaling Groups",
            "youtubeId": "hiKPPy583cg",
            "channel": "freeCodeCamp.org",
            "duration": "32 min",
            "description": "Intermediate technical depth on Application Load Balancers (ALB) & Auto-Scaling Groups. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Application Load Balancers (ALB) & Auto-Scaling Groups implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Application Load Balancers (ALB) & Auto-Scaling Groups with tests."
          },
          {
            "id": "cloud-computing-i-4",
            "topicNumber": 4,
            "title": "Topic 4: CloudWatch Monitoring, Alarms & Logs",
            "youtubeId": "2LaAJq1lB1Q",
            "channel": "Simplilearn",
            "duration": "22 min",
            "description": "Intermediate technical depth on CloudWatch Monitoring, Alarms & Logs. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze CloudWatch Monitoring, Alarms & Logs implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing CloudWatch Monitoring, Alarms & Logs with tests."
          },
          {
            "id": "cloud-computing-i-5",
            "topicNumber": 5,
            "title": "Topic 5: Intermediate Capstone: High-Availability Architecture",
            "youtubeId": "dhxR98gY6Hk",
            "channel": "freeCodeCamp.org",
            "duration": "38 min",
            "description": "Intermediate technical depth on Intermediate Capstone: High-Availability Architecture. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Intermediate Capstone: High-Availability Architecture implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Intermediate Capstone: High-Availability Architecture with tests."
          }
        ]
      },
      "advanced": {
        "level": "advanced",
        "levelLabel": "Advanced Level",
        "badge": "Level 3: Job-Ready / Expert",
        "completeVideo": {
          "youtubeId": "hiKPPy583cg",
          "title": "Cloud Computing Fundamentals - Advanced Architectural Deep Dive",
          "channel": "freeCodeCamp.org",
          "duration": "4 hr 10 min",
          "description": "Advanced Cloud: Infrastructure as Code (Terraform), ECS/EKS microservices, and hybrid cloud.",
          "topicsCovered": [
            {
              "title": "Infrastructure as Code with Terraform & AWS",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Container Orchestration with Amazon ECS & EKS",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Cloud Security Posture Management & KMS Encryption",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Disaster Recovery Strategies: Backup & Restore to Multi-Region",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Cost Optimization & FinOps Best Practices",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Enterprise scalability and architecture for Cloud Computing Fundamentals",
            "Diagnosing subtle concurrency, memory, and performance bugs",
            "Preparing for senior engineering interviews and production operations"
          ]
        },
        "topicVideos": [
          {
            "id": "cloud-computing-a-1",
            "topicNumber": 1,
            "title": "Topic 1: Infrastructure as Code with Terraform & AWS",
            "youtubeId": "7xngnjfIlK4",
            "channel": "freeCodeCamp.org",
            "duration": "35 min",
            "description": "Advanced architectural and production considerations for Infrastructure as Code with Terraform & AWS. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Infrastructure as Code with Terraform & AWS",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Infrastructure as Code with Terraform & AWS."
          },
          {
            "id": "cloud-computing-a-2",
            "topicNumber": 2,
            "title": "Topic 2: Container Orchestration with Amazon ECS & EKS",
            "youtubeId": "X48VuDVv0do",
            "channel": "TechWorld with Nana",
            "duration": "38 min",
            "description": "Advanced architectural and production considerations for Container Orchestration with Amazon ECS & EKS. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Container Orchestration with Amazon ECS & EKS",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Container Orchestration with Amazon ECS & EKS."
          },
          {
            "id": "cloud-computing-a-3",
            "topicNumber": 3,
            "title": "Topic 3: Cloud Security Posture Management & KMS Encryption",
            "youtubeId": "i_4aYj5F0uU",
            "channel": "freeCodeCamp.org",
            "duration": "30 min",
            "description": "Advanced architectural and production considerations for Cloud Security Posture Management & KMS Encryption. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Cloud Security Posture Management & KMS Encryption",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Cloud Security Posture Management & KMS Encryption."
          },
          {
            "id": "cloud-computing-a-4",
            "topicNumber": 4,
            "title": "Topic 4: Disaster Recovery Strategies: Backup & Restore to Multi-Region",
            "youtubeId": "SOTamWNgDKc",
            "channel": "freeCodeCamp.org",
            "duration": "28 min",
            "description": "Advanced architectural and production considerations for Disaster Recovery Strategies: Backup & Restore to Multi-Region. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Disaster Recovery Strategies: Backup & Restore to Multi-Region",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Disaster Recovery Strategies: Backup & Restore to Multi-Region."
          },
          {
            "id": "cloud-computing-a-5",
            "topicNumber": 5,
            "title": "Topic 5: Cost Optimization & FinOps Best Practices",
            "youtubeId": "2LaAJq1lB1Q",
            "channel": "Simplilearn",
            "duration": "24 min",
            "description": "Advanced architectural and production considerations for Cost Optimization & FinOps Best Practices. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Cost Optimization & FinOps Best Practices",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Cost Optimization & FinOps Best Practices."
          }
        ]
      }
    }
  },
  "linux-system-administration": {
    "courseSlug": "linux-system-administration",
    "courseTitle": "Linux & System Administration",
    "levels": {
      "beginner": {
        "level": "beginner",
        "levelLabel": "Beginner Level",
        "badge": "Level 1: Foundations",
        "completeVideo": {
          "youtubeId": "sWbANNj4j_0",
          "title": "Linux & System Administration - Complete Beginner Course",
          "channel": "freeCodeCamp.org",
          "duration": "5 hr 50 min",
          "description": "Master the Linux command line, filesystem hierarchy, POSIX permissions, and system administration.",
          "topicsCovered": [
            {
              "title": "Linux Architecture & The Command Line Terminal",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Filesystem Navigation & Core Utilities (ls, cd, cp, mv)",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "File Permissions: chmod, chown & Octal Notation",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Streams, Pipes & Text Processing (grep, sed, awk)",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Process Management: ps, top, kill & Background Jobs",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            },
            {
              "title": "Networking Commands & Secure Remote Access (SSH)",
              "timestampSeconds": 3000,
              "timestampLabel": "50:00"
            },
            {
              "title": "Hands-on Practice: Automated Backup Bash Script",
              "timestampSeconds": 3600,
              "timestampLabel": "60:00"
            }
          ],
          "keyTakeaways": [
            "Foundational mental models and terminology for Linux & System Administration",
            "Writing clean, tested code following industry best practices",
            "Building confidence through hands-on practical exercises"
          ]
        },
        "topicVideos": [
          {
            "id": "linux-system-administration-b-1",
            "topicNumber": 1,
            "title": "Topic 1: Linux Architecture & The Command Line Terminal",
            "youtubeId": "V1y-mbWM3B8",
            "channel": "NetworkChuck",
            "duration": "18 min",
            "description": "Detailed video walkthrough covering Linux Architecture & The Command Line Terminal. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Linux Architecture & The Command Line Terminal mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Linux Architecture & The Command Line Terminal concepts."
          },
          {
            "id": "linux-system-administration-b-2",
            "topicNumber": 2,
            "title": "Topic 2: Filesystem Navigation & Core Utilities (ls, cd, cp, mv)",
            "youtubeId": "ZtqB5_3gkEg",
            "channel": "Traversy Media",
            "duration": "22 min",
            "description": "Detailed video walkthrough covering Filesystem Navigation & Core Utilities (ls, cd, cp, mv). Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Filesystem Navigation & Core Utilities (ls, cd, cp, mv) mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Filesystem Navigation & Core Utilities (ls, cd, cp, mv) concepts."
          },
          {
            "id": "linux-system-administration-b-3",
            "topicNumber": 3,
            "title": "Topic 3: File Permissions: chmod, chown & Octal Notation",
            "youtubeId": "msEx_M_xXqU",
            "channel": "NetworkChuck",
            "duration": "24 min",
            "description": "Detailed video walkthrough covering File Permissions: chmod, chown & Octal Notation. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental File Permissions: chmod, chown & Octal Notation mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating File Permissions: chmod, chown & Octal Notation concepts."
          },
          {
            "id": "linux-system-administration-b-4",
            "topicNumber": 4,
            "title": "Topic 4: Streams, Pipes & Text Processing (grep, sed, awk)",
            "youtubeId": "sWbANNj4j_0",
            "channel": "freeCodeCamp.org",
            "duration": "30 min",
            "description": "Detailed video walkthrough covering Streams, Pipes & Text Processing (grep, sed, awk). Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Streams, Pipes & Text Processing (grep, sed, awk) mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Streams, Pipes & Text Processing (grep, sed, awk) concepts."
          },
          {
            "id": "linux-system-administration-b-5",
            "topicNumber": 5,
            "title": "Topic 5: Process Management: ps, top, kill & Background Jobs",
            "youtubeId": "jF4k_K8bZ_g",
            "channel": "freeCodeCamp.org",
            "duration": "25 min",
            "description": "Detailed video walkthrough covering Process Management: ps, top, kill & Background Jobs. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Process Management: ps, top, kill & Background Jobs mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Process Management: ps, top, kill & Background Jobs concepts."
          },
          {
            "id": "linux-system-administration-b-6",
            "topicNumber": 6,
            "title": "Topic 6: Networking Commands & Secure Remote Access (SSH)",
            "youtubeId": "S_3_w1e_yGg",
            "channel": "NetworkChuck",
            "duration": "26 min",
            "description": "Detailed video walkthrough covering Networking Commands & Secure Remote Access (SSH). Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Networking Commands & Secure Remote Access (SSH) mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Networking Commands & Secure Remote Access (SSH) concepts."
          },
          {
            "id": "linux-system-administration-b-7",
            "topicNumber": 7,
            "title": "Topic 7: Hands-on Practice: Automated Backup Bash Script",
            "youtubeId": "tK9Oc6AEnR4",
            "channel": "freeCodeCamp.org",
            "duration": "35 min",
            "description": "Detailed video walkthrough covering Hands-on Practice: Automated Backup Bash Script. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Hands-on Practice: Automated Backup Bash Script mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Hands-on Practice: Automated Backup Bash Script concepts."
          }
        ]
      },
      "intermediate": {
        "level": "intermediate",
        "levelLabel": "Intermediate Level",
        "badge": "Level 2: Practical Mastery",
        "completeVideo": {
          "youtubeId": "V1y-mbWM3B8",
          "title": "Linux & System Administration - Complete Intermediate Masterclass",
          "channel": "NetworkChuck",
          "duration": "2 hr 20 min",
          "description": "Intermediate Linux: systemd services, disk management with LVM, cron jobs, and firewall security.",
          "topicsCovered": [
            {
              "title": "Managing System Services & Daemons with systemd",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Cron Jobs & Scheduled Automation Tasks",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Storage Management: Partitioning, Filesystems & LVM",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Firewall Configuration with UFW and iptables",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Intermediate Project: Hardened Production Web Server",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Practical design patterns and real-world implementations in Linux & System Administration",
            "Optimizing execution performance and handling edge cases",
            "Connecting individual components into comprehensive systems"
          ]
        },
        "topicVideos": [
          {
            "id": "linux-system-administration-i-1",
            "topicNumber": 1,
            "title": "Topic 1: Managing System Services & Daemons with systemd",
            "youtubeId": "jF4k_K8bZ_g",
            "channel": "freeCodeCamp.org",
            "duration": "25 min",
            "description": "Intermediate technical depth on Managing System Services & Daemons with systemd. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Managing System Services & Daemons with systemd implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Managing System Services & Daemons with systemd with tests."
          },
          {
            "id": "linux-system-administration-i-2",
            "topicNumber": 2,
            "title": "Topic 2: Cron Jobs & Scheduled Automation Tasks",
            "youtubeId": "tK9Oc6AEnR4",
            "channel": "freeCodeCamp.org",
            "duration": "20 min",
            "description": "Intermediate technical depth on Cron Jobs & Scheduled Automation Tasks. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Cron Jobs & Scheduled Automation Tasks implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Cron Jobs & Scheduled Automation Tasks with tests."
          },
          {
            "id": "linux-system-administration-i-3",
            "topicNumber": 3,
            "title": "Topic 3: Storage Management: Partitioning, Filesystems & LVM",
            "youtubeId": "sWbANNj4j_0",
            "channel": "freeCodeCamp.org",
            "duration": "32 min",
            "description": "Intermediate technical depth on Storage Management: Partitioning, Filesystems & LVM. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Storage Management: Partitioning, Filesystems & LVM implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Storage Management: Partitioning, Filesystems & LVM with tests."
          },
          {
            "id": "linux-system-administration-i-4",
            "topicNumber": 4,
            "title": "Topic 4: Firewall Configuration with UFW and iptables",
            "youtubeId": "S_3_w1e_yGg",
            "channel": "NetworkChuck",
            "duration": "24 min",
            "description": "Intermediate technical depth on Firewall Configuration with UFW and iptables. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Firewall Configuration with UFW and iptables implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Firewall Configuration with UFW and iptables with tests."
          },
          {
            "id": "linux-system-administration-i-5",
            "topicNumber": 5,
            "title": "Topic 5: Intermediate Project: Hardened Production Web Server",
            "youtubeId": "V1y-mbWM3B8",
            "channel": "NetworkChuck",
            "duration": "38 min",
            "description": "Intermediate technical depth on Intermediate Project: Hardened Production Web Server. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Intermediate Project: Hardened Production Web Server implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Intermediate Project: Hardened Production Web Server with tests."
          }
        ]
      },
      "advanced": {
        "level": "advanced",
        "levelLabel": "Advanced Level",
        "badge": "Level 3: Job-Ready / Expert",
        "completeVideo": {
          "youtubeId": "tK9Oc6AEnR4",
          "title": "Linux & System Administration - Advanced Architectural Deep Dive",
          "channel": "freeCodeCamp.org",
          "duration": "3 hr 45 min",
          "description": "Advanced Linux: Kernel tuning, cgroups, audit logs, and performance profiling.",
          "topicsCovered": [
            {
              "title": "Linux Kernel Internals, Modules & sysctl Tuning",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Resource Isolation with cgroups and Namespaces",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "System Performance Profiling with strace and perf",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "SELinux & AppArmor Mandatory Access Control",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Automated High-Availability Cluster Configuration",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Enterprise scalability and architecture for Linux & System Administration",
            "Diagnosing subtle concurrency, memory, and performance bugs",
            "Preparing for senior engineering interviews and production operations"
          ]
        },
        "topicVideos": [
          {
            "id": "linux-system-administration-a-1",
            "topicNumber": 1,
            "title": "Topic 1: Linux Kernel Internals, Modules & sysctl Tuning",
            "youtubeId": "sWbANNj4j_0",
            "channel": "freeCodeCamp.org",
            "duration": "32 min",
            "description": "Advanced architectural and production considerations for Linux Kernel Internals, Modules & sysctl Tuning. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Linux Kernel Internals, Modules & sysctl Tuning",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Linux Kernel Internals, Modules & sysctl Tuning."
          },
          {
            "id": "linux-system-administration-a-2",
            "topicNumber": 2,
            "title": "Topic 2: Resource Isolation with cgroups and Namespaces",
            "youtubeId": "jF4k_K8bZ_g",
            "channel": "freeCodeCamp.org",
            "duration": "30 min",
            "description": "Advanced architectural and production considerations for Resource Isolation with cgroups and Namespaces. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Resource Isolation with cgroups and Namespaces",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Resource Isolation with cgroups and Namespaces."
          },
          {
            "id": "linux-system-administration-a-3",
            "topicNumber": 3,
            "title": "Topic 3: System Performance Profiling with strace and perf",
            "youtubeId": "V1y-mbWM3B8",
            "channel": "NetworkChuck",
            "duration": "28 min",
            "description": "Advanced architectural and production considerations for System Performance Profiling with strace and perf. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for System Performance Profiling with strace and perf",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for System Performance Profiling with strace and perf."
          },
          {
            "id": "linux-system-administration-a-4",
            "topicNumber": 4,
            "title": "Topic 4: SELinux & AppArmor Mandatory Access Control",
            "youtubeId": "msEx_M_xXqU",
            "channel": "NetworkChuck",
            "duration": "26 min",
            "description": "Advanced architectural and production considerations for SELinux & AppArmor Mandatory Access Control. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for SELinux & AppArmor Mandatory Access Control",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for SELinux & AppArmor Mandatory Access Control."
          },
          {
            "id": "linux-system-administration-a-5",
            "topicNumber": 5,
            "title": "Topic 5: Automated High-Availability Cluster Configuration",
            "youtubeId": "tK9Oc6AEnR4",
            "channel": "freeCodeCamp.org",
            "duration": "35 min",
            "description": "Advanced architectural and production considerations for Automated High-Availability Cluster Configuration. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Automated High-Availability Cluster Configuration",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Automated High-Availability Cluster Configuration."
          }
        ]
      }
    }
  },
  "devops-engineering": {
    "courseSlug": "devops-engineering",
    "courseTitle": "DevOps & CI/CD Engineering",
    "levels": {
      "beginner": {
        "level": "beginner",
        "levelLabel": "Beginner Level",
        "badge": "Level 1: Foundations",
        "completeVideo": {
          "youtubeId": "j5Zsa_eOXeY",
          "title": "DevOps & CI/CD Engineering - Complete Beginner Course",
          "channel": "freeCodeCamp.org",
          "duration": "2 hr 15 min",
          "description": "Understand DevOps culture, Docker containerization, Kubernetes orchestration, and CI/CD pipelines.",
          "topicsCovered": [
            {
              "title": "What is DevOps & The Continuous Delivery Lifecycle?",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Docker Containers & Images from Scratch",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Writing Efficient Multi-Stage Dockerfiles",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Multi-Container Applications with Docker Compose",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Building CI Pipelines with GitHub Actions",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            },
            {
              "title": "Introduction to Kubernetes Architecture & Pods",
              "timestampSeconds": 3000,
              "timestampLabel": "50:00"
            },
            {
              "title": "Hands-on Project: Full Deployment Pipeline with Tests",
              "timestampSeconds": 3600,
              "timestampLabel": "60:00"
            }
          ],
          "keyTakeaways": [
            "Foundational mental models and terminology for DevOps & CI/CD Engineering",
            "Writing clean, tested code following industry best practices",
            "Building confidence through hands-on practical exercises"
          ]
        },
        "topicVideos": [
          {
            "id": "devops-engineering-b-1",
            "topicNumber": 1,
            "title": "Topic 1: What is DevOps & The Continuous Delivery Lifecycle?",
            "youtubeId": "0yWAtQ6wYNM",
            "channel": "Fireship",
            "duration": "12 min",
            "description": "Detailed video walkthrough covering What is DevOps & The Continuous Delivery Lifecycle?. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental What is DevOps & The Continuous Delivery Lifecycle? mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating What is DevOps & The Continuous Delivery Lifecycle? concepts."
          },
          {
            "id": "devops-engineering-b-2",
            "topicNumber": 2,
            "title": "Topic 2: Docker Containers & Images from Scratch",
            "youtubeId": "fqMOX6JJhGo",
            "channel": "freeCodeCamp.org",
            "duration": "30 min",
            "description": "Detailed video walkthrough covering Docker Containers & Images from Scratch. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Docker Containers & Images from Scratch mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Docker Containers & Images from Scratch concepts."
          },
          {
            "id": "devops-engineering-b-3",
            "topicNumber": 3,
            "title": "Topic 3: Writing Efficient Multi-Stage Dockerfiles",
            "youtubeId": "fqMOX6JJhGo",
            "channel": "TechWorld with Nana",
            "duration": "24 min",
            "description": "Detailed video walkthrough covering Writing Efficient Multi-Stage Dockerfiles. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Writing Efficient Multi-Stage Dockerfiles mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Writing Efficient Multi-Stage Dockerfiles concepts."
          },
          {
            "id": "devops-engineering-b-4",
            "topicNumber": 4,
            "title": "Topic 4: Multi-Container Applications with Docker Compose",
            "youtubeId": "HG6yLjYp_rY",
            "channel": "TechWorld with Nana",
            "duration": "28 min",
            "description": "Detailed video walkthrough covering Multi-Container Applications with Docker Compose. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Multi-Container Applications with Docker Compose mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Multi-Container Applications with Docker Compose concepts."
          },
          {
            "id": "devops-engineering-b-5",
            "topicNumber": 5,
            "title": "Topic 5: Building CI Pipelines with GitHub Actions",
            "youtubeId": "R8_veQiYt30",
            "channel": "freeCodeCamp.org",
            "duration": "32 min",
            "description": "Detailed video walkthrough covering Building CI Pipelines with GitHub Actions. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Building CI Pipelines with GitHub Actions mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Building CI Pipelines with GitHub Actions concepts."
          },
          {
            "id": "devops-engineering-b-6",
            "topicNumber": 6,
            "title": "Topic 6: Introduction to Kubernetes Architecture & Pods",
            "youtubeId": "X48VuDVv0do",
            "channel": "TechWorld with Nana",
            "duration": "26 min",
            "description": "Detailed video walkthrough covering Introduction to Kubernetes Architecture & Pods. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Introduction to Kubernetes Architecture & Pods mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Introduction to Kubernetes Architecture & Pods concepts."
          },
          {
            "id": "devops-engineering-b-7",
            "topicNumber": 7,
            "title": "Topic 7: Hands-on Project: Full Deployment Pipeline with Tests",
            "youtubeId": "9pZ2xmsSDdo",
            "channel": "TechWorld with Nana",
            "duration": "40 min",
            "description": "Detailed video walkthrough covering Hands-on Project: Full Deployment Pipeline with Tests. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Hands-on Project: Full Deployment Pipeline with Tests mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Hands-on Project: Full Deployment Pipeline with Tests concepts."
          }
        ]
      },
      "intermediate": {
        "level": "intermediate",
        "levelLabel": "Intermediate Level",
        "badge": "Level 2: Practical Mastery",
        "completeVideo": {
          "youtubeId": "9pZ2xmsSDdo",
          "title": "DevOps & CI/CD Engineering - Complete Intermediate Masterclass",
          "channel": "TechWorld with Nana",
          "duration": "3 hr 10 min",
          "description": "Intermediate DevOps: Kubernetes deployments, services, ingress controllers, and Helm charts.",
          "topicsCovered": [
            {
              "title": "Kubernetes Deployments, Rolling Updates & Services",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Kubernetes Ingress Controllers & TLS Certificates",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Package Management for Kubernetes with Helm",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Application Monitoring with Prometheus & Grafana",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Intermediate Project: Microservice Cluster Deployment",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Practical design patterns and real-world implementations in DevOps & CI/CD Engineering",
            "Optimizing execution performance and handling edge cases",
            "Connecting individual components into comprehensive systems"
          ]
        },
        "topicVideos": [
          {
            "id": "devops-engineering-i-1",
            "topicNumber": 1,
            "title": "Topic 1: Kubernetes Deployments, Rolling Updates & Services",
            "youtubeId": "X48VuDVv0do",
            "channel": "TechWorld with Nana",
            "duration": "32 min",
            "description": "Intermediate technical depth on Kubernetes Deployments, Rolling Updates & Services. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Kubernetes Deployments, Rolling Updates & Services implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Kubernetes Deployments, Rolling Updates & Services with tests."
          },
          {
            "id": "devops-engineering-i-2",
            "topicNumber": 2,
            "title": "Topic 2: Kubernetes Ingress Controllers & TLS Certificates",
            "youtubeId": "HG6yLjYp_rY",
            "channel": "TechWorld with Nana",
            "duration": "26 min",
            "description": "Intermediate technical depth on Kubernetes Ingress Controllers & TLS Certificates. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Kubernetes Ingress Controllers & TLS Certificates implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Kubernetes Ingress Controllers & TLS Certificates with tests."
          },
          {
            "id": "devops-engineering-i-3",
            "topicNumber": 3,
            "title": "Topic 3: Package Management for Kubernetes with Helm",
            "youtubeId": "9pZ2xmsSDdo",
            "channel": "TechWorld with Nana",
            "duration": "28 min",
            "description": "Intermediate technical depth on Package Management for Kubernetes with Helm. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Package Management for Kubernetes with Helm implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Package Management for Kubernetes with Helm with tests."
          },
          {
            "id": "devops-engineering-i-4",
            "topicNumber": 4,
            "title": "Topic 4: Application Monitoring with Prometheus & Grafana",
            "youtubeId": "R8_veQiYt30",
            "channel": "freeCodeCamp.org",
            "duration": "34 min",
            "description": "Intermediate technical depth on Application Monitoring with Prometheus & Grafana. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Application Monitoring with Prometheus & Grafana implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Application Monitoring with Prometheus & Grafana with tests."
          },
          {
            "id": "devops-engineering-i-5",
            "topicNumber": 5,
            "title": "Topic 5: Intermediate Project: Microservice Cluster Deployment",
            "youtubeId": "j5Zsa_eOXeY",
            "channel": "freeCodeCamp.org",
            "duration": "42 min",
            "description": "Intermediate technical depth on Intermediate Project: Microservice Cluster Deployment. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Intermediate Project: Microservice Cluster Deployment implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Intermediate Project: Microservice Cluster Deployment with tests."
          }
        ]
      },
      "advanced": {
        "level": "advanced",
        "levelLabel": "Advanced Level",
        "badge": "Level 3: Job-Ready / Expert",
        "completeVideo": {
          "youtubeId": "7xngnjfIlK4",
          "title": "DevOps & CI/CD Engineering - Advanced Architectural Deep Dive",
          "channel": "freeCodeCamp.org",
          "duration": "4 hr 20 min",
          "description": "Advanced DevOps: GitOps with ArgoCD, Terraform modules, service mesh, and zero-downtime canary deploys.",
          "topicsCovered": [
            {
              "title": "GitOps Workflow Automation with ArgoCD",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Modular Infrastructure as Code with Terraform",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Service Mesh with Istio: Traffic Splitting & Mutual TLS",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Zero-Downtime Canary and Blue/Green Deployments",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Chaos Engineering & Site Reliability Engineering (SRE)",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Enterprise scalability and architecture for DevOps & CI/CD Engineering",
            "Diagnosing subtle concurrency, memory, and performance bugs",
            "Preparing for senior engineering interviews and production operations"
          ]
        },
        "topicVideos": [
          {
            "id": "devops-engineering-a-1",
            "topicNumber": 1,
            "title": "Topic 1: GitOps Workflow Automation with ArgoCD",
            "youtubeId": "9pZ2xmsSDdo",
            "channel": "TechWorld with Nana",
            "duration": "30 min",
            "description": "Advanced architectural and production considerations for GitOps Workflow Automation with ArgoCD. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for GitOps Workflow Automation with ArgoCD",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for GitOps Workflow Automation with ArgoCD."
          },
          {
            "id": "devops-engineering-a-2",
            "topicNumber": 2,
            "title": "Topic 2: Modular Infrastructure as Code with Terraform",
            "youtubeId": "7xngnjfIlK4",
            "channel": "freeCodeCamp.org",
            "duration": "35 min",
            "description": "Advanced architectural and production considerations for Modular Infrastructure as Code with Terraform. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Modular Infrastructure as Code with Terraform",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Modular Infrastructure as Code with Terraform."
          },
          {
            "id": "devops-engineering-a-3",
            "topicNumber": 3,
            "title": "Topic 3: Service Mesh with Istio: Traffic Splitting & Mutual TLS",
            "youtubeId": "X48VuDVv0do",
            "channel": "TechWorld with Nana",
            "duration": "32 min",
            "description": "Advanced architectural and production considerations for Service Mesh with Istio: Traffic Splitting & Mutual TLS. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Service Mesh with Istio: Traffic Splitting & Mutual TLS",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Service Mesh with Istio: Traffic Splitting & Mutual TLS."
          },
          {
            "id": "devops-engineering-a-4",
            "topicNumber": 4,
            "title": "Topic 4: Zero-Downtime Canary and Blue/Green Deployments",
            "youtubeId": "0yWAtQ6wYNM",
            "channel": "Fireship",
            "duration": "24 min",
            "description": "Advanced architectural and production considerations for Zero-Downtime Canary and Blue/Green Deployments. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Zero-Downtime Canary and Blue/Green Deployments",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Zero-Downtime Canary and Blue/Green Deployments."
          },
          {
            "id": "devops-engineering-a-5",
            "topicNumber": 5,
            "title": "Topic 5: Chaos Engineering & Site Reliability Engineering (SRE)",
            "youtubeId": "j5Zsa_eOXeY",
            "channel": "freeCodeCamp.org",
            "duration": "28 min",
            "description": "Advanced architectural and production considerations for Chaos Engineering & Site Reliability Engineering (SRE). Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Chaos Engineering & Site Reliability Engineering (SRE)",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Chaos Engineering & Site Reliability Engineering (SRE)."
          }
        ]
      }
    }
  },
  "cybersecurity-fundamentals": {
    "courseSlug": "cybersecurity-fundamentals",
    "courseTitle": "Cybersecurity Fundamentals",
    "levels": {
      "beginner": {
        "level": "beginner",
        "levelLabel": "Beginner Level",
        "badge": "Level 1: Foundations",
        "completeVideo": {
          "youtubeId": "U_P23SqJaDc",
          "title": "Cybersecurity Fundamentals - Complete Beginner Course",
          "channel": "freeCodeCamp.org",
          "duration": "1 hr 55 min",
          "description": "Understand the CIA triad, threat modeling, network security, cryptography, and incident remediation.",
          "topicsCovered": [
            {
              "title": "The CIA Security Triad & Modern Threat Landscapes",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Network Protocols, Ports & Packet Analysis with Wireshark",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Cryptography Fundamentals: Symmetric & Asymmetric Ciphers",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Social Engineering Tactics: Phishing, Vishing & Prevention",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Web Application Security: SQL Injection & XSS Vulnerabilities",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            },
            {
              "title": "Defense in Depth: Firewalls, Proxies & Endpoint Protection",
              "timestampSeconds": 3000,
              "timestampLabel": "50:00"
            },
            {
              "title": "Hands-on Practice: Security Audit & Threat Modeling Lab",
              "timestampSeconds": 3600,
              "timestampLabel": "60:00"
            }
          ],
          "keyTakeaways": [
            "Foundational mental models and terminology for Cybersecurity Fundamentals",
            "Writing clean, tested code following industry best practices",
            "Building confidence through hands-on practical exercises"
          ]
        },
        "topicVideos": [
          {
            "id": "cybersecurity-fundamentals-b-1",
            "topicNumber": 1,
            "title": "Topic 1: The CIA Security Triad & Modern Threat Landscapes",
            "youtubeId": "inWWhr5tnEA",
            "channel": "NetworkChuck",
            "duration": "18 min",
            "description": "Detailed video walkthrough covering The CIA Security Triad & Modern Threat Landscapes. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental The CIA Security Triad & Modern Threat Landscapes mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating The CIA Security Triad & Modern Threat Landscapes concepts."
          },
          {
            "id": "cybersecurity-fundamentals-b-2",
            "topicNumber": 2,
            "title": "Topic 2: Network Protocols, Ports & Packet Analysis with Wireshark",
            "youtubeId": "aOoZ5h8VpVE",
            "channel": "freeCodeCamp.org",
            "duration": "28 min",
            "description": "Detailed video walkthrough covering Network Protocols, Ports & Packet Analysis with Wireshark. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Network Protocols, Ports & Packet Analysis with Wireshark mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Network Protocols, Ports & Packet Analysis with Wireshark concepts."
          },
          {
            "id": "cybersecurity-fundamentals-b-3",
            "topicNumber": 3,
            "title": "Topic 3: Cryptography Fundamentals: Symmetric & Asymmetric Ciphers",
            "youtubeId": "jhXCTbFnK8o",
            "channel": "Fireship",
            "duration": "22 min",
            "description": "Detailed video walkthrough covering Cryptography Fundamentals: Symmetric & Asymmetric Ciphers. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Cryptography Fundamentals: Symmetric & Asymmetric Ciphers mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Cryptography Fundamentals: Symmetric & Asymmetric Ciphers concepts."
          },
          {
            "id": "cybersecurity-fundamentals-b-4",
            "topicNumber": 4,
            "title": "Topic 4: Social Engineering Tactics: Phishing, Vishing & Prevention",
            "youtubeId": "D_pW76k0r9g",
            "channel": "Simplilearn",
            "duration": "20 min",
            "description": "Detailed video walkthrough covering Social Engineering Tactics: Phishing, Vishing & Prevention. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Social Engineering Tactics: Phishing, Vishing & Prevention mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Social Engineering Tactics: Phishing, Vishing & Prevention concepts."
          },
          {
            "id": "cybersecurity-fundamentals-b-5",
            "topicNumber": 5,
            "title": "Topic 5: Web Application Security: SQL Injection & XSS Vulnerabilities",
            "youtubeId": "X4Ewb_xZ5xU",
            "channel": "freeCodeCamp.org",
            "duration": "30 min",
            "description": "Detailed video walkthrough covering Web Application Security: SQL Injection & XSS Vulnerabilities. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Web Application Security: SQL Injection & XSS Vulnerabilities mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Web Application Security: SQL Injection & XSS Vulnerabilities concepts."
          },
          {
            "id": "cybersecurity-fundamentals-b-6",
            "topicNumber": 6,
            "title": "Topic 6: Defense in Depth: Firewalls, Proxies & Endpoint Protection",
            "youtubeId": "U_P23SqJaDc",
            "channel": "freeCodeCamp.org",
            "duration": "24 min",
            "description": "Detailed video walkthrough covering Defense in Depth: Firewalls, Proxies & Endpoint Protection. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Defense in Depth: Firewalls, Proxies & Endpoint Protection mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Defense in Depth: Firewalls, Proxies & Endpoint Protection concepts."
          },
          {
            "id": "cybersecurity-fundamentals-b-7",
            "topicNumber": 7,
            "title": "Topic 7: Hands-on Practice: Security Audit & Threat Modeling Lab",
            "youtubeId": "q34j_9kH_jY",
            "channel": "Simplilearn",
            "duration": "35 min",
            "description": "Detailed video walkthrough covering Hands-on Practice: Security Audit & Threat Modeling Lab. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Hands-on Practice: Security Audit & Threat Modeling Lab mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Hands-on Practice: Security Audit & Threat Modeling Lab concepts."
          }
        ]
      },
      "intermediate": {
        "level": "intermediate",
        "levelLabel": "Intermediate Level",
        "badge": "Level 2: Practical Mastery",
        "completeVideo": {
          "youtubeId": "inWWhr5tnEA",
          "title": "Cybersecurity Fundamentals - Complete Intermediate Masterclass",
          "channel": "NetworkChuck",
          "duration": "2 hr 30 min",
          "description": "Intermediate Cybersecurity: Penetration testing basics, Linux security, SIEM logs, and vulnerability triage.",
          "topicsCovered": [
            {
              "title": "Vulnerability Scanning with Nmap and OpenVAS",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Identity & Access Control: OAuth2, MFA & Privileged Access",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Security Information & Event Management (SIEM) Analysis",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Secure Coding Practices & Static Code Analysis (SAST)",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Intermediate Lab: Exploiting & Patching an Insecure App",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Practical design patterns and real-world implementations in Cybersecurity Fundamentals",
            "Optimizing execution performance and handling edge cases",
            "Connecting individual components into comprehensive systems"
          ]
        },
        "topicVideos": [
          {
            "id": "cybersecurity-fundamentals-i-1",
            "topicNumber": 1,
            "title": "Topic 1: Vulnerability Scanning with Nmap and OpenVAS",
            "youtubeId": "aOoZ5h8VpVE",
            "channel": "freeCodeCamp.org",
            "duration": "26 min",
            "description": "Intermediate technical depth on Vulnerability Scanning with Nmap and OpenVAS. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Vulnerability Scanning with Nmap and OpenVAS implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Vulnerability Scanning with Nmap and OpenVAS with tests."
          },
          {
            "id": "cybersecurity-fundamentals-i-2",
            "topicNumber": 2,
            "title": "Topic 2: Identity & Access Control: OAuth2, MFA & Privileged Access",
            "youtubeId": "jhXCTbFnK8o",
            "channel": "Fireship",
            "duration": "22 min",
            "description": "Intermediate technical depth on Identity & Access Control: OAuth2, MFA & Privileged Access. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Identity & Access Control: OAuth2, MFA & Privileged Access implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Identity & Access Control: OAuth2, MFA & Privileged Access with tests."
          },
          {
            "id": "cybersecurity-fundamentals-i-3",
            "topicNumber": 3,
            "title": "Topic 3: Security Information & Event Management (SIEM) Analysis",
            "youtubeId": "q34j_9kH_jY",
            "channel": "Simplilearn",
            "duration": "28 min",
            "description": "Intermediate technical depth on Security Information & Event Management (SIEM) Analysis. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Security Information & Event Management (SIEM) Analysis implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Security Information & Event Management (SIEM) Analysis with tests."
          },
          {
            "id": "cybersecurity-fundamentals-i-4",
            "topicNumber": 4,
            "title": "Topic 4: Secure Coding Practices & Static Code Analysis (SAST)",
            "youtubeId": "X4Ewb_xZ5xU",
            "channel": "freeCodeCamp.org",
            "duration": "24 min",
            "description": "Intermediate technical depth on Secure Coding Practices & Static Code Analysis (SAST). Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Secure Coding Practices & Static Code Analysis (SAST) implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Secure Coding Practices & Static Code Analysis (SAST) with tests."
          },
          {
            "id": "cybersecurity-fundamentals-i-5",
            "topicNumber": 5,
            "title": "Topic 5: Intermediate Lab: Exploiting & Patching an Insecure App",
            "youtubeId": "inWWhr5tnEA",
            "channel": "NetworkChuck",
            "duration": "38 min",
            "description": "Intermediate technical depth on Intermediate Lab: Exploiting & Patching an Insecure App. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Intermediate Lab: Exploiting & Patching an Insecure App implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Intermediate Lab: Exploiting & Patching an Insecure App with tests."
          }
        ]
      },
      "advanced": {
        "level": "advanced",
        "levelLabel": "Advanced Level",
        "badge": "Level 3: Job-Ready / Expert",
        "completeVideo": {
          "youtubeId": "aOoZ5h8VpVE",
          "title": "Cybersecurity Fundamentals - Advanced Architectural Deep Dive",
          "channel": "freeCodeCamp.org",
          "duration": "3 hr 50 min",
          "description": "Advanced Cybersecurity: Zero Trust architecture, threat hunting, reverse engineering, and incident response.",
          "topicsCovered": [
            {
              "title": "Zero Trust Network Architecture & Microsegmentation",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Malware Analysis & Reverse Engineering Fundamentals",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Cloud Security Posture Management & Kubernetes Hardening",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Incident Response Playbooks & Forensic Memory Capture",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Red Team vs Blue Team Enterprise Simulation",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Enterprise scalability and architecture for Cybersecurity Fundamentals",
            "Diagnosing subtle concurrency, memory, and performance bugs",
            "Preparing for senior engineering interviews and production operations"
          ]
        },
        "topicVideos": [
          {
            "id": "cybersecurity-fundamentals-a-1",
            "topicNumber": 1,
            "title": "Topic 1: Zero Trust Network Architecture & Microsegmentation",
            "youtubeId": "inWWhr5tnEA",
            "channel": "NetworkChuck",
            "duration": "30 min",
            "description": "Advanced architectural and production considerations for Zero Trust Network Architecture & Microsegmentation. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Zero Trust Network Architecture & Microsegmentation",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Zero Trust Network Architecture & Microsegmentation."
          },
          {
            "id": "cybersecurity-fundamentals-a-2",
            "topicNumber": 2,
            "title": "Topic 2: Malware Analysis & Reverse Engineering Fundamentals",
            "youtubeId": "aOoZ5h8VpVE",
            "channel": "freeCodeCamp.org",
            "duration": "34 min",
            "description": "Advanced architectural and production considerations for Malware Analysis & Reverse Engineering Fundamentals. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Malware Analysis & Reverse Engineering Fundamentals",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Malware Analysis & Reverse Engineering Fundamentals."
          },
          {
            "id": "cybersecurity-fundamentals-a-3",
            "topicNumber": 3,
            "title": "Topic 3: Cloud Security Posture Management & Kubernetes Hardening",
            "youtubeId": "U_P23SqJaDc",
            "channel": "freeCodeCamp.org",
            "duration": "28 min",
            "description": "Advanced architectural and production considerations for Cloud Security Posture Management & Kubernetes Hardening. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Cloud Security Posture Management & Kubernetes Hardening",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Cloud Security Posture Management & Kubernetes Hardening."
          },
          {
            "id": "cybersecurity-fundamentals-a-4",
            "topicNumber": 4,
            "title": "Topic 4: Incident Response Playbooks & Forensic Memory Capture",
            "youtubeId": "q34j_9kH_jY",
            "channel": "Simplilearn",
            "duration": "32 min",
            "description": "Advanced architectural and production considerations for Incident Response Playbooks & Forensic Memory Capture. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Incident Response Playbooks & Forensic Memory Capture",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Incident Response Playbooks & Forensic Memory Capture."
          },
          {
            "id": "cybersecurity-fundamentals-a-5",
            "topicNumber": 5,
            "title": "Topic 5: Red Team vs Blue Team Enterprise Simulation",
            "youtubeId": "inWWhr5tnEA",
            "channel": "NetworkChuck",
            "duration": "36 min",
            "description": "Advanced architectural and production considerations for Red Team vs Blue Team Enterprise Simulation. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Red Team vs Blue Team Enterprise Simulation",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Red Team vs Blue Team Enterprise Simulation."
          }
        ]
      }
    }
  },
  "software-engineering": {
    "courseSlug": "software-engineering",
    "courseTitle": "Software Engineering & System Design",
    "levels": {
      "beginner": {
        "level": "beginner",
        "levelLabel": "Beginner Level",
        "badge": "Level 1: Foundations",
        "completeVideo": {
          "youtubeId": "ZgdS0EUmn70",
          "title": "Software Engineering & System Design - Complete Beginner Course",
          "channel": "freeCodeCamp.org",
          "duration": "3 hr 45 min",
          "description": "Master software engineering principles, Agile workflows, SOLID object design, and testing pyramids.",
          "topicsCovered": [
            {
              "title": "The Software Development Lifecycle (SDLC) & Agile/Scrum",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Writing Clean, Self-Documenting Code",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "The 5 SOLID Principles Explained with Real Code",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Common Creational & Structural Design Patterns",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Automated Testing Pyramid: Unit, Integration & End-to-End",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            },
            {
              "title": "System Design Basics: Latency, Throughput & Horizontal Scaling",
              "timestampSeconds": 3000,
              "timestampLabel": "50:00"
            },
            {
              "title": "Engineering Capstone: Modular Multi-Tier Application",
              "timestampSeconds": 3600,
              "timestampLabel": "60:00"
            }
          ],
          "keyTakeaways": [
            "Foundational mental models and terminology for Software Engineering & System Design",
            "Writing clean, tested code following industry best practices",
            "Building confidence through hands-on practical exercises"
          ]
        },
        "topicVideos": [
          {
            "id": "software-engineering-b-1",
            "topicNumber": 1,
            "title": "Topic 1: The Software Development Lifecycle (SDLC) & Agile/Scrum",
            "youtubeId": "cE78g1P768k",
            "channel": "Simplilearn",
            "duration": "20 min",
            "description": "Detailed video walkthrough covering The Software Development Lifecycle (SDLC) & Agile/Scrum. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental The Software Development Lifecycle (SDLC) & Agile/Scrum mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating The Software Development Lifecycle (SDLC) & Agile/Scrum concepts."
          },
          {
            "id": "software-engineering-b-2",
            "topicNumber": 2,
            "title": "Topic 2: Writing Clean, Self-Documenting Code",
            "youtubeId": "7EmboKQH8lM",
            "channel": "freeCodeCamp.org",
            "duration": "25 min",
            "description": "Detailed video walkthrough covering Writing Clean, Self-Documenting Code. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Writing Clean, Self-Documenting Code mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Writing Clean, Self-Documenting Code concepts."
          },
          {
            "id": "software-engineering-b-3",
            "topicNumber": 3,
            "title": "Topic 3: The 5 SOLID Principles Explained with Real Code",
            "youtubeId": "pTB30aXS77U",
            "channel": "Fireship",
            "duration": "22 min",
            "description": "Detailed video walkthrough covering The 5 SOLID Principles Explained with Real Code. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental The 5 SOLID Principles Explained with Real Code mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating The 5 SOLID Principles Explained with Real Code concepts."
          },
          {
            "id": "software-engineering-b-4",
            "topicNumber": 4,
            "title": "Topic 4: Common Creational & Structural Design Patterns",
            "youtubeId": "tv-_1er1mWI",
            "channel": "Fireship",
            "duration": "26 min",
            "description": "Detailed video walkthrough covering Common Creational & Structural Design Patterns. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Common Creational & Structural Design Patterns mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Common Creational & Structural Design Patterns concepts."
          },
          {
            "id": "software-engineering-b-5",
            "topicNumber": 5,
            "title": "Topic 5: Automated Testing Pyramid: Unit, Integration & End-to-End",
            "youtubeId": "u6QfIXgjwGQ",
            "channel": "freeCodeCamp.org",
            "duration": "28 min",
            "description": "Detailed video walkthrough covering Automated Testing Pyramid: Unit, Integration & End-to-End. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Automated Testing Pyramid: Unit, Integration & End-to-End mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Automated Testing Pyramid: Unit, Integration & End-to-End concepts."
          },
          {
            "id": "software-engineering-b-6",
            "topicNumber": 6,
            "title": "Topic 6: System Design Basics: Latency, Throughput & Horizontal Scaling",
            "youtubeId": "M3_p2wZ5F1E",
            "channel": "Gaurav Sen",
            "duration": "24 min",
            "description": "Detailed video walkthrough covering System Design Basics: Latency, Throughput & Horizontal Scaling. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental System Design Basics: Latency, Throughput & Horizontal Scaling mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating System Design Basics: Latency, Throughput & Horizontal Scaling concepts."
          },
          {
            "id": "software-engineering-b-7",
            "topicNumber": 7,
            "title": "Topic 7: Engineering Capstone: Modular Multi-Tier Application",
            "youtubeId": "ZgdS0EUmn70",
            "channel": "freeCodeCamp.org",
            "duration": "40 min",
            "description": "Detailed video walkthrough covering Engineering Capstone: Modular Multi-Tier Application. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Engineering Capstone: Modular Multi-Tier Application mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Engineering Capstone: Modular Multi-Tier Application concepts."
          }
        ]
      },
      "intermediate": {
        "level": "intermediate",
        "levelLabel": "Intermediate Level",
        "badge": "Level 2: Practical Mastery",
        "completeVideo": {
          "youtubeId": "M3_p2wZ5F1E",
          "title": "Software Engineering & System Design - Complete Intermediate Masterclass",
          "channel": "Gaurav Sen",
          "duration": "2 hr 45 min",
          "description": "Intermediate System Design: Caching, database scaling, message queues, and API gateway design.",
          "topicsCovered": [
            {
              "title": "Distributed Caching with Redis & Invalidation Strategies",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Asynchronous Message Queues: Kafka & RabbitMQ",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Database Sharding, Replication & CAP Theorem",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "API Gateway Pattern & Rate Limiting Algorithms",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Intermediate Project: Scalable URL Shortener System Design",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Practical design patterns and real-world implementations in Software Engineering & System Design",
            "Optimizing execution performance and handling edge cases",
            "Connecting individual components into comprehensive systems"
          ]
        },
        "topicVideos": [
          {
            "id": "software-engineering-i-1",
            "topicNumber": 1,
            "title": "Topic 1: Distributed Caching with Redis & Invalidation Strategies",
            "youtubeId": "M3_p2wZ5F1E",
            "channel": "Gaurav Sen",
            "duration": "28 min",
            "description": "Intermediate technical depth on Distributed Caching with Redis & Invalidation Strategies. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Distributed Caching with Redis & Invalidation Strategies implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Distributed Caching with Redis & Invalidation Strategies with tests."
          },
          {
            "id": "software-engineering-i-2",
            "topicNumber": 2,
            "title": "Topic 2: Asynchronous Message Queues: Kafka & RabbitMQ",
            "youtubeId": "tv-_1er1mWI",
            "channel": "Fireship",
            "duration": "26 min",
            "description": "Intermediate technical depth on Asynchronous Message Queues: Kafka & RabbitMQ. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Asynchronous Message Queues: Kafka & RabbitMQ implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Asynchronous Message Queues: Kafka & RabbitMQ with tests."
          },
          {
            "id": "software-engineering-i-3",
            "topicNumber": 3,
            "title": "Topic 3: Database Sharding, Replication & CAP Theorem",
            "youtubeId": "M3_p2wZ5F1E",
            "channel": "Gaurav Sen",
            "duration": "30 min",
            "description": "Intermediate technical depth on Database Sharding, Replication & CAP Theorem. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Database Sharding, Replication & CAP Theorem implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Database Sharding, Replication & CAP Theorem with tests."
          },
          {
            "id": "software-engineering-i-4",
            "topicNumber": 4,
            "title": "Topic 4: API Gateway Pattern & Rate Limiting Algorithms",
            "youtubeId": "ZgdS0EUmn70",
            "channel": "freeCodeCamp.org",
            "duration": "24 min",
            "description": "Intermediate technical depth on API Gateway Pattern & Rate Limiting Algorithms. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze API Gateway Pattern & Rate Limiting Algorithms implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing API Gateway Pattern & Rate Limiting Algorithms with tests."
          },
          {
            "id": "software-engineering-i-5",
            "topicNumber": 5,
            "title": "Topic 5: Intermediate Project: Scalable URL Shortener System Design",
            "youtubeId": "M3_p2wZ5F1E",
            "channel": "Gaurav Sen",
            "duration": "38 min",
            "description": "Intermediate technical depth on Intermediate Project: Scalable URL Shortener System Design. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Intermediate Project: Scalable URL Shortener System Design implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Intermediate Project: Scalable URL Shortener System Design with tests."
          }
        ]
      },
      "advanced": {
        "level": "advanced",
        "levelLabel": "Advanced Level",
        "badge": "Level 3: Job-Ready / Expert",
        "completeVideo": {
          "youtubeId": "u6QfIXgjwGQ",
          "title": "Software Engineering & System Design - Advanced Architectural Deep Dive",
          "channel": "freeCodeCamp.org",
          "duration": "4 hr 15 min",
          "description": "Advanced Enterprise Systems: Event-driven microservices, CQRS, domain-driven design, and resilient fault tolerance.",
          "topicsCovered": [
            {
              "title": "Domain-Driven Design (DDD) & Bounded Contexts",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Event Sourcing & CQRS (Command Query Responsibility Segregation)",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Distributed Tracing & Microservice Observability",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Circuit Breakers & Bulkhead Fault Tolerance Patterns",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "High-Scale Global Architecture: Multi-Region Active-Active",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Enterprise scalability and architecture for Software Engineering & System Design",
            "Diagnosing subtle concurrency, memory, and performance bugs",
            "Preparing for senior engineering interviews and production operations"
          ]
        },
        "topicVideos": [
          {
            "id": "software-engineering-a-1",
            "topicNumber": 1,
            "title": "Topic 1: Domain-Driven Design (DDD) & Bounded Contexts",
            "youtubeId": "ZgdS0EUmn70",
            "channel": "freeCodeCamp.org",
            "duration": "32 min",
            "description": "Advanced architectural and production considerations for Domain-Driven Design (DDD) & Bounded Contexts. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Domain-Driven Design (DDD) & Bounded Contexts",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Domain-Driven Design (DDD) & Bounded Contexts."
          },
          {
            "id": "software-engineering-a-2",
            "topicNumber": 2,
            "title": "Topic 2: Event Sourcing & CQRS (Command Query Responsibility Segregation)",
            "youtubeId": "M3_p2wZ5F1E",
            "channel": "Gaurav Sen",
            "duration": "35 min",
            "description": "Advanced architectural and production considerations for Event Sourcing & CQRS (Command Query Responsibility Segregation). Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Event Sourcing & CQRS (Command Query Responsibility Segregation)",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Event Sourcing & CQRS (Command Query Responsibility Segregation)."
          },
          {
            "id": "software-engineering-a-3",
            "topicNumber": 3,
            "title": "Topic 3: Distributed Tracing & Microservice Observability",
            "youtubeId": "u6QfIXgjwGQ",
            "channel": "freeCodeCamp.org",
            "duration": "28 min",
            "description": "Advanced architectural and production considerations for Distributed Tracing & Microservice Observability. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Distributed Tracing & Microservice Observability",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Distributed Tracing & Microservice Observability."
          },
          {
            "id": "software-engineering-a-4",
            "topicNumber": 4,
            "title": "Topic 4: Circuit Breakers & Bulkhead Fault Tolerance Patterns",
            "youtubeId": "tv-_1er1mWI",
            "channel": "Fireship",
            "duration": "26 min",
            "description": "Advanced architectural and production considerations for Circuit Breakers & Bulkhead Fault Tolerance Patterns. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Circuit Breakers & Bulkhead Fault Tolerance Patterns",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Circuit Breakers & Bulkhead Fault Tolerance Patterns."
          },
          {
            "id": "software-engineering-a-5",
            "topicNumber": 5,
            "title": "Topic 5: High-Scale Global Architecture: Multi-Region Active-Active",
            "youtubeId": "M3_p2wZ5F1E",
            "channel": "Gaurav Sen",
            "duration": "38 min",
            "description": "Advanced architectural and production considerations for High-Scale Global Architecture: Multi-Region Active-Active. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for High-Scale Global Architecture: Multi-Region Active-Active",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for High-Scale Global Architecture: Multi-Region Active-Active."
          }
        ]
      }
    }
  },
  "mobile-app-development": {
    "courseSlug": "mobile-app-development",
    "courseTitle": "Mobile App Development",
    "levels": {
      "beginner": {
        "level": "beginner",
        "levelLabel": "Beginner Level",
        "badge": "Level 1: Foundations",
        "completeVideo": {
          "youtubeId": "0-S5a0eXPoc",
          "title": "Mobile App Development - Complete Beginner Course",
          "channel": "freeCodeCamp.org",
          "duration": "5 hr 30 min",
          "description": "Build cross-platform mobile apps for iOS and Android with React Native and Expo.",
          "topicsCovered": [
            {
              "title": "Mobile Development Overview: Native vs Cross-Platform",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Setting up React Native & Expo Development Environment",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Mobile UI Components: Views, Text, Images & StyleSheet",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Flexbox for Mobile: Safe Area Views & Dynamic Orientation",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Mobile Navigation: Stack & Bottom Tab Navigators",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            },
            {
              "title": "Handling User Input, Touch Gestures & ScrollViews",
              "timestampSeconds": 3000,
              "timestampLabel": "50:00"
            },
            {
              "title": "Mobile Capstone: Building a Cross-Platform Task & Goal App",
              "timestampSeconds": 3600,
              "timestampLabel": "60:00"
            }
          ],
          "keyTakeaways": [
            "Foundational mental models and terminology for Mobile App Development",
            "Writing clean, tested code following industry best practices",
            "Building confidence through hands-on practical exercises"
          ]
        },
        "topicVideos": [
          {
            "id": "mobile-app-development-b-1",
            "topicNumber": 1,
            "title": "Topic 1: Mobile Development Overview: Native vs Cross-Platform",
            "youtubeId": "u6_398_k_g",
            "channel": "Fireship",
            "duration": "14 min",
            "description": "Detailed video walkthrough covering Mobile Development Overview: Native vs Cross-Platform. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Mobile Development Overview: Native vs Cross-Platform mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Mobile Development Overview: Native vs Cross-Platform concepts."
          },
          {
            "id": "mobile-app-development-b-2",
            "topicNumber": 2,
            "title": "Topic 2: Setting up React Native & Expo Development Environment",
            "youtubeId": "obH0Po_RdWk",
            "channel": "freeCodeCamp.org",
            "duration": "22 min",
            "description": "Detailed video walkthrough covering Setting up React Native & Expo Development Environment. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Setting up React Native & Expo Development Environment mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Setting up React Native & Expo Development Environment concepts."
          },
          {
            "id": "mobile-app-development-b-3",
            "topicNumber": 3,
            "title": "Topic 3: Mobile UI Components: Views, Text, Images & StyleSheet",
            "youtubeId": "gVK9Zf5L2uA",
            "channel": "Programming with Mosh",
            "duration": "28 min",
            "description": "Detailed video walkthrough covering Mobile UI Components: Views, Text, Images & StyleSheet. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Mobile UI Components: Views, Text, Images & StyleSheet mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Mobile UI Components: Views, Text, Images & StyleSheet concepts."
          },
          {
            "id": "mobile-app-development-b-4",
            "topicNumber": 4,
            "title": "Topic 4: Flexbox for Mobile: Safe Area Views & Dynamic Orientation",
            "youtubeId": "gVK9Zf5L2uA",
            "channel": "Programming with Mosh",
            "duration": "26 min",
            "description": "Detailed video walkthrough covering Flexbox for Mobile: Safe Area Views & Dynamic Orientation. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Flexbox for Mobile: Safe Area Views & Dynamic Orientation mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Flexbox for Mobile: Safe Area Views & Dynamic Orientation concepts."
          },
          {
            "id": "mobile-app-development-b-5",
            "topicNumber": 5,
            "title": "Topic 5: Mobile Navigation: Stack & Bottom Tab Navigators",
            "youtubeId": "0-S5a0eXPoc",
            "channel": "freeCodeCamp.org",
            "duration": "32 min",
            "description": "Detailed video walkthrough covering Mobile Navigation: Stack & Bottom Tab Navigators. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Mobile Navigation: Stack & Bottom Tab Navigators mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Mobile Navigation: Stack & Bottom Tab Navigators concepts."
          },
          {
            "id": "mobile-app-development-b-6",
            "topicNumber": 6,
            "title": "Topic 6: Handling User Input, Touch Gestures & ScrollViews",
            "youtubeId": "0-S5a0eXPoc",
            "channel": "freeCodeCamp.org",
            "duration": "24 min",
            "description": "Detailed video walkthrough covering Handling User Input, Touch Gestures & ScrollViews. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Handling User Input, Touch Gestures & ScrollViews mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Handling User Input, Touch Gestures & ScrollViews concepts."
          },
          {
            "id": "mobile-app-development-b-7",
            "topicNumber": 7,
            "title": "Topic 7: Mobile Capstone: Building a Cross-Platform Task & Goal App",
            "youtubeId": "VozPNrt-LfE",
            "channel": "Programming with Mosh",
            "duration": "40 min",
            "description": "Detailed video walkthrough covering Mobile Capstone: Building a Cross-Platform Task & Goal App. Learn core theory, step-by-step demonstration, and practical exercises.",
            "learningObjectives": [
              "Understand fundamental Mobile Capstone: Building a Cross-Platform Task & Goal App mechanics",
              "Follow guided hands-on examples",
              "Apply concepts in course assignments"
            ],
            "practicalExercise": "Implement a working solution demonstrating Mobile Capstone: Building a Cross-Platform Task & Goal App concepts."
          }
        ]
      },
      "intermediate": {
        "level": "intermediate",
        "levelLabel": "Intermediate Level",
        "badge": "Level 2: Practical Mastery",
        "completeVideo": {
          "youtubeId": "VozPNrt-LfE",
          "title": "Mobile App Development - Complete Intermediate Masterclass",
          "channel": "Programming with Mosh",
          "duration": "2 hr 02 min",
          "description": "Intermediate Mobile: Offline storage, camera/media permissions, custom animations, and REST APIs.",
          "topicsCovered": [
            {
              "title": "Offline Data Storage with AsyncStorage & SQLite",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Native Device Access: Camera, Gallery & Geolocation",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Smooth 60FPS Mobile Animations with Reanimated",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Push Notifications & Background Fetch Execution",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "Intermediate Project: Student Campus Guide Mobile App",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Practical design patterns and real-world implementations in Mobile App Development",
            "Optimizing execution performance and handling edge cases",
            "Connecting individual components into comprehensive systems"
          ]
        },
        "topicVideos": [
          {
            "id": "mobile-app-development-i-1",
            "topicNumber": 1,
            "title": "Topic 1: Offline Data Storage with AsyncStorage & SQLite",
            "youtubeId": "VozPNrt-LfE",
            "channel": "Programming with Mosh",
            "duration": "26 min",
            "description": "Intermediate technical depth on Offline Data Storage with AsyncStorage & SQLite. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Offline Data Storage with AsyncStorage & SQLite implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Offline Data Storage with AsyncStorage & SQLite with tests."
          },
          {
            "id": "mobile-app-development-i-2",
            "topicNumber": 2,
            "title": "Topic 2: Native Device Access: Camera, Gallery & Geolocation",
            "youtubeId": "0-S5a0eXPoc",
            "channel": "freeCodeCamp.org",
            "duration": "28 min",
            "description": "Intermediate technical depth on Native Device Access: Camera, Gallery & Geolocation. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Native Device Access: Camera, Gallery & Geolocation implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Native Device Access: Camera, Gallery & Geolocation with tests."
          },
          {
            "id": "mobile-app-development-i-3",
            "topicNumber": 3,
            "title": "Topic 3: Smooth 60FPS Mobile Animations with Reanimated",
            "youtubeId": "u6_398_k_g",
            "channel": "Fireship",
            "duration": "24 min",
            "description": "Intermediate technical depth on Smooth 60FPS Mobile Animations with Reanimated. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Smooth 60FPS Mobile Animations with Reanimated implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Smooth 60FPS Mobile Animations with Reanimated with tests."
          },
          {
            "id": "mobile-app-development-i-4",
            "topicNumber": 4,
            "title": "Topic 4: Push Notifications & Background Fetch Execution",
            "youtubeId": "obH0Po_RdWk",
            "channel": "freeCodeCamp.org",
            "duration": "26 min",
            "description": "Intermediate technical depth on Push Notifications & Background Fetch Execution. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Push Notifications & Background Fetch Execution implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Push Notifications & Background Fetch Execution with tests."
          },
          {
            "id": "mobile-app-development-i-5",
            "topicNumber": 5,
            "title": "Topic 5: Intermediate Project: Student Campus Guide Mobile App",
            "youtubeId": "VozPNrt-LfE",
            "channel": "Programming with Mosh",
            "duration": "38 min",
            "description": "Intermediate technical depth on Intermediate Project: Student Campus Guide Mobile App. Explores real-world architectural patterns and optimization.",
            "learningObjectives": [
              "Analyze Intermediate Project: Student Campus Guide Mobile App implementation trade-offs",
              "Implement robust error handling and edge cases",
              "Build production-ready code"
            ],
            "practicalExercise": "Write an intermediate module implementing Intermediate Project: Student Campus Guide Mobile App with tests."
          }
        ]
      },
      "advanced": {
        "level": "advanced",
        "levelLabel": "Advanced Level",
        "badge": "Level 3: Job-Ready / Expert",
        "completeVideo": {
          "youtubeId": "obH0Po_RdWk",
          "title": "Mobile App Development - Advanced Architectural Deep Dive",
          "channel": "freeCodeCamp.org",
          "duration": "3 hr 30 min",
          "description": "Advanced Mobile: Native modules (Obj-C/Swift & Java/Kotlin), deep linking, CI/CD with EAS, and App Store release.",
          "topicsCovered": [
            {
              "title": "Native Module Bridges with Swift and Kotlin",
              "timestampSeconds": 0,
              "timestampLabel": "0:00"
            },
            {
              "title": "Deep Linking & Universal Links Configuration",
              "timestampSeconds": 600,
              "timestampLabel": "10:00"
            },
            {
              "title": "Automating iOS and Android Builds with EAS & Fastlane",
              "timestampSeconds": 1200,
              "timestampLabel": "20:00"
            },
            {
              "title": "Mobile Performance Profiling & Memory Leak Hunting",
              "timestampSeconds": 1800,
              "timestampLabel": "30:00"
            },
            {
              "title": "App Store & Google Play Console Submission Guidelines",
              "timestampSeconds": 2400,
              "timestampLabel": "40:00"
            }
          ],
          "keyTakeaways": [
            "Enterprise scalability and architecture for Mobile App Development",
            "Diagnosing subtle concurrency, memory, and performance bugs",
            "Preparing for senior engineering interviews and production operations"
          ]
        },
        "topicVideos": [
          {
            "id": "mobile-app-development-a-1",
            "topicNumber": 1,
            "title": "Topic 1: Native Module Bridges with Swift and Kotlin",
            "youtubeId": "0-S5a0eXPoc",
            "channel": "freeCodeCamp.org",
            "duration": "32 min",
            "description": "Advanced architectural and production considerations for Native Module Bridges with Swift and Kotlin. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Native Module Bridges with Swift and Kotlin",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Native Module Bridges with Swift and Kotlin."
          },
          {
            "id": "mobile-app-development-a-2",
            "topicNumber": 2,
            "title": "Topic 2: Deep Linking & Universal Links Configuration",
            "youtubeId": "obH0Po_RdWk",
            "channel": "freeCodeCamp.org",
            "duration": "24 min",
            "description": "Advanced architectural and production considerations for Deep Linking & Universal Links Configuration. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Deep Linking & Universal Links Configuration",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Deep Linking & Universal Links Configuration."
          },
          {
            "id": "mobile-app-development-a-3",
            "topicNumber": 3,
            "title": "Topic 3: Automating iOS and Android Builds with EAS & Fastlane",
            "youtubeId": "VozPNrt-LfE",
            "channel": "Programming with Mosh",
            "duration": "30 min",
            "description": "Advanced architectural and production considerations for Automating iOS and Android Builds with EAS & Fastlane. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Automating iOS and Android Builds with EAS & Fastlane",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Automating iOS and Android Builds with EAS & Fastlane."
          },
          {
            "id": "mobile-app-development-a-4",
            "topicNumber": 4,
            "title": "Topic 4: Mobile Performance Profiling & Memory Leak Hunting",
            "youtubeId": "u6_398_k_g",
            "channel": "Fireship",
            "duration": "26 min",
            "description": "Advanced architectural and production considerations for Mobile Performance Profiling & Memory Leak Hunting. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for Mobile Performance Profiling & Memory Leak Hunting",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for Mobile Performance Profiling & Memory Leak Hunting."
          },
          {
            "id": "mobile-app-development-a-5",
            "topicNumber": 5,
            "title": "Topic 5: App Store & Google Play Console Submission Guidelines",
            "youtubeId": "0-S5a0eXPoc",
            "channel": "freeCodeCamp.org",
            "duration": "28 min",
            "description": "Advanced architectural and production considerations for App Store & Google Play Console Submission Guidelines. Geared toward job-ready engineering competence.",
            "learningObjectives": [
              "Master high-scale considerations for App Store & Google Play Console Submission Guidelines",
              "Handle concurrency and system resilience",
              "Pass senior-level technical interviews"
            ],
            "practicalExercise": "Architect a production-grade benchmark and stress test for App Store & Google Play Console Submission Guidelines."
          }
        ]
      }
    }
  }
};

// ─── ADMIN & LOCALSTORAGE OVERRIDE UTILITIES ───────────────────────────────

const ADMIN_VIDEO_STORAGE_PREFIX = 'sr_admin_custom_videos_';

/** Retrieve any custom admin modifications for a course from localStorage */
export function getStoredAdminVideos(courseSlug: string): ComprehensiveCourseVideos | null {
  try {
    const raw = localStorage.getItem(`${ADMIN_VIDEO_STORAGE_PREFIX}${courseSlug}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        typeof parsed === 'object' &&
        parsed.levels &&
        parsed.levels.beginner &&
        Array.isArray(parsed.levels.beginner.topicVideos) &&
        parsed.levels.intermediate &&
        Array.isArray(parsed.levels.intermediate.topicVideos) &&
        parsed.levels.advanced &&
        Array.isArray(parsed.levels.advanced.topicVideos)
      ) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to read admin videos from storage:', e);
  }
  return null;
}

/** Save custom admin video edits to localStorage */
export function saveAdminVideos(courseSlug: string, data: ComprehensiveCourseVideos): void {
  try {
    localStorage.setItem(`${ADMIN_VIDEO_STORAGE_PREFIX}${courseSlug}`, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save admin videos to storage:', e);
  }
}

/** Reset admin modifications back to the curated default dataset */
export function resetAdminVideos(courseSlug: string): void {
  try {
    localStorage.removeItem(`${ADMIN_VIDEO_STORAGE_PREFIX}${courseSlug}`);
  } catch (e) {
    console.error('Failed to reset admin videos:', e);
  }
}

interface CuratedVideoSpec {
  title: string;
  youtubeId: string;
  channel: string;
  duration: string;
  description: string;
  beginnerTopics: string[];
  intermediateTopics: string[];
  advancedTopics: string[];
  takeaways: string[];
}

const NEW_CURATED_VIDEOS: Record<string, CuratedVideoSpec> = {
  // Track 1: Data & Analytics
  'business-intelligence': {
    title: 'Business Intelligence & Data Warehousing',
    youtubeId: 'pSblW5N1yHk',
    channel: 'edureka!',
    duration: '6 hr 30 min',
    description: 'Learn modern Business Intelligence, dimensional modeling, star schemas, ETL workflows, and Power BI dashboards.',
    beginnerTopics: ['BI Foundations & Kimball Dimensional Modeling', 'Star Schemas vs Snowflake Schemas', 'Fact Tables vs Dimension Tables'],
    intermediateTopics: ['ETL & Data Warehousing in Snowflake', 'DAX Formulas in Power BI', 'Data Cleansing with Power Query'],
    advancedTopics: ['Incremental Refresh & Big Data Partitions', 'Row-Level Security (RLS) in BI', 'Executive KPI Storytelling'],
    takeaways: ['Designing dimensional models (Star & Snowflake schemas)', 'Building enterprise ETL pipelines into analytical data warehouses', 'Authoring production DAX measures and executive Power BI dashboards']
  },
  'data-engineering': {
    title: 'Data Engineering & ETL Pipelines',
    youtubeId: 'qWru-b6m030',
    channel: 'freeCodeCamp.org',
    duration: '4 hr 45 min',
    description: 'Architect scalable data pipelines, columnar storage, Apache Airflow DAGs, and dbt analytics engineering.',
    beginnerTopics: ['Data Engineering Architecture & Columnar Parquet', 'OLTP vs OLAP Systems', 'SQL for Analytics Engineering'],
    intermediateTopics: ['Orchestrating Pipelines with Apache Airflow', 'Data Transformation with dbt (Data Build Tool)', 'CDC & Event Streaming Basics'],
    advancedTopics: ['Delta Lake & Medallion Architecture (Bronze/Silver/Gold)', 'Schema Evolution & Drift Detection', 'High-Throughput Partition Tuning'],
    takeaways: ['Designing scalable lakehouse architectures using Parquet and Delta Lake', 'Orchestrating resilient data workflows with Apache Airflow DAGs', 'Implementing automated data testing and transformations with dbt']
  },
  'business-analytics': {
    title: 'Business Analytics & Decision Science',
    youtubeId: 'yfZXpe0kE1A',
    channel: 'Simplilearn',
    duration: '5 hr 15 min',
    description: 'Master descriptive, predictive, and prescriptive business analytics, cohort analysis, and customer lifetime value.',
    beginnerTopics: ['Business Problem Framing & Analytics Taxonomy', 'Customer Acquisition Cost (CAC) vs CLV', 'Funnel Conversion Analysis'],
    intermediateTopics: ['Cohort Retention Matrices in Python', 'Predictive Demand Forecasting (ARIMA)', 'Customer Churn Classification'],
    advancedTopics: ['Prescriptive Optimization & Linear Programming', 'Price Elasticity Modeling', 'Executive Decision Trade-off Analysis'],
    takeaways: ['Calculating unit economics and customer lifetime value (LTV:CAC)', 'Building cohort retention analyses to identify customer drop-off', 'Executing demand forecasting and optimization models to drive revenue']
  },
  'statistical-analysis': {
    title: 'Statistical Analysis for Data Science',
    youtubeId: 'xxpc-HPKN28',
    channel: 'freeCodeCamp.org',
    duration: '8 hr 05 min',
    description: 'Master descriptive statistics, probability distributions, Central Limit Theorem, hypothesis testing, and ANOVA.',
    beginnerTopics: ['Descriptive Statistics & Central Tendency', 'Probability Distributions & Normal Bell Curve', 'Standard Deviation & Z-Scores'],
    intermediateTopics: ['Central Limit Theorem & Standard Error', 'Hypothesis Testing: One-Sample & Two-Sample T-Tests', 'P-Values & Type I / Type II Errors'],
    advancedTopics: ['ANOVA (Analysis of Variance) & F-Tests', 'Chi-Square Contingency Tests', 'Multiple Linear Regression & Multicollinearity (VIF)'],
    takeaways: ['Understanding probability distributions and the Central Limit Theorem', 'Formulating null and alternative hypotheses with rigorous p-value analysis', 'Diagnosing statistical assumptions and linear regression multicollinearity']
  },
  'data-visualization': {
    title: 'Data Visualization & Storytelling',
    youtubeId: 'f_omr_w9q1U',
    channel: 'freeCodeCamp.org',
    duration: '4 hr 10 min',
    description: 'Master visual perception, Gestalt psychology, chart selection rules, and executive storytelling in Tableau and Python.',
    beginnerTopics: ['Gestalt Principles of Visual Perception', 'Preattentive Visual Attributes (Color, Position, Size)', 'Chart Selection Guide: Bar vs Line vs Scatter'],
    intermediateTopics: ['Tableau Calculated Fields & LOD Expressions', 'Seaborn & Matplotlib Multi-Panel Visualizations', 'Designing Accessible Color Palettes'],
    advancedTopics: ['Interactive Dashboards with Parameter Actions', 'Scannability & F-Pattern Visual Hierarchy', 'Data Storytelling for C-Level Executives'],
    takeaways: ['Applying Gestalt principles to eliminate cognitive chart clutter', 'Selecting the mathematically appropriate visual encoding for any dataset', 'Structuring visual executive narratives that trigger decisive business action']
  },
  'big-data-analytics': {
    title: 'Big Data Analytics with Apache Spark',
    youtubeId: '_C8kWso4ne4',
    channel: 'freeCodeCamp.org',
    duration: '5 hr 50 min',
    description: 'Harness Apache Spark and PySpark to process terabyte-scale distributed datasets across computing clusters.',
    beginnerTopics: ['Distributed Computing Foundations & MapReduce History', 'Spark Cluster Architecture (Driver, Executors, Workers)', 'Resilient Distributed Datasets (RDDs) vs DataFrames'],
    intermediateTopics: ['PySpark DataFrame API & Lazy Transformations', 'Spark SQL Queries on Parquet Data', 'Handling Data Skew & Partitioning'],
    advancedTopics: ['Catalyst Optimizer & Tungsten Execution Engine', 'Broadcast Hash Joins vs Shuffle Hash Joins', 'Structured Streaming for Real-Time Event Processing'],
    takeaways: ['Architecting distributed compute jobs with PySpark DataFrames', 'Eliminating expensive shuffle bottlenecks using Broadcast joins', 'Processing streaming event pipelines with Spark Structured Streaming']
  },

  // Track 2: Programming & Software Dev
  'full-stack-python': {
    title: 'Full-Stack Python with Django & FastAPI',
    youtubeId: 'F5mRW0jo-Uo',
    channel: 'freeCodeCamp.org',
    duration: '6 hr 40 min',
    description: 'Build complete full-stack web applications with Django ORM, FastAPI asynchronous endpoints, and modern frontends.',
    beginnerTopics: ['MVC / MVT Architectural Patterns', 'Django ORM, Models & PostgreSQL Migrations', 'URL Routing & Class-Based Views'],
    intermediateTopics: ['FastAPI Async Endpoints & Pydantic Validation', 'JWT Authentication & Role-Based Access Control', 'Connecting React SPA Frontends'],
    advancedTopics: ['Background Worker Tasks with Celery & Redis', 'Database Connection Pooling & Query Optimization', 'Dockerizing & Deploying to AWS'],
    takeaways: ['Building robust relational web applications with Django and PostgreSQL', 'Engineering high-throughput asynchronous REST APIs with FastAPI', 'Managing asynchronous background queues with Celery and Redis']
  },
  'java-development': {
    title: 'Java Enterprise & Spring Boot Development',
    youtubeId: 'A74TOX803D0',
    channel: 'freeCodeCamp.org',
    duration: '9 hr 30 min',
    description: 'Master enterprise software engineering with Java 21, Spring Boot, Spring Data JPA, and microservices.',
    beginnerTopics: ['Java 21 Modern Syntax, OOP & Generics', 'Spring Boot Core: Dependency Injection & IoC Container', 'Building REST Controllers with @RestController'],
    intermediateTopics: ['Spring Data JPA & Hibernate ORM Relationships', 'Spring Security with JWT Token Authorization', 'Exception Handling with @ControllerAdvice'],
    advancedTopics: ['Microservice Architecture with Spring Cloud', 'Kafka Event Messaging Integration', 'GraalVM Native Images & Docker Deployment'],
    takeaways: ['Applying Object-Oriented Design and SOLID principles in Java', 'Constructing secure enterprise REST APIs using Spring Boot and JPA', 'Deploying cloud-native microservices with production security']
  },
  'cpp-programming': {
    title: 'Modern C++ Systems Programming',
    youtubeId: 'vLnPwxZdW4Y',
    channel: 'freeCodeCamp.org',
    duration: '10 hr 15 min',
    description: 'Master Modern C++ (C++17/C++20): RAII, pointers, move semantics, smart pointers, memory management, and multithreading.',
    beginnerTopics: ['Pointers, References & The Stack vs The Heap', 'Object-Oriented C++ & Constructors/Destructors', 'RAII (Resource Acquisition Is Initialization)'],
    intermediateTopics: ['Move Semantics, Rvalue References (&&) & std::move', 'Smart Pointers: std::unique_ptr vs std::shared_ptr', 'Standard Template Library (STL): Vectors, Maps & Algorithms'],
    advancedTopics: ['C++20 Concepts, Ranges & Coroutines', 'Multithreading with std::thread, std::mutex & atomics', 'Cache-Friendly Memory Layouts & SIMD'],
    takeaways: ['Mastering safe memory management through RAII and smart pointers', 'Eliminating deep copies with modern C++ move semantics', 'Authoring high-performance concurrent programs with thread synchronization']
  },
  'api-development': {
    title: 'REST & GraphQL API Architecture',
    youtubeId: '-MTSQjw5DrM',
    channel: 'freeCodeCamp.org',
    duration: '4 hr 30 min',
    description: 'Architect scalable, resilient APIs: RESTful Richardson Maturity Model, GraphQL schemas, rate limiting, and caching.',
    beginnerTopics: ['HTTP Methods, Status Codes & Idempotency Rules', 'Richardson Maturity Model & REST Resource Modeling', 'JSON Payloads & Request Validation'],
    intermediateTopics: ['GraphQL Schemas, Queries, Mutations & Resolvers', 'Solving the GraphQL N+1 Problem with Dataloader', 'API Rate Limiting with Token Bucket & Redis'],
    advancedTopics: ['Idempotency Keys for Safe Payment Retries', 'ETag Conditional Headers & HTTP Caching', 'Microservice API Gateways & OpenAPI 3.1 Specs'],
    takeaways: ['Designing clean RESTful resources adhering to HTTP idempotency semantics', 'Building flexible GraphQL interfaces with solved N+1 query execution', 'Hardening public APIs with rate limiters and cryptographic idempotency']
  },
  'software-testing-qa': {
    title: 'Software Testing & Automated QA',
    youtubeId: 'jJd_ZlBq0oY',
    channel: 'freeCodeCamp.org',
    duration: '5 hr 20 min',
    description: 'Master the testing pyramid: unit testing (pytest/Jest), integration testing, mocking, E2E automation (Playwright), and CI/CD.',
    beginnerTopics: ['The Testing Pyramid: Unit, Integration & End-to-End', 'Test-Driven Development (TDD) Red-Green-Refactor Cycle', 'Unit Testing with PyTest & Assertions'],
    intermediateTopics: ['Mocks, Stubs & Dependency Injection in Tests', 'Integration Testing with Testcontainers & Docker DBs', 'API Contract Testing with Postman/Newman'],
    advancedTopics: ['Browser E2E Automation with Playwright & Cypress', 'Mutation Testing & Coverage Metrics (>80%)', 'Automated QA Quality Gates in GitHub Actions'],
    takeaways: ['Applying the Test-Driven Development (TDD) cycle to prevent regressions', 'Mocking external dependencies cleanly without testing implementation details', 'Orchestrating automated Playwright and integration suites in CI/CD']
  },

  // Track 3: Artificial Intelligence & ML
  'generative-ai': {
    title: 'Generative AI & Diffusion Models',
    youtubeId: 'mEsleV16qdo',
    channel: 'freeCodeCamp.org',
    duration: '7 hr 15 min',
    description: 'Master Generative AI: VAEs, GANs, Stable Diffusion, transformer architectures, and generative text/image models.',
    beginnerTopics: ['What is Generative AI & Latent Space Representations', 'Variational Autoencoders (VAEs) vs GANs', 'Transformer Attention Mechanisms'],
    intermediateTopics: ['Score-Based Generative Models & Denoising Diffusion (DDPM)', 'CLIP Embeddings: Connecting Text to Visual Latents', 'Fine-Tuning Stable Diffusion with LoRA'],
    advancedTopics: ['Classifier-Free Guidance (CFG) Optimization', 'Multimodal Diffusion Transformers (DiT)', 'Deploying GenAI Models with TensorRT & vLLM'],
    takeaways: ['Understanding forward diffusion, reverse denoising, and latent spaces', 'Training and fine-tuning diffusion pipelines using LoRA adapters', 'Optimizing high-throughput generative model inference with TensorRT']
  },
  'llm-engineering': {
    title: 'Large Language Models (LLMs) & Transformers',
    youtubeId: 'kCc8FmEb1nY',
    channel: 'Andrej Karpathy',
    duration: '4 hr 50 min',
    description: 'Build and understand Large Language Models from scratch: Tokenization (BPE), Multi-Head Attention, RoPE, and fine-tuning.',
    beginnerTopics: ['Tokenization & Byte-Pair Encoding (BPE)', 'Self-Attention & Scaled Dot-Product Mathematics', 'Decoder-Only Transformer Architecture (GPT)'],
    intermediateTopics: ['Rotary Position Embeddings (RoPE) & KV Caching', 'Supervised Fine-Tuning (SFT) with HuggingFace', 'Parameter-Efficient Fine-Tuning (LoRA & QLoRA)'],
    advancedTopics: ['Direct Preference Optimization (DPO) & RLHF', 'Context Window Extension Techniques', 'Serving Quantized Models (AWQ, GGUF) with vLLM'],
    takeaways: ['Building transformer attention blocks and tokenizers from scratch', 'Fine-tuning open-weights models (Llama 3) efficiently with QLoRA', 'Deploying production LLM endpoints with KV-cache optimization']
  },
  'natural-language-processing': {
    title: 'Natural Language Processing with spaCy & BERT',
    youtubeId: 'CMrHM8a3hqw',
    channel: 'freeCodeCamp.org',
    duration: '6 hr 10 min',
    description: 'Master classical NLP and deep learning: text preprocessing, TF-IDF, Word2Vec embeddings, spaCy NER, and BERT classifiers.',
    beginnerTopics: ['Text Normalization, Lemmatization & Stopwords', 'Bag of Words & TF-IDF Vectorization', 'Word Embeddings: Word2Vec & GloVe Vector Math'],
    intermediateTopics: ['Industrial NLP with spaCy: POS Tagging & Dependency Trees', 'Custom Named Entity Recognition (NER) Pipelines', 'BERT Architecture & Bidirectional Attention'],
    advancedTopics: ['Fine-Tuning BERT with Hugging Face for Classification', 'Cross-Encoder Re-Ranking Models', 'Domain-Specific Medical/Legal NLP Models'],
    takeaways: ['Extracting entities and grammatical relationships using spaCy', 'Training text classification models with BERT and transformers', 'Optimizing semantic search pipelines using bi-encoder embeddings']
  },
  'computer-vision': {
    title: 'Computer Vision with PyTorch & OpenCV',
    youtubeId: '01sAkU_NvBQ',
    channel: 'freeCodeCamp.org',
    duration: '8 hr 30 min',
    description: 'Learn modern visual AI: image convolutions, filtering, transfer learning with ResNet, and real-time YOLO object detection.',
    beginnerTopics: ['Digital Images as Numerical Matrices & Color Spaces', 'Spatial Filtering: Gaussian Blurs & Sobel Edge Detectors', 'Contour Detection & Thresholding in OpenCV'],
    intermediateTopics: ['Convolutional Neural Networks (CNNs) & Kernels', 'Transfer Learning in PyTorch with ResNet & EfficientNet', 'Data Augmentation: Flips, Rotations & Color Jitter'],
    advancedTopics: ['Object Detection Architectures: Two-Stage vs One-Stage', 'Real-Time YOLOv8/v11 Object Detection & NMS', 'Semantic Segmentation with U-Net Architectures'],
    takeaways: ['Processing and filtering visual data using OpenCV operations', 'Training high-accuracy image classification CNNs with PyTorch', 'Deploying real-time YOLO object detection pipelines at 30+ FPS']
  },
  'ai-automation': {
    title: 'AI Automation & Autonomous Agents',
    youtubeId: 'b-9o1cE3H4M',
    channel: 'freeCodeCamp.org',
    duration: '5 hr 15 min',
    description: 'Build production autonomous AI agents: Function calling, ReAct reasoning loops, LangGraph state machines, and multi-agent systems.',
    beginnerTopics: ['AI Automation Foundations & Workflow Mapping', 'Function Calling & Structured JSON Extraction', 'The ReAct (Reasoning + Acting) Agent Pattern'],
    intermediateTopics: ['Building Stateful Agents with LangGraph', 'Tool Use: Python REPL, Web Search & SQL Execution', 'Agentic Memory: Short-Term State vs Long-Term Vector Store'],
    advancedTopics: ['Multi-Agent Orchestration & Supervisor Architectures', 'Self-Reflecting Agents & Automated Code Verification', 'Human-in-the-Loop Approval Checkpoints'],
    takeaways: ['Implementing ReAct loops for dynamic tool selection and execution', 'Engineering stateful multi-agent workflows using LangGraph', 'Building fault-tolerant automated processes with human approval gates']
  },
  'prompt-engineering': {
    title: 'Prompt Engineering for Developers',
    youtubeId: '_ZvnD93Mr5Q',
    channel: 'freeCodeCamp.org',
    duration: '3 hr 45 min',
    description: 'Master prompt engineering: Few-Shot prompting, Chain-of-Thought (CoT), System instructions, prompt injection defenses, and RAG.',
    beginnerTopics: ['The Mechanics of LLM In-Context Learning', 'Zero-Shot vs Few-Shot Prompting Strategies', 'Role Assignment & Delimiter Engineering'],
    intermediateTopics: ['Chain-of-Thought (CoT) & Step-by-Step Reasoning', 'Generating Strict JSON with Schema Validation', 'Retrieval-Augmented Generation (RAG) Grounding'],
    advancedTopics: ['Defending Against Prompt Injections & Jailbreaks', 'Tree-of-Thoughts (ToT) Exploration Trees', 'Automated Prompt Evaluation & Benchmarking Suites'],
    takeaways: ['Designing deterministic system prompts yielding reliable JSON outputs', 'Guiding complex reasoning tasks using Chain-of-Thought techniques', 'Securing AI applications against prompt injection and data leakage']
  },

  // Track 4: Cloud & DevOps
  'aws-cloud-computing': {
    title: 'AWS Cloud Solutions Architecture',
    youtubeId: 'SOTamWNgDKc',
    channel: 'freeCodeCamp.org',
    duration: '13 hr 50 min',
    description: 'Master Amazon Web Services: VPC multi-AZ networking, EC2 auto-scaling, S3 storage tiers, RDS databases, and IAM security.',
    beginnerTopics: ['AWS Global Infrastructure: Regions & Availability Zones', 'IAM: Users, Groups, Policies & Least Privilege', 'Amazon S3 Storage Tiers & Bucket Policies'],
    intermediateTopics: ['VPC Architecture: Public/Private Subnets, NAT & Route Tables', 'EC2 Elastic Compute, Security Groups & Auto Scaling Groups', 'Application Load Balancers (ALB) & Route 53 DNS'],
    advancedTopics: ['Serverless Computing with AWS Lambda & API Gateway', 'Relational Databases on RDS Multi-AZ & Aurora', 'CloudFormation & Terraform Infrastructure-as-Code'],
    takeaways: ['Architecting fault-tolerant multi-AZ networks using AWS VPC', 'Deploying scalable web applications behind Application Load Balancers', 'Automating AWS infrastructure provisioning with Terraform and IAM']
  },
  'azure-cloud-computing': {
    title: 'Microsoft Azure Fundamentals & Cloud Services',
    youtubeId: 'NKEFW2WJbcU',
    channel: 'freeCodeCamp.org',
    duration: '8 hr 20 min',
    description: 'Master Microsoft Azure: Subscriptions, Resource Groups, Azure Virtual Networks, App Services, Blob Storage, and Entra ID.',
    beginnerTopics: ['Azure Core Architecture: Subscriptions & Resource Groups', 'Azure Entra ID (formerly Azure AD) & RBAC Roles', 'Azure Blob Storage Tiers & Lifecycle Management'],
    intermediateTopics: ['Azure Virtual Networks (VNet), Subnets & Network Security Groups', 'Deploying Web Apps on Azure App Service & Containers', 'Azure SQL Database & Managed Instances'],
    advancedTopics: ['Serverless with Azure Functions & Event Grid', 'Hybrid Cloud Networking with Azure VPN & ExpressRoute', 'ARM Templates & Azure Bicep Infrastructure-as-Code'],
    takeaways: ['Managing enterprise identities and role-based access with Entra ID', 'Deploying resilient application tiers on Azure App Service and VNets', 'Automating Azure cloud deployments using Bicep templates']
  },
  'google-cloud-platform': {
    title: 'Google Cloud Platform (GCP) Architecture',
    youtubeId: 'jpno8FSqpc8',
    channel: 'freeCodeCamp.org',
    duration: '7 hr 40 min',
    description: 'Master Google Cloud: VPC projects, Compute Engine, Google Kubernetes Engine (GKE), BigQuery analytics, and IAM.',
    beginnerTopics: ['GCP Resource Hierarchy: Organizations, Folders & Projects', 'Google Cloud IAM: Roles, Service Accounts & Keys', 'Cloud Storage Buckets & Dual-Region Redundancy'],
    intermediateTopics: ['VPC Networks: Subnetworks, Firewalls & Cloud NAT', 'Compute Engine VMs & Managed Instance Groups', 'Container Orchestration with Google Kubernetes Engine (GKE)'],
    advancedTopics: ['Enterprise Big Data Analytics with Google BigQuery', 'Event-Driven Serverless with Cloud Functions & Cloud Run', 'Terraform for GCP Infrastructure Provisioning'],
    takeaways: ['Structuring secure GCP projects with service accounts and IAM roles', 'Deploying containerized microservices to Google Kubernetes Engine (GKE)', 'Querying petabyte-scale datasets with high efficiency using BigQuery']
  },
  'docker-kubernetes': {
    title: 'Docker & Kubernetes Container Orchestration',
    youtubeId: 'X48VuDVv0do',
    channel: 'freeCodeCamp.org',
    duration: '8 hr 15 min',
    description: 'Master containerization and cloud orchestration: Multi-stage Dockerfiles, Docker Compose, Pods, Deployments, Services, and Helm.',
    beginnerTopics: ['Containerization vs Virtualization: cgroups & namespaces', 'Authoring Multi-Stage Dockerfiles for Minimal Images', 'Docker Networking, Volumes & Docker Compose Stacks'],
    intermediateTopics: ['Kubernetes Architecture: Control Plane vs Worker Nodes', 'Declaring Pods, Deployments, ReplicaSets & Rollouts', 'Kubernetes Networking: ClusterIP, NodePort, LoadBalancer & Ingress'],
    advancedTopics: ['ConfigMaps, Secrets & Persistent Volume Claims (PVC)', 'Horizontal Pod Autoscalers (HPA) & Resource Limits', 'Package Management with Helm Charts & GitOps (ArgoCD)'],
    takeaways: ['Packaging production software into hardened, lightweight Docker images', 'Managing resilient container deployments with self-healing Kubernetes', 'Orchestrating microservice configurations and Helm package rollouts']
  },

  // Track 5: Cybersecurity & Defense Operations
  'ethical-hacking': {
    title: 'Ethical Hacking & Penetration Testing',
    youtubeId: '3Kq1MIfTWCE',
    channel: 'freeCodeCamp.org',
    duration: '14 hr 50 min',
    description: 'Master offensive security: Legal Rules of Engagement, OSINT, Nmap port scanning, OWASP Top 10 web exploits, and Metasploit.',
    beginnerTopics: ['Ethical Hacking Ethics, RoE & Legal Authorizations', 'Passive OSINT Reconnaissance & Footprinting', 'Active Network Scanning with Nmap (-sS, -sV, -sC)'],
    intermediateTopics: ['Web Vulnerabilities: SQL Injection, XSS, and CSRF', 'Exploiting Misconfigurations with the Metasploit Framework', 'Linux & Windows Privilege Escalation Basics'],
    advancedTopics: ['Bypassing Antivirus with Payload Encoding', 'Lateral Movement & Pass-the-Hash Techniques', 'Authoring Professional Penetration Testing Reports'],
    takeaways: ['Conducting systematic reconnaissance and vulnerability discovery', 'Safely demonstrating exploit proofs-of-concept without business disruption', 'Writing comprehensive remediation reports that prioritize technical fixes']
  },
  'network-security': {
    title: 'Network Security & Packet Defense',
    youtubeId: 'qiQR5rTSshw',
    channel: 'NetworkChuck',
    duration: '6 hr 10 min',
    description: 'Master packet-level defense: TCP/IP 3-way handshake analysis, Wireshark packet dissection, firewalls, and Suricata IDS/IPS.',
    beginnerTopics: ['OSI Model vs TCP/IP Stack at the Wire Level', 'TCP 3-Way Handshake & Flag Analysis (SYN, ACK, FIN, RST)', 'Wireshark Packet Dissection & BPF Display Filters'],
    intermediateTopics: ['Stateful vs Stateless Firewalls & iptables/nftables', 'Intrusion Detection & Prevention Systems (Snort/Suricata)', 'Detecting ARP Spoofing, DNS Poisoning & SYN Floods'],
    advancedTopics: ['TLS 1.3 Cryptographic Handshake & Certificate Validation', 'Zero Trust Network Architecture (ZTNA) & Micro-Segmentation', 'Decryption & Inspection of Encrypted Enterprise Traffic'],
    takeaways: ['Analyzing raw network traffic and malicious packet anomalies in Wireshark', 'Configuring stateful firewall rules and intrusion detection signatures', 'Implementing Zero Trust network micro-segmentation architectures']
  },
  'soc-fundamentals': {
    title: 'Security Operations Center (SOC) Fundamentals',
    youtubeId: '1U3i7L6qEeo',
    channel: 'CyberDefenders',
    duration: '5 hr 30 min',
    description: 'Learn Tier 1/2 SOC analysis: SIEM event log correlation, MITRE ATT&CK mapping, alert triage, and incident response playbooks.',
    beginnerTopics: ['The Mission of a SOC: Tier 1 Triage vs Tier 2 Analysis', 'Key Windows Event IDs (4624, 4625, 4688, 7045)', 'SIEM Architecture: Log Ingestion, Normalization & Rules'],
    intermediateTopics: ['Triaging Phishing, Malware & Suspicious Logins', 'Mapping Threat Actor Tactics to MITRE ATT&CK', 'Threat Intelligence Feeds & IOC Indicators of Compromise'],
    advancedTopics: ['Authoring Incident Response Playbooks (NIST SP 800-61)', 'Security Orchestration, Automation & Response (SOAR)', 'Hunting Advanced Persistent Threats (APTs) in Logs'],
    takeaways: ['Correlating Windows security events to reconstruct intrusion timelines', 'Triaging security alerts systematically to eliminate false positives', 'Executing standardized NIST incident response playbooks under pressure']
  },
  'digital-forensics': {
    title: 'Digital Forensics & Incident Response',
    youtubeId: '4B5XzJ5lXG8',
    channel: 'freeCodeCamp.org',
    duration: '7 hr 00 min',
    description: 'Master forensic evidence handling: Chain of custody, Volatility 3 memory forensics, Windows Prefetch, and NTFS $MFT analysis.',
    beginnerTopics: ['Digital Forensics Principles & Chain of Custody Integrity', 'Cryptographic Hashing (SHA-256) of Digital Evidence', 'Live Memory Acquisition (RAM Dumps)'],
    intermediateTopics: ['Memory Analysis with Volatility 3: pstree, malfind, netscan', 'Proving Program Execution: Windows Prefetch (.pf) Files', 'Investigating LNK Shortcuts & Jump Lists for File Access'],
    advancedTopics: ['NTFS $MFT (Master File Table) & Detecting Timestomping', 'Registry Hive Forensics: UserAssist, Run Keys & Shimcache', 'Courtroom Expert Witness Reporting & Legal Admissibility'],
    takeaways: ['Preserving digital evidence integrity with cryptographic hashing', 'Extracting injected malware artifacts from volatile RAM with Volatility', 'Proving program execution and file movement through Windows artifacts']
  },

  // Track 6: Business, Design & Career Productivity
  'product-management': {
    title: 'Tech Product Management & Product Discovery',
    youtubeId: 'V9d3Q3n8A4E',
    channel: 'Product School',
    duration: '5 hr 40 min',
    description: 'Learn end-to-end product leadership: User discovery interviews, Opportunity Solution Trees, PRD writing, RICE scoring, and A/B tests.',
    beginnerTopics: ['The Core Mandate of Modern Tech Product Management', 'Opportunity Solution Trees & Customer Discovery Habits', 'The 4 Product Risks: Value, Usability, Feasibility, Viability'],
    intermediateTopics: ['Drafting High-Impact Product Requirement Documents (PRDs)', 'Writing Gherkin Acceptance Criteria (Given-When-Then)', 'RICE Prioritization: Reach, Impact, Confidence & Effort'],
    advancedTopics: ['North Star Metrics & Guardrail Metric Frameworks', 'A/B Testing Rigor, Statistical Significance & Sample Sizes', 'Go-To-Market (GTM) Strategy & Product-Led Growth'],
    takeaways: ['Synthesizing customer discovery interviews into high-leverage problem trees', 'Writing engineering-ready PRDs with explicit acceptance criteria', 'Evaluating feature ROI using RICE scoring and A/B experimentation']
  },
  'ui-ux-design': {
    title: 'UI/UX Design Systems & Human-Centered Design',
    youtubeId: 'c9Wg6Cb_YlU',
    channel: 'freeCodeCamp.org',
    duration: '6 hr 25 min',
    description: 'Master modern interface design: Nielsen Usability Heuristics, Figma Auto Layout, Design Tokens, and WCAG AA accessibility.',
    beginnerTopics: ['Nielsen Norman 10 Usability Heuristics', 'Mental Models: Jakob\'s Law, Fitts\'s Law & Hick\'s Law', 'Low-Fidelity Grayscale Wireframing & User Flows'],
    intermediateTopics: ['Figma Auto Layout, Variants & Component Properties', 'Design Token Naming Systems (Colors, Spacing, Typography)', 'The 8-Point Spatial Grid System for Consistent Layouts'],
    advancedTopics: ['WCAG 2.1 Level AA Accessibility: 4.5:1 Contrast & Focus Rings', 'Usability Testing Facilitation & Think-Aloud Protocols', 'Developer Handoff Documentation & Micro-Interactions'],
    takeaways: ['Structuring intuitive user experiences backed by cognitive psychology', 'Building scalable design systems with Figma tokens and Auto Layout', 'Ensuring WCAG 2.1 AA accessibility compliance across all components']
  },
  'technical-writing': {
    title: 'Technical Writing & Developer Documentation',
    youtubeId: 'q6v_A3o7p6w',
    channel: 'freeCodeCamp.org',
    duration: '4 hr 15 min',
    description: 'Write clear developer documentation: The Diátaxis framework, OpenAPI 3.1 specs, Architectural Decision Records, and Docs-as-Code.',
    beginnerTopics: ['The Diátaxis Documentation Framework (4 Quadrants)', 'Active Voice vs Passive Voice & Plain Language Principles', 'Eliminating Jargon, Ambiguity & Condescending Words'],
    intermediateTopics: ['OpenAPI 3.1 / Swagger Specification Authoring', 'Documenting Endpoints: Parameters, Requests & Error Dictionaries', 'Architectural Decision Records (ADRs) for Tech Choices'],
    advancedTopics: ['The Docs-as-Code Workflow: Git, Markdown & Static Generators', 'Automated Prose Linting with Vale & Style Guides', 'Continuous Integration for Broken Link Validation'],
    takeaways: ['Structuring technical guides using the proven Diátaxis framework', 'Authoring interactive, machine-readable OpenAPI 3.1 specifications', 'Maintaining documentation in Git repositories with automated CI validation']
  },
  'advanced-excel': {
    title: 'Advanced Excel for Business Analytics',
    youtubeId: 'Vl0H-qTclOg',
    channel: 'freeCodeCamp.org',
    duration: '7 hr 30 min',
    description: 'Master enterprise spreadsheet modeling: XLOOKUP, dynamic arrays (FILTER/UNIQUE/SORT), Power Query ETL, and executive dashboards.',
    beginnerTopics: ['Modern Formula Mastery: XLOOKUP vs Legacy VLOOKUP', 'Dynamic Array Spill Formulas: FILTER, UNIQUE & SORT', 'The LET Function: Named Variables for High Speed'],
    intermediateTopics: ['Power Query ETL: Multi-File Folder Ingestion & Cleaning', 'Unpivoting Wide Reports into Normalized Analytics Tables', 'PivotTables, Slicers & Timeline Filter Integration'],
    advancedTopics: ['What-If Analysis: Two-Variable Data Sensitivity Tables', 'Linear Optimization Modeling with Excel Solver', 'Executive KPI Dashboard Architecture & Visual Design'],
    takeaways: ['Replacing fragile formulas with resilient XLOOKUP and dynamic arrays', 'Automating multi-step repetitive data cleaning with Power Query', 'Building interactive executive dashboards with synchronized Slicers']
  },
  'financial-data-analysis': {
    title: 'Financial Data Analysis & Corporate Valuation',
    youtubeId: 'xS3nQ7J2c8s',
    channel: 'Wall Street Prep',
    duration: '8 hr 45 min',
    description: 'Master institutional financial valuation: Three-statement dynamic modeling, DCF valuation, WACC estimation, and Python market risk.',
    beginnerTopics: ['Three-Statement Integration: Income Statement, Balance Sheet, CFS', 'Reconciling Cash Flow from Operations (CFO)', 'Working Capital Schedules & Depreciation Waterfalls'],
    intermediateTopics: ['Discounted Cash Flow (DCF): Unlevered Free Cash Flows (FCFF)', 'Weighted Average Cost of Capital (WACC) via CAPM', 'Terminal Value: Gordon Growth vs Exit Multiple Methods'],
    advancedTopics: ['Enterprise Value to Equity Value Bridge & Share Pricing', 'Quantitative Financial Analytics in Python with pandas & yfinance', 'Monte Carlo Stochastic Stock Simulations (Geometric Brownian Motion)'],
    takeaways: ['Building dynamically integrated 3-statement models that balance perfectly', 'Calculating intrinsic corporate valuations using Discounted Cash Flows', 'Executing Monte Carlo portfolio sensitivity simulations in Python']
  },
  'agile-scrum-mastery': {
    title: 'Agile & Scrum Project Delivery',
    youtubeId: '2BtL7E20vL0',
    channel: 'freeCodeCamp.org',
    duration: '4 hr 50 min',
    description: 'Master Agile delivery and Scrum leadership: 3 Roles, 5 Ceremonies, Fibonacci Planning Poker, Jira workflows, and Kanban WIP limits.',
    beginnerTopics: ['The Agile Manifesto & The 3 Pillars of Empirical Scrum', 'The 3 Scrum Roles: Product Owner, Scrum Master, Developers', 'The 5 Scrum Ceremonies & Timebox Principles'],
    intermediateTopics: ['Relative Estimation with Story Points & Modified Fibonacci', 'Facilitating Planning Poker & Preventing Anchoring Bias', 'Establishing a Strict Definition of Done (DoD)'],
    advancedTopics: ['Kanban Flow Management & Work In Progress (WIP) Limits', 'Little\'s Law: Reducing Cycle Time by Limiting WIP', 'Velocity Tracking, Burndown Charts & Scaled Agile (SAFe)'],
    takeaways: ['Facilitating high-value Scrum ceremonies that accelerate sprint delivery', 'Leading objective relative estimation sessions using Planning Poker', 'Applying Kanban WIP limits to eliminate bottlenecks and speed cycle times']
  }
};

function buildCuratedComprehensiveVideos(slug: string, spec: CuratedVideoSpec): ComprehensiveCourseVideos {
  const levels = ['beginner', 'intermediate', 'advanced'] as const;
  const levelLabels = {
    beginner: 'Beginner Level',
    intermediate: 'Intermediate Level',
    advanced: 'Advanced Level'
  };
  const badges = {
    beginner: 'Level 1: Foundations',
    intermediate: 'Level 2: Practical Application',
    advanced: 'Level 3: Advanced Mastery'
  };
  const topicsMap = {
    beginner: spec.beginnerTopics,
    intermediate: spec.intermediateTopics,
    advanced: spec.advancedTopics
  };

  const levelEntries = levels.reduce((acc, lvl) => {
    const topicList = topicsMap[lvl];
    const topicVideos: TopicVideoItem[] = topicList.map((tName, idx) => ({
      id: `${slug}-${lvl}-t${idx + 1}`,
      topicNumber: idx + 1,
      title: tName,
      youtubeId: spec.youtubeId,
      channel: spec.channel,
      duration: '15 - 25 min',
      description: `Comprehensive video lecture and hands-on walkthrough focusing on ${tName}.`,
      learningObjectives: [
        `Understand core theoretical and practical principles of ${tName}`,
        `Apply demonstrated industry patterns to real-world code and architecture`,
        `Complete corresponding quiz and practical exercises to validate mastery`
      ],
      practicalExercise: `Implement the hands-on code or configuration demonstrated in the ${tName} lesson.`
    }));

    acc[lvl] = {
      level: lvl,
      levelLabel: levelLabels[lvl],
      badge: badges[lvl],
      completeVideo: {
        youtubeId: spec.youtubeId,
        title: `${spec.title} - ${levelLabels[lvl]} Complete Masterclass`,
        channel: spec.channel,
        duration: spec.duration,
        description: spec.description,
        topicsCovered: topicList.map((tName, i) => ({
          title: tName,
          timestampSeconds: i * 900,
          timestampLabel: `${i * 15}:00`
        })),
        keyTakeaways: spec.takeaways
      },
      topicVideos
    };
    return acc;
  }, {} as Record<'beginner' | 'intermediate' | 'advanced', CourseLevelVideoData>);

  return {
    courseSlug: slug,
    courseTitle: spec.title,
    levels: levelEntries
  };
}

/** Get the active comprehensive video dataset (with admin overrides if present) */
export function getCourseComprehensiveVideos(courseSlug: string): ComprehensiveCourseVideos {
  const custom = getStoredAdminVideos(courseSlug);
  if (custom) return custom;

  // Check in curated 31 new courses
  if (NEW_CURATED_VIDEOS[courseSlug]) {
    return buildCuratedComprehensiveVideos(courseSlug, NEW_CURATED_VIDEOS[courseSlug]);
  }

  // Check in static comprehensive catalog
  if (COMPREHENSIVE_COURSE_VIDEOS[courseSlug]) {
    return COMPREHENSIVE_COURSE_VIDEOS[courseSlug];
  }

  // Fallback match by partial slug in static catalog
  const matchedKey = Object.keys(COMPREHENSIVE_COURSE_VIDEOS).find(k => 
    courseSlug.toLowerCase().includes(k) || k.includes(courseSlug.toLowerCase())
  );
  if (matchedKey) {
    return COMPREHENSIVE_COURSE_VIDEOS[matchedKey];
  }

  // Fallback match by partial slug in new curated videos
  const matchedNewKey = Object.keys(NEW_CURATED_VIDEOS).find(k =>
    courseSlug.toLowerCase().includes(k) || k.includes(courseSlug.toLowerCase())
  );
  if (matchedNewKey) {
    return buildCuratedComprehensiveVideos(matchedNewKey, NEW_CURATED_VIDEOS[matchedNewKey]);
  }

  return COMPREHENSIVE_COURSE_VIDEOS['python-programming'];
}

// ─── BACKWARD COMPATIBLE LEGACY EXPORTS ────────────────────────────────────

export const DEFAULT_PYTHON_VIDEO: CourseVideoData = {
  youtubeId: 'kqtD5dpn9C8',
  title: 'Python Tutorial for Beginners - Full In-Depth Lecture',
  channel: 'Programming with Mosh',
  duration: '1 hr 00 min',
  description: 'Master core Python programming step by step with clear visual breakdowns and code examples.',
  chapters: [
    { timeSeconds: 0, timeLabel: '00:00', title: 'Introduction & Python Setup' },
    { timeSeconds: 310, timeLabel: '05:10', title: 'Variables & Memory Model' },
    { timeSeconds: 780, timeLabel: '13:00', title: 'Receiving User Input & Type Conversions' },
    { timeSeconds: 1245, timeLabel: '20:45', title: 'Strings & Formatted Output' },
    { timeSeconds: 1830, timeLabel: '30:30', title: 'Operators & Arithmetic Precedence' },
    { timeSeconds: 2420, timeLabel: '40:20', title: 'Conditional If Statements & Logical Logic' },
    { timeSeconds: 3100, timeLabel: '51:40', title: 'Loops & Practical Problem Walkthrough' },
  ],
  keyTakeaways: [
    'How Python executes code line by line through the interpreter',
    'Best practices for naming variables and managing data types',
    'How to write clean, idiomatic Python adhering to PEP 8 standards',
    'Practical real-world debugging tips for common beginner syntax errors'
  ],
  alternativeVideos: [
    {
      youtubeId: 'rfscVS0vtbw',
      title: 'Python for Beginners - Full Comprehensive Course',
      channel: 'freeCodeCamp.org',
      duration: '4 hr 26 min'
    },
    {
      youtubeId: 'cQT33yu9pY8',
      title: 'Python Variables and Data Types Deep Dive',
      channel: 'Corey Schafer',
      duration: '12 min 30 sec'
    }
  ]
};

export const DEFAULT_SQL_VIDEO: CourseVideoData = {
  youtubeId: 'HXV3zeQKqGY',
  title: 'SQL Tutorial - Full Database Course for Beginners',
  channel: 'freeCodeCamp.org',
  duration: '4 hr 20 min',
  description: 'Learn SQL and relational database management systems from basic queries to multi-table joins and aggregation.',
  chapters: [
    { timeSeconds: 0, timeLabel: '00:00', title: 'What is a Database & Relational Schema' },
    { timeSeconds: 420, timeLabel: '07:00', title: 'Creating Tables, Keys & Constraints' },
    { timeSeconds: 1200, timeLabel: '20:00', title: 'Inserting and Updating Records' },
    { timeSeconds: 2100, timeLabel: '35:00', title: 'SELECT Queries, Filtering with WHERE' },
    { timeSeconds: 3600, timeLabel: '1:00:00', title: 'Aggregate Functions: COUNT, SUM, AVG' },
    { timeSeconds: 5400, timeLabel: '1:30:00', title: 'INNER, LEFT, RIGHT and FULL OUTER JOINs' },
  ],
  keyTakeaways: [
    'Relational database architecture, primary keys, and foreign key relationships',
    'Writing bulletproof SELECT queries with complex WHERE and HAVING conditions',
    'Optimizing table joins and understanding query execution order',
    'Preventing accidental data loss with transactions and rollback safeguards'
  ]
};

export const DEFAULT_ANALYTICS_VIDEO: CourseVideoData = {
  youtubeId: 'r-uOLxNrNk8',
  title: 'Data Analyst Portfolio Project & Workflow Walkthrough',
  channel: 'Alex The Analyst',
  duration: '1 hr 18 min',
  description: 'End-to-end data analytics workflow: data gathering, cleaning in Excel/Pandas, SQL exploration, and dashboard reporting.',
  chapters: [
    { timeSeconds: 0, timeLabel: '00:00', title: 'Overview of the Analytics Workflow' },
    { timeSeconds: 450, timeLabel: '07:30', title: 'Data Extraction & Cleaning Foundations' },
    { timeSeconds: 1350, timeLabel: '22:30', title: 'Exploratory Analysis & Statistical Outliers' },
    { timeSeconds: 2400, timeLabel: '40:00', title: 'Aggregation & Pivot Metrics' },
    { timeSeconds: 3600, timeLabel: '1:00:00', title: 'Building Interactive Executive Dashboards' },
  ],
  keyTakeaways: [
    'How professional analysts separate raw transactional data from transformed metrics',
    'Standard data cleaning heuristics to eliminate nulls and invalid data types',
    'Designing visual stories that guide business stakeholder decisions'
  ]
};

export const DEFAULT_WEB_VIDEO: CourseVideoData = {
  youtubeId: 'nu_pCVPKzTk',
  title: 'Full Stack Web Development for Beginners - HTML, CSS, JavaScript',
  channel: 'freeCodeCamp.org',
  duration: '11 hr 30 min',
  description: 'Complete hands-on modern web development bootcamp teaching responsive design, DOM manipulation, APIs, and modern frameworks.',
  chapters: [
    { timeSeconds: 0, timeLabel: '00:00', title: 'How the Web Works & HTTP Protocol' },
    { timeSeconds: 1800, timeLabel: '30:00', title: 'HTML5 Semantic Layouts' },
    { timeSeconds: 5400, timeLabel: '1:30:00', title: 'CSS3 Styling & Box Model' },
    { timeSeconds: 10800, timeLabel: '3:00:00', title: 'Responsive Flexbox & CSS Grid' },
    { timeSeconds: 18000, timeLabel: '5:00:00', title: 'JavaScript ES6+, DOM Events & Fetch API' },
  ],
  keyTakeaways: [
    'How browsers fetch, parse HTML, construct DOM trees, and render CSS layouts',
    'Modern responsive layouts using Flexbox and CSS Grid without media query bloat',
    'Connecting frontends to backend APIs using async/await and JSON data formats'
  ]
};

export const DEFAULT_DSA_VIDEO: CourseVideoData = {
  youtubeId: '8hly31xKLI0',
  title: 'Data Structures and Algorithms for Beginners - Full Course',
  channel: 'freeCodeCamp.org',
  duration: '8 hr 15 min',
  description: 'Master Big-O notation, linear structures, trees, graphs, and dynamic programming.',
  chapters: [
    { timeSeconds: 0, timeLabel: '00:00', title: 'Introduction & Asymptotic Big-O Analysis' },
    { timeSeconds: 2700, timeLabel: '45:00', title: 'Arrays & Two-Pointer Strategies' },
    { timeSeconds: 5400, timeLabel: '1:30:00', title: 'Singly and Doubly Linked Lists' },
    { timeSeconds: 9000, timeLabel: '2:30:00', title: 'Stacks, Queues & Monotonic Patterns' },
    { timeSeconds: 12600, timeLabel: '3:30:00', title: 'Hash Tables & Collision Resolution' },
  ],
  keyTakeaways: [
    'Understanding asymptotic trade-offs between Time and Auxiliary Space complexity',
    'Choosing the optimal data structure based on read vs write frequencies',
    'Solving technical coding interview questions systematically'
  ]
};

export const DEFAULT_GIT_VIDEO: CourseVideoData = {
  youtubeId: 'RGOj5yH7evk',
  title: 'Git and GitHub for Beginners - Crash Course',
  channel: 'freeCodeCamp.org',
  duration: '1 hr 08 min',
  description: 'Understand distributed version control, branches, merge conflicts, and GitHub pull requests.',
  chapters: [
    { timeSeconds: 0, timeLabel: '00:00', title: 'Why Version Control Matters' },
    { timeSeconds: 420, timeLabel: '07:00', title: 'Git Architecture: Working Tree, Index & HEAD' },
    { timeSeconds: 1200, timeLabel: '20:00', title: 'git add, git commit & Semantic Commit Messages' },
    { timeSeconds: 2100, timeLabel: '35:00', title: 'Branching Workflows & Merging' },
  ],
  keyTakeaways: [
    'How Git represents history as an immutable directed acyclic graph (DAG) of commit snapshots',
    'Safe branching workflows that isolate feature developments from production',
    'Handling and resolving merge conflicts step-by-step without losing work'
  ]
};

export const DEFAULT_CLOUD_VIDEO: CourseVideoData = {
  youtubeId: 'SOTamWNgDKc',
  title: 'AWS Certified Cloud Practitioner - Complete Cloud Bootcamp',
  channel: 'freeCodeCamp.org',
  duration: '13 hr 50 min',
  description: 'Learn cloud computing architecture, IaaS/PaaS/SaaS models, EC2 compute, S3 storage, and VPC security.',
  chapters: [
    { timeSeconds: 0, timeLabel: '00:00', title: 'Cloud Computing Fundamentals & Value Proposition' },
    { timeSeconds: 3600, timeLabel: '1:00:00', title: 'Global Cloud Infrastructure: Regions & AZs' },
    { timeSeconds: 7200, timeLabel: '2:00:00', title: 'IAM: Users, Groups, Roles & Policies' },
  ],
  keyTakeaways: [
    'The Shared Responsibility Model between cloud provider and customer',
    'Designing highly available multi-region and multi-AZ fault-tolerant topologies',
    'Enforcing least privilege access control with IAM policies'
  ]
};

export const DEFAULT_LINUX_VIDEO: CourseVideoData = {
  youtubeId: 'sWbANNj4j_0',
  title: 'Linux for Beginners - Full In-Depth Course',
  channel: 'freeCodeCamp.org',
  duration: '5 hr 50 min',
  description: 'Master the Linux terminal, filesystem hierarchy, POSIX permissions, process signals, and administration.',
  chapters: [
    { timeSeconds: 0, timeLabel: '00:00', title: 'Linux Kernel & Distribution Ecosystem' },
    { timeSeconds: 1800, timeLabel: '30:00', title: 'Filesystem Hierarchy: /etc, /var, /usr' },
    { timeSeconds: 5400, timeLabel: '1:30:00', title: 'Pipes, Redirections & Text Processing' },
  ],
  keyTakeaways: [
    'Everything in Linux is represented as a file or stream',
    'Managing process lifecycles and background services using systemd',
    'Securing remote SSH servers with public key authentication'
  ]
};

export const DEFAULT_DEVOPS_VIDEO: CourseVideoData = {
  youtubeId: 'j5Zsa_eOXeY',
  title: 'DevOps Course for Beginners - Docker, Kubernetes, CI/CD',
  channel: 'freeCodeCamp.org',
  duration: '2 hr 15 min',
  description: 'Understand DevOps culture, continuous delivery lifecycles, Docker containers, and Kubernetes clusters.',
  chapters: [
    { timeSeconds: 0, timeLabel: '00:00', title: 'What is DevOps & Engineering Velocity' },
    { timeSeconds: 1200, timeLabel: '20:00', title: 'CI/CD Pipelines: Automating Build & Test Gates' },
    { timeSeconds: 2700, timeLabel: '45:00', title: 'Docker: Images, Containers & Builds' },
  ],
  keyTakeaways: [
    'Eliminating operational silos through automated continuous deployment pipelines',
    'Package once, run anywhere consistency with lightweight Docker images',
    'Self-healing and auto-scaling container fleets using Kubernetes'
  ]
};

export const DEFAULT_CYBERSECURITY_VIDEO: CourseVideoData = {
  youtubeId: 'U_P23SqJaDc',
  title: 'Cybersecurity for Beginners - Full Crash Course',
  channel: 'freeCodeCamp.org',
  duration: '1 hr 55 min',
  description: 'Understand the CIA Triad, threat modeling, malware vectors, cryptography, and OWASP Top 10 vulnerabilities.',
  chapters: [
    { timeSeconds: 0, timeLabel: '00:00', title: 'The CIA Security Triad & Threat Landscapes' },
    { timeSeconds: 900, timeLabel: '15:00', title: 'Common Attack Vectors: Phishing & Ransomware' },
    { timeSeconds: 2400, timeLabel: '40:00', title: 'Cryptography: Hashing & Symmetric AES' },
  ],
  keyTakeaways: [
    'Balancing security measures against system usability and business velocity',
    'Treating untrusted user input with zero trust via parameterized queries',
    'Detecting and isolating security incidents before systemic compromise'
  ]
};

export const DEFAULT_SOFTWARE_ENGINEERING_VIDEO: CourseVideoData = {
  youtubeId: 'ZgdS0EUmn70',
  title: 'Software Engineering Principles & System Design Bootcamp',
  channel: 'freeCodeCamp.org',
  duration: '3 hr 45 min',
  description: 'Master SDLC phases, Agile/Scrum ceremonies, SOLID principles, design patterns, and automated testing.',
  chapters: [
    { timeSeconds: 0, timeLabel: '00:00', title: 'The Software Development Lifecycle (SDLC)' },
    { timeSeconds: 1800, timeLabel: '30:00', title: 'Agile & Scrum: Sprints & Epics' },
    { timeSeconds: 4500, timeLabel: '1:15:00', title: 'The SOLID Principles with Code Examples' },
  ],
  keyTakeaways: [
    'Writing maintainable code that is easy to extend without altering existing tested modules',
    'Managing technical debt and communicating architectural decisions clearly',
    'Structuring Agile sprints to deliver incremental working value continuously'
  ]
};

export const DEFAULT_MOBILE_VIDEO: CourseVideoData = {
  youtubeId: '0-S5a0eXPoc',
  title: 'React Native Full Course 2024 - Cross-Platform Mobile Development',
  channel: 'freeCodeCamp.org',
  duration: '5 hr 30 min',
  description: 'Build native iOS and Android apps using React Native. Covers flexbox layouts, touch gestures, and navigation.',
  chapters: [
    { timeSeconds: 0, timeLabel: '00:00', title: 'Mobile App Architecture & Native Bridges' },
    { timeSeconds: 2400, timeLabel: '40:00', title: 'Mobile Layouts with Flexbox & Safe Area Views' },
    { timeSeconds: 6000, timeLabel: '1:40:00', title: 'Touch Handlers, ScrollView & Optimization' },
  ],
  keyTakeaways: [
    'Understanding mobile lifecycle constraints and aggressive OS memory reclamation',
    'Optimizing long lists using FlatList windowing to prevent UI stutter',
    'Creating offline-first user experiences with local storage caching'
  ]
};

/** Helper dispatcher for legacy components */
export function getCourseVideoData(courseSlug: string = '', lessonTitle: string = ''): CourseVideoData {
  const comp = getCourseComprehensiveVideos(courseSlug);
  if (comp) {
    // If a lesson title matches one of the topic videos, return that topic as CourseVideoData
    const norm = lessonTitle.toLowerCase();
    for (const lvl of ['beginner', 'intermediate', 'advanced'] as const) {
      const matched = comp.levels[lvl].topicVideos.find(t => 
        norm.includes(t.title.toLowerCase()) || t.title.toLowerCase().includes(norm)
      );
      if (matched) {
        return {
          youtubeId: matched.youtubeId,
          title: matched.title,
          channel: matched.channel,
          duration: matched.duration,
          description: matched.description,
          chapters: [
            { timeSeconds: 0, timeLabel: '00:00', title: 'Introduction & Core Concepts' },
            { timeSeconds: 300, timeLabel: '05:00', title: 'Step-by-Step Implementation' },
            { timeSeconds: 600, timeLabel: '10:00', title: 'Hands-on Practice & Wrap-up' }
          ],
          keyTakeaways: matched.learningObjectives,
          alternativeVideos: [
            {
              youtubeId: comp.levels[lvl].completeVideo.youtubeId,
              title: `${comp.courseTitle} (${comp.levels[lvl].levelLabel} Complete Course)`,
              channel: comp.levels[lvl].completeVideo.channel,
              duration: comp.levels[lvl].completeVideo.duration
            }
          ]
        };
      }
    }

    // Default to beginner complete course video converted to CourseVideoData
    const bVid = comp.levels.beginner.completeVideo;
    return {
      youtubeId: bVid.youtubeId,
      title: bVid.title,
      channel: bVid.channel,
      duration: bVid.duration,
      description: bVid.description,
      chapters: bVid.topicsCovered.map(t => ({
        timeSeconds: t.timestampSeconds,
        timeLabel: t.timestampLabel,
        title: t.title
      })),
      keyTakeaways: bVid.keyTakeaways
    };
  }

  return DEFAULT_PYTHON_VIDEO;
}

export const getLessonVideoData = getCourseVideoData;
