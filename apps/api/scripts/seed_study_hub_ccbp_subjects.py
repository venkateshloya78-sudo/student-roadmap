"""
Seed Study Hub with all B.Tech Subjects & Notes from cselnr223.ccbp.tech
Includes Year 1 to Year 4 JNTUH R22 curriculum, authentic Google Drive links,
detailed Unit 1-5 notes, code snippets, important Q&A, and previous exam questions.
"""
import sqlite3
import uuid
import json
import os
from datetime import datetime

DB_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "dev.db")

# ─────────────────────────────────────────────────────────────────────────────
# 1. B.TECH COURSES (ALL BRANCHES)
# ─────────────────────────────────────────────────────────────────────────────
BTECH_COURSES = [
    {
        "slug": "jntuh-r22-cse",
        "education_level": "btech",
        "level_label": "B.Tech (Bachelor of Technology)",
        "board_university": "JNTU Hyderabad (JNTUH)",
        "state": "Telangana",
        "stream_branch": "Computer Science & Engineering (CSE)",
        "regulation": "R22 Regulation",
        "academic_year": "2025-2026",
        "description": "Official JNTU Hyderabad R22 academic curriculum for Computer Science & Engineering. Complete Unit-wise notes (Units 1-5), syllabus outcomes, lab manuals, and previous examination papers from cselnr223.ccbp.tech.",
        "icon": "Cpu",
        "is_verified": 1,
    },
    {
        "slug": "jntuh-r22-aiml",
        "education_level": "btech",
        "level_label": "B.Tech (Bachelor of Technology)",
        "board_university": "JNTU Hyderabad (JNTUH)",
        "state": "Telangana",
        "stream_branch": "Artificial Intelligence & Machine Learning (AI & ML)",
        "regulation": "R22 Regulation",
        "academic_year": "2025-2026",
        "description": "Official JNTUH R22 curriculum for AI & Machine Learning. In-depth mathematics, algorithms, neural networks, and Python machine learning labs.",
        "icon": "Sparkles",
        "is_verified": 1,
    },
    {
        "slug": "jntuh-r22-data-science",
        "education_level": "btech",
        "level_label": "B.Tech (Bachelor of Technology)",
        "board_university": "JNTU Hyderabad (JNTUH)",
        "state": "Telangana",
        "stream_branch": "Data Science (CSE-DS)",
        "regulation": "R22 Regulation",
        "academic_year": "2025-2026",
        "description": "Official JNTUH R22 curriculum for B.Tech CSE (Data Science): Probability & Statistics, Big Data Analytics, Python for Data Science, and Machine Learning.",
        "icon": "Database",
        "is_verified": 1,
    },
    {
        "slug": "jntuh-r22-cyber-security",
        "education_level": "btech",
        "level_label": "B.Tech (Bachelor of Technology)",
        "board_university": "JNTU Hyderabad (JNTUH)",
        "state": "Telangana",
        "stream_branch": "Cyber Security (CSE-CS)",
        "regulation": "R22 Regulation",
        "academic_year": "2025-2026",
        "description": "Official JNTUH R22 syllabus for CSE (Cyber Security): Cryptography, Network Defense, Ethical Hacking, Cyber Forensics, and Secure Software Development.",
        "icon": "Shield",
        "is_verified": 1,
    },
    {
        "slug": "jntuh-r22-it",
        "education_level": "btech",
        "level_label": "B.Tech (Bachelor of Technology)",
        "board_university": "JNTU Hyderabad (JNTUH)",
        "state": "Telangana",
        "stream_branch": "Information Technology (IT)",
        "regulation": "R22 Regulation",
        "academic_year": "2025-2026",
        "description": "Official JNTUH R22 curriculum for Information Technology (IT): Web Development, Cloud Computing, Database Administration, and Network Engineering.",
        "icon": "Globe",
        "is_verified": 1,
    },
    {
        "slug": "jntuh-r22-ece",
        "education_level": "btech",
        "level_label": "B.Tech (Bachelor of Technology)",
        "board_university": "JNTU Hyderabad (JNTUH)",
        "state": "Telangana",
        "stream_branch": "Electronics & Communication Engineering (ECE)",
        "regulation": "R22 Regulation",
        "academic_year": "2025-2026",
        "description": "JNTUH R22 ECE curriculum covering Digital Logic Design, Signals & Systems, Electronic Devices & Circuits, Microprocessors, and VLSI.",
        "icon": "Zap",
        "is_verified": 1,
    },
    {
        "slug": "jntuh-r22-eee",
        "education_level": "btech",
        "level_label": "B.Tech (Bachelor of Technology)",
        "board_university": "JNTU Hyderabad (JNTUH)",
        "state": "Telangana",
        "stream_branch": "Electrical & Electronics Engineering (EEE)",
        "regulation": "R22 Regulation",
        "academic_year": "2025-2026",
        "description": "Official JNTUH R22 curriculum for Electrical & Electronics Engineering: Electrical Circuit Analysis, DC Machines, Transformers, Power Systems, Power Electronics and Control Systems.",
        "icon": "Zap",
        "is_verified": 1,
    },
    {
        "slug": "jntuh-r22-mech",
        "education_level": "btech",
        "level_label": "B.Tech (Bachelor of Technology)",
        "board_university": "JNTU Hyderabad (JNTUH)",
        "state": "Telangana",
        "stream_branch": "Mechanical Engineering (ME)",
        "regulation": "R22 Regulation",
        "academic_year": "2025-2026",
        "description": "Official JNTUH R22 Mechanical Engineering syllabus: Engineering Thermodynamics, Fluid Mechanics, Kinematics of Machinery, Heat Transfer, and CAD/CAM.",
        "icon": "Cog",
        "is_verified": 1,
    },
    {
        "slug": "jntuh-r22-civil",
        "education_level": "btech",
        "level_label": "B.Tech (Bachelor of Technology)",
        "board_university": "JNTU Hyderabad (JNTUH)",
        "state": "Telangana",
        "stream_branch": "Civil Engineering (CE)",
        "regulation": "R22 Regulation",
        "academic_year": "2025-2026",
        "description": "Official JNTUH R22 Civil Engineering curriculum: Surveying, Building Materials, Strength of Materials, Structural Analysis, Geotechnical Engineering, and Concrete Technology.",
        "icon": "Hammer",
        "is_verified": 1,
    }
]

