"""
seed_ccbp_courses.py
Seeds 8 authentic, rigorous B.Tech computer science and engineering courses
derived from the JNTUH R22 curriculum portal (https://cselnr223.ccbp.tech/) into dev.db.
Does not delete, overwrite, or break existing courses.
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
def code(content, lang="c", output=None): return {"type": "code", "content": content, "language": lang, "output": output}
def tip(t): return {"type": "tip", "content": t}
def warn(t): return {"type": "warning", "content": t}
def lst(*items): return {"type": "list", "content": list(items)}
def example(t): return {"type": "example", "content": t}
def practice(q, a): return {"type": "practice", "content": f"{q}|||{a}"}

CCBP_COURSES = [
    # ── 1. Operating Systems & System Architecture ─────────────────────────────
    {
        "slug": "operating-systems",
        "title": "Operating Systems & System Architecture",
        "description": "Master core operating system concepts: process scheduling, threads, synchronization primitives, deadlock avoidance, memory paging, and file management based on modern OS and JNTUH R22 curriculum.",
        "difficulty": "intermediate",
        "duration_weeks": 8,
        "category": "systems",
        "skills_gained": ["CPU Scheduling Algorithms", "Process Synchronization & Semaphores", "Deadlock Detection & Bankers Algorithm", "Paging & Virtual Memory", "Page Replacement Algorithms", "File Systems & Linux Syscalls"],
        "prerequisites_text": "C Programming and basic computer organization concepts.",
        "modules": [
            {
                "number": 1,
                "title": "Process Management, Threads & CPU Scheduling",
                "description": "Understand process states, PCB, context switching, multithreading models, and CPU scheduling algorithms (FCFS, SJF, Priority, Round Robin).",
                "hours": 6.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Process Lifecycle, PCB & Context Switching",
                        "minutes": 35,
                        "content": blocks(
                            heading("What is an Operating System & Process?"),
                            text("An Operating System acts as an intermediary between the user of a computer and the computer hardware. While a program is a passive entity stored on disk (executable file), a process is an active program in execution loaded in main memory with allocated resources."),
                            lst(
                                "New: The process is being created.",
                                "Ready: The process is loaded in memory and waiting to be assigned to a processor core.",
                                "Running: Instructions are currently being executed by the CPU.",
                                "Waiting / Blocked: The process is waiting for some event or I/O completion.",
                                "Terminated: The process has finished execution and released resources."
                            ),
                            heading("Process Control Block (PCB) Structure"),
                            text("The OS maintains a PCB for each process storing Process ID (PID), Program Counter (PC), CPU registers, memory limits, and list of open files. Context switching is the mechanism of saving the state of the active process into its PCB and restoring the state of another ready process."),
                            code("// Forking a child process in Linux C\n#include <stdio.h>\n#include <unistd.h>\n#include <sys/types.h>\n\nint main() {\n    pid_t pid = fork();\n    if (pid < 0) {\n        fprintf(stderr, \"Fork Failed\\n\");\n        return 1;\n    } else if (pid == 0) {\n        printf(\"Child Process! PID: %d, Parent PID: %d\\n\", getpid(), getppid());\n    } else {\n        printf(\"Parent Process! Child PID: %d\\n\", pid);\n    }\n    return 0;\n}", "c", "Parent Process! Child PID: 40912\nChild Process! PID: 40912, Parent PID: 40911"),
                            tip("Context switching imposes pure computational overhead because the CPU performs no user work while swapping register sets, flushing TLBs, and updating cache mappings."),
                            practice("What happens if a parent process terminates without waiting for its child?", "The child becomes an 'Orphan' process and is adopted by the system 'init' process (PID 1). If the child terminates but the parent never calls wait(), the child becomes a 'Zombie' process.")
                        )
                    },
                    {
                        "number": 2,
                        "title": "CPU Scheduling: FCFS, SJF & Round Robin",
                        "minutes": 40,
                        "content": blocks(
                            heading("CPU Scheduling Objectives & Performance Criteria"),
                            text("The CPU scheduler selects from among the processes in the ready queue and allocates a CPU core. Evaluation metrics include CPU Utilization, Throughput, Turnaround Time (Completion Time - Arrival Time), and Waiting Time (Turnaround Time - Burst Time)."),
                            lst(
                                "FCFS (First-Come, First-Served): Non-preemptive, suffers from the Convoy Effect where small processes wait behind long CPU-burst tasks.",
                                "SJF (Shortest Job First): Provably optimal in minimizing average waiting time. Preemptive SJF is known as Shortest Remaining Time First (SRTF).",
                                "Round Robin (RR): Preemptive scheduler designed for time-sharing systems where each process receives a small unit of CPU time (time quantum q)."
                            ),
                            code("// Calculating Average Waiting Time for 3 Processes\n// P1 (Burst 24ms), P2 (Burst 3ms), P3 (Burst 3ms)\n// FCFS Wait Time: P1=0ms, P2=24ms, P3=27ms -> Avg = 17ms\n// SJF Order: P2 (3), P3 (3), P1 (24)\n// SJF Wait Time: P2=0ms, P3=3ms, P1=6ms -> Avg = 3ms (5.6x faster!)", "c"),
                            warn("If the Round Robin time quantum is too small, excessive context switching degrades CPU throughput. If it is too large, Round Robin degrades into FCFS."),
                            example("Modern Linux kernels use the Completely Fair Scheduler (CFS), a red-black tree-based scheduler prioritizing tasks with the lowest virtual runtime (vruntime).")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which CPU scheduling algorithm provides the theoretical minimum average waiting time for a set of stationary processes?",
                        "options": ["First-Come First-Served (FCFS)", "Shortest Job First (SJF)", "Priority Scheduling", "Round Robin"],
                        "correct": 1,
                        "explanation": "SJF is provably optimal because moving a short process before a long process decreases the waiting time of the short process more than it increases that of the long process."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Process Synchronization, Semaphores & Deadlocks",
                "description": "Master the Critical Section problem, Peterson's algorithm, mutex locks, counting semaphores, and Banker's Algorithm for deadlock avoidance.",
                "hours": 6.5,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Critical Section Problem & Semaphores",
                        "minutes": 40,
                        "content": blocks(
                            heading("The Critical Section Problem"),
                            text("When concurrent processes share global memory or variables, a Race Condition can occur where the final output depends on the arbitrary order of instruction interleaving. The critical section is the code segment where shared variables are manipulated."),
                            lst(
                                "Mutual Exclusion: Only one process can execute in its critical section at any given time.",
                                "Progress: If no process is executing in its critical section, only processes requesting entry can participate in the selection.",
                                "Bounded Waiting: A bound must exist on the number of times other processes are granted entry after a process requests access."
                            ),
                            heading("Semaphores: Wait (P) and Signal (V)"),
                            text("A Semaphore S is an integer variable accessed only through atomic operations: wait(S) (or P) decrements S and blocks if S <= 0; signal(S) (or V) increments S and wakes up a blocked process."),
                            code("// Classic Producer-Consumer using Semaphores in C\nsemaphore mutex = 1; // Controls critical section access\nsemaphore empty = N; // Counts empty buffer slots\nsemaphore full = 0;  // Counts filled buffer slots\n\nvoid producer() {\n    while (1) {\n        item = produce_item();\n        wait(empty);\n        wait(mutex);\n        insert_item(item);\n        signal(mutex);\n        signal(full);\n    }\n}\n\nvoid consumer() {\n    while (1) {\n        wait(full);\n        wait(mutex);\n        item = remove_item();\n        signal(mutex);\n        signal(empty);\n        consume_item(item);\n    }\n}", "c")
                        )
                    },
                    {
                        "number": 2,
                        "title": "Deadlock Detection, Prevention & Banker's Algorithm",
                        "minutes": 45,
                        "content": blocks(
                            heading("Coffman's 4 Necessary Conditions for Deadlock"),
                            lst(
                                "1. Mutual Exclusion: At least one resource must be held in a non-shareable mode.",
                                "2. Hold and Wait: A process holding at least one resource is waiting to acquire additional resources held by other processes.",
                                "3. No Preemption: Resources cannot be forcibly preempted from a process holding them.",
                                "4. Circular Wait: A set of processes {P0, P1, ..., Pn} exists where P0 waits for P1, P1 waits for P2, and Pn waits for P0."
                            ),
                            heading("Banker's Algorithm for Safe State Evaluation"),
                            text("Before granting a resource allocation request, Banker's algorithm calculates whether allocating the resources leaves the system in a 'Safe State'—a state where at least one execution sequence exists allowing all processes to complete without deadlock."),
                            code("// Need Matrix Calculation:\n// Need[i][j] = Max[i][j] - Allocation[i][j]\n// If Need <= Work, process executes, releases Allocation to Work.", "c")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which of the following is NOT one of Coffman's four necessary conditions for a deadlock?",
                        "options": ["Mutual Exclusion", "Circular Wait", "Preemption allowed", "Hold and Wait"],
                        "correct": 2,
                        "explanation": "No Preemption is the necessary condition. If preemption is allowed, deadlocks cannot occur because resources can be reclaimed."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Virtual Memory, Paging & File Systems",
                "description": "Understand logical vs physical addresses, Page Tables, TLB, Page Faults, FIFO/LRU/Optimal page replacement, and disk scheduling algorithms.",
                "hours": 7.0,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Paging Architecture & Translation Lookaside Buffer (TLB)",
                        "minutes": 45,
                        "content": blocks(
                            heading("Paging & Hardware Address Translation"),
                            text("Paging is a memory-management scheme that permits the physical address space of a process to be noncontiguous. Physical memory is divided into fixed-sized blocks called 'Frames' (e.g., 4 KB), and logical memory is divided into blocks of the same size called 'Pages'."),
                            text("Every logical address generated by the CPU is divided into Page Number (p) and Page Offset (d). The Page Table maps page numbers to physical frame numbers (f), forming physical address (f * frame_size + d)."),
                            tip("The Translation Lookaside Buffer (TLB) is high-speed associative hardware cache storing recently used page-table entries. A TLB hit resolves addresses in <1 clock cycle; a TLB miss requires an extra memory access to the page table in RAM.")
                        )
                    },
                    {
                        "number": 2,
                        "title": "Page Replacement Algorithms: FIFO, LRU & Optimal",
                        "minutes": 45,
                        "content": blocks(
                            heading("Handling Page Faults & Replacement"),
                            text("When a process references a page marked invalid in the page table, the hardware traps to the OS with a Page Fault. The OS fetches the required page from secondary storage (swap space) into an available RAM frame."),
                            lst(
                                "FIFO (First-In, First-Out): Replaces the oldest page in memory. Can exhibit Belady's Anomaly where allocating more page frames increases the page fault rate.",
                                "LRU (Least Recently Used): Replaces the page that has not been referenced for the longest period. Optimal practical algorithm.",
                                "Optimal (OPT / Belady's Min): Replaces the page that will not be used for the longest period of time in the future. Used as a theoretical upper bound benchmark."
                            )
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which page replacement algorithm can suffer from Belady's Anomaly?",
                        "options": ["Least Recently Used (LRU)", "Optimal Algorithm", "First-In First-Out (FIFO)", "Stack Algorithm"],
                        "correct": 2,
                        "explanation": "FIFO is not a stack algorithm, meaning the set of pages in memory for n frames is not always a subset of pages for n+1 frames, causing Belady's Anomaly."
                    }
                ]
            }
        ]
    },

    # ── 2. Computer Networks & Internet Protocols ─────────────────────────────
    {
        "slug": "computer-networks",
        "title": "Computer Networks & Internet Protocols",
        "description": "Comprehensive study of computer networking: OSI and TCP/IP models, data transmission, framing, subnetting, routing algorithms, TCP 3-way handshake, congestion control, and network protocols.",
        "difficulty": "intermediate",
        "duration_weeks": 8,
        "category": "systems",
        "skills_gained": ["TCP/IP & OSI 7-Layer Protocol Architecture", "IPv4/IPv6 Subnetting & CIDR", "Routing Algorithms (Dijkstra, OSPF, BGP)", "TCP Flow & Congestion Control", "Socket Programming", "DNS, HTTP/HTTPS & Web Protocols"],
        "prerequisites_text": "Basic understanding of binary arithmetic, data structures, and computer organization.",
        "modules": [
            {
                "number": 1,
                "title": "Network Topologies, Layered Architecture & Data Link Layer",
                "description": "Understand OSI 7-layer vs TCP/IP 5-layer models, physical transmission media, framing, error detection (CRC), and sliding window protocols.",
                "hours": 6.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "OSI 7-Layer vs TCP/IP Protocol Stack",
                        "minutes": 35,
                        "content": blocks(
                            heading("The Purpose of Layered Network Models"),
                            text("Computer networks communicate across heterogeneous hardware and operating systems through standardized layered abstractions. Each layer provides specific services to the layer above while shielding implementation details."),
                            lst(
                                "Application Layer (Layer 7): HTTP/HTTPS, DNS, SMTP, FTP, SSH - User process interactions.",
                                "Presentation Layer (Layer 6): Data encoding, encryption (TLS), compression.",
                                "Session Layer (Layer 5): Checkpointing, dialog control, session reconnection.",
                                "Transport Layer (Layer 4): End-to-end communication, port addressing (TCP, UDP).",
                                "Network Layer (Layer 3): Logical IP addressing and packet routing across networks.",
                                "Data Link Layer (Layer 2): Hop-to-hop frame delivery, MAC addressing, error detection (CRC).",
                                "Physical Layer (Layer 1): Raw bitstream transmission across copper, fiber optic, or wireless."
                            ),
                            tip("The TCP/IP model condenses Layers 5, 6, and 7 into a single unified Application Layer.")
                        )
                    },
                    {
                        "number": 2,
                        "title": "Error Detection (CRC) & Sliding Window Protocols",
                        "minutes": 40,
                        "content": blocks(
                            heading("Cyclic Redundancy Check (CRC) Polynomial Division"),
                            text("At the Data Link Layer, bits are grouped into frames. The sender appends a checksum (FCS) generated by polynomial modulo-2 arithmetic. If the received frame modulo generator polynomial != 0, a transmission error occurred."),
                            heading("Flow Control: Stop-and-Wait vs Sliding Window"),
                            lst(
                                "Stop-and-Wait: Sender transmits one frame and waits for ACK before sending the next. Low channel utilization on high bandwidth-delay product links.",
                                "Go-Back-N (GBN): Sender can transmit up to N frames without waiting for ACK. If frame i is lost, frames i, i+1, ... must all be retransmitted.",
                                "Selective Repeat (SR): Receiver individually buffers out-of-order frames. Only the specific unacknowledged frame is retransmitted. Maximum window size W <= 2^(n-1)."
                            )
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the maximum sender window size in Selective Repeat ARQ using n-bit sequence numbers?",
                        "options": ["2^n - 1", "2^(n-1)", "2^n", "n^2"],
                        "correct": 1,
                        "explanation": "In Selective Repeat, to prevent overlapping between consecutive sequence number windows, the maximum window size must be <= 2^(n-1)."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Network Layer: IP Addressing, Subnetting & Routing",
                "description": "Master IPv4 classes, CIDR subnetting, packet forwarding, Dijkstra's Link-State algorithm, Bellman-Ford Distance Vector routing, and ICMP.",
                "hours": 6.5,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "IPv4 Addressing, CIDR & Subnet Calculations",
                        "minutes": 45,
                        "content": blocks(
                            heading("Classless Inter-Domain Routing (CIDR)"),
                            text("IPv4 addresses are 32-bit identifiers expressed as four decimal octets (e.g., 192.168.1.0/24). The /24 prefix indicates the first 24 bits designate the Network ID, leaving 8 bits for Host IDs (2^8 - 2 = 254 usable hosts, excluding Network and Broadcast addresses)."),
                            code("// Subnetting 172.16.0.0/16 into /24 subnets:\n// Subnet 1: 172.16.1.0/24 (Usable: 172.16.1.1 - 172.16.1.254)\n// Subnet 2: 172.16.2.0/24 (Usable: 172.16.2.1 - 172.16.2.254)\n// Subnet Mask: 255.255.255.0", "c")
                        )
                    },
                    {
                        "number": 2,
                        "title": "Routing Algorithms: Link State (OSPF) vs Distance Vector (RIP)",
                        "minutes": 40,
                        "content": blocks(
                            heading("Shortest Path Routing Algorithms"),
                            lst(
                                "Link State Routing (Dijkstra): Every router floods complete network topology link-state packets (LSP) and independently computes shortest paths. Used by OSPF (Open Shortest Path First).",
                                "Distance Vector Routing (Bellman-Ford): Each router periodically shares its distance table with direct neighbors. Suffers from the Count-to-Infinity problem, mitigated by Split Horizon and Poison Reverse.",
                                "BGP (Border Gateway Protocol): Path-vector protocol powering routing across autonomous systems on the global internet."
                            )
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which routing algorithm is employed by the OSPF (Open Shortest Path First) protocol?",
                        "options": ["Bellman-Ford Distance Vector", "Dijkstra's Link-State Algorithm", "Floyd-Warshall All-Pairs", "Ford-Fulkerson"],
                        "correct": 1,
                        "explanation": "OSPF uses Dijkstra's algorithm to compute the shortest path tree from the local router to every destination node in the network."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Transport & Application Layers: TCP, UDP, DNS & HTTP",
                "description": "Understand TCP 3-way handshake, TCP congestion control (AIMD, Slow Start, Fast Retransmit), UDP datagrams, DNS resolution, and HTTP/1.1 vs HTTP/2 vs HTTP/3.",
                "hours": 7.0,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "TCP 3-Way Handshake & Connection Teardown",
                        "minutes": 40,
                        "content": blocks(
                            heading("Reliable Transmission over TCP"),
                            text("Transmission Control Protocol (TCP) provides connection-oriented, reliable, ordered, full-duplex byte stream transmission with checksum verification and sliding-window flow control."),
                            lst(
                                "Step 1 (SYN): Client sends SYN packet with initial sequence number (ISN_c).",
                                "Step 2 (SYN-ACK): Server responds with SYN and ACK = ISN_c + 1, plus its own ISN_s.",
                                "Step 3 (ACK): Client acknowledges with ACK = ISN_s + 1. Connection established."
                            ),
                            heading("TCP Congestion Control States"),
                            lst(
                                "Slow Start: cwnd starts at 1 MSS and doubles every RTT (exponential growth) until ssthresh is reached.",
                                "Congestion Avoidance: cwnd grows linearly (+1 MSS per RTT) following Additive Increase.",
                                "Fast Retransmit & Fast Recovery: Upon receiving 3 duplicate ACKs, TCP retransmits the missing segment immediately without waiting for timeout."
                            )
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What triggers TCP Fast Retransmit without waiting for the retransmission timer to expire?",
                        "options": ["Receiving 1 duplicate ACK", "Receiving 3 duplicate ACKs", "Timeout expiration", "FIN packet received"],
                        "correct": 1,
                        "explanation": "Receiving 3 duplicate ACKs indicates to the sender that segments beyond the missing packet have arrived at the receiver, signaling packet loss rather than network delay."
                    }
                ]
            }
        ]
    },

    # ── 3. Compiler Design & Language Translators ─────────────────────────────
    {
        "slug": "compiler-design",
        "title": "Compiler Design & Language Translators",
        "description": "Deep architectural walkthrough of compiler phases: Lexical Analysis, Syntax Parsing (LL, LR, LALR), Syntax-Directed Translation, Symbol Tables, Intermediate Code, and Optimization.",
        "difficulty": "advanced",
        "duration_weeks": 8,
        "category": "programming",
        "skills_gained": ["Lexical Analysis & Regular Expressions", "Lex / Flex & Yacc / Bison", "Top-Down (LL(1)) & Bottom-Up (LR/LALR) Parsing", "Syntax-Directed Translation (SDT)", "Three-Address Code Generation", "Machine Code Optimization"],
        "prerequisites_text": "Data Structures, C Programming, and Automata Theory.",
        "modules": [
            {
                "number": 1,
                "title": "Phases of a Compiler & Lexical Analysis",
                "description": "Understand analysis vs synthesis phases, tokens, patterns, lexemes, regular expressions to DFA, and constructing lexical analyzers with Flex.",
                "hours": 6.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "The 6 Classical Compiler Phases",
                        "minutes": 40,
                        "content": blocks(
                            heading("How High-Level Code Becomes Machine Instructions"),
                            text("A compiler translates source code written in a high-level language into equivalent target machine code. The process operates in two main stages: Front-End (Analysis - machine independent) and Back-End (Synthesis - machine dependent)."),
                            lst(
                                "1. Lexical Analyzer (Scanner): Reads characters, removes whitespace/comments, outputs stream of Tokens.",
                                "2. Syntax Analyzer (Parser): Imposes hierarchical structure using context-free grammars, outputs Parse Tree / AST.",
                                "3. Semantic Analyzer: Checks type compatibility, array bounds, declaration consistency.",
                                "4. Intermediate Code Generator (ICG): Generates machine-independent representation (Three-Address Code).",
                                "5. Code Optimizer: Eliminates dead code, common subexpressions, loop-invariant code to boost performance.",
                                "6. Target Code Generator: Allocates CPU registers and produces executable machine/assembly code."
                            )
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which compiler phase is primarily responsible for verifying type compatibility across expressions?",
                        "options": ["Lexical Analysis", "Syntax Analysis", "Semantic Analysis", "Target Code Generation"],
                        "correct": 2,
                        "explanation": "Semantic analysis verifies static semantic rules such as type checking, operator compatibility, and declaration scope."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Syntax Analysis: Top-Down & Bottom-Up Parsers",
                "description": "Master Context-Free Grammars, First and Follow sets, LL(1) parse tables, Shift-Reduce parsing, and LR(0), SLR(1), LALR, and CLR parsing engines.",
                "hours": 7.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Computing FIRST and FOLLOW Sets for LL(1) Grammars",
                        "minutes": 45,
                        "content": blocks(
                            heading("Grammar Normalization for Predictive Parsing"),
                            text("To construct a deterministic top-down LL(1) parser without backtracking, the context-free grammar must have no Left Recursion (A -> Aα | β) and must be Left Factored."),
                            lst(
                                "FIRST(α): The set of terminal symbols that appear as the first symbol of one or more strings derived from α.",
                                "FOLLOW(A): The set of terminal symbols that can appear immediately to the right of non-terminal A in some sentential form."
                            ),
                            code("// Eliminating Immediate Left Recursion: A -> Aα | β\n// Replace with:\n// A -> β A'\n// A' -> α A' | ε", "c")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary condition for a grammar to be LL(1)?",
                        "options": ["It must contain left recursion", "For every production A -> α | β, FIRST(α) ∩ FIRST(β) must be empty", "It must have infinite states", "It cannot contain epsilon productions"],
                        "correct": 1,
                        "explanation": "In an LL(1) grammar, for any non-terminal with multiple alternatives, the FIRST sets of those alternatives must be mutually disjoint so the parser can deterministically choose the rule using one lookahead symbol."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Intermediate Code Generation & Code Optimization",
                "description": "Generate Three-Address Code (Quadruples, Triples, Indirect Triples), construct Control Flow Graphs (CFG), and perform loop optimizations.",
                "hours": 6.5,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Three-Address Code (TAC) & Basic Blocks",
                        "minutes": 40,
                        "content": blocks(
                            heading("Three-Address Code (TAC) Representation"),
                            text("Three-Address Code is an intermediate language where each statement has at most one operator on the right-hand side, forcing linearization of complex mathematical expressions into temporary variables (t1, t2, ...)."),
                            code("// Expression: x = a + b * c - d\n// Generated Three-Address Code:\nt1 = b * c\nt2 = a + t1\nt3 = t2 - d\nx = t3", "c"),
                            heading("Optimization Techniques"),
                            lst(
                                "Common Subexpression Elimination: Reusing previously computed results instead of re-evaluating.",
                                "Dead Code Elimination: Removing statements whose computed values are never referenced.",
                                "Loop Invariant Code Motion: Moving computation independent of loop variables outside the loop.",
                                "Constant Folding & Propagation: Evaluating constant expressions at compile time (e.g., 3 * 2.14 -> 6.42)."
                            )
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Evaluating 'x = 3 + 4 * 2' into 'x = 11' at compile time is an example of:",
                        "options": ["Constant Folding", "Dead Code Elimination", "Strength Reduction", "Loop Unrolling"],
                        "correct": 0,
                        "explanation": "Constant folding is the process of recognizing and evaluating constant expressions at compile time rather than computing them at runtime."
                    }
                ]
            }
        ]
    },

    # ── 4. Design & Analysis of Algorithms (DAA) ─────────────────────────────
    {
        "slug": "design-analysis-algorithms",
        "title": "Design & Analysis of Algorithms (DAA)",
        "description": "Rigorous algorithm design methodologies: Asymptotic complexity, Divide & Conquer, Greedy strategies, Dynamic Programming, Backtracking, Branch & Bound, and NP-Completeness.",
        "difficulty": "intermediate",
        "duration_weeks": 8,
        "category": "programming",
        "skills_gained": ["Master Theorem & Recurrence Relations", "Divide & Conquer (Merge/Quick Sort)", "Greedy Paradigms (Huffman, Prim, Kruskal)", "Dynamic Programming (Knapsack, LCS, Matrix Chain)", "Backtracking (N-Queens, Graph Coloring)", "P vs NP & Intractable Problems"],
        "prerequisites_text": "Data Structures in C/C++/Java/Python and discrete mathematics.",
        "modules": [
            {
                "number": 1,
                "title": "Asymptotic Analysis & Divide-and-Conquer",
                "description": "Master Big-O, Omega, Theta notations, Master Theorem for recurrence relations, and Divide-and-Conquer algorithms.",
                "hours": 6.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Asymptotic Complexity & The Master Theorem",
                        "minutes": 40,
                        "content": blocks(
                            heading("Mathematical Foundations of Algorithm Analysis"),
                            text("Asymptotic analysis measures algorithm runtime and memory efficiency as input size n approaches infinity, independent of programming language, machine architecture, or compiler optimizations."),
                            lst(
                                "O (Big-O): Asymptotic upper bound (worst-case behavior). f(n) <= c * g(n).",
                                "Ω (Big-Omega): Asymptotic lower bound (best-case performance). f(n) >= c * g(n).",
                                "Θ (Big-Theta): Asymptotic tight bound. c1 * g(n) <= f(n) <= c2 * g(n)."
                            ),
                            heading("The Master Theorem for Divide-and-Conquer Recurrences"),
                            text("For recurrences of the form T(n) = a*T(n/b) + f(n) where a >= 1, b > 1: Compare f(n) with n^(log_b a)."),
                            code("// Merge Sort Recurrence: T(n) = 2T(n/2) + O(n)\n// a = 2, b = 2, f(n) = n\n// n^(log_2 2) = n^1 = n == f(n)\n// By Master Theorem Case 2: T(n) = Theta(n log n)", "c")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the time complexity of Merge Sort in the worst, average, and best cases?",
                        "options": ["O(n) in best, O(n log n) in worst", "O(n log n) in all cases", "O(n^2) in worst case", "O(log n)"],
                        "correct": 1,
                        "explanation": "Merge Sort consistently divides the input array in half and performs linear merging at each level of recursion, resulting in O(n log n) complexity across all cases."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Greedy Algorithms & Dynamic Programming",
                "description": "Contrast greedy choice property vs optimal substructure with Fractional Knapsack, Prim's, Kruskal's, 0/1 Knapsack, LCS, and Matrix Chain Multiplication.",
                "hours": 7.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "0/1 Knapsack Problem using Dynamic Programming",
                        "minutes": 45,
                        "content": blocks(
                            heading("Why Greedy Fails for 0/1 Knapsack"),
                            text("In the Fractional Knapsack problem, items can be divided, so sorting by value-to-weight ratio yields the optimal greedy solution. However, in 0/1 Knapsack, items are indivisible, requiring Dynamic Programming with memoization or tabulation."),
                            code("// 0/1 Knapsack Dynamic Programming in C\nint knapSack(int W, int wt[], int val[], int n) {\n    int dp[n + 1][W + 1];\n    for (int i = 0; i <= n; i++) {\n        for (int w = 0; w <= W; w++) {\n            if (i == 0 || w == 0) dp[i][w] = 0;\n            else if (wt[i - 1] <= w)\n                dp[i][w] = (val[i - 1] + dp[i - 1][w - wt[i - 1]] > dp[i - 1][w])\n                           ? val[i - 1] + dp[i - 1][w - wt[i - 1]] : dp[i - 1][w];\n            else\n                dp[i][w] = dp[i - 1][w];\n        }\n    }\n    return dp[n][W];\n}", "c", "Optimal Value = 220 for Capacity 50")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the time complexity of the dynamic programming solution for the 0/1 Knapsack problem with n items and capacity W?",
                        "options": ["O(2^n)", "O(n * W) pseudo-polynomial", "O(n log n)", "O(W^2)"],
                        "correct": 1,
                        "explanation": "The 2D table size is (n+1) x (W+1) with O(1) computation per cell, giving O(n * W) time complexity, which is pseudo-polynomial in input size."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Backtracking, Branch & Bound, and NP-Completeness",
                "description": "Solve N-Queens, Graph Coloring, Hamiltonian Cycles, Traveling Salesperson with Branch and Bound, and understand P, NP, NP-Complete, and NP-Hard classes.",
                "hours": 7.0,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "The P, NP, NP-Complete and NP-Hard Classification",
                        "minutes": 45,
                        "content": blocks(
                            heading("Complexity Classes & Cook-Levin Theorem"),
                            lst(
                                "P (Polynomial Time): Decision problems solvable by a deterministic Turing machine in O(n^k) time (e.g., Shortest Path, MST, Sorting).",
                                "NP (Nondeterministic Polynomial): Decision problems whose proposed solutions can be VERIFIED in polynomial time by a deterministic Turing machine.",
                                "NP-Hard: A problem X is NP-Hard if every problem in NP can be polynomial-time reduced to X (at least as hard as the hardest problems in NP).",
                                "NP-Complete: Problems that are both in NP and NP-Hard (e.g., Boolean SAT, 3-SAT, Traveling Salesperson, Knapsack decision, Clique problem)."
                            )
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "If an algorithm can verify a solution to a problem in polynomial time, the problem is in class:",
                        "options": ["P", "NP", "NP-Hard but not NP", "EXPTIME"],
                        "correct": 1,
                        "explanation": "Class NP consists of all decision problems whose solutions can be verified in polynomial time by a deterministic algorithm."
                    }
                ]
            }
        ]
    },

    # ── 5. Formal Languages & Automata Theory (FLAT) ───────────────────────────
    {
        "slug": "automata-theory-flat",
        "title": "Formal Languages & Automata Theory (FLAT)",
        "description": "Mathematical framework of theoretical computer science: Finite Automata (DFA, NFA), Regular Expressions, Pumping Lemma, Context-Free Grammars, Pushdown Automata, Turing Machines, and Decidability.",
        "difficulty": "advanced",
        "duration_weeks": 8,
        "category": "programming",
        "skills_gained": ["Deterministic & Non-Deterministic Finite Automata", "NFA to DFA Subset Construction", "Regular Expression to Automata Conversion", "Pumping Lemma for Regular & Context-Free Languages", "Pushdown Automata (PDA) Design", "Turing Machine Architectures"],
        "prerequisites_text": "Discrete mathematics, mathematical induction, and set theory.",
        "modules": [
            {
                "number": 1,
                "title": "Finite Automata & Regular Expressions",
                "description": "Design DFAs, NFAs, epsilon-NFAs, convert NFA to DFA using powerset construction, minimize states using Myhill-Nerode, and apply the Pumping Lemma.",
                "hours": 6.5,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Deterministic vs Non-Deterministic Finite Automata",
                        "minutes": 40,
                        "content": blocks(
                            heading("Formal 5-Tuple Definition of a DFA"),
                            text("A Deterministic Finite Automaton (DFA) is defined formally as M = (Q, Σ, δ, q0, F) where: Q is a finite set of states, Σ is a finite input alphabet, δ: Q × Σ -> Q is the transition function, q0 ∈ Q is the initial state, and F ⊆ Q is the set of accepting/final states."),
                            lst(
                                "Determinism: For every state and input symbol, exactly ONE transition exists.",
                                "Non-Determinism (NFA): For a given state and input, zero, one, or multiple transitions (plus ε-transitions) may exist.",
                                "Equivalence: For every NFA with n states, an equivalent DFA exists with at most 2^n states (Subset Construction Algorithm)."
                            )
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the maximum number of states in a minimized DFA equivalent to an NFA with n states?",
                        "options": ["n", "n^2", "2^n", "n!"],
                        "correct": 2,
                        "explanation": "Through powerset / subset construction, each state in the DFA corresponds to a subset of states from the NFA, yielding at most 2^n states."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Context-Free Grammars & Pushdown Automata",
                "description": "Understand CFG productions, derivations, Chomsky Normal Form (CNF), Greibach Normal Form (GNF), and Non-deterministic Pushdown Automata (NPDA).",
                "hours": 6.5,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Pushdown Automata (PDA) & Stack Memory",
                        "minutes": 45,
                        "content": blocks(
                            heading("Why Finite Automata Cannot Recognize a^n b^n"),
                            text("Finite Automata have finite memory (states) and cannot count arbitrary occurrences of symbols. By augmenting a finite automaton with an unbounded Last-In First-Out (LIFO) Stack, we obtain a Pushdown Automaton capable of recognizing Context-Free Languages like L = {a^n b^n | n >= 1}."),
                            tip("Deterministic Pushdown Automata (DPDA) are strictly less powerful than Non-deterministic Pushdown Automata (NPDA). Programming languages are designed around DPDA subsets (e.g. LR grammars) for linear-time parsing.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which machine model accepts Context-Free Languages?",
                        "options": ["Finite State Automaton", "Pushdown Automaton", "Linear Bounded Automaton", "Pure Logic Gate Array"],
                        "correct": 1,
                        "explanation": "Pushdown Automata (PDA), equipped with a single stack memory, recognize Context-Free Languages according to the Chomsky hierarchy."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Turing Machines & Computability",
                "description": "Design standard, multi-tape, and non-deterministic Turing Machines, understand the Church-Turing Thesis, and analyze the Halting Problem.",
                "hours": 7.0,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "The Universal Turing Machine & The Halting Problem",
                        "minutes": 45,
                        "content": blocks(
                            heading("Turing Machines as the Ultimate Computational Model"),
                            text("A Turing Machine consists of an infinite tape divided into discrete cells, a read/write head, and a finite control. Alan Turing proved that any function computable by an algorithmic process can be computed by a Turing Machine (Church-Turing Thesis)."),
                            heading("Turing's Proof of the Halting Problem"),
                            text("The Halting Problem asks: Given an arbitrary computer program and an input, can an algorithm decide whether the program will finish running or run forever? Alan Turing proved by Cantor's diagonalization that NO universal algorithm can exist to solve the Halting Problem—it is strictly Undecidable.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "The Halting Problem proved by Alan Turing is an example of a problem that is:",
                        "options": ["Solvable in polynomial time", "NP-Complete", "Undecidable", "Context-Sensitive"],
                        "correct": 2,
                        "explanation": "The Halting Problem cannot be solved by any computer algorithm for all possible program-input pairs, proving the existence of undecidable mathematical problems."
                    }
                ]
            }
        ]
    },

    # ── 6. Internet of Things (IoT) & Smart Embedded Systems ──────────────────
    {
        "slug": "iot-embedded-systems",
        "title": "Internet of Things (IoT) & Smart Embedded Systems",
        "description": "Design and build connected IoT ecosystems: sensors, transducers, microcontrollers (Arduino, ESP32, Raspberry Pi), wireless protocols (MQTT, CoAP), cloud telemetry, and smart device applications.",
        "difficulty": "intermediate",
        "duration_weeks": 6,
        "category": "systems",
        "skills_gained": ["Embedded Microcontrollers (ESP32 / Arduino)", "Sensors & Actuators Calibration", "MQTT & CoAP Protocols", "Raspberry Pi GPIO Programming", "Edge Computing & Cloud Telemetry", "IoT Security Best Practices"],
        "prerequisites_text": "Basic C or Python programming and elementary electronics.",
        "modules": [
            {
                "number": 1,
                "title": "IoT Architecture, Sensors & Actuators",
                "description": "Understand physical and logical design of IoT, analog vs digital sensors, ADC conversion, and actuator control.",
                "hours": 5.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Sensors, Actuators & Signal Conditioning",
                        "minutes": 35,
                        "content": blocks(
                            heading("Building Blocks of an IoT Node"),
                            text("An IoT system bridges the physical and digital domains. Sensors convert physical phenomena (temperature, light, vibration, humidity, pressure) into electrical signals. Analog-to-Digital Converters (ADC) digitize these continuous voltages for microcontroller processing."),
                            lst(
                                "Temperature & Humidity: DHT11, DHT22, BME280 (I2C/SPI).",
                                "Motion & Distance: PIR sensors, HC-SR04 Ultrasonic.",
                                "Actuators: Relays, Servos, Stepper motors, Solenoid valves."
                            ),
                            code("// Arduino C: Reading DHT11 Temperature Sensor\n#include <DHT.h>\n#define DHTPIN 2\n#define DHTTYPE DHT11\nDHT dht(DHTPIN, DHTTYPE);\n\nvoid setup() {\n    Serial.begin(9600);\n    dht.begin();\n}\n\nvoid loop() {\n    float t = dht.readTemperature();\n    Serial.print(\"Current Temperature: \");\n    Serial.print(t);\n    Serial.println(\" *C\");\n    delay(2000);\n}", "c")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which component is required to convert a continuous analog sensor voltage into digital values readable by a microprocessor?",
                        "options": ["DAC (Digital-to-Analog Converter)", "ADC (Analog-to-Digital Converter)", "PWM Controller", "Relay Switch"],
                        "correct": 1,
                        "explanation": "An Analog-to-Digital Converter (ADC) samples continuous analog sensor voltages and converts them into discrete binary integers."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Microcontrollers & Network Protocols (MQTT / CoAP)",
                "description": "Program ESP32 / NodeMCU over Wi-Fi, publish and subscribe with MQTT, configure brokers (Mosquitto), and handle sensor payloads.",
                "hours": 5.5,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "MQTT Protocol: Publish-Subscribe Model",
                        "minutes": 40,
                        "content": blocks(
                            heading("Why HTTP Fails for Low-Power IoT"),
                            text("HTTP request-response headers have large byte overhead (hundreds of bytes) and require persistent TCP handshakes. Message Queuing Telemetry Transport (MQTT) is a lightweight binary pub/sub protocol with fixed 2-byte header overhead designed for constrained devices on high-latency networks."),
                            lst(
                                "Broker: Central server coordinating messages (e.g. Eclipse Mosquitto, HiveMQ).",
                                "Publisher: Node publishing sensor data to a topic (e.g. sensor/lab/temp).",
                                "Subscriber: Dashboard or backend service subscribed to topics.",
                                "QoS Levels: QoS 0 (At most once), QoS 1 (At least once), QoS 2 (Exactly once)."
                            )
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the minimum header size of an MQTT packet?",
                        "options": ["20 bytes", "2 bytes", "64 bytes", "128 bytes"],
                        "correct": 1,
                        "explanation": "MQTT features an ultra-compact fixed header size of just 2 bytes, making it ideal for battery-powered microcontrollers with limited bandwidth."
                    }
                ]
            }
        ]
    },

    # ── 7. Programming for Problem Solving in C (PPS) ─────────────────────────
    {
        "slug": "c-programming-pps",
        "title": "Programming for Problem Solving in C (PPS)",
        "description": "Fundamental engineering programming curriculum: variables, data types, control structures, 1D/2D arrays, pointer arithmetic, dynamic memory allocation, and file handling.",
        "difficulty": "beginner",
        "duration_weeks": 6,
        "category": "programming",
        "skills_gained": ["C Syntax & Flowchart Logic", "Decision Control & Iterations", "1D & 2D Array Manipulations", "Pointer Arithmetic & Memory Addresses", "Dynamic Memory Allocation (malloc, calloc, free)", "Structures, Unions & File I/O Streams"],
        "prerequisites_text": "None - ideal for engineering freshmen and beginners.",
        "modules": [
            {
                "number": 1,
                "title": "C Language Fundamentals & Decision Control",
                "description": "Learn syntax, data types, arithmetic/logical operators, operator precedence, if-else chains, switch statements, and loop constructs.",
                "hours": 5.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Data Types, Operators & Control Flow in C",
                        "minutes": 35,
                        "content": blocks(
                            heading("The Structure of a C Program"),
                            text("C is a compiled, statically typed procedural language designed by Dennis Ritchie at Bell Labs. Execution begins unconditionally at the main() function."),
                            code("#include <stdio.h>\n\nint main() {\n    int age;\n    printf(\"Enter your age: \");\n    scanf(\"%d\", &age);\n    \n    if (age >= 18) {\n        printf(\"Eligible to vote!\\n\");\n    } else {\n        printf(\"Eligible in %d years.\\n\", 18 - age);\n    }\n    return 0;\n}", "c")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the return type of the main() function according to modern ISO C standards?",
                        "options": ["void", "int", "char", "float"],
                        "correct": 1,
                        "explanation": "Standard C requires main() to return an int status code (0 representing successful program execution to the OS)."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Pointers, Dynamic Memory & File Operations",
                "description": "Master address-of and dereference operators, pass-by-reference, malloc/calloc memory management, and reading/writing files in C.",
                "hours": 6.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Pointers, Memory Allocation & Pointer Arithmetic",
                        "minutes": 45,
                        "content": blocks(
                            heading("What is a Pointer?"),
                            text("A pointer is a variable that stores the memory address of another variable. The & operator returns the memory address, and the * (dereference) operator accesses the value stored at that address."),
                            code("// Pointer basics in C\nint x = 42;\nint *ptr = &x;\nprintf(\"Value of x: %d\\n\", *ptr);       // 42\nprintf(\"Memory address of x: %p\\n\", ptr); // 0x7ffd98e21a44\n\n// Dynamic allocation on heap\nint *arr = (int *)malloc(5 * sizeof(int));\nif (arr == NULL) { printf(\"Memory allocation failed\"); return 1; }\nfor (int i = 0; i < 5; i++) arr[i] = (i + 1) * 10;\nfree(arr); // Always free heap memory to prevent memory leaks!", "c")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which C function frees dynamically allocated memory on the heap back to the operating system?",
                        "options": ["delete()", "free()", "dealloc()", "release()"],
                        "correct": 1,
                        "explanation": "In standard C, memory allocated with malloc, calloc, or realloc must be freed using free(ptr) to prevent memory leaks."
                    }
                ]
            }
        ]
    },

    # ── 8. Computer Organization & Architecture (COA) ─────────────────────────
    {
        "slug": "computer-organization-architecture",
        "title": "Computer Organization & Architecture (COA)",
        "description": "Hardware architecture of modern computers: Instruction Set Architecture (ISA), ALU design, Booth's multiplication, microprogrammed control, instruction pipelining, and cache hierarchy.",
        "difficulty": "intermediate",
        "duration_weeks": 8,
        "category": "systems",
        "skills_gained": ["Von Neumann & Harvard Architectures", "Instruction Formats & Addressing Modes", "Arithmetic Logic Unit & Booths Algorithm", "Pipelining & Hazard Resolution", "Cache Memory Mapping (Direct, Set-Associative)", "Interrupts & Direct Memory Access (DMA)"],
        "prerequisites_text": "Digital logic, boolean algebra, and binary arithmetic.",
        "modules": [
            {
                "number": 1,
                "title": "Instruction Sets, ALU Design & Computer Arithmetic",
                "description": "Explore Register Transfer Language (RTL), instruction cycles, addressing modes, and Booth's Algorithm for signed binary multiplication.",
                "hours": 6.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Instruction Cycle & Addressing Modes",
                        "minutes": 40,
                        "content": blocks(
                            heading("The Classic Von Neumann Architecture"),
                            text("In the Von Neumann computer architecture, both instructions (programs) and data share the same physical memory and bus system. The CPU continually executes the Instruction Cycle: Fetch, Decode, Execute, and Writeback."),
                            lst(
                                "Immediate Addressing: Operand value is encoded directly in the instruction (e.g., ADD R1, #5).",
                                "Direct Addressing: Address field contains the effective memory address (e.g., LOAD R1, 1000).",
                                "Register Indirect: Register contains the address of the operand (e.g., LOAD R1, (R2)).",
                                "Indexed / Base-Register: Effective Address = Base Register + Displacement."
                            )
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which addressing mode encodes the actual operand value directly inside the instruction word?",
                        "options": ["Direct Addressing", "Immediate Addressing", "Indirect Addressing", "Relative Addressing"],
                        "correct": 1,
                        "explanation": "Immediate addressing mode embeds the literal constant value directly within the instruction binary itself."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Pipelining & Cache Memory Hierarchy",
                "description": "Understand 5-stage RISC instruction pipelines, structural/data/control hazards, cache hit ratios, and direct vs set-associative mapping.",
                "hours": 6.5,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Instruction Pipelining & Pipeline Hazards",
                        "minutes": 45,
                        "content": blocks(
                            heading("5-Stage RISC Pipelining (IF, ID, EX, MEM, WB)"),
                            text("Pipelining is an implementation technique where multiple instructions are overlapped in execution. Ideal speedup equals the number of pipeline stages k, but hazards introduce stalls/bubbles."),
                            lst(
                                "Structural Hazards: Hardware resource conflict (e.g. single memory port accessed by instruction fetch and data read concurrently).",
                                "Data Hazards (RAW / WAR / WAW): An instruction depends on the result of an earlier uncompleted instruction. Solved by Operand Forwarding and compiler scheduling.",
                                "Control Hazards: Caused by conditional branches. Solved by Branch Prediction and delay slots."
                            )
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which hardware optimization allows the result of an ALU operation to be fed directly into the next instruction without waiting for writeback to the register file?",
                        "options": ["Branch Prediction", "Operand Forwarding / Bypassing", "Dynamic Paging", "Cache Invalidation"],
                        "correct": 1,
                        "explanation": "Operand forwarding (or bypassing) routes the output of the EX stage directly to the input of the next instruction's ALU stage, eliminating RAW hazard stalls."
                    }
                ]
            }
        ]
    }
]

def run_seed():
    if not os.path.exists(DB_PATH):
        print(f"Error: Database not found at {DB_PATH}")
        sys.exit(1)

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    # Get existing slugs
    cursor.execute("SELECT slug FROM courses")
    existing_slugs = set(row[0] for row in cursor.fetchall())

    added_count = 0
    skipped_count = 0

    print(f"Connecting to database at {DB_PATH}...")
    print(f"Found {len(existing_slugs)} existing courses.")

    for c in CCBP_COURSES:
        if c["slug"] in existing_slugs:
            print(f"  [i] Skipping '{c['title']}' ({c['slug']}) — already exists.")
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

        print(f"  [+] Added: {c['title']} ({c['slug']}) - {len(c['modules'])} modules, {total_lessons} lessons")
        added_count += 1
        existing_slugs.add(c["slug"])

    conn.commit()
    conn.close()
    print(f"\nSeed completed successfully: Added {added_count} new courses from cselnr223.ccbp.tech, Skipped {skipped_count}.")

if __name__ == "__main__":
    run_seed()
