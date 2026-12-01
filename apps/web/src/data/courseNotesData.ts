export interface NoteInterviewQuestion {
  question: string;
  answer: string;
}

export interface NoteCodeSnippet {
  language: string;
  code: string;
  explanation?: string;
}

export interface CourseNoteTopic {
  id: string;
  title: string;
  chapter: string;
  summary: string;
  readTimeMinutes: number;
  conceptExplanation: string;
  codeSnippet?: NoteCodeSnippet;
  keyTakeaways: string[];
  interviewQuestions: NoteInterviewQuestion[];
  practicalExercise?: string;
}

export interface CourseNotesResource {
  courseSlug: string;
  courseTitle: string;
  departmentCode?: string;
  driveFolderUrl?: string;
  driveFolderName?: string;
  curriculumSource?: string;
  topics: CourseNoteTopic[];
}

export const COURSE_NOTES_REGISTRY: Record<string, CourseNotesResource> = {
  // ──────────────────────────────────────────────────────────────────────────
  // 1. Operating Systems & System Architecture
  // ──────────────────────────────────────────────────────────────────────────
  'operating-systems': {
    courseSlug: 'operating-systems',
    courseTitle: 'Operating Systems & System Architecture',
    departmentCode: 'CSE / IT',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1bUhmQUZdgItKXcLjldk2IUcdBxzVjC9v',
    driveFolderName: 'OS B.Tech R22 Lecture Notes & Question Bank (Google Drive)',
    curriculumSource: 'JNTUH R22 CSE / cselnr223.ccbp.tech',
    topics: [
      {
        id: 'os-intro-structure',
        chapter: 'Unit 1: Introduction & System Structures',
        title: 'Operating System Services, System Calls & Architecture',
        summary: 'Understand what an OS is, the dual-mode operation (User vs Kernel Mode), monolithic vs microkernel architecture, and how system calls bridge software and hardware.',
        readTimeMinutes: 8,
        conceptExplanation: `An Operating System (OS) is system software that manages computer hardware, software resources, and provides common services for computer programs.
        
### Dual-Mode Operation
To protect the operating system from errant users and errant users from one another, hardware provides at least two execution modes:
- **User Mode (Bit 1):** Unprivileged instructions execute. User programs cannot directly access hardware, memory spaces of other processes, or sensitive I/O ports.
- **Kernel / Supervisor Mode (Bit 0):** Privileged instructions can execute. The operating system kernel has unrestricted hardware access.

### System Calls & Traps
A **System Call** is the programmatic mechanism by which an application requests a service from the kernel. When an application executes a system call (e.g. \`fork()\`, \`read()\`, \`write()\`), a software interrupt or **Trap** switches the CPU from User Mode to Kernel Mode.`,
        codeSnippet: {
          language: 'c',
          code: `// Example: Linux fork() & wait() system calls
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

int main() {
    pid_t pid = fork(); // Creates child process

    if (pid < 0) {
        perror("Fork failed");
        return 1;
    } else if (pid == 0) {
        // Child Process
        printf("[Child] PID: %d, Parent PID: %d\\n", getpid(), getppid());
    } else {
        // Parent Process
        wait(NULL); // Wait for child to finish
        printf("[Parent] Child %d has terminated.\\n", pid);
    }
    return 0;
}`,
          explanation: 'fork() clones the calling process. It returns 0 in the child process and the child PID in the parent process.'
        },
        keyTakeaways: [
          'Dual-mode operation prevents rogue programs from corrupting physical memory and hardware.',
          'System calls invoke software interrupts (traps) that trigger a mode switch to Kernel Mode.',
          'Monolithic kernels (e.g., Linux) run all OS services in kernel space for high performance.',
          'Microkernels (e.g., Minix, QNX) run only minimal services in kernel space, keeping drivers in user space.'
        ],
        interviewQuestions: [
          {
            question: 'What is the fundamental difference between a Process and a Thread?',
            answer: 'A Process is an executing program instance with its own isolated virtual address space, file descriptors, and memory. A Thread is a lightweight unit of CPU execution inside a process; threads within the same process share code, data, and heap, but each has its own program counter, registers, and stack.'
          },
          {
            question: 'What happens during a Context Switch?',
            answer: 'A Context Switch stores the CPU state (registers, program counter, stack pointer, page table registers) of the currently running process in its Process Control Block (PCB) and loads the saved context of another ready process to resume execution.'
          }
        ],
        practicalExercise: 'Compile and run the C fork() program on Linux or WSL. Check process states using `ps -ef` and `pstree`.'
      },
      {
        id: 'os-cpu-scheduling',
        chapter: 'Unit 2: Process Scheduling & Synchronization',
        title: 'CPU Scheduling Algorithms & Deadlock Avoidance',
        summary: 'Explore FCFS, SJF, Priority, and Round Robin scheduling, followed by critical section race conditions and Coffman conditions for deadlocks.',
        readTimeMinutes: 10,
        conceptExplanation: `CPU Scheduling decides which ready process is allocated the CPU core when the running process halts or waits for I/O.

### The 4 Coffman Conditions for Deadlock
A deadlock occurs if and only if all four conditions hold simultaneously:
1. **Mutual Exclusion:** At least one resource must be held in a non-shareable mode.
2. **Hold and Wait:** A process must currently hold at least one resource and request additional resources held by others.
3. **No Preemption:** Resources cannot be forcibly confiscated; they can only be released voluntarily.
4. **Circular Wait:** A closed cycle exists: P0 waits for P1, P1 waits for P2, ..., Pn waits for P0.`,
        codeSnippet: {
          language: 'python',
          code: `# Banker's Algorithm Safety State Check
def is_safe_state(available, max_matrix, allocation):
    n = len(allocation)    # Number of processes
    m = len(available)     # Number of resource types
    need = [[max_matrix[i][j] - allocation[i][j] for j in range(m)] for i in range(n)]
    
    work = list(available)
    finish = [False] * n
    safe_sequence = []
    
    while len(safe_sequence) < n:
        found = False
        for i in range(n):
            if not finish[i] and all(need[i][j] <= work[j] for j in range(m)):
                for j in range(m):
                    work[j] += allocation[i][j]
                finish[i] = True
                safe_sequence.append(f"P{i}")
                found = True
                break
        if not found:
            return False, []
    return True, safe_sequence`,
          explanation: 'The Bankers Algorithm guarantees deadlock avoidance by verifying that granting a resource request leaves the system in a safe sequence state.'
        },
        keyTakeaways: [
          'Round Robin (RR) with a well-chosen time quantum prevents starvation in interactive systems.',
          'Deadlocks can be prevented by breaking any one of the 4 Coffman conditions (e.g. ordering resource acquisition to prevent circular wait).',
          'Semaphores and Mutexes enforce mutual exclusion around shared critical sections.'
        ],
        interviewQuestions: [
          {
            question: 'What is the difference between a Mutex and a Counting Semaphore?',
            answer: 'A Mutex is a locking mechanism (ownership flag) with binary state (locked/unlocked) owned by the thread that locked it. A Semaphore is a signaling mechanism with an integer counter (can allow N concurrent accesses) and any thread can signal (V operation).'
          },
          {
            question: 'What is Priority Inversion and how is it resolved?',
            answer: 'Priority Inversion occurs when a high-priority process is blocked waiting for a resource held by a low-priority process, which is preempted by a medium-priority process. It is resolved using Priority Inheritance: temporarily elevating the low-priority process to the high priority until it releases the resource.'
          }
        ],
        practicalExercise: 'Trace a set of 4 processes with arrival times [0, 1, 2, 4] and burst times [5, 3, 8, 2] under Round Robin (q=2) and calculate Average Turnaround Time.'
      },
      {
        id: 'os-memory-virtual',
        chapter: 'Unit 3: Memory Management & Virtual Memory',
        title: 'Paging, TLB, Virtual Memory & Page Replacement',
        summary: 'Deep dive into virtual addressing, MMU address translation, Translation Lookaside Buffers (TLB), Page Fault handling, and LRU replacement.',
        readTimeMinutes: 9,
        conceptExplanation: `Virtual memory separates the logical memory perceived by a program from physical RAM.

### Hardware Address Translation
Every virtual address generated by the CPU consists of:
- **Page Number ($p$):** Used as an index into the process page table.
- **Offset ($d$):** Location within the page.

Physical Address = $(\\text{Frame Number} \\times \\text{Page Size}) + \\text{Offset}$.
To accelerate translation, the **TLB (Translation Lookaside Buffer)** acts as a fast associative cache on the CPU chip.`,
        codeSnippet: {
          language: 'python',
          code: `# LRU (Least Recently Used) Page Replacement Algorithm
from collections import OrderedDict

class LRUPageCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache = OrderedDict()
        self.page_faults = 0

    def access_page(self, page_id: int):
        if page_id in self.cache:
            self.cache.move_to_end(page_id) # Mark as recently used
            return "HIT"
        else:
            self.page_faults += 1
            if len(self.cache) >= self.capacity:
                self.cache.popitem(last=False) # Evict least recently used
            self.cache[page_id] = True
            return "PAGE_FAULT"`,
          explanation: 'LRU tracks usage recency. When cache capacity is exceeded, the page untouched for the longest time is evicted.'
        },
        keyTakeaways: [
          'Paging eliminates external fragmentation by allocating fixed-size physical frames.',
          'Thrashing occurs when the system spends more time swapping pages in/out than executing code.',
          'Beladys Anomaly states that for FIFO page replacement, increasing frames can sometimes increase page faults.'
        ],
        interviewQuestions: [
          {
            question: 'What is a Page Fault and what exact steps does the OS take when it happens?',
            answer: 'A Page Fault occurs when an accessed virtual page is not currently in physical RAM (valid-invalid bit is 0). Steps: 1) Hardware trap to OS kernel. 2) Check if address is valid; if invalid, terminate. 3) Find a free physical frame (or evict via page replacement). 4) Issue disk I/O to swap in page. 5) Update page table & valid bit. 6) Restart trapped instruction.'
          }
        ],
        practicalExercise: 'Simulate LRU and FIFO on reference string: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3 with 3 frames and compare the number of page faults.'
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 2. Computer Networks & Internet Protocols
  // ──────────────────────────────────────────────────────────────────────────
  'computer-networks': {
    courseSlug: 'computer-networks',
    courseTitle: 'Computer Networks & Internet Protocols',
    departmentCode: 'CSE / IT',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1YP1SAL7zZjcdeC0JxTkmJUptgyAQ2ZGT',
    driveFolderName: 'CN B.Tech R22 Lecture Notes & Gate Questions (Google Drive)',
    curriculumSource: 'JNTUH R22 CSE / cselnr223.ccbp.tech',
    topics: [
      {
        id: 'cn-layering-models',
        chapter: 'Unit 1: Network Architectures & Physical/Data Link Layers',
        title: 'OSI 7-Layer Model vs TCP/IP Suite & Framing',
        summary: 'Understand packet encapsulation, MAC addressing, framing methods, CRC error checking, and CSMA/CD collision detection.',
        readTimeMinutes: 8,
        conceptExplanation: `Data travels across networks via layered protocol models. Each layer encapsulates headers from the layer above.

### OSI 7 Layers vs TCP/IP 4 Layers
1. **Application Layer:** HTTP, HTTPS, DNS, SSH, SMTP (Interacts with user software).
2. **Transport Layer:** TCP, UDP (End-to-end reliability, port multiplexing).
3. **Network / Internet Layer:** IP, ICMP, OSPF, BGP (Logical IP routing & packet forwarding).
4. **Data Link Layer / Network Access:** Ethernet 802.3, Wi-Fi 802.11 (Frames, MAC addressing, switch bridging).`,
        codeSnippet: {
          language: 'python',
          code: `# Socket Programming in Python: TCP Echo Client
import socket

def send_network_ping(host='127.0.0.1', port=8001):
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as client:
        client.connect((host, port))
        client.sendall(b"GET /health HTTP/1.1\\r\\nHost: 127.0.0.1\\r\\n\\r\\n")
        response = client.recv(4096)
        print("Server Response:", response.decode('utf-8'))

if __name__ == '__main__':
    send_network_ping()`,
          explanation: 'Demonstrates raw TCP socket connection and HTTP request transmission over IPv4.'
        },
        keyTakeaways: [
          'Routers operate at Layer 3 (Network); Switches operate at Layer 2 (Data Link); Hubs operate at Layer 1 (Physical).',
          'CRC (Cyclic Redundancy Check) detects bit transmission errors using polynomial division.',
          'CSMA/CD is used by legacy half-duplex Ethernet; modern switched networks use full-duplex transmission.'
        ],
        interviewQuestions: [
          {
            question: 'What is the three-way handshake in TCP connection establishment?',
            answer: '1. Client sends SYN (Sequence = x). 2. Server responds with SYN-ACK (Sequence = y, Acknowledgment = x + 1). 3. Client replies with ACK (Sequence = x + 1, Acknowledgment = y + 1). Once complete, data transfer begins.'
          },
          {
            question: 'Why does DNS use UDP instead of TCP for standard queries?',
            answer: 'DNS queries are typically small and single-request/single-response. UDP avoids the latency overhead of the 3-way handshake and connection teardown. If a UDP query is dropped, the client application simply retransmits.'
          }
        ],
        practicalExercise: 'Use Wireshark or `tcpdump` to capture a live DNS lookup (`nslookup google.com`) and observe the UDP query and answer packets.'
      },
      {
        id: 'cn-ip-addressing-routing',
        chapter: 'Unit 2: Network Layer & IP Routing',
        title: 'IPv4 Subnetting, CIDR, NAT & Distance Vector vs Link State',
        summary: 'Master IPv4 subnet calculations, Classless Inter-Domain Routing (CIDR), Network Address Translation (NAT), and Dijkstra-based OSPF routing.',
        readTimeMinutes: 10,
        conceptExplanation: `Subnetting splits large IP blocks into smaller subnetworks to conserve IP space and minimize broadcast domains.

### Subnetting Formula
- **Number of Subnets:** $2^s$ (where $s$ = borrowed subnet bits).
- **Usable Hosts per Subnet:** $2^h - 2$ (where $h$ = remaining host bits; subtract 2 for Network ID and Broadcast Address).

### CIDR Notation Example
A \`192.168.1.0/26\` block:
- Subnet mask: \`255.255.255.192\` (26 ones, 6 zeroes).
- Total IPs = $2^6 = 64$.
- Usable hosts = $64 - 2 = 62$ hosts per subnet.`,
        keyTakeaways: [
          'CIDR replaced rigid Class A/B/C addressing with arbitrary prefix lengths (/24, /28, etc.).',
          'NAT allows thousands of internal private IP devices (192.168.x.x, 10.x.x.x) to share a single public IPv4 address.',
          'OSPF uses Dijkstras algorithm to compute the shortest path tree across autonomous systems.'
        ],
        interviewQuestions: [
          {
            question: 'What happens when you type https://www.google.com in your browser and press Enter?',
            answer: '1) Browser checks DNS cache (local, OS, router, ISP resolver) to resolve IP. 2) ARP resolves the default gateway router MAC address. 3) TCP 3-way handshake initializes connection. 4) TLS handshake negotiates encryption keys and certificates. 5) Browser sends HTTP GET request. 6) Server responds with HTTP status 200 and HTML payload. 7) Browser parses DOM and fetches CSS/JS/images.'
          }
        ],
        practicalExercise: 'Calculate the valid host range and broadcast address for `172.16.10.0/28`. (Answer: Range .1 to .14, Broadcast .15).'
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 3. Compiler Design & Language Translators
  // ──────────────────────────────────────────────────────────────────────────
  'compiler-design': {
    courseSlug: 'compiler-design',
    courseTitle: 'Compiler Design & Language Translators',
    departmentCode: 'CSE',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1Mlbzz1UNUO5FS8bfL55OxpxykXB6RfHx',
    driveFolderName: 'Compiler Design R22 Handwritten Notes & Lab Codes (Google Drive)',
    curriculumSource: 'JNTUH R22 CSE / cselnr223.ccbp.tech',
    topics: [
      {
        id: 'cd-phases-lexical',
        chapter: 'Unit 1: Phases of Compiler & Lexical Analysis',
        title: 'Compiler Pipeline, Regular Expressions & Lex / Flex',
        summary: 'Explore the 6 classical phases of a compiler: Lexical Analysis, Syntax Analysis, Semantic Analysis, Intermediate Code Generation, Code Optimization, and Target Code Generation.',
        readTimeMinutes: 9,
        conceptExplanation: `A compiler translates source code written in a high-level language into machine code or bytecode without altering program semantics.

### The 6 Compiler Phases
1. **Lexical Analysis (Scanner):** Reads raw character stream and groups them into meaningful **tokens** (keywords, identifiers, literals, operators), discarding whitespace and comments.
2. **Syntax Analysis (Parser):** Verifies tokens against Context-Free Grammar (CFG) rules and constructs a **Parse Tree** or Abstract Syntax Tree (AST).
3. **Semantic Analysis:** Performs type checking, scope validation, and checks semantic validity.
4. **Intermediate Code Generator (ICG):** Emits machine-independent Three-Address Code (TAC) or Quadruples.
5. **Code Optimizer:** Eliminates dead code, common subexpressions, and unrolls loops to boost speed.
6. **Target Code Generator:** Emits machine-specific assembly or object code, assigning physical registers.`,
        codeSnippet: {
          language: 'python',
          code: `# Simple Tokenizer (Lexer) in Python
import re

TOKEN_TYPES = [
    ('NUMBER',   r'\\d+(\\.\\d+)?'),
    ('ASSIGN',   r'='),
    ('OP',       r'[+\\-*/]'),
    ('ID',       r'[a-zA-Z_][a-zA-Z0-9_]*'),
    ('WS',       r'\\s+'),
]

def tokenize(source_code):
    pos = 0
    tokens = []
    while pos < len(source_code):
        match = None
        for token_type, regex in TOKEN_TYPES:
            pattern = re.compile(regex)
            match = pattern.match(source_code, pos)
            if match:
                text = match.group(0)
                if token_type != 'WS': # Skip whitespace
                    tokens.append((token_type, text))
                pos = match.end()
                break
        if not match:
            raise SyntaxError(f"Unexpected character at pos {pos}: {source_code[pos]}")
    return tokens

print(tokenize("total = count * 42"))`,
          explanation: 'Regex-based scanner matches tokens sequentially, categorizing strings into token types.'
        },
        keyTakeaways: [
          'Lexical analyzers use Deterministic Finite Automata (DFA) to recognize tokens efficiently in O(N) time.',
          'Symbol Tables store metadata about identifiers (name, type, scope, memory offset) throughout all compiler phases.',
          'Intermediate representation (IR) decouples the compiler front-end (source language) from the back-end (CPU architecture).'
        ],
        interviewQuestions: [
          {
            question: 'What is the difference between a Compiler and an Interpreter?',
            answer: 'A Compiler translates the entire source program into machine code before execution, creating a standalone binary that runs quickly. An Interpreter reads and executes source code line-by-line at runtime, which simplifies debugging but incurs execution overhead.'
          },
          {
            question: 'What is an Abstract Syntax Tree (AST) vs a Concrete Parse Tree?',
            answer: 'A Concrete Parse Tree contains all syntactic elements from the formal grammar (including punctuation, parentheses, and semicolons). An AST abstracts away redundant syntax and retains only essential semantic nodes (operators, operands, control statements).'
          }
        ],
        practicalExercise: 'Write a small lexer pattern to recognize floating-point numbers in scientific notation (e.g., `1.25e-3`).'
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 4. Design & Analysis of Algorithms (DAA)
  // ──────────────────────────────────────────────────────────────────────────
  'design-analysis-algorithms': {
    courseSlug: 'design-analysis-algorithms',
    courseTitle: 'Design & Analysis of Algorithms (DAA)',
    departmentCode: 'CSE / IT',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1ljY1MgcWGVLCZ9hRHNaPffYa0JAuCD8y',
    driveFolderName: 'DAA R22 Units 1-5 Lecture Notes & Proofs (Google Drive)',
    curriculumSource: 'JNTUH R22 CSE / cselnr223.ccbp.tech',
    topics: [
      {
        id: 'daa-asymptotic-divide-conquer',
        chapter: 'Unit 1: Asymptotics & Divide and Conquer',
        title: 'Big-O, Master Theorem, Merge Sort & Quick Sort',
        summary: 'Understand time and space complexity analysis, recurrences, Masters Theorem, and optimal sorting algorithms.',
        readTimeMinutes: 10,
        conceptExplanation: `Algorithm analysis mathematically quantifies execution time and memory requirements as input size $n$ approaches infinity.

### Master Theorem for Recurrences
For recurrences of the form $T(n) = a T(n/b) + O(n^d)$ where $a \\ge 1, b > 1$:
1. If $d < \\log_b a$, then $T(n) = O(n^{\\log_b a})$.
2. If $d = \\log_b a$, then $T(n) = O(n^d \\log n)$.
3. If $d > \\log_b a$, then $T(n) = O(n^d)$.`,
        codeSnippet: {
          language: 'python',
          code: `# Merge Sort: O(n log n) Divide-and-Conquer
def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    
    # Merge sorted halves
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged`,
          explanation: 'Merge sort divides array into halves until base case, then merges sorted arrays in O(N) time.'
        },
        keyTakeaways: [
          'Merge Sort guarantees O(n log n) worst-case time, making it ideal when stability is required.',
          'Quick Sort runs in O(n log n) average time with in-place O(log n) stack memory, but degrades to O(n²) if poorly partitioned.',
          'Space-time tradeoffs are fundamental: memoization trades memory for exponential speedups.'
        ],
        interviewQuestions: [
          {
            question: 'Why is Quick Sort preferred over Merge Sort for sorting arrays in practice?',
            answer: 'Quick Sort is an in-place algorithm that requires only O(log n) auxiliary stack space, exhibits excellent CPU cache locality, and has lower constant factors. Merge Sort requires O(n) auxiliary allocation for arrays.'
          }
        ],
        practicalExercise: 'Solve recurrence $T(n) = 2T(n/2) + n$ using Master Theorem. (Answer: Case 2, $T(n) = O(n \\log n)$).'
      },
      {
        id: 'daa-dynamic-programming-graphs',
        chapter: 'Unit 2: Dynamic Programming & Greedy Algorithms',
        title: '0/1 Knapsack, LCS, Dijkstras & Bellman-Ford',
        summary: 'Master overlapping subproblems, optimal substructure, memoization tables, and shortest path graph algorithms.',
        readTimeMinutes: 11,
        conceptExplanation: `Dynamic Programming (DP) solves problems by breaking them into overlapping subproblems and caching results to prevent redundant computation.

### Greedy vs Dynamic Programming
- **Greedy:** Makes the locally optimal choice at each step without reconsidering past decisions (e.g., Fractional Knapsack, Kruskals, Prims).
- **Dynamic Programming:** Explores all possibilities through recurrence relations while storing intermediate answers (e.g., 0/1 Knapsack, Floyd-Warshall).`,
        codeSnippet: {
          language: 'python',
          code: `# 0/1 Knapsack Problem with DP Table
def knapsack(weights, values, capacity):
    n = len(values)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]
    
    for i in range(1, n + 1):
        for w in range(1, capacity + 1):
            if weights[i - 1] <= w:
                dp[i][w] = max(values[i - 1] + dp[i - 1][w - weights[i - 1]], dp[i - 1][w])
            else:
                dp[i][w] = dp[i - 1][w]
                
    return dp[n][capacity]`,
          explanation: 'DP table tracks maximum value achievable with i items and weight capacity w.'
        },
        keyTakeaways: [
          'Dijkstras algorithm finds single-source shortest paths on non-negative weighted graphs in O((V + E) log V).',
          'Bellman-Ford handles negative edge weights and detects negative weight cycles in O(V * E).',
          'P is the set of decision problems solvable in polynomial time; NP is the set verifiable in polynomial time.'
        ],
        interviewQuestions: [
          {
            question: 'What is the difference between NP, NP-Complete, and NP-Hard?',
            answer: 'NP: Problems verifiable in polynomial time. NP-Hard: At least as hard as any problem in NP (any NP problem can be reduced to it in polynomial time). NP-Complete: Problems that are both in NP and NP-Hard (e.g., Traveling Salesperson decision problem, SAT).'
          }
        ],
        practicalExercise: 'Implement Dijkstras algorithm using Python `heapq` and test on a 5-node weighted directed graph.'
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 5. Formal Languages & Automata Theory (FLAT)
  // ──────────────────────────────────────────────────────────────────────────
  'automata-theory-flat': {
    courseSlug: 'automata-theory-flat',
    courseTitle: 'Formal Languages & Automata Theory (FLAT)',
    departmentCode: 'CSE',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1-q9IOoAkQR2V70BVG2aUa-iKQGDlIBN_',
    driveFolderName: 'FLAT R22 Automata & Turing Machine Notes (Google Drive)',
    curriculumSource: 'JNTUH R22 CSE / cselnr223.ccbp.tech',
    topics: [
      {
        id: 'flat-dfa-nfa-reg',
        chapter: 'Unit 1: Finite Automata & Regular Expressions',
        title: 'DFA, NFA, Subset Construction & Pumping Lemma',
        summary: 'Explore deterministic and non-deterministic finite automata, conversion algorithms, regular expressions, and proving non-regularity with Pumping Lemma.',
        readTimeMinutes: 10,
        conceptExplanation: `A Finite Automaton is a mathematical model of a system with discrete inputs and states.

### Formal Definition of DFA
A Deterministic Finite Automaton (DFA) is a 5-tuple: $M = (Q, \\Sigma, \\delta, q_0, F)$
- $Q$: Finite set of states.
- $\\Sigma$: Alphabet of input symbols.
- $\\delta$: Transition function $\\delta: Q \\times \\Sigma \\to Q$.
- $q_0 \\in Q$: Initial starting state.
- $F \\subseteq Q$: Set of accept/final states.

### Chomsky Hierarchy of Languages
- **Type 3 (Regular):** Recognized by Finite Automata (DFA/NFA).
- **Type 2 (Context-Free):** Recognized by Pushdown Automata (PDA).
- **Type 1 (Context-Sensitive):** Recognized by Linear Bounded Automata (LBA).
- **Type 0 (Unrestricted / Recursively Enumerable):** Recognized by Turing Machines.`,
        keyTakeaways: [
          'Every NFA has an equivalent DFA, constructible via the subset construction algorithm.',
          'Pumping Lemma for regular languages is used to prove that a language is NOT regular by contradiction.',
          'Regular expressions have the same expressive power as DFAs and NFAs (Kleenes Theorem).'
        ],
        interviewQuestions: [
          {
            question: 'Can a Finite Automaton recognize palindromes of arbitrary length?',
            answer: 'No. Palindromes {w w^R} require unbounded memory to remember arbitrarily long prefixes, whereas a Finite Automaton has finite memory (states). Palindromes require a Context-Free Grammar or Pushdown Automaton (PDA).'
          },
          {
            question: 'What is the Halting Problem and why is it undecidable?',
            answer: 'The Halting Problem asks whether a program P will halt on input I. Alan Turing proved via diagonalization and self-referential contradiction that no general algorithm can decide this for all possible program-input pairs.'
          }
        ],
        practicalExercise: 'Design a DFA that accepts all binary strings ending with `01`.'
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 6. Internet of Things (IoT) & Embedded Systems
  // ──────────────────────────────────────────────────────────────────────────
  'iot-embedded-systems': {
    courseSlug: 'iot-embedded-systems',
    courseTitle: 'Internet of Things (IoT) & Smart Embedded Systems',
    departmentCode: 'CSE / ECE',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1TfETCJGWxza9kjmWX4fFNO__-CPYWE_-',
    driveFolderName: 'IoT & Embedded Systems Notes & Arduino/Raspberry Pi Guides (Google Drive)',
    curriculumSource: 'JNTUH R22 CSE / cselnr223.ccbp.tech',
    topics: [
      {
        id: 'iot-architecture-protocols',
        chapter: 'Unit 1: IoT Architecture & Sensors',
        title: 'Microcontrollers, MQTT, CoAP & Cloud IoT Gateways',
        summary: 'Understand IoT 4-layer architecture, microcontrollers (ESP32, Arduino, Raspberry Pi), sensor interfacing, and lightweight pub/sub protocols like MQTT.',
        readTimeMinutes: 8,
        conceptExplanation: `The Internet of Things (IoT) connects physical sensors and actuators to cloud computing platforms over IP networks.

### MQTT (Message Queuing Telemetry Transport)
MQTT is an ultra-lightweight publish/subscribe messaging protocol designed for constrained remote devices with low bandwidth and high latency:
- **Broker:** Central server managing topics and message distribution.
- **Publisher:** Sensor node sending telemetry data to a topic (e.g., \`factory/sensor/temperature\`).
- **Subscriber:** Dashboard or cloud service receiving real-time telemetry updates.`,
        codeSnippet: {
          language: 'python',
          code: `# Publishing Temperature Sensor Data over MQTT
import paho.mqtt.client as mqtt
import json
import time

BROKER = "broker.hivemq.com"
TOPIC = "student-roadmap/iot/telemetry"

client = mqtt.Client()
client.connect(BROKER, 1883, 60)

payload = {
    "sensor_id": "DHT22-01",
    "temperature_c": 26.5,
    "humidity_pct": 58.2,
    "timestamp": time.time()
}

client.publish(TOPIC, json.dumps(payload), qos=1)
print(f"Published telemetry to {TOPIC}")
client.disconnect()`,
          explanation: 'Connects to an MQTT broker and publishes structured JSON telemetry using QoS level 1.'
        },
        keyTakeaways: [
          'MQTT uses a lightweight binary header (2 bytes) compared to verbose HTTP text headers.',
          'QoS (Quality of Service) levels: 0 (At most once), 1 (At least once), 2 (Exactly once).',
          'Edge Computing processes sensor data near the device to lower latency and conserve network bandwidth.'
        ],
        interviewQuestions: [
          {
            question: 'Why is HTTP generally unsuited for constrained battery-powered IoT nodes?',
            answer: 'HTTP is a request-response protocol requiring continuous TCP handshakes, large header overhead (hundreds of bytes per request), and client polling, which drains battery and saturates constrained network links.'
          }
        ],
        practicalExercise: 'Set up an ESP32 or simulated sensor in Python to stream telemetry to a public test MQTT broker and inspect with MQTT Explorer.'
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 7. Programming for Problem Solving in C (PPS)
  // ──────────────────────────────────────────────────────────────────────────
  'c-programming-pps': {
    courseSlug: 'c-programming-pps',
    courseTitle: 'Programming for Problem Solving in C (PPS)',
    departmentCode: 'CSE / General Engineering',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1MSTFxfF1nUJ3V38BEma61qkuWqEulPaY',
    driveFolderName: 'PPS C Programming Year 1 Notes & Question Bank (Google Drive)',
    curriculumSource: 'JNTUH R22 CSE / cselnr223.ccbp.tech',
    topics: [
      {
        id: 'pps-pointers-memory',
        chapter: 'Core Modules: Memory & Pointers',
        title: 'Pointers, Dynamic Memory Allocation (DMA) & Structs',
        summary: 'Master raw memory addresses, pointer arithmetic, malloc/calloc/free, pointer-to-pointer, and structured data types.',
        readTimeMinutes: 9,
        conceptExplanation: `In C, a pointer is a variable that stores the memory address of another variable.

### Dynamic Memory Allocation (stdlib.h)
- \`malloc(size)\`: Allocates uninitialized memory on the heap.
- \`calloc(n, size)\`: Allocates memory and zeroes out all bytes.
- \`realloc(ptr, new_size)\`: Resizes an existing heap allocation.
- \`free(ptr)\`: Returns memory to the operating system heap (prevents memory leaks).`,
        codeSnippet: {
          language: 'c',
          code: `#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int id;
    char name[50];
    float gpa;
} Student;

int main() {
    int n = 3;
    Student *students = (Student *)malloc(n * sizeof(Student));
    if (!students) {
        printf("Memory allocation failed!\\n");
        return 1;
    }

    students[0].id = 101;
    students[0].gpa = 3.95;
    snprintf(students[0].name, sizeof(students[0].name), "Alice Smith");

    printf("Student: %s | ID: %d | GPA: %.2f\\n", students[0].name, students[0].id, students[0].gpa);

    free(students); // Prevent memory leak
    students = NULL; // Avoid dangling pointer
    return 0;
}`,
          explanation: 'Demonstrates heap memory allocation for structs and proper cleanup using free.'
        },
        keyTakeaways: [
          'Dangling pointers occur when referencing memory that has already been deallocated by free().',
          'Pointer arithmetic automatically scales offsets by sizeof(type).',
          'Pass-by-reference in C is simulated by passing pointer arguments.'
        ],
        interviewQuestions: [
          {
            question: 'What is the difference between malloc() and calloc()?',
            answer: 'malloc(size) allocates a contiguous memory block leaving it uninitialized (containing garbage values). calloc(num, size) allocates memory and initializes every single byte to zero.'
          }
        ],
        practicalExercise: 'Write a C program to reverse a dynamically allocated array using two-pointer swapping.'
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 8. Computer Organization & Architecture (COA)
  // ──────────────────────────────────────────────────────────────────────────
  'computer-organization-architecture': {
    courseSlug: 'computer-organization-architecture',
    courseTitle: 'Computer Organization & Architecture (COA)',
    departmentCode: 'CSE',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1l6U_FcgXlFrZZMnY-Gr6RlqsMZoJCQnU',
    driveFolderName: 'COA R22 Notes & Numerical Problems (Google Drive)',
    curriculumSource: 'JNTUH R22 CSE / cselnr223.ccbp.tech',
    topics: [
      {
        id: 'coa-cpu-pipeline',
        chapter: 'Unit 1: Processor Organization & Pipelining',
        title: 'Instruction Cycle, Pipelining & Pipeline Hazards',
        summary: 'Explore instruction fetch-decode-execute cycles, 5-stage RISC pipelines, structural/data/control hazards, and branch prediction.',
        readTimeMinutes: 9,
        conceptExplanation: `Computer architecture encompasses the programmer-visible interface (Instruction Set Architecture - ISA), while computer organization refers to the physical hardware execution units.

### Classical 5-Stage RISC Instruction Pipeline
1. **IF (Instruction Fetch):** Fetch instruction from cache into Instruction Register (IR).
2. **ID (Instruction Decode / Register Read):** Decode opcode and read source registers.
3. **EX (Execute / Address Calculation):** ALU performs computation or calculates effective memory address.
4. **MEM (Memory Access):** Read or write data operand in RAM/L1 data cache.
5. **WB (Write Back):** Store result into destination register.

### Pipeline Hazards
- **Structural Hazards:** Hardware resource conflicts (e.g. single memory port for both instruction and data).
- **Data Hazards (RAW, WAR, WAW):** An instruction depends on the result of an earlier uncompleted instruction.
- **Control Hazards:** Branch instructions alter the sequential Program Counter (PC).`,
        keyTakeaways: [
          'Ideal pipeline throughput achieves 1 instruction per clock cycle (CPI = 1).',
          'Data forwarding (bypassing) resolves RAW hazards without inserting stall cycles (bubbles).',
          'Memory hierarchy balances capacity, latency, and cost: Registers → L1 Cache → L2 Cache → L3 Cache → Main RAM → NVMe SSD.'
        ],
        interviewQuestions: [
          {
            question: 'What is the difference between RISC and CISC architectures?',
            answer: 'RISC (Reduced Instruction Set Computer, e.g. ARM, RISC-V) features fixed-length instructions, load-store architecture, hardwired control units, and single-cycle execution. CISC (Complex Instruction Set Computer, e.g. x86) features variable-length instructions, direct memory-to-memory operations, and microprogrammed control units.'
          }
        ],
        practicalExercise: 'Calculate the speedup of an ideal 5-stage pipeline executing 100 instructions compared to non-pipelined execution.'
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 9. Python Programming
  // ──────────────────────────────────────────────────────────────────────────
  'python-programming': {
    courseSlug: 'python-programming',
    courseTitle: 'Python Programming Essentials',
    departmentCode: 'General / CSE / Data',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1MSTFxfF1nUJ3V38BEma61qkuWqEulPaY',
    driveFolderName: 'Python & Programming Fundamentals Study Materials (Google Drive)',
    topics: [
      {
        id: 'py-data-structures-oop',
        chapter: 'Core Chapter 1: Advanced Data Structures & OOP',
        title: 'Lists, Dictionaries, Generators, Decorators & OOP Classes',
        summary: 'Deep dive into Pythonic memory models, mutable vs immutable types, list/dict comprehensions, generator iterators, and class inheritance.',
        readTimeMinutes: 10,
        conceptExplanation: `Python is an interpreted, dynamically-typed, multi-paradigm programming language.

### Decorators & Closures
A decorator is a function that takes another function as an argument, extends its behavior without modifying the original code, and returns the wrapped function.`,
        codeSnippet: {
          language: 'python',
          code: `import time
from functools import wraps

def timing_decorator(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        duration = time.perf_counter() - start
        print(f"[{func.__name__}] executed in {duration * 1000:.3f} ms")
        return result
    return wrapper

@timing_decorator
def compute_squares(n):
    return [i ** 2 for i in range(n) if i % 2 == 0]

compute_squares(100_000)`,
          explanation: 'Measures execution duration cleanly using Python decorator pattern.'
        },
        keyTakeaways: [
          'Generators use `yield` to stream elements one at a time, avoiding memory exhaustion on massive datasets.',
          'List comprehensions are faster than manual loops because bytecode looping occurs in C internal routines.',
          'The GIL (Global Interpreter Lock) in CPython prevents simultaneous multi-threaded Python bytecode execution on multiple CPU cores.'
        ],
        interviewQuestions: [
          {
            question: 'What is the difference between shallow copy and deep copy in Python?',
            answer: 'A shallow copy (`copy.copy`) creates a new collection object, but inserts references to the nested objects from the original. A deep copy (`copy.deepcopy`) recursively clones both the outer container and all nested objects.'
          }
        ],
        practicalExercise: 'Write a custom generator function `fibonacci(n)` that yields the first n Fibonacci numbers without creating a full list in memory.'
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 10. SQL Fundamentals & Database Systems
  // ──────────────────────────────────────────────────────────────────────────
  'sql-fundamentals': {
    courseSlug: 'sql-fundamentals',
    courseTitle: 'SQL Fundamentals & Relational Database Design',
    departmentCode: 'CSE / Data Analytics',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1eWfZteUvaRuD89F8BWibCIlzXAhdjqBv',
    driveFolderName: 'DBMS & SQL Database Lecture Notes (Google Drive)',
    curriculumSource: 'JNTUH R22 CSE / cselnr223.ccbp.tech',
    topics: [
      {
        id: 'sql-joins-windows-indexing',
        chapter: 'Unit 1: Advanced SQL, Window Functions & Normalization',
        title: 'JOINs, CTEs, Window Functions (ROW_NUMBER/RANK) & B-Tree Indexes',
        summary: 'Master multi-table relational joins, Common Table Expressions (CTEs), partitioning window functions, and database query optimization.',
        readTimeMinutes: 10,
        conceptExplanation: `Structured Query Language (SQL) is the standard language for relational databases (RDBMS).

### Window Functions vs GROUP BY
Unlike \`GROUP BY\` which collapses rows into a single aggregate summary, Window Functions compute aggregated values across a partitioned set of rows while preserving individual row identity.`,
        codeSnippet: {
          language: 'sql',
          code: `-- Top 3 Highest Earning Employees per Department using Window Functions
WITH RankedSalaries AS (
    SELECT 
        emp_id,
        first_name,
        department,
        salary,
        DENSE_RANK() OVER (
            PARTITION BY department 
            ORDER BY salary DESC
        ) AS salary_rank
    FROM employees
)
SELECT emp_id, first_name, department, salary
FROM RankedSalaries
WHERE salary_rank <= 3;`,
          explanation: 'DENSE_RANK partitions employees by department and ranks them by salary without skipping rank values on ties.'
        },
        keyTakeaways: [
          'INNER JOIN returns matching rows in both tables; LEFT JOIN returns all rows from left table plus matched right rows.',
          'B-Tree indexes speed up WHERE and JOIN conditions from O(N) table scans to O(log N) index lookups.',
          'ACID properties guarantee reliability: Atomicity, Consistency, Isolation, Durability.'
        ],
        interviewQuestions: [
          {
            question: 'What is the difference between RANK(), DENSE_RANK(), and ROW_NUMBER()?',
            answer: 'ROW_NUMBER() assigns a unique sequential integer to each row. RANK() assigns identical ranks to ties and skips subsequent rank numbers (e.g. 1, 2, 2, 4). DENSE_RANK() assigns identical ranks to ties without skipping numbers (e.g. 1, 2, 2, 3).'
          }
        ],
        practicalExercise: 'Write an SQL query to find employees whose salary is greater than their direct managers salary using a self-join.'
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 11. Data Analytics (Excel, Power BI, SQL, Python)
  // ──────────────────────────────────────────────────────────────────────────
  'data-analytics': {
    courseSlug: 'data-analytics',
    courseTitle: 'Data Analytics Mastery: Excel, SQL & Power BI',
    departmentCode: 'Data & Business Intelligence',
    topics: [
      {
        id: 'da-tools-pipeline',
        chapter: 'Core Chapter 1: The Modern Analytics Stack',
        title: 'Excel (XLOOKUP & Pivots), Power BI DAX & Data Storytelling',
        summary: 'Learn end-to-end data analytics workflow: data cleaning, exploratory analysis, metrics calculation with DAX, and executive dashboard design.',
        readTimeMinutes: 9,
        conceptExplanation: `Data analytics transforms raw operational data into actionable business decisions.

### Core Analytics Stack
1. **Excel / Spreadsheets:** Quick data inspection, Pivot Tables, XLOOKUP, conditional formatting, what-if modeling.
2. **SQL:** Extracting, aggregating, and shaping large relational datasets from data warehouses.
3. **Power BI / Tableau:** Star-schema data modeling, DAX measures (Total Sales, YoY Growth %), and interactive visual storytelling.
4. **Python (Pandas / Seaborn):** Statistical analysis, automated ETL pipelines, and anomaly detection.`,
        codeSnippet: {
          language: 'python',
          code: `import pandas as pd
import numpy as np

# Load and compute Year-over-Year revenue growth
df = pd.DataFrame({
    'quarter': ['2023-Q1', '2023-Q2', '2024-Q1', '2024-Q2'],
    'revenue': [120000, 145000, 155000, 190000]
})

df['growth_pct'] = df['revenue'].pct_change() * 100
print(df.to_string(index=False))`,
          explanation: 'Pandas pct_change computes percentage difference across consecutive time intervals.'
        },
        keyTakeaways: [
          'Star Schema with central Fact tables and surrounding Dimension tables is the gold standard for BI models.',
          'XLOOKUP replaces both VLOOKUP and INDEX-MATCH in modern Excel with faster, safer lookups.',
          'Data cleaning takes up to 70-80% of an analytics project lifecycle.'
        ],
        interviewQuestions: [
          {
            question: 'What is the difference between Implicit and Explicit measures in Power BI DAX?',
            answer: 'Implicit measures are auto-generated when you drag a numerical column into a visual (e.g. Sum of Revenue). Explicit measures are user-written DAX formulas (e.g. `Total Revenue = SUM(Sales[Revenue])`) that are reusable, performant, and support complex business logic like YoY comparisons.'
          }
        ],
        practicalExercise: 'Create a Pivot Table in Excel or a Pandas summary aggregating sales by product category and region.'
      }
    ]
  }
};

/**
 * Returns structured course notes for any course slug.
 * If a course is not explicitly authored above, it generates a high quality
 * structured supplemental note based on the course title and slug.
 */
export function getCourseNotes(courseSlug: string, courseTitle?: string): CourseNotesResource {
  if (COURSE_NOTES_REGISTRY[courseSlug]) {
    return COURSE_NOTES_REGISTRY[courseSlug];
  }

  // Graceful fallback for any other course in the catalog
  const readableTitle = courseTitle || courseSlug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  return {
    courseSlug,
    courseTitle: readableTitle,
    departmentCode: 'All Departments',
    curriculumSource: 'AI Career Guidance Knowledge Base',
    topics: [
      {
        id: `${courseSlug}-core-fundamentals`,
        chapter: 'Module 1: Foundations & Core Concepts',
        title: `${readableTitle} - Core Principles & Architecture`,
        summary: `Essential fundamentals, theoretical foundations, and industry best practices for mastering ${readableTitle}.`,
        readTimeMinutes: 8,
        conceptExplanation: `This module covers the core concepts, modern standards, and architectural design patterns used in **${readableTitle}**.
        
### Learning Objectives:
1. Understand the core building blocks and terminology of **${readableTitle}**.
2. Learn how industry engineers apply these concepts to solve real-world problems.
3. Review production-grade patterns, security considerations, and performance best practices.`,
        keyTakeaways: [
          `Master fundamental syntax, abstractions, and design principles of ${readableTitle}.`,
          'Focus on scalable, maintainable architectures following industry standards.',
          'Test code thoroughly with unit and integration test suites.'
        ],
        interviewQuestions: [
          {
            question: `What are the core design principles and trade-offs when implementing ${readableTitle}?`,
            answer: `Engineers must balance simplicity, latency, fault tolerance, and developer velocity. Best practices include modular architecture, clear documentation, automated tests, and observing performance metrics under load.`
          }
        ],
        practicalExercise: `Set up a clean developer environment and implement a reference project demonstrating ${readableTitle} core capabilities.`
      },
      {
        id: `${courseSlug}-advanced-applications`,
        chapter: 'Module 2: Advanced Implementations & Interview Preparation',
        title: `${readableTitle} - Advanced Workflows & Real-World Projects`,
        summary: `Production deployment, troubleshooting techniques, and top interview questions for ${readableTitle}.`,
        readTimeMinutes: 10,
        conceptExplanation: `In enterprise systems, **${readableTitle}** is deployed at scale with continuous integration, telemetry, and automated deployment pipelines.
        
### Key Areas of Focus:
- Robust error handling and fault isolation.
- Optimization and performance tuning.
- Real-world capstone project scenarios.`,
        keyTakeaways: [
          'Document assumptions and API boundaries explicitly.',
          'Profile bottlenecks before applying premature optimizations.',
          'Stay updated with evolving framework releases and ecosystem libraries.'
        ],
        interviewQuestions: [
          {
            question: `How do you diagnose and debug performance degradation in ${readableTitle}?`,
            answer: `1) Measure baseline metrics using profiling and telemetry. 2) Isolate bottlenecks (CPU, memory leaks, I/O latency). 3) Implement targeted optimizations. 4) Run regression and load tests to confirm improvements.`
          }
        ],
        practicalExercise: `Refactor your implementation to include structured logging, error handling, and end-to-end integration tests.`
      }
    ]
  };
}
