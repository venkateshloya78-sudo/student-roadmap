export interface RealWorldApp {
  title: string;
  description: string;
  icon?: string;
  industry?: string;
}

export interface CareerOpportunity {
  role: string;
  description: string;
  topCompanies: string[];
  averageSalary?: string;
}

export interface ChapterIndexItem {
  chapterTitle: string;
  subtopics: string[];
  isHighYield?: boolean; // Frequently asked in semester exams / interviews
  estimatedMinutes?: number;
}

export interface UnitIndexItem {
  unitNumber: number;
  unitTitle: string;
  summary: string;
  estimatedHours: number;
  importanceLevel: 'Critical' | 'High' | 'Medium';
  chapters: ChapterIndexItem[];
}

export interface SubjectCurriculumData {
  code: string;
  title: string;
  department: string;
  about: string;
  introduction: string;
  importance: string;
  learningObjectives: string[];
  prerequisites: string[];
  difficultyLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  recommendedStudyHours: number;
  realWorldApplications: RealWorldApp[];
  careerOpportunities: CareerOpportunity[];
  studyTips: string[];
  unitsIndex: UnitIndexItem[];
}

export const SUBJECT_METADATA_REGISTRY: Record<string, SubjectCurriculumData> = {
  // ── 1. Operating Systems (OS) ─────────────────────────────────────────────
  'CS403PC': {
    code: 'CS403PC',
    title: 'Operating Systems (OS)',
    department: 'Computer Science & Engineering / IT',
    about: 'An Operating System is the master software program that manages physical hardware resources, provides an execution environment for user programs, and shields developers from complex low-level device management.',
    introduction: 'Operating Systems form the backbone of modern computation. Every device from smartphones and laptops to cloud servers and IoT microcontrollers requires an OS to control CPU scheduling, allocate physical memory, coordinate concurrent processes, manage persistent file systems, and enforce security isolation.',
    importance: 'Understanding OS concepts is crucial for software engineers, backend architects, and systems developers. It enables you to write high-performance concurrent code, eliminate race conditions, prevent deadlocks, optimize database disk I/O, and build fault-tolerant distributed applications.',
    learningObjectives: [
      'Understand dual-mode kernel vs user space architecture and system call mechanics.',
      'Analyze CPU scheduling algorithms (FCFS, SJF, Round Robin, Multi-level Feedback Queues).',
      'Master process synchronization mechanisms including Mutexes, Semaphores, and Monitors.',
      'Detect and prevent system deadlocks using Banker\'s algorithm and resource allocation graphs.',
      'Understand virtual memory architecture, paging, translation lookaside buffers (TLB), and LRU page replacement.',
      'Implement file system directory structures, allocation strategies, and disk scheduling algorithms.'
    ],
    prerequisites: [
      'Basic C/C++ programming and pointer manipulation.',
      'Understanding of computer memory (RAM, Cache, Registers).',
      'Fundamental data structures (Queues, Stacks, Trees).'
    ],
    difficultyLevel: 'Intermediate',
    recommendedStudyHours: 45,
    realWorldApplications: [
      {
        title: 'Linux Kernel & Android Runtime',
        description: 'Powers over 80% of global web servers and billions of Android mobile phones using the Linux monolithic kernel.',
        industry: 'Mobile & Cloud'
      },
      {
        title: 'Cloud Hypervisors & Containers',
        description: 'Docker containers and Kubernetes pods rely on Linux kernel cgroups and namespaces for process isolation.',
        industry: 'Cloud Infrastructure'
      },
      {
        title: 'High-Frequency Financial Trading',
        description: 'Ultra-low latency kernels and real-time operating systems (RTOS) schedule financial transactions in sub-microsecond intervals.',
        industry: 'FinTech'
      }
    ],
    careerOpportunities: [
      {
        role: 'Systems Software Engineer',
        description: 'Build low-level operating system drivers, embedded kernels, and hardware interfaces.',
        topCompanies: ['Apple', 'Microsoft', 'Google', 'Qualcomm', 'Intel'],
        averageSalary: '₹12 - 28 LPA'
      },
      {
        role: 'DevOps / Site Reliability Engineer',
        description: 'Manage production server kernels, container runtimes, process isolation, and server resources.',
        topCompanies: ['Amazon AWS', 'Meta', 'Netflix', 'Uber'],
        averageSalary: '₹10 - 24 LPA'
      }
    ],
    studyTips: [
      'Begin by writing simple C programs using fork(), exec(), and wait() on Linux/WSL to visualize processes.',
      'Draw Gantt charts for CPU scheduling by hand before writing simulation code.',
      'Memorize the 4 Coffman conditions for deadlocks as they are compulsory in university exams.',
      'Practice solving numerical problems on Paging, Page Faults (FIFO, LRU), and Disk Scheduling (SSTF, SCAN, LOOK).'
    ],
    unitsIndex: [
      {
        unitNumber: 1,
        unitTitle: 'Unit I: Operating System Architecture & System Calls',
        summary: 'Dual-mode CPU operation, system call interface, monolithic vs microkernel architectures, and OS services.',
        estimatedHours: 8,
        importanceLevel: 'High',
        chapters: [
          {
            chapterTitle: 'Overview of Operating Systems',
            subtopics: ['What is an OS', 'OS as Resource Allocator & Control Program', 'Evolution of Operating Systems (Batch, Multiprogramming, Time-Sharing)'],
            isHighYield: true
          },
          {
            chapterTitle: 'System Structures & System Calls',
            subtopics: ['Dual-Mode Operation (Kernel vs User Mode)', 'Trap Mechanism & Interrupt Handling', 'System Call Execution Steps', 'Monolithic vs Microkernel Design'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 2,
        unitTitle: 'Unit II: Process Management & Deadlocks',
        summary: 'Process state lifecycle, CPU scheduling algorithms, inter-process communication, critical sections, and deadlock avoidance.',
        estimatedHours: 10,
        importanceLevel: 'Critical',
        chapters: [
          {
            chapterTitle: 'Process Scheduling',
            subtopics: ['Process Control Block (PCB)', 'Context Switching Overhead', 'Scheduling Criteria (Turnaround, Waiting, Response Time)', 'FCFS, SJF, Priority & Round Robin Scheduling'],
            isHighYield: true
          },
          {
            chapterTitle: 'Process Synchronization',
            subtopics: ['Critical Section Problem', 'Peterson\'s Algorithm', 'Counting & Binary Semaphores', 'Classic Synchronization Problems (Producer-Consumer, Dining Philosophers)'],
            isHighYield: true
          },
          {
            chapterTitle: 'Deadlocks',
            subtopics: ['4 Coffman Conditions', 'Resource Allocation Graphs (RAG)', 'Banker\'s Algorithm for Deadlock Avoidance', 'Deadlock Detection & Recovery'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 3,
        unitTitle: 'Unit III: Memory Management & Virtual Memory',
        summary: 'Contiguous vs non-contiguous memory, paging hardware, TLB address translation, page faults, and replacement algorithms.',
        estimatedHours: 10,
        importanceLevel: 'Critical',
        chapters: [
          {
            chapterTitle: 'Paging & Address Translation',
            subtopics: ['Logical vs Physical Address Space', 'Paging Hardware & Page Tables', 'Translation Lookaside Buffer (TLB)', 'Internal vs External Fragmentation'],
            isHighYield: true
          },
          {
            chapterTitle: 'Virtual Memory & Page Replacement',
            subtopics: ['Demand Paging & Page Fault Handling Steps', 'FIFO, Optimal, and LRU Page Replacement', 'Belady\'s Anomaly', 'Thrashing & Working Set Model'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 4,
        unitTitle: 'Unit IV: File System Interface & Implementation',
        summary: 'File organization, directory structures, disk allocation methods, and free space management.',
        estimatedHours: 8,
        importanceLevel: 'Medium',
        chapters: [
          {
            chapterTitle: 'File System Architecture',
            subtopics: ['File Concepts & Access Methods', 'Single-Level, Two-Level & Hierarchical Directories', 'Contiguous, Linked, and Indexed File Allocation', 'Free Space Bitmaps'],
            isHighYield: false
          }
        ]
      },
      {
        unitNumber: 5,
        unitTitle: 'Unit V: Mass Storage Structure & I/O Systems',
        summary: 'Hard disk and SSD physical geometry, disk scheduling algorithms, RAID levels, and system protection.',
        estimatedHours: 9,
        importanceLevel: 'High',
        chapters: [
          {
            chapterTitle: 'Disk Scheduling & RAID',
            subtopics: ['Disk Geometry (Sectors, Tracks, Cylinders)', 'FCFS, SSTF, SCAN, C-SCAN, LOOK Disk Scheduling', 'RAID Levels (RAID 0, 1, 5, 10)', 'I/O Hardware & Polling vs Interrupts'],
            isHighYield: true
          }
        ]
      }
    ]
  },

  // ── 2. Data Structures (DS) ───────────────────────────────────────────────
  'CS301PC': {
    code: 'CS301PC',
    title: 'Data Structures (DS)',
    department: 'Computer Science & Engineering',
    about: 'Data Structures is the foundational discipline of organizing, processing, retrieving, and storing data efficiently in computer memory using mathematical and algorithmic models.',
    introduction: 'Every software system is built upon data structures. Whether navigating a city on Google Maps (Graphs), managing browser history (Stacks), queuing printer requests (Queues), or searching billions of web records in milliseconds (B-Trees & Hash Tables), selecting the optimal data structure dictates software performance.',
    importance: 'Data Structures is universally tested in technical job interviews at FAANG and top product companies. It trains engineers to analyze time complexity ($O(1)$, $O(\\log n)$, $O(n^2)$) and write memory-efficient algorithms.',
    learningObjectives: [
      'Differentiate between linear and non-linear Abstract Data Types (ADTs).',
      'Implement Stacks, Queues, and Circular Queues using arrays and linked lists.',
      'Perform pointer manipulations on Singly, Doubly, and Circular Linked Lists.',
      'Construct and traverse Binary Search Trees (BST), AVL Trees, and B-Trees.',
      'Implement Graph traversal algorithms (BFS and DFS) and Minimum Spanning Trees.',
      'Master Hash Tables, collision resolution techniques, and advanced sorting algorithms.'
    ],
    prerequisites: [
      'Proficiency in C or C++ programming syntax.',
      'Understanding of memory pointers and dynamic memory allocation (malloc/free).'
    ],
    difficultyLevel: 'Intermediate',
    recommendedStudyHours: 50,
    realWorldApplications: [
      {
        title: 'Search Engines & Databases',
        description: 'B+ Trees and Hash Tables index billions of web documents and database records for millisecond retrieval.',
        industry: 'Data Systems'
      },
      {
        title: 'Navigation & GPS Routing',
        description: 'Dijkstra\'s algorithm and Graph structures calculate optimal routes on road network meshes.',
        industry: 'Logistics & Travel'
      },
      {
        title: 'Operating System Schedulers',
        description: 'Priority Queues implemented via Heaps manage real-time CPU task scheduling.',
        industry: 'Core Systems'
      }
    ],
    careerOpportunities: [
      {
        role: 'Software Development Engineer (SDE I/II)',
        description: 'Solve complex algorithmic challenges, build scalable backend services, and optimize data processing.',
        topCompanies: ['Amazon', 'Google', 'Microsoft', 'Flipkart', 'Adobe'],
        averageSalary: '₹14 - 32 LPA'
      }
    ],
    studyTips: [
      'Draw pointer diagrams on paper before writing linked list and tree code.',
      'Always check edge cases: empty list, single element list, insertion at head/tail.',
      'Practice Infix to Postfix conversion step-by-step using an operator stack.',
      'Write and trace BFS and DFS traversals on sample graphs by hand.'
    ],
    unitsIndex: [
      {
        unitNumber: 1,
        unitTitle: 'Unit I: Stacks and Queues',
        summary: 'LIFO and FIFO data structures, stack applications, circular queues, and deque.',
        estimatedHours: 10,
        importanceLevel: 'Critical',
        chapters: [
          {
            chapterTitle: 'Stack ADT & Applications',
            subtopics: ['Stack Operations (Push, Pop, Peek)', 'Array Implementation of Stack', 'Infix to Postfix Conversion Algorithm', 'Postfix Expression Evaluation'],
            isHighYield: true
          },
          {
            chapterTitle: 'Queue ADT & Circular Queue',
            subtopics: ['Linear Queue Operations & Limitations', 'Circular Queue Implementation with Modulo Arithmetic', 'Priority Queue & Double-Ended Queue (Deque)'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 2,
        unitTitle: 'Unit II: Linked Lists',
        summary: 'Dynamic memory allocation, singly, doubly, and circular linked lists, and polynomial representations.',
        estimatedHours: 10,
        importanceLevel: 'Critical',
        chapters: [
          {
            chapterTitle: 'Singly Linked List',
            subtopics: ['Node Structure & Dynamic Allocation', 'Insertion (Beginning, End, Specific Position)', 'Deletion & Reversal of Linked List'],
            isHighYield: true
          },
          {
            chapterTitle: 'Doubly & Circular Linked Lists',
            subtopics: ['Two-Way Traversal with Prev & Next Pointers', 'Circular Linked List Operations', 'Polynomial Addition Using Linked Lists'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 3,
        unitTitle: 'Unit III: Trees & Binary Search Trees',
        summary: 'Tree terminology, binary tree traversals (Inorder, Preorder, Postorder), BST operations, and AVL balanced trees.',
        estimatedHours: 12,
        importanceLevel: 'Critical',
        chapters: [
          {
            chapterTitle: 'Binary Trees',
            subtopics: ['Tree Properties & Types (Full, Complete, Perfect)', 'Recursive & Iterative Traversals (Inorder, Preorder, Postorder)', 'Level Order Traversal'],
            isHighYield: true
          },
          {
            chapterTitle: 'Binary Search Trees & AVL Trees',
            subtopics: ['BST Property, Insertion & Deletion', 'AVL Tree Rotations (LL, RR, LR, RL)', 'Balance Factor Calculation'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 4,
        unitTitle: 'Unit IV: Graph Algorithms',
        summary: 'Graph representations, Breadth-First Search (BFS), Depth-First Search (DFS), and Minimum Spanning Trees.',
        estimatedHours: 10,
        importanceLevel: 'Critical',
        chapters: [
          {
            chapterTitle: 'Graph Traversals & Spanning Trees',
            subtopics: ['Adjacency Matrix vs Adjacency List', 'BFS Traversal with Queue', 'DFS Traversal with Stack/Recursion', 'Prim\'s & Kruskal\'s Minimum Spanning Tree Algorithms'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 5,
        unitTitle: 'Unit V: Hashing and Sorting',
        summary: 'Hash functions, collision resolution methods, and comparison of sorting algorithms.',
        estimatedHours: 8,
        importanceLevel: 'High',
        chapters: [
          {
            chapterTitle: 'Hashing & Sorting',
            subtopics: ['Hash Tables & Hash Functions', 'Collision Resolution (Linear Probing, Quadratic Probing, Chaining)', 'Merge Sort & Quick Sort Analysis'],
            isHighYield: true
          }
        ]
      }
    ]
  },

  // ── 3. Computer Networks (CN) ─────────────────────────────────────────────
  'CS502PC': {
    code: 'CS502PC',
    title: 'Computer Networks (CN)',
    department: 'Computer Science & Engineering',
    about: 'Computer Networks studies the hardware architectures, transmission media, and software protocols that allow interconnected computing devices to exchange data reliably and securely.',
    introduction: 'From web browsers fetching pages across continents to video streaming and cloud API calls, computer networks enable modern digital communication. You will learn the OSI 7-layer and TCP/IP protocol suites, IP subnetting, routing algorithms, and end-to-end transport mechanics.',
    importance: 'Fundamental for cloud engineers, cybersecurity analysts, backend developers, and systems architects. Network mastery allows engineers to diagnose packet latency, architect high-availability microservices, and design secure firewalls.',
    learningObjectives: [
      'Explain packet encapsulation across all 7 OSI layers and 4 TCP/IP layers.',
      'Calculate IPv4 subnet masks, CIDR network IDs, usable host ranges, and broadcast addresses.',
      'Trace the TCP 3-way handshake, sliding window flow control, and congestion avoidance.',
      'Differentiate between Distance Vector (RIP) and Link-State (OSPF) routing protocols.',
      'Understand Application Layer protocols including DNS resolution, HTTP/HTTPS, and SSL/TLS.'
    ],
    prerequisites: [
      'Basic knowledge of binary arithmetic and bitwise operations.',
      'Fundamental understanding of operating systems and I/O sockets.'
    ],
    difficultyLevel: 'Intermediate',
    recommendedStudyHours: 42,
    realWorldApplications: [
      {
        title: 'Global Internet & Content Delivery Networks (CDNs)',
        description: 'BGP routing and Cloudflare/Akamai edge caching deliver web traffic worldwide within milliseconds.',
        industry: 'Internet Infrastructure'
      },
      {
        title: 'Cybersecurity & Packet Inspection',
        description: 'Wireshark packet sniffing and Snort intrusion detection systems analyze raw IP packets to stop attacks.',
        industry: 'Cyber Defense'
      }
    ],
    careerOpportunities: [
      {
        role: 'Cloud Network Engineer',
        description: 'Design Virtual Private Clouds (VPCs), load balancers, and hybrid corporate network architectures.',
        topCompanies: ['Cisco', 'Amazon AWS', 'Microsoft Azure', 'Juniper'],
        averageSalary: '₹10 - 22 LPA'
      }
    ],
    studyTips: [
      'Download Wireshark and capture live DNS and HTTP packets to see OSI layers in action.',
      'Practice CIDR /24, /26, /28 subnetting formulas until you can calculate them without a calculator.',
      'Understand the exact sequence numbers in the TCP 3-way handshake and connection termination.'
    ],
    unitsIndex: [
      {
        unitNumber: 1,
        unitTitle: 'Unit I: Network Models & Physical Layer',
        summary: 'OSI 7 layers vs TCP/IP protocol suite, transmission media, and network topologies.',
        estimatedHours: 8,
        importanceLevel: 'High',
        chapters: [
          {
            chapterTitle: 'Layered Protocol Architecture',
            subtopics: ['OSI 7-Layer Architecture & Responsibilities', 'TCP/IP 4-Layer Suite', 'Circuit Switching vs Packet Switching'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 2,
        unitTitle: 'Unit II: Data Link Layer & Medium Access',
        summary: 'Framing, CRC error detection, sliding window protocols, and CSMA/CD Ethernet.',
        estimatedHours: 8,
        importanceLevel: 'High',
        chapters: [
          {
            chapterTitle: 'Data Link Protocols',
            subtopics: ['Framing Methods (Bit & Byte Stuffing)', 'Cyclic Redundancy Check (CRC) Polynomial Division', 'CSMA/CD & CSMA/CA Protocols'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 3,
        unitTitle: 'Unit III: Network Layer & IP Routing',
        summary: 'IPv4/IPv6 addressing, CIDR subnetting, NAT, and Distance Vector vs Link State routing.',
        estimatedHours: 10,
        importanceLevel: 'Critical',
        chapters: [
          {
            chapterTitle: 'IP Addressing & Subnetting',
            subtopics: ['IPv4 Header Format', 'Subnetting & CIDR Slash Notation (/24, /28)', 'Network Address Translation (NAT)'],
            isHighYield: true
          },
          {
            chapterTitle: 'Routing Algorithms',
            subtopics: ['Distance Vector (Bellman-Ford & Count to Infinity)', 'Link State Routing (Dijkstra\'s OSPF)', 'BGP Inter-Domain Routing'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 4,
        unitTitle: 'Unit IV: Transport Layer & TCP Congestion',
        summary: 'TCP vs UDP, 3-way handshake, sliding window flow control, and AIMD congestion control.',
        estimatedHours: 9,
        importanceLevel: 'Critical',
        chapters: [
          {
            chapterTitle: 'TCP & UDP Protocols',
            subtopics: ['TCP 3-Way Handshake & Teardown', 'TCP Flow Control & Sliding Window', 'TCP Congestion Control (Slow Start, Congestion Avoidance)'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 5,
        unitTitle: 'Unit V: Application Layer & Network Security',
        summary: 'DNS hierarchical resolution, HTTP/1.1 vs HTTP/2, SMTP email, and SSL/TLS encryption.',
        estimatedHours: 7,
        importanceLevel: 'High',
        chapters: [
          {
            chapterTitle: 'Application Protocols & Security',
            subtopics: ['Domain Name System (DNS) Resolution Steps', 'HTTP & HTTPS Handshake', 'Firewalls & Symmetric vs Asymmetric Ciphers'],
            isHighYield: true
          }
        ]
      }
    ]
  },

  // ── 4. Database Management Systems (DBMS) ─────────────────────────────────
  'CS402PC': {
    code: 'CS402PC',
    title: 'Database Management Systems (DBMS)',
    department: 'Computer Science & Engineering',
    about: 'Database Management Systems provides theoretical and practical foundations for storing, modeling, querying, and updating structured data safely with ACID transaction guarantees.',
    introduction: 'Modern software products revolve around databases. From storing user profiles and shopping carts to processing millions of financial transactions per second, DBMS covers Entity-Relationship (ER) modeling, relational schema normalization, advanced SQL queries, transaction serialization, and B+ Tree storage indexing.',
    importance: 'Relational database proficiency is an absolute requirement for all backend and full-stack software engineers. Normalization eliminates data corruption, and indexing prevents expensive table scans in production applications.',
    learningObjectives: [
      'Design comprehensive ER diagrams and translate them into relational schemas.',
      'Write complex SQL queries utilizing Joins, Subqueries, Group By, and Window functions.',
      'Eliminate update anomalies using functional dependencies and Normalization (1NF, 2NF, 3NF, BCNF).',
      'Analyze transaction ACID properties, serializability schedules, and two-phase locking (2PL).',
      'Understand physical storage structures, B+ Trees, and query optimization plans.'
    ],
    prerequisites: [
      'Basic set theory and discrete mathematics relations.',
      'Fundamental programming concepts.'
    ],
    difficultyLevel: 'Intermediate',
    recommendedStudyHours: 40,
    realWorldApplications: [
      {
        title: 'Core Banking & E-Commerce',
        description: 'ACID transactions prevent double-spending and inventory over-selling during peak shopping flash sales.',
        industry: 'FinTech & Retail'
      },
      {
        title: 'Enterprise ERP & Healthcare',
        description: 'Normalized database schemas securely store millions of medical records and patient histories.',
        industry: 'Healthcare & Enterprise'
      }
    ],
    careerOpportunities: [
      {
        role: 'Database Administrator (DBA) / Backend Engineer',
        description: 'Design relational schemas, optimize slow SQL queries, configure replication, and maintain database uptime.',
        topCompanies: ['Oracle', 'Salesforce', 'Amazon', 'SAP', 'Goldman Sachs'],
        averageSalary: '₹10 - 24 LPA'
      }
    ],
    studyTips: [
      'Always identify Candidate Keys first before attempting normalization questions.',
      'Practice BCNF decomposition step-by-step verifying lossless join and dependency preservation.',
      'Write SQL queries in SQLite or PostgreSQL locally rather than only reading theoretical syntax.'
    ],
    unitsIndex: [
      {
        unitNumber: 1,
        unitTitle: 'Unit I: Database Architecture & ER Model',
        summary: 'Three-schema architecture, data independence, Entity-Relationship modeling, and relational algebra.',
        estimatedHours: 8,
        importanceLevel: 'High',
        chapters: [
          {
            chapterTitle: 'Database Foundations & ER Modeling',
            subtopics: ['3-Tier Schema Architecture', 'Entities, Attributes & Relationships', 'ER Diagram Notations & Cardinality Constraints', 'Relational Algebra Operators (Select, Project, Join)'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 2,
        unitTitle: 'Unit II: SQL & Relational Queries',
        summary: 'DDL, DML, DCL, integrity constraints, multi-table joins, nested subqueries, and views.',
        estimatedHours: 8,
        importanceLevel: 'Critical',
        chapters: [
          {
            chapterTitle: 'Structured Query Language (SQL)',
            subtopics: ['Table Creation & Foreign Key Constraints', 'INNER, LEFT, RIGHT & FULL OUTER JOINs', 'Aggregate Functions (GROUP BY, HAVING)', 'Subqueries & Correlated Subqueries'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 3,
        unitTitle: 'Unit III: Schema Refinement & Normalization',
        summary: 'Functional dependencies, Armstrong axioms, 1NF, 2NF, 3NF, BCNF, and lossless decomposition.',
        estimatedHours: 9,
        importanceLevel: 'Critical',
        chapters: [
          {
            chapterTitle: 'Functional Dependencies & Normal Forms',
            subtopics: ['Closure of Attribute Sets & Candidate Key Determination', '1NF, 2NF (Partial Dependency Removal)', '3NF (Transitive Dependency Removal)', 'BCNF & Lossless Join Decomposition'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 4,
        unitTitle: 'Unit IV: Transaction Management & Concurrency',
        summary: 'ACID properties, transaction states, conflict serializability, two-phase locking, and deadlock handling.',
        estimatedHours: 8,
        importanceLevel: 'Critical',
        chapters: [
          {
            chapterTitle: 'Transactions & Locking',
            subtopics: ['ACID Properties Explained with Examples', 'Conflict vs View Serializability', 'Two-Phase Locking Protocol (2PL)', 'Timestamp Ordering & Deadlock Prevention'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 5,
        unitTitle: 'Unit V: Storage, Indexing & Query Processing',
        summary: 'RAID, file organization, B-Trees and B+ Trees, hashing, and cost-based query optimization.',
        estimatedHours: 7,
        importanceLevel: 'High',
        chapters: [
          {
            chapterTitle: 'Indexing & B+ Trees',
            subtopics: ['Primary vs Secondary Indexes', 'Dense vs Sparse Indexing', 'B+ Tree Structure, Insertion & Deletion', 'Query Execution Plans'],
            isHighYield: true
          }
        ]
      }
    ]
  }
};

/**
 * Returns complete curriculum metadata for any subject code or slug.
 * Generates an intelligent, high-quality, structured curriculum overview
 * if the subject code has not been explicitly registered above.
 */
export function getSubjectMetadata(subjectCode?: string, subjectTitle?: string): SubjectCurriculumData {
  if (subjectCode && SUBJECT_METADATA_REGISTRY[subjectCode]) {
    return SUBJECT_METADATA_REGISTRY[subjectCode];
  }

  const cleanTitle = subjectTitle || 'Technical Engineering Subject';
  const cleanCode = subjectCode || 'ENG-CURR';

  // Dynamic intelligent fallback for any curriculum subject
  return {
    code: cleanCode,
    title: cleanTitle,
    department: 'Engineering Curriculum',
    about: `${cleanTitle} is a core academic subject designed to develop analytical problem solving, theoretical rigor, and practical industry competencies.`,
    introduction: `This comprehensive course covers foundational principles, modern methodologies, and industry-standard applications of ${cleanTitle}. Students explore theoretical frameworks, practical exercises, and examination problem solving.`,
    importance: `Mastery of ${cleanTitle} provides a solid engineering foundation for competitive examinations (GATE, PSU), academic semesters, and career technical interviews.`,
    learningObjectives: [
      `Understand fundamental terminology, laws, and architecture of ${cleanTitle}.`,
      `Apply analytical algorithms and problem-solving techniques to solve complex problems.`,
      `Review industry production standards and real-world implementation case studies.`,
      `Prepare thoroughly for university examinations with verified model question papers.`
    ],
    prerequisites: [
      'Basic undergraduate mathematics and analytical thinking.',
      'Foundational programming or science concepts.'
    ],
    difficultyLevel: 'Intermediate',
    recommendedStudyHours: 40,
    realWorldApplications: [
      {
        title: 'Industry Engineering Systems',
        description: `Applied by engineers in enterprise software, hardware systems, and automation infrastructure.`,
        industry: 'Software & Technology'
      },
      {
        title: 'Research & Applied Development',
        description: `Forms the theoretical bedrock for high-performance computing and algorithmic optimization.`,
        industry: 'Research & Development'
      }
    ],
    careerOpportunities: [
      {
        role: `${cleanTitle} Specialist / Systems Engineer`,
        description: `Design and implement production solutions utilizing ${cleanTitle} core principles.`,
        topCompanies: ['Top Product Companies', 'Tech Consultancies', 'Research Labs'],
        averageSalary: '₹8 - 20 LPA'
      }
    ],
    studyTips: [
      'Review the syllabus index and roadmap before starting unit notes.',
      'Practice numerical and analytical problems step-by-step on paper.',
      'Watch recommended video lectures to build conceptual visual understanding.',
      'Review frequently repeated 3-mark and 10-mark examination questions.'
    ],
    unitsIndex: [
      {
        unitNumber: 1,
        unitTitle: 'Unit I: Foundations & Core Principles',
        summary: `Fundamental definitions, introductory concepts, and system models of ${cleanTitle}.`,
        estimatedHours: 8,
        importanceLevel: 'High',
        chapters: [
          {
            chapterTitle: 'Introduction & Core Terminology',
            subtopics: ['Core Definitions & Scope', 'Theoretical Foundations', 'Standard Architectural Models'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 2,
        unitTitle: 'Unit II: Analytical Formulations & Mechanics',
        summary: 'Primary mathematical formulations, algorithms, and practical mechanics.',
        estimatedHours: 9,
        importanceLevel: 'Critical',
        chapters: [
          {
            chapterTitle: 'Analytical Methods & Algorithms',
            subtopics: ['Algorithmic Procedures', 'Mathematical Derivations', 'Standard Engineering Workflows'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 3,
        unitTitle: 'Unit III: Core Implementations & Case Studies',
        summary: 'Intermediate implementations, performance optimization, and problem-solving strategies.',
        estimatedHours: 9,
        importanceLevel: 'Critical',
        chapters: [
          {
            chapterTitle: 'Advanced Implementations',
            subtopics: ['Optimization Strategies', 'Performance Bottlenecks', 'Exam Problem Solving'],
            isHighYield: true
          }
        ]
      },
      {
        unitNumber: 4,
        unitTitle: 'Unit IV: System Integration & Protocols',
        summary: 'System architecture, design constraints, and inter-module communications.',
        estimatedHours: 7,
        importanceLevel: 'High',
        chapters: [
          {
            chapterTitle: 'Integration & Applications',
            subtopics: ['System Interfacing', 'Industry Standards', 'Case Studies'],
            isHighYield: false
          }
        ]
      },
      {
        unitNumber: 5,
        unitTitle: 'Unit V: Advanced Frontiers & Exam Preparation',
        summary: 'Modern industry developments, comprehensive revision, and solved past questions.',
        estimatedHours: 7,
        importanceLevel: 'High',
        chapters: [
          {
            chapterTitle: 'Advanced Trends & Model Solutions',
            subtopics: ['Contemporary Advances', 'University Exam Question Bank', 'Summary Cheat Sheets'],
            isHighYield: true
          }
        ]
      }
    ]
  };
}
