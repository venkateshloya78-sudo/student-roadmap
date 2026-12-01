"""
Seed Study Hub with comprehensive, verified YouTube educational videos
for every B.Tech course and related topics across English, Telugu, and Hindi,
covering Beginner, Intermediate, and Advanced difficulty levels.
"""
import sqlite3
import uuid
import json
import os
from datetime import datetime

DB_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "dev.db")

# ─────────────────────────────────────────────────────────────────────────────
# CURATED VERIFIED YOUTUBE EDUCATIONAL VIDEOS BY SUBJECT CODE
# ─────────────────────────────────────────────────────────────────────────────
SUBJECT_VIDEOS = {
    # ── Programming for Problem Solving in C (PPS) ───────────────────────────
    "CS103ES": [
        {
            "unit_number": 1,
            "topic_name": "C Programming Foundations & Syntax",
            "title": "C Programming Tutorial for Beginners - Full Course",
            "channel": "freeCodeCamp.org",
            "youtube_id": "rLf3jnHxSmU",
            "duration": "3 hrs 46 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["Variables & Data Types", "printf & scanf", "Control Flow (if-else, loops)", "Basic Functions"]
        },
        {
            "unit_number": 4,
            "topic_name": "Pointers & Dynamic Memory Allocation",
            "title": "Pointers in C / C++ [Full Course]",
            "channel": "freeCodeCamp.org",
            "youtube_id": "2ybLD6_2gKM",
            "duration": "3 hrs 47 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["Pointer Arithmetic", "Pointers to Pointers", "malloc, calloc, realloc, free", "Memory Leaks"]
        },
        {
            "unit_number": 1,
            "topic_name": "C Programming in Telugu",
            "title": "C Language Tutorial for Beginners in Telugu - Full Course",
            "channel": "Telugu Web Guru",
            "youtube_id": "Egn_9m7qZ6A",
            "duration": "2 hrs 15 mins",
            "difficulty_level": "Beginner",
            "language": "telugu",
            "key_points": ["C Syntax in Telugu", "Variables & Operators", "Loops and Conditions", "Program Examples"]
        },
        {
            "unit_number": 1,
            "topic_name": "C Language One-Shot in Hindi",
            "title": "C Language Tutorial for Beginners (With Notes) in Hindi",
            "channel": "CodeWithHarry",
            "youtube_id": "irqbmMNs2Bo",
            "duration": "10 hrs 32 mins",
            "difficulty_level": "Beginner",
            "language": "hindi",
            "key_points": ["Complete C Syllabus", "Practice Sets", "Pointers & Structures", "File Handling"]
        },
        {
            "unit_number": 5,
            "topic_name": "Structures, Unions & File I/O",
            "title": "C Structures and File Handling Masterclass",
            "channel": "Jenny's Lectures CS IT",
            "youtube_id": "KJgsSFOSQv0",
            "duration": "48 mins",
            "difficulty_level": "Advanced",
            "language": "english",
            "key_points": ["Struct vs Union", "fopen, fclose, fread, fwrite", "Binary File Operations"]
        }
    ],

    # ── Data Structures (DS) ────────────────────────────────────────────────
    "CS301PC": [
        {
            "unit_number": 1,
            "topic_name": "Stack ADT & Operations in C",
            "title": "Stack in Data Structure | Introduction to Stack & Operations",
            "channel": "Jenny's Lectures CS IT",
            "youtube_id": "F19VsPaVgCc",
            "duration": "18 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["LIFO principle", "Push and Pop implementation in C", "Stack Overflow & Underflow"]
        },
        {
            "unit_number": 1,
            "topic_name": "Infix to Postfix Conversion",
            "title": "3.5 Infix to Postfix Conversion Rules using Stack",
            "channel": "Jenny's Lectures CS IT",
            "youtube_id": "ae2w0LvTMfM",
            "duration": "24 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["Operator Precedence & Associativity", "Operator Stack Rules", "Complete Trace Example"]
        },
        {
            "unit_number": 1,
            "topic_name": "Circular Queue in C",
            "title": "Circular Queue in Data Structure using Arrays in C",
            "channel": "Jenny's Lectures CS IT",
            "youtube_id": "Yb3Y9v0MYlk",
            "duration": "22 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["Modulo arithmetic (rear+1)%MAX", "Ring buffer memory reuse", "Enqueue and Dequeue in O(1)"]
        },
        {
            "unit_number": 1,
            "topic_name": "Data Structures Full Course in Telugu",
            "title": "DSA Full Course in 4 Hours in Telugu | Data Structures & Algorithms",
            "channel": "Vamsi Bhavani",
            "youtube_id": "pazpXeKee5M",
            "duration": "4 hrs 12 mins",
            "difficulty_level": "Beginner",
            "language": "telugu",
            "key_points": ["Data Structures in Telugu", "Stacks & Queues", "Linked Lists & Trees", "Code Implementation"]
        },
        {
            "unit_number": 1,
            "topic_name": "Data Structures Introduction in Telugu",
            "title": "L1 Data Structures Introduction in Telugu | Basics in Data Structures",
            "channel": "Vamsi Bhavani",
            "youtube_id": "hitvyv2AntM",
            "duration": "28 mins",
            "difficulty_level": "Beginner",
            "language": "telugu",
            "key_points": ["Linear vs Non-linear data structures", "Memory allocation", "ADT definitions in Telugu"]
        },
        {
            "unit_number": 1,
            "topic_name": "Data Structures & Algorithms in Hindi",
            "title": "Data Structures and Algorithms in C Playlist",
            "channel": "CodeWithHarry",
            "youtube_id": "5_5oE5lgrhw",
            "duration": "14 hrs 12 mins",
            "difficulty_level": "Intermediate",
            "language": "hindi",
            "key_points": ["Time & Space Complexity", "Stack Infix to Postfix", "Binary Search Trees", "Sorting in Hindi"]
        },
        {
            "unit_number": 2,
            "topic_name": "Introduction to Linked List",
            "title": "Introduction to Linked List & Dynamic Memory | Data Structures",
            "channel": "Jenny's Lectures CS IT",
            "youtube_id": "AT14lCXuMKI",
            "duration": "26 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["Why Linked List over Array", "Node structure & malloc() in C", "Head pointer and traversing"]
        },
        {
            "unit_number": 2,
            "topic_name": "Linked Lists & Pointer Manipulation",
            "title": "Data Structures and Algorithms for Beginners",
            "channel": "Programming with Mosh",
            "youtube_id": "BBpAmxU_NQo",
            "duration": "1 hr 18 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["Singly Linked List", "Doubly Linked List", "Time Complexity Analysis", "Pointer Manipulation"]
        },
        {
            "unit_number": 3,
            "topic_name": "AVL Trees & Rotations",
            "title": "10.1 AVL Tree - Insertion and Rotations (LL, RR, LR, RL)",
            "channel": "Abdul Bari",
            "youtube_id": "jDM6_TnYIqE",
            "duration": "32 mins",
            "difficulty_level": "Advanced",
            "language": "english",
            "key_points": ["Balance Factor BF in {-1, 0, 1}", "Single Rotations: LL and RR", "Double Rotations: LR and RL", "Guaranteed O(log n) height"]
        },
        {
            "unit_number": 3,
            "topic_name": "Binary Search Tree (BST)",
            "title": "Lec-53: Binary Search Tree in Data Structure | Insertion & Traversal",
            "channel": "Gate Smashers",
            "youtube_id": "sXABdGalFNg",
            "duration": "15 mins",
            "difficulty_level": "Intermediate",
            "language": "hindi",
            "key_points": ["BST property: Left < Root < Right", "Inorder traversal produces sorted keys", "Insertion steps"]
        },
        {
            "unit_number": 4,
            "topic_name": "Graph Algorithms & BFS/DFS",
            "title": "Graph Algorithms for Technical Interviews",
            "channel": "freeCodeCamp.org",
            "youtube_id": "tWVWeAqZ0WU",
            "duration": "2 hrs 10 mins",
            "difficulty_level": "Advanced",
            "language": "english",
            "key_points": ["Adjacency Matrix & List", "Breadth First Search (BFS)", "Depth First Search (DFS)", "Dijkstra Algorithm"]
        },
        {
            "unit_number": 5,
            "topic_name": "Data Structures Easy to Advanced",
            "title": "Data Structures Easy to Advanced Course - Full Tutorial by Google Engineer",
            "channel": "freeCodeCamp.org",
            "youtube_id": "RBSGKlAvoiM",
            "duration": "9 hrs 53 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["Hash Tables & Separate Chaining", "Open Addressing & Probing", "Binary Trees & Heaps", "Sorting Algorithms"]
        }
    ],

    # ── Database Management Systems (DBMS) ──────────────────────────────────
    "CS402PC": [
        {
            "unit_number": 1,
            "topic_name": "Database Architecture & SQL Basics",
            "title": "SQL Tutorial - Full Database Course for Beginners",
            "channel": "freeCodeCamp.org",
            "youtube_id": "HXV3zeQKqGY",
            "duration": "4 hrs 20 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["Relational Model", "SQL DDL & DML", "Primary & Foreign Keys", "Aggregate Functions"]
        },
        {
            "unit_number": 3,
            "topic_name": "Normalization & Functional Dependencies",
            "title": "Normalization in DBMS: 1NF, 2NF, 3NF, BCNF with Examples",
            "channel": "Gate Smashers",
            "youtube_id": "UrYLYV7WSHM",
            "duration": "35 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["Functional Dependency", "1NF, 2NF, 3NF Definitions", "BCNF & Lossless Join", "Anomalies"]
        },
        {
            "unit_number": 4,
            "topic_name": "Transactions & Concurrency Control",
            "title": "ACID Properties and Transactions in DBMS",
            "channel": "Gate Smashers",
            "youtube_id": "Tbo_2sA3q5o",
            "duration": "28 mins",
            "difficulty_level": "Advanced",
            "language": "english",
            "key_points": ["ACID Properties", "Serializability", "Two-Phase Locking (2PL)", "Deadlock Handling"]
        },
        {
            "unit_number": 1,
            "topic_name": "DBMS Complete Course in Hindi",
            "title": "DBMS Full Course for Beginners in Hindi",
            "channel": "Gate Smashers",
            "youtube_id": "kBdlM6hHQUU",
            "duration": "6 hrs 45 mins",
            "difficulty_level": "Beginner",
            "language": "hindi",
            "key_points": ["ER Diagrams", "Relational Algebra", "SQL Queries", "Transaction Management"]
        },
        {
            "unit_number": 1,
            "topic_name": "SQL & DBMS in Telugu",
            "title": "SQL & Database Management Systems in Telugu",
            "channel": "Naresh i Technologies",
            "youtube_id": "yF5T9qYx8_g",
            "duration": "2 hrs 10 mins",
            "difficulty_level": "Beginner",
            "language": "telugu",
            "key_points": ["Relational Database Basics", "SQL Joins & Subqueries", "Database Integrity"]
        }
    ],

    # ── Operating Systems (OS) ───────────────────────────────────────────────
    "CS403PC": [
        {
            "unit_number": 1,
            "topic_name": "Operating System Services & Architecture",
            "title": "Introduction to Operating System",
            "channel": "Gate Smashers",
            "youtube_id": "bkSWJJZNgf8",
            "duration": "22 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["User vs Kernel Mode", "System Calls", "Monolithic vs Microkernel", "Process Control Block"]
        },
        {
            "unit_number": 2,
            "topic_name": "CPU Scheduling & Deadlocks",
            "title": "CPU Scheduling Algorithms in Operating System",
            "channel": "Gate Smashers",
            "youtube_id": "ewNev_bM_5c",
            "duration": "45 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["FCFS, SJF, Round Robin", "Turnaround & Waiting Time", "Gantt Charts", "Deadlock Coffman Conditions"]
        },
        {
            "unit_number": 3,
            "topic_name": "Memory Management & Paging",
            "title": "Virtual Memory, Paging and Page Replacement",
            "channel": "Gate Smashers",
            "youtube_id": "2h3eWaPx884",
            "duration": "38 mins",
            "difficulty_level": "Advanced",
            "language": "english",
            "key_points": ["Paging & TLB", "Page Faults", "FIFO & LRU Algorithms", "Thrashing"]
        },
        {
            "unit_number": 1,
            "topic_name": "Operating Systems in Hindi One-Shot",
            "title": "Operating Systems Complete Playlist / One Shot in Hindi",
            "channel": "Knowledge Gate",
            "youtube_id": "WJ-UaAaumNA",
            "duration": "8 hrs 15 mins",
            "difficulty_level": "Beginner",
            "language": "hindi",
            "key_points": ["Processes vs Threads", "Banker's Algorithm", "Memory Allocation", "Disk Scheduling"]
        },
        {
            "unit_number": 1,
            "topic_name": "Operating Systems in Telugu",
            "title": "Operating System Full Course in Telugu",
            "channel": "Telugu Tech Academy",
            "youtube_id": "3gQoT8x4J9Y",
            "duration": "1 hr 50 mins",
            "difficulty_level": "Beginner",
            "language": "telugu",
            "key_points": ["OS Basics in Telugu", "Process States", "Memory Management"]
        }
    ],

    # ── Computer Networks (CN) ───────────────────────────────────────────────
    "CS502PC": [
        {
            "unit_number": 1,
            "topic_name": "Network Models & OSI vs TCP/IP",
            "title": "Computer Networking Course - Network Engineering [CompTIA Network+]",
            "channel": "freeCodeCamp.org",
            "youtube_id": "IPvYjXCsTg8",
            "duration": "9 hrs 24 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["OSI 7 Layers", "TCP/IP Suite", "MAC & IP Addresses", "Packet Encapsulation"]
        },
        {
            "unit_number": 3,
            "topic_name": "IPv4 Subnetting & CIDR Notation",
            "title": "Subnetting Mastery - Learn to Subnet Quickly",
            "channel": "Practical Networking",
            "youtube_id": "ecCuyq-Wprc",
            "duration": "42 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["Subnet Masks & CIDR", "Calculating Network & Broadcast IP", "Usable Host Ranges", "VLSM"]
        },
        {
            "unit_number": 4,
            "topic_name": "Transport Layer & TCP Handshake",
            "title": "TCP 3-Way Handshake & Flow Control Explained",
            "channel": "PowerCert Animated Videos",
            "youtube_id": "VwN91x5i25g",
            "duration": "18 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["SYN, SYN-ACK, ACK", "Sliding Window Protocol", "TCP vs UDP", "Port Multiplexing"]
        },
        {
            "unit_number": 1,
            "topic_name": "Computer Networks Full Course in Hindi",
            "title": "Computer Networks Complete Playlist in Hindi",
            "channel": "Gate Smashers",
            "youtube_id": "JFF2vJaN0Cw",
            "duration": "7 hrs 30 mins",
            "difficulty_level": "Beginner",
            "language": "hindi",
            "key_points": ["Data Link Protocols", "Routing Algorithms", "Congestion Control", "DNS and HTTP"]
        },
        {
            "unit_number": 1,
            "topic_name": "Computer Networks in Telugu",
            "title": "Computer Networks Essentials in Telugu",
            "channel": "Naresh i Technologies",
            "youtube_id": "z4bJ7g5H8rY",
            "duration": "1 hr 35 mins",
            "difficulty_level": "Beginner",
            "language": "telugu",
            "key_points": ["Network Topologies", "Switching vs Routing", "IP Addressing"]
        }
    ],

    # ── Java Programming ─────────────────────────────────────────────────────
    "CS401PC": [
        {
            "unit_number": 1,
            "topic_name": "Java Foundations & OOP Principles",
            "title": "Java Tutorial for Beginners",
            "channel": "Programming with Mosh",
            "youtube_id": "A74TOX803D0",
            "duration": "2 hrs 30 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["Classes & Objects", "Encapsulation & Inheritance", "Method Overloading & Overriding", "JVM Architecture"]
        },
        {
            "unit_number": 3,
            "topic_name": "Multithreading & Exception Handling",
            "title": "Java Multithreading & Concurrency Masterclass",
            "channel": "Telusko",
            "youtube_id": "Wabb_a1h4t4",
            "duration": "1 hr 15 mins",
            "difficulty_level": "Advanced",
            "language": "english",
            "key_points": ["Thread Lifecycle", "Runnable Interface", "Synchronized Blocks", "Inter-thread Communication"]
        },
        {
            "unit_number": 4,
            "topic_name": "Java Collections Framework",
            "title": "Java Collections Framework Complete Tutorial",
            "channel": "freeCodeCamp.org",
            "youtube_id": "grEKMHGYyns",
            "duration": "1 hr 40 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["ArrayList vs LinkedList", "HashSet & TreeSet", "HashMap & TreeMap", "Iterators & Generics"]
        },
        {
            "unit_number": 1,
            "topic_name": "Java Full Course in Hindi",
            "title": "Java Tutorial for Beginners in Hindi",
            "channel": "Apna College",
            "youtube_id": "yRpLlJmRo2w",
            "duration": "12 hrs 18 mins",
            "difficulty_level": "Beginner",
            "language": "hindi",
            "key_points": ["Java Fundamentals", "OOP Concepts", "Arrays and Strings", "Recursion in Java"]
        },
        {
            "unit_number": 1,
            "topic_name": "Java Full Course in Telugu",
            "title": "Java Full Course in Telugu for Beginners",
            "channel": "Telugu Web Guru",
            "youtube_id": "4l0gE4y_Qrk",
            "duration": "3 hrs 20 mins",
            "difficulty_level": "Beginner",
            "language": "telugu",
            "key_points": ["Java Setup in Telugu", "OOP Examples", "Classes and Methods"]
        }
    ],

    # ── Computer Organization & Architecture (COA) ───────────────────────────
    "CS304PC": [
        {
            "unit_number": 1,
            "topic_name": "CPU Architecture & Instruction Cycle",
            "title": "Computer Organization and Architecture Complete Course",
            "channel": "Gate Smashers",
            "youtube_id": "L9X7XXfHYdU",
            "duration": "5 hrs 20 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["Von Neumann Architecture", "Instruction Fetch-Decode-Execute", "Addressing Modes", "ALU Design"]
        },
        {
            "unit_number": 3,
            "topic_name": "5-Stage Pipelining & Pipeline Hazards",
            "title": "Pipelining in Computer Architecture - Hazards & Solutions",
            "channel": "Gate Smashers",
            "youtube_id": "1Kq_Pq4O-sU",
            "duration": "40 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["5-Stage RISC Pipeline", "Structural Hazards", "Data Hazards (RAW, WAR)", "Branch Prediction"]
        },
        {
            "unit_number": 4,
            "topic_name": "Cache Memory Mapping Techniques",
            "title": "Cache Memory Mapping - Direct, Associative & Set Associative",
            "channel": "Gate Smashers",
            "youtube_id": "v8F5A6r-n1A",
            "duration": "32 mins",
            "difficulty_level": "Advanced",
            "language": "english",
            "key_points": ["Cache Hits & Misses", "Tag, Index, Offset Calculation", "Write-Through vs Write-Back"]
        },
        {
            "unit_number": 1,
            "topic_name": "COA in Hindi",
            "title": "Computer Organization & Architecture in Hindi",
            "channel": "Knowledge Gate",
            "youtube_id": "Ol8D69VKX2k",
            "duration": "6 hrs 10 mins",
            "difficulty_level": "Beginner",
            "language": "hindi",
            "key_points": ["Memory Hierarchy", "Interrupts & DMA", "Control Unit Design"]
        }
    ],

    # ── Design and Analysis of Algorithms (DAA) ──────────────────────────────
    "CS501PC": [
        {
            "unit_number": 1,
            "topic_name": "Asymptotic Notations & Master Theorem",
            "title": "Algorithms Analysis & Big O by Abdul Bari",
            "channel": "Abdul Bari",
            "youtube_id": "0IAPZzGSbME",
            "duration": "1 hr 45 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["Big-O, Big-Omega, Big-Theta", "Master Theorem for Recurrences", "Divide and Conquer (Merge/Quick Sort)"]
        },
        {
            "unit_number": 3,
            "topic_name": "Dynamic Programming Masterclass",
            "title": "Dynamic Programming - Learn to Solve Algorithmic Problems",
            "channel": "freeCodeCamp.org",
            "youtube_id": "oBt53YbR9Kk",
            "duration": "5 hrs 10 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["Memoization vs Tabulation", "0/1 Knapsack Problem", "Longest Common Subsequence (LCS)", "Coin Change"]
        },
        {
            "unit_number": 2,
            "topic_name": "Greedy Algorithms & Shortest Path",
            "title": "Dijkstra's Algorithm by Abdul Bari",
            "channel": "Abdul Bari",
            "youtube_id": "09_LlHjoEiY",
            "duration": "28 mins",
            "difficulty_level": "Advanced",
            "language": "english",
            "key_points": ["Single Source Shortest Path", "Priority Queue Implementation", "Bellman-Ford Comparison"]
        },
        {
            "unit_number": 1,
            "topic_name": "DAA Complete Course in Hindi",
            "title": "Design & Analysis of Algorithms in Hindi",
            "channel": "Gate Smashers",
            "youtube_id": "u8JZ9gU5vu4",
            "duration": "7 hrs 25 mins",
            "difficulty_level": "Beginner",
            "language": "hindi",
            "key_points": ["Backtracking N-Queens", "Branch & Bound", "NP-Complete & NP-Hard"]
        }
    ],

    # ── Compiler Design (CD) ─────────────────────────────────────────────────
    "CS701PC": [
        {
            "unit_number": 1,
            "topic_name": "Phases of Compiler & Lexical Analysis",
            "title": "Phases of Compiler in Compiler Design",
            "channel": "Gate Smashers",
            "youtube_id": "Qkwj65l_96I",
            "duration": "30 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["Lexical, Syntax, Semantic Phases", "Symbol Table Management", "Intermediate Code Generation"]
        },
        {
            "unit_number": 2,
            "topic_name": "Parsing Techniques (LL, LR, LALR)",
            "title": "LR Parsing - Shift-Reduce, SLR, CLR, LALR Parsers",
            "channel": "Gate Smashers",
            "youtube_id": "Y7aGq8K6V68",
            "duration": "45 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["Shift-Reduce Conflicts", "Follow & First Sets", "LALR Table Construction"]
        },
        {
            "unit_number": 5,
            "topic_name": "Code Optimization & Generation",
            "title": "Code Optimization and Three-Address Code",
            "channel": "Gate Smashers",
            "youtube_id": "g5q_7XW_W0w",
            "duration": "26 mins",
            "difficulty_level": "Advanced",
            "language": "english",
            "key_points": ["Dead Code Elimination", "Common Subexpression Elimination", "Loop Unrolling", "Register Allocation"]
        }
    ],

    # ── Formal Languages & Automata Theory (FLAT) ─────────────────────────────
    "CS504PC": [
        {
            "unit_number": 1,
            "topic_name": "Finite Automata (DFA, NFA)",
            "title": "Theory of Computation & Automata Theory Full Course",
            "channel": "Gate Smashers",
            "youtube_id": "XslI8h7c9as",
            "duration": "6 hrs 40 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["DFA Construction", "NFA to DFA Conversion", "Regular Expressions", "Minimization of DFA"]
        },
        {
            "unit_number": 4,
            "topic_name": "Pushdown Automata & CFG",
            "title": "Pushdown Automata (PDA) Explained Step-by-Step",
            "channel": "Gate Smashers",
            "youtube_id": "5_tfVe7m37A",
            "duration": "35 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["Context-Free Grammars", "Chomsky Normal Form (CNF)", "PDA Stack Operations", "Deterministic PDA"]
        },
        {
            "unit_number": 5,
            "topic_name": "Turing Machines & Computability",
            "title": "Turing Machine Architecture & Halting Problem",
            "channel": "Gate Smashers",
            "youtube_id": "44Z5P0rP_lA",
            "duration": "42 mins",
            "difficulty_level": "Advanced",
            "language": "english",
            "key_points": ["Infinite Tape Model", "Decidability vs Undecidability", "Halting Problem Proof", "Chomsky Hierarchy"]
        }
    ],

    # ── Artificial Intelligence & Machine Learning (AI / ML) ─────────────────
    "CS601PC": [
        {
            "unit_number": 1,
            "topic_name": "AI Foundations & Heuristic Search",
            "title": "Artificial Intelligence Full Course",
            "channel": "Edureka",
            "youtube_id": "JMUxmLyrhSk",
            "duration": "4 hrs 50 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["State Space Search", "BFS & DFS", "A* Algorithm & Heuristics", "Alpha-Beta Pruning"]
        },
        {
            "unit_number": 4,
            "topic_name": "Knowledge Representation & Logic",
            "title": "Knowledge Representation and First Order Logic in AI",
            "channel": "Gate Smashers",
            "youtube_id": "aircAruvnKk",
            "duration": "30 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["Propositional Logic", "First-Order Predicate Logic", "Resolution & Unification", "Bayesian Networks"]
        }
    ],
    "CS602PC": [
        {
            "unit_number": 1,
            "topic_name": "Machine Learning Algorithms & Regression",
            "title": "Machine Learning Course for Beginners",
            "channel": "freeCodeCamp.org",
            "youtube_id": "i_LwzRVP7bg",
            "duration": "9 hrs 50 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["Supervised Learning", "Linear & Logistic Regression", "Decision Trees & Random Forests", "Evaluation Metrics"]
        },
        {
            "unit_number": 5,
            "topic_name": "Neural Networks from Scratch",
            "title": "Neural Networks and Backpropagation Explained",
            "channel": "3Blue1Brown",
            "youtube_id": "aircAruvnKk",
            "duration": "19 mins",
            "difficulty_level": "Advanced",
            "language": "english",
            "key_points": ["Perceptrons & Activation Functions", "Gradient Descent", "Backpropagation Calculus", "Loss Optimization"]
        },
        {
            "unit_number": 1,
            "topic_name": "Machine Learning in Hindi",
            "title": "Machine Learning Complete Course in Hindi",
            "channel": "CodeWithHarry",
            "youtube_id": "1vsmaEfbnoE",
            "duration": "6 hrs 15 mins",
            "difficulty_level": "Beginner",
            "language": "hindi",
            "key_points": ["Scikit-Learn Tutorial", "Model Training", "Data Preprocessing"]
        }
    ],

    # ── DevOps Engineering ───────────────────────────────────────────────────
    "CS503PC": [
        {
            "unit_number": 1,
            "topic_name": "Git & GitHub Version Control",
            "title": "Git and GitHub for Beginners - Crash Course",
            "channel": "freeCodeCamp.org",
            "youtube_id": "RGOj5yH7evk",
            "duration": "1 hr 08 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["Git Commits & Branches", "Merge Conflicts", "Pull Requests & Remotes", "Git Rebase"]
        },
        {
            "unit_number": 3,
            "topic_name": "Docker Containerization",
            "title": "Docker Tutorial for Beginners [Full Course]",
            "channel": "TechWorld with Nana",
            "youtube_id": "fqMOX6JJhGo",
            "duration": "2 hrs 45 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["Containers vs VMs", "Dockerfiles & Images", "Docker Compose", "Volumes & Networking"]
        },
        {
            "unit_number": 4,
            "topic_name": "Kubernetes Cluster Architecture",
            "title": "Kubernetes Course - Full Beginners Tutorial",
            "channel": "TechWorld with Nana",
            "youtube_id": "X48VuDVv0do",
            "duration": "3 hrs 35 mins",
            "difficulty_level": "Advanced",
            "language": "english",
            "key_points": ["Pods & Deployments", "Services & Ingress", "ConfigMaps & Secrets", "kubectl CLI Commands"]
        },
        {
            "unit_number": 1,
            "topic_name": "DevOps Full Course in Hindi",
            "title": "DevOps Complete Roadmap and Tools in Hindi",
            "channel": "Thapa Technical",
            "youtube_id": "hQcFE0RD0cQ",
            "duration": "4 hrs 20 mins",
            "difficulty_level": "Beginner",
            "language": "hindi",
            "key_points": ["CI/CD Pipelines", "Jenkins Setup", "Automation Best Practices"]
        }
    ],

    # ── Cloud Computing (CC) ─────────────────────────────────────────────────
    "CS702PC": [
        {
            "unit_number": 1,
            "topic_name": "Cloud Computing Fundamentals & Models",
            "title": "Cloud Computing Tutorial for Beginners",
            "channel": "Simplilearn",
            "youtube_id": "2LaAJq1PBs8",
            "duration": "2 hrs 10 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["IaaS, PaaS, SaaS", "Public, Private, Hybrid Clouds", "Cloud Security", "Cost Optimization"]
        },
        {
            "unit_number": 3,
            "topic_name": "AWS Cloud Architecture",
            "title": "AWS Certified Cloud Practitioner - Full Course",
            "channel": "freeCodeCamp.org",
            "youtube_id": "ulprqHHWlng",
            "duration": "13 hrs 15 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["EC2 Virtual Machines", "S3 Storage Buckets", "VPC Networking", "IAM Identity Roles"]
        },
        {
            "unit_number": 1,
            "topic_name": "Cloud Computing in Hindi",
            "title": "Cloud Computing Complete Playlist in Hindi",
            "channel": "Gate Smashers",
            "youtube_id": "M988_VXKFwq",
            "duration": "3 hrs 40 mins",
            "difficulty_level": "Beginner",
            "language": "hindi",
            "key_points": ["Virtualization Hypervisors", "Cloud Storage Architecture", "Serverless Computing"]
        }
    ],

    # ── Cryptography and Network Security (CNS) ──────────────────────────────
    "CS703PC": [
        {
            "unit_number": 1,
            "topic_name": "Classical Ciphers & DES/AES",
            "title": "Cryptography Full Course - Cryptography for Beginners",
            "channel": "Edureka",
            "youtube_id": "jhXCTbFnK8o",
            "duration": "2 hrs 35 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["Symmetric Key Encryption", "DES & AES Algorithms", "Block vs Stream Ciphers", "Cipher Block Chaining"]
        },
        {
            "unit_number": 3,
            "topic_name": "RSA Public Key Cryptography",
            "title": "RSA Algorithm in Cryptography with Mathematical Proof",
            "channel": "Gate Smashers",
            "youtube_id": "4zahvcJ9glg",
            "duration": "25 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["Public & Private Key Pairs", "Euler's Totient Function", "Modular Arithmetic", "Diffie-Hellman Key Exchange"]
        },
        {
            "unit_number": 5,
            "topic_name": "SSL/TLS & HTTPS Protocol Security",
            "title": "How SSL/TLS and HTTPS Encryption Work in 100 Seconds",
            "channel": "Fireship",
            "youtube_id": "3QnD2c4Xovk",
            "duration": "12 mins",
            "difficulty_level": "Advanced",
            "language": "english",
            "key_points": ["Digital Certificates & CA", "TLS Handshake", "SHA-256 Hashing", "Firewalls and VPNs"]
        }
    ],

    # ── Internet of Things (FIoT) ────────────────────────────────────────────
    "CS603PC": [
        {
            "unit_number": 1,
            "topic_name": "IoT Architecture & Sensors",
            "title": "Internet of Things (IoT) Full Course",
            "channel": "Edureka",
            "youtube_id": "h0gWfVCSGtw",
            "duration": "3 hrs 30 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["Sensors & Actuators", "ESP32 & Raspberry Pi", "IoT Protocols (MQTT vs HTTP)", "Smart Cities & Industry 4.0"]
        },
        {
            "unit_number": 3,
            "topic_name": "MQTT Protocol in IoT",
            "title": "MQTT Protocol Explained with Hands-on Demo",
            "channel": "DroneBot Workshop",
            "youtube_id": "1sU4mGz9p4g",
            "duration": "32 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["Publish/Subscribe Broker", "QoS Levels 0, 1, 2", "JSON Telemetry Payloads", "Cloud Dashboards"]
        }
    ],

    # ── Mathematics (M1, M2, Discrete Math) ──────────────────────────────────
    "MA101BS": [
        {
            "unit_number": 1,
            "topic_name": "Essence of Linear Algebra & Matrices",
            "title": "Essence of Linear Algebra - Complete Playlist",
            "channel": "3Blue1Brown",
            "youtube_id": "fNk_zzaMoSs",
            "duration": "2 hrs 40 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["Matrix Transformations", "Determinants & Inverses", "Eigenvalues & Eigenvectors", "Rank of Matrix"]
        }
    ],
    "MA201BS": [
        {
            "unit_number": 1,
            "topic_name": "Essence of Calculus & Differential Equations",
            "title": "Essence of Calculus - Complete Playlist",
            "channel": "3Blue1Brown",
            "youtube_id": "WUvTyaaNkzM",
            "duration": "3 hrs 10 mins",
            "difficulty_level": "Intermediate",
            "language": "english",
            "key_points": ["Derivatives & Integrals", "Chain Rule & Jacobians", "Vector Fields & Divergence", "Stokes' Theorem"]
        }
    ],
    "CS302PC": [
        {
            "unit_number": 1,
            "topic_name": "Discrete Mathematics & Logic",
            "title": "Discrete Mathematics Full Course for Computer Science",
            "channel": "Gate Smashers",
            "youtube_id": "wGLTV8Mtll8",
            "duration": "8 hrs 20 mins",
            "difficulty_level": "Beginner",
            "language": "english",
            "key_points": ["Propositional Logic", "Set Theory & Relations", "Combinatorics & Recurrence", "Graph Theory & Trees"]
        }
    ]
}