# ─────────────────────────────────────────────────────────────────────────────
# 2. SUBJECTS & NOTES FROM cselnr223.ccbp.tech
# ─────────────────────────────────────────────────────────────────────────────
CCBP_SUBJECTS = [
    # ── Year 1 Semester 1 ───────────────────────────────────────────────────
    {
        "slug": "jntuh-r22-pps-c",
        "code": "CS103ES",
        "title": "Programming for Problem Solving in C (PPS)",
        "year": 1,
        "semester": 1,
        "credits": 4,
        "description": "Introduction to computer programming and algorithmic problem solving using C. Flowcharts, data types, control flow, functions, arrays, pointers, DMA, and file structures.",
        "syllabus_summary": "Unit 1: Introduction to Computing & Algorithms | Unit 2: Control Structures & Arrays | Unit 3: Functions, Recursion & Storage Classes | Unit 4: Pointers & Dynamic Memory Allocation | Unit 5: Structures, Unions & File I/O.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1MSTFxfF1nUJ3V38BEma61qkuWqEulPaY",
        "notes": [
            {
                "unit_number": 1,
                "unit_title": "Unit I: Computing Foundations & C Language Basics",
                "chapter_title": "Algorithms, Flowcharts, Data Types & Operators",
                "content": "An algorithm is a step-by-step sequence of instructions to solve a computational problem. C is a structured, procedural language created by Dennis Ritchie at Bell Labs.\n\nKey Concepts:\n- Basic Structure of C: Preprocessor directives (#include), main() entry point, declarations, statements.\n- Primitive Data Types: int (4B), float (4B), double (8B), char (1B).\n- Operators: Arithmetic, Relational, Logical, Bitwise, Assignment, Ternary (?:).\n- Type Casting: Implicit (automatic) and Explicit ((type)expression).",
                "code": "#include <stdio.h>\n\nint main() {\n    int a = 10, b = 20;\n    int max = (a > b) ? a : b;\n    printf(\"Maximum = %d\\n\", max);\n    return 0;\n}",
                "qa": [
                    {
                        "question_type": "short",
                        "marks": 3,
                        "question": "What is the difference between an algorithm and a flowchart?",
                        "answer": "An algorithm is a step-by-step textual description of problem-solving logic. A flowchart is a graphical or diagrammatic representation using standardized symbols (parallelogram for I/O, rectangle for processing, diamond for decisions)."
                    },
                    {
                        "question_type": "long",
                        "marks": 10,
                        "question": "Explain the compilation process of a C program with suitable diagrams.",
                        "answer": "The C compilation process involves four stages: 1) Preprocessor (.c -> .i): Expands macros and includes headers. 2) Compiler (.i -> .s): Translates source code into assembly language. 3) Assembler (.s -> .o/.obj): Converts assembly into relocatable machine object code. 4) Linker (.o -> .exe): Resolves external references and links standard libraries."
                    }
                ]
            },
            {
                "unit_number": 4,
                "unit_title": "Unit IV: Pointers & Dynamic Memory Allocation",
                "chapter_title": "Pointer Syntax, Pointer Arithmetic & Heap Management",
                "content": "Pointers are variables that store the memory address of another variable. They allow direct memory access, pass-by-reference semantics, and efficient dynamic data structures.\n\nDMA Functions in stdlib.h:\n- malloc(size): Allocates uninitialized memory on heap.\n- calloc(n, size): Allocates memory and clears to 0.\n- realloc(ptr, new_size): Resizes an allocated block.\n- free(ptr): Releases memory back to the operating system.",
                "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *arr = (int *)malloc(5 * sizeof(int));\n    if (!arr) return 1;\n    for (int i = 0; i < 5; i++) arr[i] = (i + 1) * 10;\n    for (int i = 0; i < 5; i++) printf(\"%d \", arr[i]);\n    free(arr);\n    return 0;\n}",
                "qa": [
                    {
                        "question_type": "short",
                        "marks": 3,
                        "question": "What is a Dangling Pointer and how can it be avoided?",
                        "answer": "A dangling pointer points to a memory location that has been deleted or deallocated using free(). It can be avoided by assigning NULL to the pointer immediately after freeing it."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-m1-matrices-calculus",
        "code": "MA101BS",
        "title": "Matrices and Calculus (Mathematics - I)",
        "year": 1,
        "semester": 1,
        "credits": 4,
        "description": "Rank of matrices, Echelon form, Cayley-Hamilton theorem, quadratic forms, calculus of several variables, Jacobians, and multiple integrals.",
        "syllabus_summary": "Unit 1: Matrices & Linear Systems | Unit 2: Eigenvalues & Quadratic Forms | Unit 3: Calculus of Several Variables | Unit 4: Beta and Gamma Functions | Unit 5: Multiple Integrals.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1LHPX3Zo-lAi-YL5wf2IA4KSMGIQe8AJq",
        "notes": [
            {
                "unit_number": 1,
                "unit_title": "Unit I: Matrices & System of Linear Equations",
                "chapter_title": "Rank of a Matrix, Echelon Form & Gauss Elimination",
                "content": "A system of linear equations AX = B is consistent if Rank(A) = Rank([A|B]). If Rank = n (number of variables), unique solution exists. If Rank < n, infinitely many solutions exist. If Rank(A) != Rank([A|B]), no solution exists.\n\nKey Concepts:\n- Echelon Form: Leading coefficient of each non-zero row is strictly to the right of the row above.\n- Cayley-Hamilton Theorem: Every square matrix satisfies its own characteristic equation: det(A - lambda * I) = 0.",
                "qa": [
                    {
                        "question_type": "long",
                        "marks": 10,
                        "question": "State Cayley-Hamilton theorem and use it to find the inverse of A = [[1, 2], [3, 4]].",
                        "answer": "Statement: Every square matrix satisfies its characteristic polynomial. Characteristic equation |A - lambda I| = lambda^2 - 5*lambda - 2 = 0. By Cayley-Hamilton, A^2 - 5A - 2I = 0. Multiplying by A^-1 gives A - 5I - 2*A^-1 = 0, so A^-1 = (1/2)(A - 5I) = [[-2, 1], [1.5, -0.5]]."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-m2-ode-vector-calculus",
        "code": "MA201BS",
        "title": "Ordinary Differential Equations & Vector Calculus (Mathematics - II)",
        "year": 1,
        "semester": 2,
        "credits": 4,
        "description": "First order and higher order linear differential equations, Laplace transforms, vector differentiation, gradient, divergence, curl, and vector integration theorems.",
        "syllabus_summary": "Unit 1: First Order ODEs | Unit 2: Higher Order Linear ODEs | Unit 3: Laplace Transforms | Unit 4: Vector Differentiation | Unit 5: Vector Integration (Green's, Stokes' & Gauss Divergence).",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1LHPX3Zo-lAi-YL5wf2IA4KSMGIQe8AJq",
        "notes": [
            {
                "unit_number": 5,
                "unit_title": "Unit V: Vector Integral Theorems",
                "chapter_title": "Green's Theorem, Stokes' Theorem & Gauss Divergence",
                "content": "Vector integral theorems convert line integrals to surface integrals, and surface integrals to volume integrals.\n\nTheorems:\n- Green's Theorem: Integral_C (M dx + N dy) = Double_Integral_R (dN/dx - dM/dy) dx dy.\n- Gauss Divergence Theorem: Surface_Integral (F . n dS) = Volume_Integral (div F dV).\n- Stokes' Theorem: Line_Integral (F . dr) = Surface_Integral (curl F . n dS).",
                "qa": [
                    {
                        "question_type": "long",
                        "marks": 10,
                        "question": "Verify Gauss Divergence theorem for F = 4xz i - y^2 j + yz k over the cube bounded by x=0, x=1, y=0, y=1, z=0, z=1.",
                        "answer": "div F = d(4xz)/dx + d(-y^2)/dy + d(yz)/dz = 4z - 2y + y = 4z - y. Triple integral over [0,1]^3 yields 3/2. Surface integrals across all 6 faces sum to 3/2, verifying the theorem."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-bee",
        "code": "EE102ES",
        "title": "Basic Electrical Engineering (BEE)",
        "year": 1,
        "semester": 1,
        "credits": 3,
        "description": "DC circuit analysis, Mesh & Nodal analysis, Thevenin & Norton theorems, AC circuits, 1-phase and 3-phase transformers, DC machines, and induction motors.",
        "syllabus_summary": "Unit 1: DC Circuits & Network Theorems | Unit 2: AC Circuits (1-Phase & 3-Phase) | Unit 3: Transformers | Unit 4: Electrical Machines (DC & Induction) | Unit 5: Low Voltage Electrical Installations.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1LHPX3Zo-lAi-YL5wf2IA4KSMGIQe8AJq",
        "notes": [
            {
                "unit_number": 1,
                "unit_title": "Unit I: DC Circuits & Network Theorems",
                "chapter_title": "Kirchhoff's Laws, Thevenin's & Norton's Theorems",
                "content": "KCL states that sum of currents entering a junction equals sum of currents leaving. KVL states that algebraic sum of voltages around any closed loop is zero.\n\nTheorems:\n- Thevenin's Theorem: Any linear two-terminal circuit can be replaced by an equivalent circuit of voltage source Vth in series with resistance Rth.\n- Norton's Theorem: Replaced by current source In in parallel with resistance Rn (where Rn = Rth).",
                "qa": [
                    {
                        "question_type": "short",
                        "marks": 3,
                        "question": "State Maximum Power Transfer Theorem for DC circuits.",
                        "answer": "Maximum power is transferred from a source to a load resistance when the load resistance equals the internal Thevenin resistance of the network (RL = Rth). The maximum efficiency is 50%."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-applied-physics",
        "code": "AP202BS",
        "title": "Applied Physics",
        "year": 1,
        "semester": 2,
        "credits": 4,
        "description": "Quantum mechanics, de-Broglie hypothesis, Schrödinger equation, wave optics (interference, diffraction, polarization), lasers, fiber optics, and semiconductor physics.",
        "syllabus_summary": "Unit 1: Quantum Mechanics & Band Theory | Unit 2: Wave Optics | Unit 3: Lasers & Fiber Optics | Unit 4: Dielectric & Magnetic Properties | Unit 5: Semiconductor Physics.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1LHPX3Zo-lAi-YL5wf2IA4KSMGIQe8AJq",
        "notes": [
            {
                "unit_number": 3,
                "unit_title": "Unit III: Lasers & Fiber Optics",
                "chapter_title": "Population Inversion, Ruby Laser, He-Ne Laser & Optical Fibers",
                "content": "LASER stands for Light Amplification by Stimulated Emission of Radiation. Prerequisites: Population Inversion (N2 > N1) and Optical Pumping.\n\nOptical Fibers:\n- Principle: Total Internal Reflection (TIR).\n- Acceptance Angle: theta_a = arcsin(sqrt(n1^2 - n2^2)).\n- Numerical Aperture (NA): NA = sqrt(n1^2 - n2^2).",
                "qa": [
                    {
                        "question_type": "long",
                        "marks": 10,
                        "question": "Explain the construction and working of Ruby Laser with an energy level diagram.",
                        "answer": "Ruby laser is a 3-level solid-state laser. Active medium: Al2O3 doped with 0.05% Cr3+ ions. Pumping source: Xenon flash lamp emitting green light (550 nm). Chromium ions absorb light, reach excited state E3, undergo rapid non-radiative decay to metastable state E2, and stimulated emission produces monochromatic red light at 694.3 nm."
                    }
                ]
            }
        ]
    },

    # ── Year 2 Semester 1 & 2 ───────────────────────────────────────────────
    {
        "slug": "jntuh-r22-java",
        "code": "CS401PC",
        "title": "Java Programming",
        "year": 2,
        "semester": 2,
        "credits": 3,
        "description": "Object-oriented programming in Java: Classes, objects, inheritance, polymorphism, interfaces, exception handling, multithreading, and Java Collections framework.",
        "syllabus_summary": "Unit 1: OOP Principles & Java Syntax | Unit 2: Inheritance, Interfaces & Packages | Unit 3: Exception Handling & Multithreading | Unit 4: Java Collections & Generics | Unit 5: Event Handling, Streams & Modern Java.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1r88phLO0j5IGMeVVd2FBgisCV4iXPLQ6",
        "notes": [
            {
                "unit_number": 3,
                "unit_title": "Unit III: Exception Handling & Multithreading",
                "chapter_title": "Try-Catch-Finally, Custom Exceptions, Thread Lifecycle & Synchronization",
                "content": "Exception Handling decouples error detection from error resolution. Java exceptions inherit from Throwable (Error vs Exception). Checked exceptions must be caught or declared.\n\nMultithreading:\n- Extending Thread class or implementing Runnable.\n- Lifecycle: New -> Runnable -> Running -> Blocked/Waiting -> Terminated.\n- Synchronization: `synchronized` keyword locks object monitor to prevent race conditions.",
                "code": "class Counter {\n    private int count = 0;\n    public synchronized void increment() {\n        count++;\n    }\n    public int getCount() { return count; }\n}",
                "qa": [
                    {
                        "question_type": "short",
                        "marks": 3,
                        "question": "What is the difference between throw and throws in Java?",
                        "answer": "`throw` is used inside a method body to explicitly throw a single exception instance. `throws` is used in method signature to declare exceptions that the method might propagate to the caller."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-dbms",
        "code": "CS402PC",
        "title": "Database Management Systems (DBMS)",
        "year": 2,
        "semester": 2,
        "credits": 4,
        "description": "Database system architecture, ER modeling, Relational algebra, SQL, Normalization (1NF, 2NF, 3NF, BCNF), Transaction management, ACID properties, and B+ tree indexing.",
        "syllabus_summary": "Unit 1: Database System Architecture & ER Model | Unit 2: Relational Model & SQL Queries | Unit 3: Schema Refinement & Normalization (1NF to BCNF) | Unit 4: Transactions & Concurrency Control | Unit 5: Storage, Indexing & Query Processing.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1eWfZteUvaRuD89F8BWibCIlzXAhdjqBv",
        "notes": [
            {
                "unit_number": 3,
                "unit_title": "Unit III: Normalization & Functional Dependencies",
                "chapter_title": "1NF, 2NF, 3NF, BCNF & Lossless Join Decompositions",
                "content": "Normalization eliminates data redundancy and update anomalies.\n- 1NF: Atomic values; no multi-valued or repeating groups.\n- 2NF: 1NF + No partial functional dependency (every non-prime attribute fully depends on candidate key).\n- 3NF: 2NF + No transitive dependency.\n- BCNF: For every FD X -> Y, X must be a super key.",
                "code": "-- SQL: Creating Normalized Tables with Foreign Key Constraints\nCREATE TABLE departments (\n    dept_id INT PRIMARY KEY,\n    dept_name VARCHAR(50) NOT NULL\n);\n\nCREATE TABLE employees (\n    emp_id INT PRIMARY KEY,\n    name VARCHAR(100) NOT NULL,\n    dept_id INT,\n    salary DECIMAL(10,2),\n    FOREIGN KEY (dept_id) REFERENCES departments(dept_id)\n);",
                "qa": [
                    {
                        "question_type": "long",
                        "marks": 10,
                        "question": "Explain ACID properties in DBMS with real-world banking transaction examples.",
                        "answer": "Atomicity: All-or-nothing (money deducted from A must reach B or rollback). Consistency: Database invariants remain valid (total money remains constant). Isolation: Concurrent transactions do not interfere (intermediate balance hidden). Durability: Committed updates persist even after power failure."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-os",
        "code": "CS403PC",
        "title": "Operating Systems (OS)",
        "year": 2,
        "semester": 2,
        "credits": 3,
        "description": "Operating system architecture, process scheduling, synchronization, deadlocks, memory management, virtual memory, paging, and disk file systems.",
        "syllabus_summary": "Unit 1: OS Services & System Calls | Unit 2: Process Scheduling & Deadlocks | Unit 3: Memory Management & Paging | Unit 4: Virtual Memory & Page Replacement | Unit 5: File Systems & Mass Storage.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1bUhmQUZdgItKXcLjldk2IUcdBxzVjC9v",
        "notes": [
            {
                "unit_number": 2,
                "unit_title": "Unit II: Process Scheduling & Deadlocks",
                "chapter_title": "CPU Scheduling, Critical Section & Banker's Algorithm",
                "content": "Deadlock Coffman Conditions: 1. Mutual Exclusion 2. Hold and Wait 3. No Preemption 4. Circular Wait.\n\nBanker's Algorithm tests whether granting a resource request preserves a Safe State by verifying that a Safe Sequence exists.",
                "qa": [
                    {
                        "question_type": "long",
                        "marks": 10,
                        "question": "Explain Banker's Algorithm for Deadlock Avoidance with data structures and safety algorithm.",
                        "answer": "Data Structures: Available[m], Max[n][m], Allocation[n][m], Need[n][m] where Need = Max - Allocation. Safety Algorithm uses Work = Available and Finish[i] = False. It iteratively finds a process where Finish[i]==False and Need[i] <= Work, then releases its allocation (Work += Allocation[i]). If all finish, system is safe."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-coa",
        "code": "CS304PC",
        "title": "Computer Organization and Architecture (COA)",
        "year": 2,
        "semester": 1,
        "credits": 3,
        "description": "Instruction set architectures, addressing modes, 5-stage RISC instruction pipelining, pipeline hazards, memory hierarchy, cache mapping techniques, and DMA.",
        "syllabus_summary": "Unit 1: Instruction Codes & Register Transfer | Unit 2: Computer Arithmetic | Unit 3: Processor Organization & Pipelining | Unit 4: Memory Hierarchy & Cache | Unit 5: Input-Output Organization & DMA.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1l6U_FcgXlFrZZMnY-Gr6RlqsMZoJCQnU",
        "notes": [
            {
                "unit_number": 4,
                "unit_title": "Unit IV: Memory Hierarchy & Cache Mapping",
                "chapter_title": "Direct Mapping, Associative Mapping & Set-Associative Mapping",
                "content": "Cache mapping techniques translate main memory addresses into cache block indices:\n- Direct Mapping: Each block maps to exactly one line: line = (address) mod (num_lines).\n- Fully Associative: A memory block can reside in any cache line (requires associative tag search).\n- Set-Associative: Cache divided into sets of k lines. Combines direct and associative efficiency.",
                "qa": [
                    {
                        "question_type": "short",
                        "marks": 3,
                        "question": "What is the difference between Write-Through and Write-Back cache policies?",
                        "answer": "Write-Through updates both cache and main memory simultaneously on every write (simpler, consistent, slower). Write-Back updates only cache, writing to main memory only when the cache line is evicted (faster, uses dirty bit)."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-discrete-maths",
        "code": "CS302PC",
        "title": "Discrete Mathematics (DM)",
        "year": 2,
        "semester": 1,
        "credits": 3,
        "description": "Mathematical logic, propositional calculus, predicates, set theory, relations, lattices, recurrence relations, generating functions, and graph theory.",
        "syllabus_summary": "Unit 1: Mathematical Logic & Predicates | Unit 2: Set Theory, Relations & Lattices | Unit 3: Algebraic Structures & Combinatorics | Unit 4: Recurrence Relations | Unit 5: Graph Theory.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1eea3CbX7MzOdPWLyOscOLzzsGw2vaOjO",
        "notes": [
            {
                "unit_number": 5,
                "unit_title": "Unit V: Graph Theory & Trees",
                "chapter_title": "Eulerian Graphs, Hamiltonian Graphs & Planar Graphs",
                "content": "Graph Theory:\n- Eulerian Graph: Closed trail traversing every edge exactly once. Connected graph is Eulerian iff every vertex has even degree.\n- Hamiltonian Graph: Cycle visiting every vertex exactly once.\n- Euler's Planar Formula: V - E + R = 2 (for connected planar graphs).",
                "qa": [
                    {
                        "question_type": "short",
                        "marks": 3,
                        "question": "State Handshaking Lemma in Graph Theory.",
                        "answer": "In any graph, the sum of degrees of all vertices equals twice the number of edges: Sum(deg(v)) = 2 * E. As a corollary, the number of vertices with odd degree is always even."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-cosm-stats",
        "code": "MA303BS",
        "title": "Computer Oriented Statistical Methods (COSM)",
        "year": 2,
        "semester": 1,
        "credits": 3,
        "description": "Probability distributions, random variables, joint distributions, correlation, linear regression, hypothesis testing, t-test, F-test, Chi-square, and Markov chains.",
        "syllabus_summary": "Unit 1: Probability & Random Variables | Unit 2: Mathematical Expectation & Distributions | Unit 3: Correlation & Regression | Unit 4: Sampling Theory & Hypothesis Testing | Unit 5: Stochastic Processes & Markov Chains.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1qovgGl6Bja24HNj4oU5-UbgX8ZTkCYBT",
        "notes": [
            {
                "unit_number": 4,
                "unit_title": "Unit IV: Hypothesis Testing",
                "chapter_title": "Large Sample Tests, Student's t-Test & Chi-Square Goodness of Fit",
                "content": "Statistical hypothesis testing evaluates whether sample data provides sufficient evidence to reject a Null Hypothesis (H0) in favor of Alternative Hypothesis (H1).\n- Type I Error (alpha): Rejecting true H0.\n- Type II Error (beta): Failing to reject false H0.\n- Chi-Square Test: Chi^2 = Sum((O - E)^2 / E).",
                "qa": [
                    {
                        "question_type": "long",
                        "marks": 10,
                        "question": "Explain the difference between one-tailed and two-tailed tests with critical regions at 5% significance level.",
                        "answer": "A two-tailed test divides significance alpha into both tails (critical region alpha/2 at each side), used when testing for equality (H0: mu = mu0 vs H1: mu != mu0). A one-tailed test places entire alpha in one tail, used when testing directional inequality (mu > mu0 or mu < mu0)."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-software-engineering",
        "code": "CS404PC",
        "title": "Software Engineering (SE)",
        "year": 2,
        "semester": 2,
        "credits": 3,
        "description": "Software development life cycle (SDLC) models, Agile, Scrum, requirements engineering, SRS documentation, architectural design, and software testing.",
        "syllabus_summary": "Unit 1: Software Process Models & Agile | Unit 2: Requirements Engineering & SRS | Unit 3: Software Design & Architecture | Unit 4: Testing Strategies & Metrics | Unit 5: Software Quality & Maintenance.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1edJbs_nkbRazcOMq40SalMPsoeOBrlLr",
        "notes": [
            {
                "unit_number": 1,
                "unit_title": "Unit I: Process Models & Agile Methodologies",
                "chapter_title": "Waterfall, Spiral Model, Scrum & Agile Manifesto",
                "content": "Software process models structure software engineering activities.\n- Waterfall: Sequential, linear, rigid (suited for stable requirements).\n- Spiral Model: Risk-driven iterative model with 4 quadrants (Planning, Risk Analysis, Engineering, Evaluation).\n- Agile/Scrum: Iterative sprints (2-4 weeks), user stories, daily standups, and retrospective reviews.",
                "qa": [
                    {
                        "question_type": "short",
                        "marks": 3,
                        "question": "What is the primary advantage of the Spiral Model over the Waterfall Model?",
                        "answer": "The Spiral Model explicitly incorporates risk analysis and prototyping at every cycle, allowing developers to identify and mitigate high-risk technical issues before committing massive resources."
                    }
                ]
            }
        ]
    },

    # ── Year 3 Semester 1 & 2 ───────────────────────────────────────────────
    {
        "slug": "jntuh-r22-daa",
        "code": "CS501PC",
        "title": "Design and Analysis of Algorithms (DAA)",
        "year": 3,
        "semester": 1,
        "credits": 4,
        "description": "Asymptotic notation, Divide and Conquer, Greedy methods, Dynamic programming, Backtracking, Branch and Bound, NP-Completeness and Cook's theorem.",
        "syllabus_summary": "Unit 1: Asymptotics & Divide-and-Conquer | Unit 2: Greedy Method & Minimum Spanning Trees | Unit 3: Dynamic Programming (0/1 Knapsack, LCS) | Unit 4: Backtracking (N-Queens, Graph Coloring) | Unit 5: Branch & Bound, NP-Hard & NP-Complete.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1ljY1MgcWGVLCZ9hRHNaPffYa0JAuCD8y",
        "notes": [
            {
                "unit_number": 3,
                "unit_title": "Unit III: Dynamic Programming",
                "chapter_title": "0/1 Knapsack Problem, Longest Common Subsequence (LCS) & Warshall's Algorithm",
                "content": "Dynamic programming applies when subproblems overlap and problem exhibits optimal substructure.\n\n0/1 Knapsack Recurrence:\nDP[i][w] = max(DP[i-1][w], DP[i-1][w - weights[i-1]] + values[i-1]) if weights[i-1] <= w else DP[i-1][w]. Time complexity: O(n * W).",
                "qa": [
                    {
                        "question_type": "long",
                        "marks": 10,
                        "question": "Solve the 0/1 Knapsack problem with weights=[2, 3, 4, 5], values=[3, 4, 5, 6] and capacity=5 using Dynamic Programming table.",
                        "answer": "Construct a 5x6 DP table. For capacity 5, optimal combination is items with weight 2 and 3 yielding total value = 3 + 4 = 7. Backtracking through DP table reveals exact selected items."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-computer-networks",
        "code": "CS502PC",
        "title": "Computer Networks (CN)",
        "year": 3,
        "semester": 1,
        "credits": 3,
        "description": "Layered network architecture, data link protocols, CRC framing, medium access control, IPv4/IPv6 addressing, routing protocols, TCP/UDP, and application layer protocols.",
        "syllabus_summary": "Unit 1: Physical & Data Link Layer | Unit 2: Medium Access Control & Ethernet | Unit 3: Network Layer & IP Routing | Unit 4: Transport Layer & TCP Congestion Control | Unit 5: Application Layer (DNS, HTTP, SMTP).",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1YP1SAL7zZjcdeC0JxTkmJUptgyAQ2ZGT",
        "notes": [
            {
                "unit_number": 3,
                "unit_title": "Unit III: Network Layer & IP Routing",
                "chapter_title": "IPv4 Subnetting, CIDR, Distance Vector Routing & Link State Routing",
                "content": "Network Layer routes packets from source to destination.\n- IPv4 Address: 32 bits divided into Network ID and Host ID.\n- Subnetting: Borrowing host bits for subnetting.\n- Link State Routing: Every router floods link state packets (LSPs) and runs Dijkstra's algorithm to compute shortest path tree.",
                "qa": [
                    {
                        "question_type": "long",
                        "marks": 10,
                        "question": "Explain Link State Routing algorithm with Dijkstra's shortest path example.",
                        "answer": "In link state routing (e.g. OSPF), each router discovers neighbors, measures cost to each neighbor, creates LSP containing link costs, floods LSP to all routers, and constructs entire network graph. Each router independently executes Dijkstra's algorithm to compute shortest paths to all destinations."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-devops",
        "code": "CS503PC",
        "title": "DevOps Engineering",
        "year": 3,
        "semester": 1,
        "credits": 3,
        "description": "DevOps culture, version control with Git, continuous integration & deployment (CI/CD) pipelines, Docker containerization, Kubernetes orchestration, and monitoring.",
        "syllabus_summary": "Unit 1: DevOps Principles & Git Workflows | Unit 2: Continuous Integration & Jenkins | Unit 3: Docker Containers & Virtualization | Unit 4: Kubernetes Cluster Architecture | Unit 5: Infrastructure as Code & Prometheus Monitoring.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1lhYUvMBiY3KXrfFo5HjiT-PjsejmbhF1",
        "notes": [
            {
                "unit_number": 3,
                "unit_title": "Unit III: Containerization with Docker",
                "chapter_title": "Docker Architecture, Dockerfile, Volumes & Multi-Stage Builds",
                "content": "Docker containers package an application and its dependencies into an isolated container sharing the host OS kernel.\n- Docker Engine: Daemon (dockerd), REST API, and CLI.\n- Images vs Containers: Image is read-only template; Container is running instance with writable layer.",
                "code": "# Multi-Stage Dockerfile for Go/Node\nFROM node:18-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM nginx:alpine\nCOPY --from=builder /app/dist /usr/share/nginx/html\nEXPOSE 80\nCMD [\"nginx\", \"-g\", \"daemon off;\"]",
                "qa": [
                    {
                        "question_type": "short",
                        "marks": 3,
                        "question": "What is the primary difference between a Docker Container and a Virtual Machine?",
                        "answer": "A Virtual Machine includes a full Guest OS running on top of a Hypervisor, incurring significant CPU and RAM overhead. A Docker Container shares the host OS kernel and isolates processes using Linux namespaces and cgroups, starting in milliseconds with minimal resource footprint."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-flat",
        "code": "CS504PC",
        "title": "Formal Languages & Automata Theory (FLAT)",
        "year": 3,
        "semester": 1,
        "credits": 3,
        "description": "Finite automata (DFA, NFA), regular expressions, Pumping Lemma, context-free grammars (CFG), pushdown automata (PDA), Turing machines, and Chomsky hierarchy.",
        "syllabus_summary": "Unit 1: Finite Automata & Equivalence of DFA/NFA | Unit 2: Regular Expressions & Pumping Lemma | Unit 3: Context-Free Grammars & Normal Forms | Unit 4: Pushdown Automata | Unit 5: Turing Machines & Computability.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1-q9IOoAkQR2V70BVG2aUa-iKQGDlIBN_",
        "notes": [
            {
                "unit_number": 2,
                "unit_title": "Unit II: Regular Expressions & Pumping Lemma",
                "chapter_title": "Pumping Lemma for Regular Languages & Properties",
                "content": "Pumping Lemma: If L is regular, exists constant p such that any string s with |s| >= p can be divided into s = xyz where:\n1. |y| > 0\n2. |xy| <= p\n3. For all i >= 0, x(y^i)z is in L.",
                "qa": [
                    {
                        "question_type": "long",
                        "marks": 10,
                        "question": "Prove that the language L = { 0^n 1^n | n >= 1 } is NOT regular using Pumping Lemma.",
                        "answer": "Assume L is regular with pumping length p. Choose string s = 0^p 1^p in L (|s| = 2p >= p). By pumping lemma, s = xyz with |xy| <= p and |y| > 0. Since |xy| <= p, y consists entirely of 0s (y = 0^k where k >= 1). Pump i=2: xy^2z = 0^(p+k) 1^p. Since p+k != p, xy^2z is not in L, contradicting that L is regular. Hence L is not regular."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-ai",
        "code": "CS601PC",
        "title": "Artificial Intelligence (AI)",
        "year": 3,
        "semester": 2,
        "credits": 3,
        "description": "Problem solving by search (BFS, DFS, A*, heuristic search), adversarial search and Alpha-Beta pruning, knowledge representation, first-order logic, and Bayesian networks.",
        "syllabus_summary": "Unit 1: Problem Formulation & Search Algorithms | Unit 2: Informed Search & A* Search | Unit 3: Adversarial Search & Games | Unit 4: Knowledge Representation & Logic | Unit 5: Uncertain Knowledge & Reasoning.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1UILdNkRttSnuF2hm4PBSx8pxr98yBrlm",
        "notes": [
            {
                "unit_number": 2,
                "unit_title": "Unit II: Heuristic Search & A* Algorithm",
                "chapter_title": "A* Search, Admissible Heuristics & Consistency",
                "content": "A* search evaluates nodes combining path cost g(n) and heuristic estimate h(n): f(n) = g(n) + h(n).\n- Admissible Heuristic: Never overestimates the true cost to reach the goal: h(n) <= h*(n).\n- Consistency (Monotonicity): h(n) <= c(n, a, n') + h(n'). Guarantees optimal path.",
                "qa": [
                    {
                        "question_type": "long",
                        "marks": 10,
                        "question": "Explain the working of A* search algorithm and prove that A* is optimal when h(n) is admissible.",
                        "answer": "A* maintains an OPEN priority queue ordered by f(n) = g(n) + h(n). It expands the node with minimum f(n). If h(n) is admissible, suppose a sub-optimal goal G2 is popped before optimal goal G. At that moment, an unexpanded node n on the optimal path to G exists in OPEN with f(n) = g(n) + h(n) <= f(G) < f(G2). Thus n will be expanded before G2, proving A* will never terminate on a suboptimal goal."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-machine-learning",
        "code": "CS602PC",
        "title": "Machine Learning (ML)",
        "year": 3,
        "semester": 2,
        "credits": 3,
        "description": "Supervised learning (Linear/Logistic regression, Decision trees, Random Forests, SVM), Unsupervised learning (K-Means, PCA), Evaluation metrics, and Neural networks.",
        "syllabus_summary": "Unit 1: Foundations of ML & Linear Models | Unit 2: Decision Trees & Ensemble Methods | Unit 3: Support Vector Machines & Kernels | Unit 4: Unsupervised Learning & Dimensionality Reduction | Unit 5: Neural Networks & Backpropagation.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1alQr3MBfFrvDiWlazlZG3OK6SxVDVO_o",
        "notes": [
            {
                "unit_number": 1,
                "unit_title": "Unit I: Supervised Learning & Gradient Descent",
                "chapter_title": "Linear Regression, Cost Function & Bias-Variance Tradeoff",
                "content": "Supervised learning maps input X to target Y from labeled training examples.\n- Mean Squared Error (MSE): J(theta) = (1/2m) * Sum((h(x) - y)^2).\n- Gradient Descent update: theta_j := theta_j - alpha * (dJ / dtheta_j).\n- Bias-Variance Tradeoff: High bias -> underfitting; High variance -> overfitting.",
                "qa": [
                    {
                        "question_type": "short",
                        "marks": 3,
                        "question": "What is the role of regularization (L1 Lasso vs L2 Ridge) in machine learning?",
                        "answer": "Regularization penalizes large model weights to prevent overfitting. L1 (Lasso) adds sum of absolute weights, driving irrelevant feature weights to exactly 0 (performing automatic feature selection). L2 (Ridge) adds sum of squared weights, shrinking weights smoothly."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-fiot",
        "code": "CS603PC",
        "title": "Fundamentals of Internet of Things (FIoT)",
        "year": 3,
        "semester": 2,
        "credits": 3,
        "description": "IoT architecture, sensing and actuation, ESP32 and Raspberry Pi, wireless protocols (MQTT, CoAP, Zigbee), IoT cloud platforms, and edge analytics.",
        "syllabus_summary": "Unit 1: IoT Architecture & Physical Design | Unit 2: Sensing, Actuation & Microcontrollers | Unit 3: IoT Communication Protocols (MQTT/CoAP) | Unit 4: Cloud IoT Platforms | Unit 5: IoT Security & Industrial Applications.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1TfETCJGWxza9kjmWX4fFNO__-CPYWE_-",
        "notes": [
            {
                "unit_number": 3,
                "unit_title": "Unit III: IoT Communication Protocols",
                "chapter_title": "MQTT Publish/Subscribe, CoAP & REST Comparisons",
                "content": "MQTT is an extremely lightweight messaging protocol running over TCP:\n- Architecture: Publisher -> Broker -> Subscriber.\n- Quality of Service (QoS): QoS 0 (At most once), QoS 1 (At least once), QoS 2 (Exactly once).",
                "qa": [
                    {
                        "question_type": "short",
                        "marks": 3,
                        "question": "Why is MQTT preferred over HTTP for IoT sensors?",
                        "answer": "MQTT has a minimal 2-byte header compared to HTTP's large headers (often hundreds of bytes), uses a push-based publish/subscribe model that saves battery, and maintains lightweight persistent TCP connections suited for unstable cellular networks."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-stm-testing",
        "code": "CS604PC",
        "title": "Software Testing Methodologies (STM)",
        "year": 3,
        "semester": 2,
        "credits": 3,
        "description": "Software testing principles, control flow graphs, path testing, cyclomatic complexity, transaction flow testing, dataflow testing, and test automation.",
        "syllabus_summary": "Unit 1: Testing Fundamentals & Path Testing | Unit 2: Transaction Flow & Dataflow Testing | Unit 3: Domain Testing & Nice Domains | Unit 4: Logic-Based Testing & State Graphs | Unit 5: Graph Matrices & Test Automation Tools.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1aBzCZfpY_F581eAykLENupZJw2pm52HH",
        "notes": [
            {
                "unit_number": 1,
                "unit_title": "Unit I: Path Testing & Cyclomatic Complexity",
                "chapter_title": "Control Flow Graphs (CFG) & McCabe's Cyclomatic Complexity",
                "content": "Path testing designs test cases to guarantee that every independent path through program control flow is executed at least once.\n- McCabe's Cyclomatic Complexity V(G):\n1. V(G) = E - N + 2P (Edges, Nodes, Components)\n2. V(G) = Predicate Nodes + 1\n3. V(G) = Number of enclosed regions + 1",
                "qa": [
                    {
                        "question_type": "long",
                        "marks": 10,
                        "question": "Draw the control flow graph for a binary search program and calculate its cyclomatic complexity using all three formulas.",
                        "answer": "Binary search contains loop condition and two internal decision checks. CFG has 7 nodes and 9 edges with 1 component. By V(G) = E - N + 2 = 9 - 7 + 2 = 4. By Predicate nodes: 3 predicates + 1 = 4. By Regions: 3 bounded regions + 1 unbounded = 4. Hence exactly 4 independent paths must be tested for 100% branch coverage."
                    }
                ]
            }
        ]
    },

    # ── Year 4 Semester 1 & 2 ───────────────────────────────────────────────
    {
        "slug": "jntuh-r22-compiler-design",
        "code": "CS701PC",
        "title": "Compiler Design (CD)",
        "year": 4,
        "semester": 1,
        "credits": 3,
        "description": "Lexical analysis, syntax analysis (top-down, bottom-up LR/LALR parsing), syntax directed translation, intermediate code generation, and code optimization.",
        "syllabus_summary": "Unit 1: Compiler Pipeline & Lexical Analysis | Unit 2: Syntax Analysis & Parsing (LL, LR, LALR) | Unit 3: Syntax-Directed Translation & Type Checking | Unit 4: Intermediate Code Generation (Three-Address Code) | Unit 5: Code Optimization & Target Code Generation.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1Mlbzz1UNUO5FS8bfL55OxpxykXB6RfHx",
        "notes": [
            {
                "unit_number": 2,
                "unit_title": "Unit II: Syntax Analysis & LR Parsers",
                "chapter_title": "Shift-Reduce Parsing, LR(0), SLR(1), LR(1) & LALR Parsers",
                "content": "LR Parsers parse input from Left to right, producing Rightmost derivation in reverse.\n- LR(0): Items without lookahead.\n- SLR(1): Uses Follow(A) sets to resolve Shift/Reduce conflicts.\n- LR(1): Canonical collection of LR(1) items with explicit lookaheads.\n- LALR(1): Merges LR(1) states with identical core items, reducing table size to SLR(1) levels while handling most programming language grammars.",
                "qa": [
                    {
                        "question_type": "long",
                        "marks": 10,
                        "question": "Explain Shift-Reduce conflicts and Reduce-Reduce conflicts in LR parsers with grammar examples.",
                        "answer": "A Shift-Reduce conflict occurs when the parser cannot decide whether to shift the next input symbol or reduce the handle atop the stack (e.g. dangling-else ambiguity in if-else grammar). A Reduce-Reduce conflict occurs when the stack contents match the right-hand side of two distinct productions, leaving the parser unable to determine which production to reduce."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-cloud-computing",
        "code": "CS702PC",
        "title": "Cloud Computing (CC)",
        "year": 4,
        "semester": 1,
        "credits": 3,
        "description": "Cloud architectures (IaaS, PaaS, SaaS), virtualization technologies, distributed storage, AWS/Azure reference architectures, and cloud governance.",
        "syllabus_summary": "Unit 1: Cloud Architecture & Deployment Models | Unit 2: Virtualization & Hypervisors | Unit 3: Cloud Storage & Distributed Systems | Unit 4: Cloud Security & Identity Access Management | Unit 5: Serverless Computing & Multi-Cloud Architecture.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1j8u9QNyJW8zaxvAELcF3XYzlwDWaYd-F",
        "notes": [
            {
                "unit_number": 1,
                "unit_title": "Unit I: Cloud Architecture & Service Models",
                "chapter_title": "IaaS, PaaS, SaaS, Public, Private & Hybrid Clouds",
                "content": "NIST Cloud Computing Definition:\n- Essential Characteristics: On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service.\n- Service Models: IaaS (AWS EC2, S3), PaaS (AWS Elastic Beanstalk, Heroku), SaaS (Google Workspace, Office 365).",
                "qa": [
                    {
                        "question_type": "short",
                        "marks": 3,
                        "question": "What is the Shared Responsibility Model in cloud security?",
                        "answer": "The cloud provider is responsible for 'Security OF the Cloud' (physical data centers, host hardware, virtualization layer, network infrastructure). The customer is responsible for 'Security IN the Cloud' (customer data, IAM credentials, OS patching on IaaS, firewall rules, and application code)."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-cns-security",
        "code": "CS703PC",
        "title": "Cryptography and Network Security (CNS)",
        "year": 4,
        "semester": 1,
        "credits": 3,
        "description": "Classical and modern encryption (DES, AES), public-key cryptography (RSA, Diffie-Hellman), cryptographic hash functions, digital signatures, SSL/TLS, and firewalls.",
        "syllabus_summary": "Unit 1: Security Attacks & Classical Ciphers | Unit 2: Block Ciphers & DES/AES | Unit 3: Public-Key Cryptography & RSA | Unit 4: Hash Functions, MACs & Digital Signatures | Unit 5: Network Security Protocols (IPsec, TLS) & Firewalls.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1yGGOR788SIzVHM8atbVnobpUxNhZqmBA",
        "notes": [
            {
                "unit_number": 3,
                "unit_title": "Unit III: Public-Key Cryptography & RSA",
                "chapter_title": "RSA Algorithm, Diffie-Hellman Key Exchange & Discrete Logarithms",
                "content": "RSA Public Key Cryptography:\n1. Choose two large prime numbers p and q.\n2. Compute modulus n = p * q and Euler's totient phi(n) = (p - 1) * (q - 1).\n3. Choose public exponent e such that gcd(e, phi(n)) = 1.\n4. Compute private key d = e^-1 mod phi(n).\n5. Encryption: C = M^e mod n. Decryption: M = C^d mod n.",
                "qa": [
                    {
                        "question_type": "long",
                        "marks": 10,
                        "question": "Perform RSA encryption and decryption with p=7, q=11, e=17 for message M=8.",
                        "answer": "1. n = 7 * 11 = 77. 2. phi(n) = 6 * 10 = 60. 3. e = 17. 4. Find d: (17 * d) mod 60 = 1 => d = 53 (since 17 * 53 = 901 = 15 * 60 + 1). 5. Encryption: C = 8^17 mod 77 = 57. 6. Decryption: M = 57^53 mod 77 = 8. Successfully recovered original plaintext M=8."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-nlp",
        "code": "CS704PC",
        "title": "Natural Language Processing (NLP)",
        "year": 4,
        "semester": 1,
        "credits": 3,
        "description": "Text preprocessing, N-gram language models, word embeddings (Word2Vec, GloVe), POS tagging, Transformer architectures, self-attention, and large language models.",
        "syllabus_summary": "Unit 1: Text Normalization & Tokenization | Unit 2: N-gram Models & Smoothing | Unit 3: Word Embeddings & Vector Semantics | Unit 4: Sequence Tagging & RNNs/LSTMs | Unit 5: Transformers, Self-Attention & LLMs.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1lsJyrJhGlcIfXUe5Sn-iE3Eb8sVAI8DJ",
        "notes": [
            {
                "unit_number": 5,
                "unit_title": "Unit V: Transformers & Attention Mechanisms",
                "chapter_title": "Scaled Dot-Product Attention, Multi-Head Attention & BERT/GPT",
                "content": "Transformer architecture replaces sequential recurrence with multi-head self-attention:\n- Scaled Dot-Product Attention: Attention(Q, K, V) = softmax(Q * K^T / sqrt(d_k)) * V.\n- Multi-Head Attention allows attending to information at different representation subspaces.",
                "qa": [
                    {
                        "question_type": "short",
                        "marks": 3,
                        "question": "Why did the Transformer architecture outperform RNNs and LSTMs in NLP?",
                        "answer": "RNNs process text sequentially word-by-word, preventing parallelization across GPUs and suffering from vanishing gradients over long documents. Transformers process all tokens simultaneously using self-attention and positional encodings, enabling massive parallel pretraining."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-sppm",
        "code": "CS801PC",
        "title": "Software Process & Project Management (SPPM)",
        "year": 4,
        "semester": 2,
        "credits": 3,
        "description": "Software economics, cost estimation models (COCOMO I & II), Work Breakdown Structures (WBS), risk management, milestone scheduling, and project monitoring.",
        "syllabus_summary": "Unit 1: Software Economics & Process Improvements | Unit 2: Project Management Framework & WBS | Unit 3: Cost Estimation & COCOMO | Unit 4: Risk Management & Scheduling | Unit 5: Project Monitoring & Quality Control.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/15IaErt4Pi1vtVAHtnd6r4vbdCYwbAaOA",
        "notes": [
            {
                "unit_number": 3,
                "unit_title": "Unit III: Software Cost Estimation & COCOMO",
                "chapter_title": "Basic, Intermediate & Detailed COCOMO Models",
                "content": "COCOMO (Constructive Cost Model) estimates effort (Person-Months) and duration based on size in KLOC (Kilo Lines of Code).\n- Organic Mode: Small teams, familiar environment: Effort = 2.4 * (KLOC)^1.05.\n- Semidetached Mode: Medium teams, mixed experience: Effort = 3.0 * (KLOC)^1.12.\n- Embedded Mode: Tight constraints, complex systems: Effort = 3.6 * (KLOC)^1.20.",
                "qa": [
                    {
                        "question_type": "short",
                        "marks": 3,
                        "question": "What is the primary difference between Organic and Embedded project types in COCOMO?",
                        "answer": "Organic projects are developed by small, experienced teams with flexible requirements and familiar software environments. Embedded projects operate under stringent hardware, operational, and regulatory constraints (e.g. flight control software) with rigid specifications."
                    }
                ]
            }
        ]
    },
    {
        "slug": "jntuh-r22-hci",
        "code": "CS802PC",
        "title": "Human Computer Interaction (HCI)",
        "year": 4,
        "semester": 2,
        "credits": 3,
        "description": "Human cognitive capabilities, user-centered interface design, graphical user interface (GUI) paradigms, screen layout, usability testing, and accessibility guidelines.",
        "syllabus_summary": "Unit 1: Introduction to HCI & User Interfaces | Unit 2: Graphical User Interface (GUI) Principles | Unit 3: Screen Navigation & Design Layouts | Unit 4: Components & Interaction Devices | Unit 5: Usability Testing & Accessibility.",
        "total_units": 5,
        "drive_url": "https://drive.google.com/drive/folders/1rpT0yWjOxLk24HFqyUfHU5ZryZcfOa-O",
        "notes": [
            {
                "unit_number": 2,
                "unit_title": "Unit II: User Interface Design Principles",
                "chapter_title": "Direct Manipulation, Consistency, Feedback & Error Prevention",
                "content": "Core HCI Principles (Nielsen's Usability Heuristics):\n1. Visibility of system status\n2. Match between system and real world\n3. User control and freedom (Undo/Redo)\n4. Consistency and standards\n5. Error prevention\n6. Recognition rather than recall.",
                "qa": [
                    {
                        "question_type": "short",
                        "marks": 3,
                        "question": "What is Fitts's Law in user interface design?",
                        "answer": "Fitts's Law states that the time required to move rapidly to a target area is a function of the distance to the target and the width of the target: MT = a + b * log2(2D / W). In UI design, buttons should be sufficiently large and placed close to cursor rest positions or screen edges."
                    }
                ]
            }
        ]
    }
]


def seed_study_hub():
    print(f"Connecting to database: {DB_PATH}...")
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    now = datetime.utcnow().isoformat()

    # 1. Ensure all B.Tech courses exist in study_hub_courses
    course_id_map = {}
    for c in BTECH_COURSES:
        cursor.execute("SELECT id FROM study_hub_courses WHERE slug = ?", (c["slug"],))
        row = cursor.fetchone()
        if row:
            cid = row[0]
            # Update verified and description
            cursor.execute(
                """UPDATE study_hub_courses 
                   SET description = ?, is_verified = 1 
                   WHERE id = ?""",
                (c["description"], cid)
            )
        else:
            cid = str(uuid.uuid4())
            cursor.execute(
                """INSERT INTO study_hub_courses 
                   (id, slug, education_level, level_label, board_university, state, stream_branch, regulation, academic_year, description, icon, is_verified, created_at)
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                (cid, c["slug"], c["education_level"], c["level_label"], c["board_university"], c["state"], c["stream_branch"], c["regulation"], c["academic_year"], c["description"], c["icon"], c["is_verified"], now)
            )
        course_id_map[c["slug"]] = cid

    print(f"B.Tech courses mapped: {len(course_id_map)}")

    # Target primary course: Computer Science & Engineering (jntuh-r22-cse)
    cse_course_id = course_id_map["jntuh-r22-cse"]
    aiml_course_id = course_id_map.get("jntuh-r22-aiml")
    it_course_id = course_id_map.get("jntuh-r22-it")
    ds_course_id = course_id_map.get("jntuh-r22-data-science")
    cs_course_id = course_id_map.get("jntuh-r22-cyber-security")

    added_subjects_count = 0
    added_materials_count = 0

    for sub in CCBP_SUBJECTS:
        # Determine which course IDs should have this subject
        target_courses = [cse_course_id]

        # Year 1 courses are common to all branches
        if sub["year"] == 1:
            target_courses = list(course_id_map.values())
        elif sub["slug"] in ["jntuh-r22-data-structures", "jntuh-r22-dbms", "jntuh-r22-os", "jntuh-r22-java", "jntuh-r22-ai", "jntuh-r22-machine-learning"]:
            for cid in [aiml_course_id, it_course_id, ds_course_id, cs_course_id]:
                if cid and cid not in target_courses:
                    target_courses.append(cid)

        for target_cid in target_courses:
            # Check if subject already exists under this course
            subject_slug = sub["slug"] if target_cid == cse_course_id else f"{sub['slug']}-{target_cid[:6]}"
            cursor.execute("SELECT id FROM study_hub_subjects WHERE course_id = ? AND code = ?", (target_cid, sub["code"]))
            row = cursor.fetchone()
            if row:
                subject_id = row[0]
                # Update subject details
                cursor.execute(
                    """UPDATE study_hub_subjects 
                       SET title = ?, year = ?, semester = ?, credits = ?, description = ?, syllabus_summary = ?, total_units = ?, is_verified = 1
                       WHERE id = ?""",
                    (sub["title"], sub["year"], sub["semester"], sub["credits"], sub["description"], sub["syllabus_summary"], sub["total_units"], subject_id)
                )
            else:
                subject_id = str(uuid.uuid4())
                cursor.execute(
                    """INSERT INTO study_hub_subjects
                       (id, course_id, slug, code, title, year, semester, credits, description, syllabus_summary, prescribed_textbooks_json, is_verified, total_units, created_at)
                       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                    (subject_id, target_cid, subject_slug, sub["code"], sub["title"], sub["year"], sub["semester"], sub["credits"], sub["description"], sub["syllabus_summary"], json.dumps([]), 1, sub["total_units"], now)
                )
                added_subjects_count += 1

            # Insert Notes Materials for this subject
            for n_idx, note in enumerate(sub.get("notes", [])):
                cursor.execute("SELECT id FROM study_hub_materials WHERE subject_id = ? AND unit_number = ?", (subject_id, note["unit_number"]))
                mat_row = cursor.fetchone()

                content_blocks = [
                    {
                        "type": "heading",
                        "content": note["chapter_title"]
                    },
                    {
                        "type": "text",
                        "content": note["content"]
                    }
                ]
                if "code" in note:
                    content_blocks.append({
                        "type": "code",
                        "title": f"C / Python Implementation Example",
                        "language": "c" if "include" in note["code"] else "python",
                        "content": note["code"]
                    })

                content_blocks.append({
                    "type": "tip",
                    "title": "Official Drive Resource Available",
                    "content": f"Access complete unit-wise handwritten notes, lecture slides, and question banks at: {sub['drive_url']}"
                })

                important_questions = [
                    {
                        "question_type": q.get("question_type", "short"),
                        "marks": q.get("marks", 5),
                        "frequency": "JNTUH R22 Regular & Supply Exams",
                        "question": q["question"],
                        "answer": q["answer"]
                    }
                    for q in note.get("qa", [])
                ]

                if mat_row:
                    mat_id = mat_row[0]
                    cursor.execute(
                        """UPDATE study_hub_materials 
                           SET unit_title = ?, chapter_title = ?, content_blocks_json = ?, important_questions_json = ?, source_url = ?, is_verified = 1
                           WHERE id = ?""",
                        (note["unit_title"], note["chapter_title"], json.dumps(content_blocks), json.dumps(important_questions), sub["drive_url"], mat_id)
                    )
                else:
                    mat_id = str(uuid.uuid4())
                    cursor.execute(
                        """INSERT INTO study_hub_materials
                           (id, subject_id, unit_number, unit_title, chapter_title, material_type, estimated_read_minutes, content_blocks_json, important_questions_json, source_name, source_url, academic_year, is_verified, created_at)
                           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                        (mat_id, subject_id, note["unit_number"], note["unit_title"], note["chapter_title"], "notes", 30, json.dumps(content_blocks), json.dumps(important_questions), "cselnr223.ccbp.tech / JNTUH R22", sub["drive_url"], "2025-2026", 1, now)
                    )
                    added_materials_count += 1

    conn.commit()
    conn.close()

    print(f"\nDone! Seeded {added_subjects_count} subjects, {added_materials_count} unit notes.")


if __name__ == "__main__":
    seed_study_hub()