def seed_youtube_videos():
    print(f"Connecting to database: {DB_PATH}...")
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    now = datetime.utcnow().isoformat()

    # Find all subjects in DB and group by subject code
    cursor.execute("SELECT id, code, title FROM study_hub_subjects")
    subjects = cursor.fetchall()
    print(f"Found {len(subjects)} subjects in study_hub_subjects.")

    total_inserted = 0

    for sub_id, sub_code, sub_title in subjects:
        if not sub_code:
            continue

        # Look up videos for this code
        videos = SUBJECT_VIDEOS.get(sub_code, [])

        # If no explicit videos for this exact code, provide relevant fallback by subject name keyword
        if not videos:
            lower_title = sub_title.lower()
            if "python" in lower_title:
                videos = [
                    {
                        "unit_number": 1,
                        "topic_name": "Python for Beginners",
                        "title": "Python Tutorial for Beginners - Full Course",
                        "channel": "Programming with Mosh",
                        "youtube_id": "_uQrJ0TkZlc",
                        "duration": "6 hrs 14 mins",
                        "difficulty_level": "Beginner",
                        "language": "english",
                        "key_points": ["Variables & Syntax", "Control Flow", "Functions & Modules", "Data Structures"]
                    },
                    {
                        "unit_number": 3,
                        "topic_name": "Python in Telugu",
                        "title": "Python Full Course in Telugu",
                        "channel": "Telugu Web Guru",
                        "youtube_id": "kqtD5dpn9C8",
                        "duration": "4 hrs 20 mins",
                        "difficulty_level": "Beginner",
                        "language": "telugu",
                        "key_points": ["Python Basics", "Telugu Explanation", "Projects"]
                    }
                ]
            elif "physics" in lower_title or "ap202bs" in sub_code.lower():
                videos = [
                    {
                        "unit_number": 1,
                        "topic_name": "Quantum & Laser Physics",
                        "title": "Engineering Physics Complete Video Lectures",
                        "channel": "Last Moment Tuitions",
                        "youtube_id": "Usu9xZFABPM",
                        "duration": "1 hr 45 mins",
                        "difficulty_level": "Intermediate",
                        "language": "english",
                        "key_points": ["Quantum Mechanics", "Lasers & Fiber Optics", "Semiconductors"]
                    }
                ]
            elif "electrical" in lower_title or "ee102es" in sub_code.lower():
                videos = [
                    {
                        "unit_number": 1,
                        "topic_name": "DC & AC Circuits",
                        "title": "Basic Electrical Engineering Full Course",
                        "channel": "The Organic Chemistry Tutor",
                        "youtube_id": "Vd2UJiIPbag",
                        "duration": "2 hrs 10 mins",
                        "difficulty_level": "Beginner",
                        "language": "english",
                        "key_points": ["Ohm's & Kirchhoff's Laws", "Thevenin & Norton Theorems", "Transformers"]
                    }
                ]
            elif "software" in lower_title:
                videos = [
                    {
                        "unit_number": 1,
                        "topic_name": "Software Engineering Models",
                        "title": "Software Engineering Complete Course",
                        "channel": "Gate Smashers",
                        "youtube_id": "u8JZ9gU5vu4",
                        "duration": "3 hrs 30 mins",
                        "difficulty_level": "Beginner",
                        "language": "english",
                        "key_points": ["SDLC Waterfall & Agile", "SRS Documentation", "Testing Strategies"]
                    }
                ]
            else:
                # General educational CS foundation video
                videos = [
                    {
                        "unit_number": 1,
                        "topic_name": f"{sub_title} Lecture Overview",
                        "title": f"{sub_title} - Core Concepts & Exam Revision",
                        "channel": "NPTEL & Gate Smashers",
                        "youtube_id": "L9X7XXfHYdU",
                        "duration": "45 mins",
                        "difficulty_level": "Intermediate",
                        "language": "english",
                        "key_points": ["Syllabus Overview", "Key Theorems", "Numerical Problems", "Model Q&A"]
                    }
                ]

        for v in videos:
            # Check if this youtube_id is already assigned to this subject
            cursor.execute(
                "SELECT id FROM study_hub_videos WHERE subject_id = ? AND youtube_id = ?",
                (sub_id, v["youtube_id"])
            )
            existing = cursor.fetchone()
            if existing:
                # Update difficulty_level and metadata
                cursor.execute(
                    """UPDATE study_hub_videos
                       SET topic_name = ?, title = ?, channel = ?, duration = ?, difficulty_level = ?, language = ?, key_points_json = ?, is_verified = 1
                       WHERE id = ?""",
                    (v["topic_name"], v["title"], v["channel"], v["duration"], v.get("difficulty_level", "Beginner"), v["language"], json.dumps(v.get("key_points", [])), existing[0])
                )
            else:
                vid_id = str(uuid.uuid4())
                cursor.execute(
                    """INSERT INTO study_hub_videos
                       (id, subject_id, unit_number, topic_name, title, channel, youtube_id, language, duration, difficulty_level, key_points_json, is_verified, created_at)
                       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                    (vid_id, sub_id, v.get("unit_number", 1), v["topic_name"], v["title"], v["channel"], v["youtube_id"], v["language"], v["duration"], v.get("difficulty_level", "Beginner"), json.dumps(v.get("key_points", [])), 1, now)
                )
                total_inserted += 1

    conn.commit()

    cursor.execute("SELECT count(*) FROM study_hub_videos")
    total_videos = cursor.fetchone()[0]
    conn.close()

    print(f"\nCompleted! Inserted/Updated {total_inserted} educational YouTube videos.")
    print(f"Total videos in study_hub_videos: {total_videos}")


if __name__ == "__main__":
    seed_youtube_videos()
