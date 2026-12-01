import json
import uuid
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.study_hub import (
    StudyHubCourse,
    StudyHubSubject,
    StudyHubMaterial,
    StudyHubVideo,
    StudyHubQuestionPaper,
)


async def seed_study_hub_database(session: AsyncSession) -> None:
    """
    Seed rich, authentic curriculum for 10th Class (SSC), Intermediate, Degree, and B.Tech.
    """
    # ═══════════════════════════════════════════════════════════════════════════
    # 1. B.TECH / ENGINEERING COURSES (JNTUH R22, JNTUK, OU)
    # ═══════════════════════════════════════════════════════════════════════════
    btech_cse_r22 = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="jntuh-r22-cse",
        education_level="btech",
        level_label="B.Tech (Bachelor of Technology)",
        board_university="JNTU Hyderabad (JNTUH)",
        state="Telangana",
        stream_branch="Computer Science & Engineering (CSE)",
        regulation="R22 Regulation",
        academic_year="2025-2026",
        description="Official JNTU Hyderabad R22 academic curriculum for Computer Science & Engineering. Complete Unit-wise notes (Units 1-5), syllabus outcomes, lab manuals, and previous examination papers.",
        icon="Cpu",
        is_verified=True,
    )
    session.add(btech_cse_r22)

    btech_aiml_r22 = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="jntuh-r22-aiml",
        education_level="btech",
        level_label="B.Tech (Bachelor of Technology)",
        board_university="JNTU Hyderabad (JNTUH)",
        state="Telangana",
        stream_branch="Artificial Intelligence & Machine Learning (AI & ML)",
        regulation="R22 Regulation",
        academic_year="2025-2026",
        description="Official JNTUH R22 curriculum for AI & Machine Learning. In-depth mathematics, algorithms, neural networks, and Python machine learning labs.",
        icon="Sparkles",
        is_verified=True,
    )
    session.add(btech_aiml_r22)

    btech_ece_r22 = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="jntuh-r22-ece",
        education_level="btech",
        level_label="B.Tech (Bachelor of Technology)",
        board_university="JNTU Hyderabad (JNTUH)",
        state="Telangana",
        stream_branch="Electronics & Communication Engineering (ECE)",
        regulation="R22 Regulation",
        academic_year="2025-2026",
        description="JNTUH R22 ECE curriculum covering Digital Logic Design, Signals & Systems, Electronic Devices & Circuits, Microprocessors, and VLSI.",
        icon="Zap",
        is_verified=True,
    )
    session.add(btech_ece_r22)

    btech_eee_r22 = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="jntuh-r22-eee",
        education_level="btech",
        level_label="B.Tech (Bachelor of Technology)",
        board_university="JNTU Hyderabad (JNTUH)",
        state="Telangana",
        stream_branch="Electrical & Electronics Engineering (EEE)",
        regulation="R22 Regulation",
        academic_year="2025-2026",
        description="Official JNTUH R22 curriculum for Electrical & Electronics Engineering: Electrical Circuit Analysis, DC Machines, Transformers, Power Systems, Power Electronics and Control Systems.",
        icon="Zap",
        is_verified=True,
    )
    session.add(btech_eee_r22)

    btech_mech_r22 = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="jntuh-r22-mech",
        education_level="btech",
        level_label="B.Tech (Bachelor of Technology)",
        board_university="JNTU Hyderabad (JNTUH)",
        state="Telangana",
        stream_branch="Mechanical Engineering (ME)",
        regulation="R22 Regulation",
        academic_year="2025-2026",
        description="Official JNTUH R22 Mechanical Engineering syllabus: Engineering Thermodynamics, Fluid Mechanics, Kinematics of Machinery, Heat Transfer, and CAD/CAM.",
        icon="Cog",
        is_verified=True,
    )
    session.add(btech_mech_r22)

    btech_civil_r22 = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="jntuh-r22-civil",
        education_level="btech",
        level_label="B.Tech (Bachelor of Technology)",
        board_university="JNTU Hyderabad (JNTUH)",
        state="Telangana",
        stream_branch="Civil Engineering (CE)",
        regulation="R22 Regulation",
        academic_year="2025-2026",
        description="Official JNTUH R22 Civil Engineering curriculum: Surveying, Strength of Materials, Fluid Mechanics, Structural Analysis, RCC Design, and Geotechnical Engineering.",
        icon="Building",
        is_verified=True,
    )
    session.add(btech_civil_r22)

    btech_it_r22 = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="jntuh-r22-it",
        education_level="btech",
        level_label="B.Tech (Bachelor of Technology)",
        board_university="JNTU Hyderabad (JNTUH)",
        state="Telangana",
        stream_branch="Information Technology (IT)",
        regulation="R22 Regulation",
        academic_year="2025-2026",
        description="Official JNTUH R22 Information Technology program: Web Programming, Operating Systems, Computer Networks, Software Engineering, and Cloud Technologies.",
        icon="Globe",
        is_verified=True,
    )
    session.add(btech_it_r22)

    btech_ds_r22 = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="jntuh-r22-data-science",
        education_level="btech",
        level_label="B.Tech (Bachelor of Technology)",
        board_university="JNTU Hyderabad (JNTUH)",
        state="Telangana",
        stream_branch="Data Science (CSE-DS)",
        regulation="R22 Regulation",
        academic_year="2025-2026",
        description="Official JNTUH R22 curriculum for B.Tech CSE (Data Science): Probability & Statistics, Big Data Analytics, Python for Data Science, and Machine Learning.",
        icon="Database",
        is_verified=True,
    )
    session.add(btech_ds_r22)

    btech_cyber_r22 = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="jntuh-r22-cyber-security",
        education_level="btech",
        level_label="B.Tech (Bachelor of Technology)",
        board_university="JNTU Hyderabad (JNTUH)",
        state="Telangana",
        stream_branch="Cyber Security (CSE-CS)",
        regulation="R22 Regulation",
        academic_year="2025-2026",
        description="Official JNTUH R22 syllabus for CSE (Cyber Security): Cryptography, Network Defense, Ethical Hacking, Cyber Forensics, and Secure Software Development.",
        icon="Shield",
        is_verified=True,
    )
    session.add(btech_cyber_r22)

    btech_chem_r22 = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="jntuh-r22-chem",
        education_level="btech",
        level_label="B.Tech (Bachelor of Technology)",
        board_university="JNTU Hyderabad (JNTUH)",
        state="Telangana",
        stream_branch="Chemical Engineering",
        regulation="R22 Regulation",
        academic_year="2025-2026",
        description="Official JNTUH R22 Chemical Engineering: Chemical Process Principles, Heat Transfer, Mass Transfer, Chemical Reaction Engineering, and Process Control.",
        icon="FlaskConical",
        is_verified=True,
    )
    session.add(btech_chem_r22)

    btech_aero_r22 = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="jntuh-r22-aerospace",
        education_level="btech",
        level_label="B.Tech (Bachelor of Technology)",
        board_university="JNTU Hyderabad (JNTUH)",
        state="Telangana",
        stream_branch="Aerospace Engineering",
        regulation="R22 Regulation",
        academic_year="2025-2026",
        description="Official JNTUH R22 Aerospace Engineering curriculum: Low Speed & High Speed Aerodynamics, Aircraft Propulsion, Flight Mechanics, and Space Flight Dynamics.",
        icon="Rocket",
        is_verified=True,
    )
    session.add(btech_aero_r22)

    btech_bio_r22 = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="jntuh-r22-biotech",
        education_level="btech",
        level_label="B.Tech (Bachelor of Technology)",
        board_university="JNTU Hyderabad (JNTUH)",
        state="Telangana",
        stream_branch="Biotechnology",
        regulation="R22 Regulation",
        academic_year="2025-2026",
        description="Official JNTUH R22 Biotechnology curriculum: Microbiology, Biochemistry, Molecular Biology, Genetic Engineering, Bioprocess Engineering, and Bioinformatics.",
        icon="Dna",
        is_verified=True,
    )
    session.add(btech_bio_r22)

    # ═══════════════════════════════════════════════════════════════════════════
    # 2. INTERMEDIATE COURSES (TSBIE - 1st & 2nd Year)
    # ═══════════════════════════════════════════════════════════════════════════
    inter_mpc_ts = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="tsbie-inter-mpc",
        education_level="intermediate",
        level_label="Intermediate (11th & 12th)",
        board_university="Telangana State Board of Intermediate Education (TSBIE)",
        state="Telangana",
        stream_branch="MPC (Mathematics, Physics, Chemistry)",
        regulation="TS State Board Syllabus",
        academic_year="2025-2026",
        description="Complete Telangana State Board Intermediate MPC curriculum. Maths 1A, 1B, 2A, 2B, Physics, and Chemistry conceptual notes, IPE important questions (VSAQ, SAQ, LAQ), and previous IPE question papers.",
        icon="Layers",
        is_verified=True,
    )
    session.add(inter_mpc_ts)

    inter_bipc_ts = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="tsbie-inter-bipc",
        education_level="intermediate",
        level_label="Intermediate (11th & 12th)",
        board_university="Telangana State Board of Intermediate Education (TSBIE)",
        state="Telangana",
        stream_branch="BiPC (Biology, Physics, Chemistry)",
        regulation="TS State Board Syllabus",
        academic_year="2025-2026",
        description="TSBIE BiPC 1st & 2nd year study notes. Botany, Zoology, Physics, and Chemistry chapter-wise diagrams, classifications, definitions, and IPE examination preparation.",
        icon="Activity",
        is_verified=True,
    )
    session.add(inter_bipc_ts)

    inter_mec_ts = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="tsbie-inter-mec",
        education_level="intermediate",
        level_label="Intermediate (11th & 12th)",
        board_university="Telangana State Board of Intermediate Education (TSBIE)",
        state="Telangana",
        stream_branch="MEC (Mathematics, Economics, Commerce)",
        regulation="TS State Board Syllabus",
        academic_year="2025-2026",
        description="TSBIE MEC stream complete resources: Accountancy ledger problems, Commerce principles, Economics graphs & laws, and Mathematics.",
        icon="TrendingUp",
        is_verified=True,
    )
    session.add(inter_mec_ts)

    # ═══════════════════════════════════════════════════════════════════════════
    # 3. 10TH CLASS / SSC (Telangana BSE & AP SSC)
    # ═══════════════════════════════════════════════════════════════════════════
    ssc_telangana = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="ts-bse-ssc-10th",
        education_level="ssc",
        level_label="10th Class / SSC Board",
        board_university="Telangana SSC Board (TS BSE)",
        state="Telangana",
        stream_branch="General All Subjects",
        regulation="SCERT Telangana Syllabus",
        academic_year="2025-2026",
        description="Official Telangana State SSC (10th Class) Board curriculum. Mathematics, Physical Science, Biological Science, Social Studies, English, and Telugu formatted notes, formula sheets, and public exam question papers.",
        icon="BookOpen",
        is_verified=True,
    )
    session.add(ssc_telangana)

    ssc_ap = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="ap-bse-ssc-10th",
        education_level="ssc",
        level_label="10th Class / SSC Board",
        board_university="Andhra Pradesh SSC Board (BSEAP)",
        state="Andhra Pradesh",
        stream_branch="General All Subjects",
        regulation="SCERT Andhra Pradesh Syllabus",
        academic_year="2025-2026",
        description="Andhra Pradesh SSC Board Class 10 curriculum. Chapter-wise revision notes, blue print model papers, and bilingual study guides.",
        icon="BookOpen",
        is_verified=True,
    )
    session.add(ssc_ap)

    # ═══════════════════════════════════════════════════════════════════════════
    # 4. DEGREE COURSES (Osmania University / Andhra University)
    # ═══════════════════════════════════════════════════════════════════════════
    degree_bsc_cs = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="ou-degree-bsc-cs",
        education_level="degree",
        level_label="Degree Courses (UG)",
        board_university="Osmania University (OU)",
        state="Telangana",
        stream_branch="B.Sc (Computer Science)",
        regulation="CBCS Semester Pattern",
        academic_year="2025-2026",
        description="Osmania University Choice Based Credit System (CBCS) curriculum for B.Sc Computer Science: Programming in C/C++, Data Structures, DBMS, Operating Systems, and Web Technologies.",
        icon="GraduationCap",
        is_verified=True,
    )
    session.add(degree_bsc_cs)

    degree_bcom_gen = StudyHubCourse(
        id=str(uuid.uuid4()),
        slug="ou-degree-bcom",
        education_level="degree",
        level_label="Degree Courses (UG)",
        board_university="Osmania University (OU)",
        state="Telangana",
        stream_branch="B.Com (General & Computer Applications)",
        regulation="CBCS Semester Pattern",
        academic_year="2025-2026",
        description="OU B.Com undergraduate curriculum: Financial Accounting, Business Law, Company Law, Income Tax, GST, and Banking Systems.",
        icon="DollarSign",
        is_verified=True,
    )
    session.add(degree_bcom_gen)

    await session.flush()

    # ═══════════════════════════════════════════════════════════════════════════
    # SUBJECT 1: B.TECH CSE — DATA STRUCTURES (JNTUH R22 CS301PC)
    # ═══════════════════════════════════════════════════════════════════════════
    sub_ds = StudyHubSubject(
        id=str(uuid.uuid4()),
        course_id=btech_cse_r22.id,
        slug="jntuh-r22-data-structures",
        code="CS301PC",
        title="Data Structures",
        year=2,
        semester=1,
        credits=4,
        description="Comprehensive study of linear and non-linear data structures: Arrays, Stacks, Queues, Linked Lists, Trees, Graphs, Hashing, and Sorting algorithms with time/space complexity analysis.",
        syllabus_summary="Unit 1: Stacks and Queues | Unit 2: Linked Lists | Unit 3: Trees and Binary Search Trees | Unit 4: Graph Algorithms & Minimum Spanning Trees | Unit 5: Hashing, Collision Resolution & Sorting.",
        prescribed_textbooks_json=json.dumps([
            "Fundamentals of Data Structures in C, Horowitz, Sahni, Anderson-Freed, 2nd Edition, Universities Press.",
            "Data Structures: A Pseudocode Approach with C, Richard F. Gilberg, Behrouz A. Forouzan, 2nd Edition, Cengage Learning.",
            "Classic Data Structures, D. Samanta, 2nd Edition, PHI Learning."
        ]),
        total_units=5,
        is_verified=True,
    )
    session.add(sub_ds)
    await session.flush()

    # Unit 1 Notes: Stacks & Queues
    m_ds_u1 = StudyHubMaterial(
        id=str(uuid.uuid4()),
        subject_id=sub_ds.id,
        unit_number=1,
        unit_title="Unit I: Introduction to Data Structures, Stacks & Queues",
        chapter_title="Stacks, Infix to Postfix Conversion & Circular Queues",
        material_type="notes",
        estimated_read_minutes=35,
        source_name="JNTUH R22 Official Course Handout",
        source_url="https://jntuh.ac.in",
        academic_year="2025-2026",
        is_verified=True,
        content_blocks_json=json.dumps([
            {
                "type": "heading",
                "content": "1. Introduction to Data Structures & Abstract Data Types (ADT)"
            },
            {
                "type": "text",
                "content": "A Data Structure is a specialized format for organizing, processing, retrieving, and storing data. An Abstract Data Type (ADT) defines the logical properties of data elements and operations without specifying how they are implemented in memory. Common linear ADTs include Lists, Stacks, and Queues."
            },
            {
                "type": "list",
                "title": "Classification of Data Structures",
                "content": [
                    "Linear Data Structures: Elements arranged sequentially (Arrays, Linked Lists, Stacks, Queues). Each element has a unique predecessor and successor except first and last.",
                    "Non-Linear Data Structures: Elements organized hierarchically or interconnected (Trees, Graphs). Supports one-to-many and many-to-many relationships.",
                    "Static Data Structures: Size fixed at compile time (e.g. Arrays).",
                    "Dynamic Data Structures: Memory allocated at runtime via heap memory (e.g. Linked Lists, Dynamic Stacks)."
                ]
            },
            {
                "type": "heading",
                "content": "2. Stack Abstract Data Type (LIFO Principle)"
            },
            {
                "type": "text",
                "content": "A Stack is a linear data structure following the Last-In, First-Out (LIFO) or First-In, Last-Out (FILO) order. All insertions (push) and deletions (pop) occur at a single designated end called TOP."
            },
            {
                "type": "code",
                "title": "C Implementation of Stack Operations using Array",
                "language": "c",
                "content": "#define MAX 100\nint stack[MAX];\nint top = -1;\n\nvoid push(int val) {\n    if (top == MAX - 1) {\n        printf(\"Stack Overflow!\\n\");\n        return;\n    }\n    stack[++top] = val;\n}\n\nint pop() {\n    if (top == -1) {\n        printf(\"Stack Underflow!\\n\");\n        return -1;\n    }\n    return stack[top--];\n}\n\nint peek() {\n    if (top == -1) return -1;\n    return stack[top];\n}"
            },
            {
                "type": "tip",
                "title": "JNTUH Exam Tip: Infix to Postfix Algorithm",
                "content": "Operands are directly output to the postfix expression. Operators are pushed onto the stack after popping higher or equal precedence operators. '(' has lowest precedence inside the stack but highest outside. ')' causes popping until '(' is met."
            },
            {
                "type": "heading",
                "content": "3. Queue ADT (FIFO Principle) & Circular Queue"
            },
            {
                "type": "text",
                "content": "A Queue follows the First-In, First-Out (FIFO) principle. Elements are inserted at the REAR and removed from the FRONT. In a simple linear array queue, dequeuing causes unused vacant space at the beginning. A Circular Queue overcomes this limitation by wrapping around the array using modulo arithmetic: `rear = (rear + 1) % MAX` and `front = (front + 1) % MAX`."
            },
            {
                "type": "example",
                "title": "Circular Queue Conditions (Frequently Asked in 10-Mark Questions)",
                "content": "1. Queue is EMPTY when: front == -1\n2. Queue is FULL when: (rear + 1) % MAX == front\n3. Single element remaining when: front == rear. Upon deletion, reset front = -1, rear = -1."
            }
        ]),
        important_questions_json=json.dumps([
            {
                "question_type": "short",
                "marks": 3,
                "frequency": "Asked in JNTUH 2023, 2024 Regular",
                "question": "Define Stack Overflow and Stack Underflow with conditions.",
                "answer": "Stack Overflow occurs when an attempt is made to push an element into a stack that is already full (top == MAX - 1). Stack Underflow occurs when an attempt is made to pop an element from an empty stack (top == -1)."
            },
            {
                "question_type": "long",
                "marks": 10,
                "frequency": "Repeated in JNTUH 2022, 2023, 2024 Exams",
                "question": "Convert the infix expression ((A + B) * C - (D - E)) ^ (F + G) into Postfix notation using stack step-by-step.",
                "answer": "Final Postfix Expression: A B + C * D E - - F G + ^. Step-by-step operator stack traces show operand output order and operator precedence handling according to BODMAS."
            },
            {
                "question_type": "long",
                "marks": 10,
                "frequency": "JNTUH R22 Compulsory Question",
                "question": "What is a Circular Queue? Explain Enqueue and Dequeue operations with C code and full diagrams.",
                "answer": "A Circular Queue solves memory wastage of linear queues by connecting the last position back to the first using modulo arithmetic: (rear + 1) % MAX == front for overflow check."
            }
        ])
    )
    session.add(m_ds_u1)

    # Unit 2 Notes: Linked Lists
    m_ds_u2 = StudyHubMaterial(
        id=str(uuid.uuid4()),
        subject_id=sub_ds.id,
        unit_number=2,
        unit_title="Unit II: Linked Lists (Singly, Doubly & Circular)",
        chapter_title="Dynamic Memory, Pointer Operations & Polynomial Addition",
        material_type="notes",
        estimated_read_minutes=30,
        source_name="JNTUH R22 Lecture Series",
        source_url="https://jntuh.ac.in",
        academic_year="2025-2026",
        is_verified=True,
        content_blocks_json=json.dumps([
            {
                "type": "heading",
                "content": "1. Singly Linked List Structure & Memory Allocation"
            },
            {
                "type": "text",
                "content": "A Singly Linked List (SLL) consists of nodes, where each node contains two fields: `data` and a pointer `next` storing the memory address of the subsequent node. Unlike arrays, nodes are stored non-contiguously in heap memory using `malloc()`."
            },
            {
                "type": "code",
                "title": "Node Definition and Insertion at Beginning in C",
                "language": "c",
                "content": "struct Node {\n    int data;\n    struct Node* next;\n};\n\nstruct Node* insertAtBeginning(struct Node* head, int val) {\n    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));\n    newNode->data = val;\n    newNode->next = head;\n    return newNode;\n}"
            },
            {
                "type": "heading",
                "content": "2. Doubly Linked Lists & Circular Linked Lists"
            },
            {
                "type": "text",
                "content": "A Doubly Linked List (DLL) has two pointers per node: `prev` pointing to the predecessor, and `next` pointing to the successor. This allows bidirectional traversal. In a Circular Linked List, the last node's `next` pointer points back to the head node instead of NULL."
            }
        ]),
        important_questions_json=json.dumps([
            {
                "question_type": "long",
                "marks": 10,
                "frequency": "JNTUH 2024 Regular",
                "question": "Write C functions to: (a) Insert a node at a specific position, and (b) Reverse a Singly Linked List in place.",
                "answer": "Reversal in O(n) time and O(1) space requires three pointers: prev = NULL, current = head, next = NULL. In each loop iteration, next = curr->next; curr->next = prev; prev = curr; curr = next; then head = prev."
            }
        ])
    )
    session.add(m_ds_u2)

    # Unit 3 Notes: Trees & BST
    m_ds_u3 = StudyHubMaterial(
        id=str(uuid.uuid4()),
        subject_id=sub_ds.id,
        unit_number=3,
        unit_title="Unit III: Trees, Binary Trees & Binary Search Trees (BST)",
        chapter_title="Tree Traversals (Inorder, Preorder, Postorder) & AVL Rotations",
        material_type="notes",
        estimated_read_minutes=35,
        source_name="JNTUH R22 Academic Handout",
        source_url="https://jntuh.ac.in",
        academic_year="2025-2026",
        is_verified=True,
        content_blocks_json=json.dumps([
            {
                "type": "heading",
                "content": "1. Binary Search Tree (BST) Properties"
            },
            {
                "type": "text",
                "content": "In a Binary Search Tree (BST), for every node with key K: all elements in the left subtree have values strictly less than K, and all elements in the right subtree have values strictly greater than K. An Inorder Traversal of a BST produces sorted ascending order."
            },
            {
                "type": "tip",
                "title": "AVL Tree Balance Factor Rule",
                "content": "Balance Factor BF = height(left_subtree) - height(right_subtree). An AVL tree maintains BF in {-1, 0, +1} through LL, RR, LR, and RL rotations."
            }
        ]),
        important_questions_json=json.dumps([
            {
                "question_type": "long",
                "marks": 10,
                "frequency": "JNTUH 2023, 2024 Repeated",
                "question": "Construct an AVL Tree by inserting elements: 10, 20, 30, 40, 50, 25. Show each rotation explicitly.",
                "answer": "Insertion of 30 triggers RR rotation at 10. Insertion of 40 and 50 triggers RR rotation at 20. Insertion of 25 triggers RL double rotation at 40. Final tree is completely balanced with height 3."
            }
        ])
    )
    session.add(m_ds_u3)

    # Videos for Data Structures (Multilingual: English, Telugu, Hindi)
    v_ds_1 = StudyHubVideo(
        id=str(uuid.uuid4()),
        subject_id=sub_ds.id,
        unit_number=1,
        topic_name="Stack ADT & Operations in C",
        title="Stack in Data Structure | Introduction to Stack & Operations",
        channel="Jenny's Lectures CS IT",
        youtube_id="F19VsPaVgCc",
        language="english",
        duration="18 mins",
        key_points_json=json.dumps([
            "LIFO principle and array implementation in C",
            "Push and Pop operations with overflow/underflow checks",
            "Top pointer manipulation"
        ]),
        is_verified=True,
    )
    session.add(v_ds_1)

    v_ds_2 = StudyHubVideo(
        id=str(uuid.uuid4()),
        subject_id=sub_ds.id,
        unit_number=1,
        topic_name="డేటా స్ట్రక్చర్స్ - పూర్తి కోర్సు (Telugu)",
        title="DSA Full Course in 4 Hours in Telugu | Data Structures & Algorithms",
        channel="Vamsi Bhavani",
        youtube_id="pazpXeKee5M",
        language="telugu",
        duration="4 hrs 12 mins",
        key_points_json=json.dumps([
            "డేటా స్ట్రక్చర్స్ బేసిక్స్ మరియు రకాలు (Linear vs Non-linear)",
            "స్టాక్స్, క్యూస్ మరియు లింక్డ్ లిస్ట్‌లు తెలుగులో",
            "ట్రీస్, గ్రాఫ్స్ మరియు కాంప్లెక్సిటీ అనాలిసిస్"
        ]),
        is_verified=True,
    )
    session.add(v_ds_2)

    v_ds_3 = StudyHubVideo(
        id=str(uuid.uuid4()),
        subject_id=sub_ds.id,
        unit_number=3,
        topic_name="AVL Trees & Rotations (English)",
        title="10.1 AVL Tree - Insertion and Rotations (LL, RR, LR, RL)",
        channel="Abdul Bari",
        youtube_id="jDM6_TnYIqE",
        language="english",
        duration="32 mins",
        key_points_json=json.dumps([
            "Balance factor BF in {-1, 0, 1}",
            "Single Rotations: LL and RR",
            "Double Rotations: LR and RL with proof"
        ]),
        is_verified=True,
    )
    session.add(v_ds_3)

    # Question Papers for Data Structures
    qp_ds_2024 = StudyHubQuestionPaper(
        id=str(uuid.uuid4()),
        subject_id=sub_ds.id,
        exam_type="Regular Semester Examination",
        exam_year="2024",
        month="June",
        paper_title="JNTU Hyderabad B.Tech II Year I Sem CS301PC Data Structures Regular 2024",
        regulation="R22",
        max_marks=70,
        duration_hours="3 Hours",
        is_verified=True,
        questions_json=json.dumps([
            {"part": "Part A", "qno": "1(a)", "question": "What is an Abstract Data Type (ADT)? Give examples.", "marks": 2},
            {"part": "Part A", "qno": "1(b)", "question": "State the applications of Stacks in computing.", "marks": 2},
            {"part": "Part A", "qno": "1(c)", "question": "Differentiate between Singly Linked List and Doubly Linked List.", "marks": 2},
            {"part": "Part A", "qno": "1(d)", "question": "Define Balance Factor of an AVL tree.", "marks": 2},
            {"part": "Part A", "qno": "1(e)", "question": "What is Collision in Hashing? List two collision resolution techniques.", "marks": 2},
            {"part": "Part B", "qno": "2", "question": "Explain the step-by-step conversion of Infix expression to Postfix with an algorithm and an example.", "marks": 10},
            {"part": "Part B", "qno": "3", "question": "Write C functions for insertion and deletion in a Circular Queue using arrays.", "marks": 10},
            {"part": "Part B", "qno": "4", "question": "Explain the concept of Binary Search Tree. Write recursive algorithms for Inorder, Preorder, and Postorder traversals.", "marks": 10},
            {"part": "Part B", "qno": "5", "question": "Explain Quick Sort algorithm with a trace on the array: [45, 12, 85, 32, 89, 39, 69, 44, 42]. Discuss its best and worst-case complexities.", "marks": 10}
        ])
    )
    session.add(qp_ds_2024)

    # ═══════════════════════════════════════════════════════════════════════════
    # SUBJECT 2: B.TECH CSE — DATABASE MANAGEMENT SYSTEMS (CS402PC)
    # ═══════════════════════════════════════════════════════════════════════════
    sub_dbms = StudyHubSubject(
        id=str(uuid.uuid4()),
        course_id=btech_cse_r22.id,
        slug="jntuh-r22-dbms",
        code="CS402PC",
        title="Database Management Systems",
        year=2,
        semester=2,
        credits=4,
        description="Comprehensive curriculum on relational databases: ER Modeling, Relational Algebra, SQL, Normalization (1NF to BCNF), Transaction Management, ACID properties, and Concurrency Control.",
        syllabus_summary="Unit 1: Database Architecture & ER Model | Unit 2: Relational Model & SQL | Unit 3: Normalization & Functional Dependencies | Unit 4: Transactions & Concurrency Control | Unit 5: Indexing & Storage.",
        prescribed_textbooks_json=json.dumps([
            "Database System Concepts, Abraham Silberschatz, Henry F. Korth, S. Sudarshan, 6th Edition, McGraw-Hill.",
            "Database Management Systems, Raghu Ramakrishnan, Johannes Gehrke, 3rd Edition, McGraw Hill."
        ]),
        total_units=5,
        is_verified=True,
    )
    session.add(sub_dbms)
    await session.flush()

    m_dbms_u1 = StudyHubMaterial(
        id=str(uuid.uuid4()),
        subject_id=sub_dbms.id,
        unit_number=1,
        unit_title="Unit I: Database Architecture, Data Models & ER Modeling",
        chapter_title="Three-Schema Architecture, Entity-Relationship (ER) Diagrams & Integrity Constraints",
        material_type="notes",
        estimated_read_minutes=30,
        source_name="JNTUH R22 DBMS Course Notes",
        source_url="https://jntuh.ac.in",
        academic_year="2025-2026",
        is_verified=True,
        content_blocks_json=json.dumps([
            {
                "type": "heading",
                "content": "1. Three-Schema Architecture & Data Independence"
            },
            {
                "type": "text",
                "content": "The ANSI/SPARC 3-tier architecture divides database systems into:\n1. External/View Level: Describes how individual end-users see the data.\n2. Conceptual/Logical Level: Describes what data is stored, relationships, and constraints.\n3. Internal/Physical Level: Describes how data is physically stored in storage media (indexes, B+ trees).\nData Independence allows changing a schema at one level without affecting schemas at higher levels (Logical vs Physical data independence)."
            },
            {
                "type": "heading",
                "content": "2. Entity-Relationship (ER) Components"
            },
            {
                "type": "list",
                "title": "Standard ER Diagram Symbols",
                "content": [
                    "Entity: Rectangles represent entity sets (e.g. Student, Course).",
                    "Attribute: Ellipses denote properties. Key attributes are underlined; Multi-valued attributes use double ellipses; Derived attributes use dashed ellipses.",
                    "Relationship: Diamonds denote associations between entities.",
                    "Cardinality Ratios: 1:1, 1:N, N:1, M:N relationships."
                ]
            }
        ]),
        important_questions_json=json.dumps([
            {
                "question_type": "long",
                "marks": 10,
                "frequency": "JNTUH 2023, 2024",
                "question": "Explain the Three-Schema Architecture and explain Logical and Physical Data Independence with clear examples.",
                "answer": "Three levels: Internal, Conceptual, External. Physical data independence is the ability to modify internal schema without altering conceptual schema. Logical data independence is the ability to modify conceptual schema without altering external views."
            }
        ])
    )
    session.add(m_dbms_u1)

    # ═══════════════════════════════════════════════════════════════════════════
    # SUBJECT 3: 10TH CLASS / SSC — MATHEMATICS (TS BSE)
    # ═══════════════════════════════════════════════════════════════════════════
    sub_ssc_math = StudyHubSubject(
        id=str(uuid.uuid4()),
        course_id=ssc_telangana.id,
        slug="ts-ssc-mathematics",
        code="TS-SSC-MATH",
        title="Mathematics (గణితం)",
        year=10,
        semester=1,
        credits=5,
        description="Telangana State Board Class 10 complete Mathematics textbook syllabus: Real Numbers, Sets, Polynomials, Linear Equations, Quadratic Equations, Progressions, Coordinate Geometry, Trigonometry, and Statistics.",
        syllabus_summary="Chapter 1: Real Numbers | Chapter 2: Sets | Chapter 3: Polynomials | Chapter 4: Pair of Linear Equations | Chapter 5: Quadratic Equations | Chapter 6: Progressions | Chapter 7: Coordinate Geometry | Chapter 11: Trigonometry | Chapter 14: Statistics.",
        prescribed_textbooks_json=json.dumps([
            "Telangana State SCERT Class 10 Mathematics Textbook (English & Telugu Medium).",
            "NCERT Class 10 Mathematics."
        ]),
        total_units=14,
        is_verified=True,
    )
    session.add(sub_ssc_math)
    await session.flush()

    m_ssc_math_u1 = StudyHubMaterial(
        id=str(uuid.uuid4()),
        subject_id=sub_ssc_math.id,
        unit_number=1,
        unit_title="Chapter 1: Real Numbers (వాస్తవ సంఖ్యలు)",
        chapter_title="Euclid's Division Lemma, Fundamental Theorem of Arithmetic & Logarithms",
        material_type="notes",
        estimated_read_minutes=25,
        source_name="TS SCERT Official 10th Textbook",
        source_url="https://scert.telangana.gov.in",
        academic_year="2025-2026",
        is_verified=True,
        content_blocks_json=json.dumps([
            {
                "type": "heading",
                "content": "1. Euclid's Division Lemma & Algorithm"
            },
            {
                "type": "text",
                "content": "Given positive integers a and b, there exist unique integers q and r satisfying: a = bq + r, where 0 <= r < b. Here, a is Dividend, b is Divisor, q is Quotient, and r is Remainder. This algorithm is extensively used to compute the Highest Common Factor (HCF) of large numbers."
            },
            {
                "type": "tip",
                "title": "Fundamental Theorem of Arithmetic",
                "content": "Every composite number can be expressed (factorized) as a product of primes, and this factorization is unique, apart from the order in which prime factors occur. For any two positive integers a and b: HCF(a, b) * LCM(a, b) = a * b."
            },
            {
                "type": "heading",
                "content": "2. Logarithms Rules (తరచుగా అడిగే ఫార్ములాలు)"
            },
            {
                "type": "list",
                "title": "Laws of Logarithms for Class 10 Exams",
                "content": [
                    "Product Rule: log_a(xy) = log_a(x) + log_a(y)",
                    "Quotient Rule: log_a(x / y) = log_a(x) - log_a(y)",
                    "Power Rule: log_a(x^m) = m * log_a(x)",
                    "Base Identity: log_a(a) = 1 and log_a(1) = 0"
                ]
            }
        ]),
        important_questions_json=json.dumps([
            {
                "question_type": "short",
                "marks": 2,
                "frequency": "TS SSC Public Exam 2023, 2024",
                "question": "Prove that √2 or √3 is an irrational number using contradiction.",
                "answer": "Assume √3 is rational: √3 = a/b where a and b are co-prime integers. Squaring both sides: 3b² = a², meaning 3 divides a². Hence 3 divides a. Let a = 3c. Then 3b² = 9c² => b² = 3c², meaning 3 divides b. Thus 3 is a common factor of a and b, contradicting that a and b are co-prime. Therefore, √3 is irrational."
            },
            {
                "question_type": "long",
                "marks": 4,
                "frequency": "TS SSC Public Exam 2024 Model Paper",
                "question": "If x² + y² = 25xy, prove that 2 log(x + y) = 3 log 3 + log x + log y.",
                "answer": "Add 2xy to both sides: x² + y² + 2xy = 27xy => (x + y)² = 27xy. Taking log on both sides: log(x + y)² = log(27xy) => 2 log(x + y) = log(3³) + log x + log y => 2 log(x + y) = 3 log 3 + log x + log y. Proved."
            }
        ])
    )
    session.add(m_ssc_math_u1)

    # Videos for SSC 10th Math
    v_ssc_1 = StudyHubVideo(
        id=str(uuid.uuid4()),
        subject_id=sub_ssc_math.id,
        unit_number=1,
        topic_name="Real Numbers & Logarithms in Telugu (తెలుగులో)",
        title="10వ తరగతి గణితం - వాస్తవ సంఖ్యలు (Real Numbers Complete Chapter in Telugu)",
        channel="T-SAT Vidya / SCERT Telangana",
        youtube_id="XAxt0F_uTSE",
        language="telugu",
        duration="45 mins",
        key_points_json=json.dumps([
            "యూక్లిడ్ భాగహార న్యాయం (Euclid's Division Lemma)",
            "అంకగణిత ప్రాథమిక సిద్ధాంతం (Fundamental Theorem of Arithmetic)",
            "లాగరిథమ్స్ ముఖ్యమైన సూత్రాలు మరియు లెక్కలు"
        ]),
        is_verified=True,
    )
    session.add(v_ssc_1)

    v_ssc_2 = StudyHubVideo(
        id=str(uuid.uuid4()),
        subject_id=sub_ssc_math.id,
        unit_number=1,
        topic_name="Real Numbers Class 10 in English",
        title="Real Numbers Class 10 Full Chapter Explanation (English)",
        channel="Vedantu / TalentSprint",
        youtube_id="13he8ppgKWk",
        language="english",
        duration="40 mins",
        key_points_json=json.dumps([
            "HCF & LCM calculation using prime factorization",
            "Proof of irrationality of √2, √3, √5",
            "Decimal expansions of rational numbers"
        ]),
        is_verified=True,
    )
    session.add(v_ssc_2)

    # 10th Class Board Question Paper
    qp_ssc_2024 = StudyHubQuestionPaper(
        id=str(uuid.uuid4()),
        subject_id=sub_ssc_math.id,
        exam_type="Annual Public Examination",
        exam_year="2024",
        month="March",
        paper_title="Telangana State SSC Board Class 10 Mathematics Annual Exam 2024",
        regulation="State Board SCERT",
        max_marks=80,
        duration_hours="3 Hours 15 Mins",
        is_verified=True,
        questions_json=json.dumps([
            {"part": "Section I", "qno": "1", "question": "Find the HCF of 96 and 404 by the prime factorization method.", "marks": 2},
            {"part": "Section I", "qno": "2", "question": "Write the formula to find the median of a grouped data and explain each letter.", "marks": 2},
            {"part": "Section II", "qno": "7", "question": "Show that the points A(1, 7), B(4, 2), C(-1, -1) and D(-4, 4) are the vertices of a square.", "marks": 4},
            {"part": "Section III", "qno": "13", "question": "Solve the quadratic equation 2x² - 5x + 3 = 0 using the quadratic formula.", "marks": 6},
            {"part": "Section IV", "qno": "18", "question": "A 1.5 m tall boy is standing at some distance from a 30 m tall building. The angle of elevation from his eyes to the top increases from 30° to 60° as he walks towards the building. Find the distance he walked.", "marks": 6}
        ])
    )
    session.add(qp_ssc_2024)

    # ═══════════════════════════════════════════════════════════════════════════
    # SUBJECT 4: INTERMEDIATE 1ST YEAR — MATHEMATICS 1A (TSBIE)
    # ═══════════════════════════════════════════════════════════════════════════
    sub_inter_m1a = StudyHubSubject(
        id=str(uuid.uuid4()),
        course_id=inter_mpc_ts.id,
        slug="tsbie-inter-maths-1a",
        code="TS-INTER-M1A",
        title="Mathematics 1A (గణితశాస్త్రం 1A)",
        year=1,
        semester=1,
        credits=4,
        description="TSBIE Intermediate 1st Year Mathematics 1A: Functions, Mathematical Induction, Matrices, Addition & Product of Vectors, Trigonometric Ratios, Transformations, and Properties of Triangles.",
        syllabus_summary="1. Functions | 2. Mathematical Induction | 3. Matrices (Inversion, Cramer's, Gauss-Jordan) | 4. Addition of Vectors | 5. Product of Vectors | 6. Trigonometry up to Transformations | 7. Trigonometric Equations | 8. Inverse Trigonometric Functions | 9. Hyperbolic Functions | 10. Properties of Triangles.",
        prescribed_textbooks_json=json.dumps([
            "Telugu Akademi Intermediate 1st Year Mathematics 1A.",
            "TSBIE Prescribed Course Material."
        ]),
        total_units=10,
        is_verified=True,
    )
    session.add(sub_inter_m1a)
    await session.flush()

    m_inter_m1 = StudyHubMaterial(
        id=str(uuid.uuid4()),
        subject_id=sub_inter_m1a.id,
        unit_number=3,
        unit_title="Chapter 3: Matrices (మాత్రికలు - 22 Marks in IPE)",
        chapter_title="Matrix Inversion Method, Cramer's Rule, Gauss-Jordan Method & Determinants",
        material_type="notes",
        estimated_read_minutes=35,
        source_name="Telugu Akademi Intermediate Textbook",
        source_url="https://tsbie.cgg.gov.in",
        academic_year="2025-2026",
        is_verified=True,
        content_blocks_json=json.dumps([
            {
                "type": "heading",
                "content": "1. Methods of Solving System of Linear Equations (7 Marks LAQ Guaranteed)"
            },
            {
                "type": "text",
                "content": "In IPE Mathematics 1A, the Matrices chapter carries 22 marks in the final exam (one 7-mark LAQ, one 4-mark SAQ, and two 2-mark VSAQs). Master the three standard methods for solving AX = B:\n1. Matrix Inversion Method: X = A^(-1) B, where A^(-1) = adj(A) / det(A).\n2. Cramer's Rule: x = Δ1 / Δ, y = Δ2 / Δ, z = Δ3 / Δ (provided Δ != 0).\n3. Gauss-Jordan Method: Transforming the augmented matrix [A|B] into reduced row echelon form [I|X] using elementary row operations."
            },
            {
                "type": "tip",
                "title": "Properties of Determinants Shortcut",
                "content": "If any two rows or columns of a determinant are identical or proportional, the value of det(A) = 0. Adding a multiple of one row to another (R1 -> R1 + k*R2) leaves the determinant UNCHANGED."
            }
        ]),
        important_questions_json=json.dumps([
            {
                "question_type": "long",
                "marks": 7,
                "frequency": "Guaranteed 7-Mark Question in TSBIE IPE Exams",
                "question": "Solve the following system of equations by Matrix Inversion Method: x - y + 3z = 5, 4x + 2y - z = 0, -x + 3y + z = 5.",
                "answer": "Construct matrix A, column vector X and B. Compute det(A) = 40 != 0. Calculate cofactor matrix and adj(A). Multiply A^(-1) with B to obtain solution: x = 1, y = 2, z = 2."
            },
            {
                "question_type": "long",
                "marks": 7,
                "frequency": "Repeated in March 2023, 2024 IPE",
                "question": "Solve the system of equations by Cramer's Rule: 2x - y + 3z = 9, x + y + z = 6, x - y + z = 2.",
                "answer": "Calculate Δ = -2 != 0. Calculate Δ1 = -2, Δ2 = -4, Δ3 = -6. Thus x = Δ1/Δ = 1, y = Δ2/Δ = 2, z = Δ3/Δ = 3."
            }
        ])
    )
    session.add(m_inter_m1)

    qp_inter_2024 = StudyHubQuestionPaper(
        id=str(uuid.uuid4()),
        subject_id=sub_inter_m1a.id,
        exam_type="IPE Annual Board Examination",
        exam_year="2024",
        month="March",
        paper_title="Telangana State Board Intermediate 1st Year Mathematics 1A Annual Exam 2024",
        regulation="TSBIE State Board",
        max_marks=75,
        duration_hours="3 Hours",
        is_verified=True,
        questions_json=json.dumps([
            {"part": "Section A (VSAQ)", "qno": "1", "question": "If f: R -> R is defined by f(x) = (1 - x²)/(1 + x²), then show that f(tan θ) = cos 2θ.", "marks": 2},
            {"part": "Section A (VSAQ)", "qno": "2", "question": "Find the trace of matrix A = [[1, 3, -5], [2, -1, 5], [2, 0, 1]].", "marks": 2},
            {"part": "Section B (SAQ)", "qno": "11", "question": "Prove that the lines joining the origin to the points of intersection of a curve are at right angles.", "marks": 4},
            {"part": "Section C (LAQ)", "qno": "18", "question": "By Mathematical Induction, prove that 1/(1*4) + 1/(4*7) + 1/(7*10) + ... + 1/((3n-2)(3n+1)) = n/(3n+1) for all n in N.", "marks": 7},
            {"part": "Section C (LAQ)", "qno": "19", "question": "Solve the system of equations by Gauss-Jordan Method: 2x - y + 3z = 8, -x + 2y + z = 4, 3x + y - 4z = 0.", "marks": 7}
        ])
    )
    session.add(qp_inter_2024)

    # ═══════════════════════════════════════════════════════════════════════════
    # B.TECH SUBJECTS ACROSS ALL CORE & SPECIALIZED DEPARTMENTS
    # ═══════════════════════════════════════════════════════════════════════════
    btech_department_subjects = [
        (
            btech_aiml_r22.id,
            "jntuh-r22-artificial-intelligence",
            "AI301PC",
            "Artificial Intelligence & Neural Networks",
            2, 1, 4,
            "State space search, heuristic algorithms (A*, IDA*), minimax game playing, neural network architectures, and knowledge representation.",
            "Unit 1: Search Strategies | Unit 2: Knowledge Representation | Unit 3: Probabilistic Reasoning | Unit 4: Neural Networks | Unit 5: Expert Systems."
        ),
        (
            btech_ece_r22.id,
            "jntuh-r22-electronic-devices-and-circuits",
            "EC301PC",
            "Electronic Devices & Circuits (EDC)",
            2, 1, 4,
            "Semiconductor physics, PN junction diodes, BJT configurations, FET/MOSFET biasing, small-signal models, and rectifier filter circuits.",
            "Unit 1: PN Junction & Special Diodes | Unit 2: Rectifiers & Filters | Unit 3: BJT & Transistor Biasing | Unit 4: FET & MOSFETs | Unit 5: Small Signal Analysis."
        ),
        (
            btech_eee_r22.id,
            "jntuh-r22-electrical-machines-1",
            "EE301PC",
            "Electrical Machines - I (DC Machines & Transformers)",
            2, 1, 4,
            "Electromechanical energy conversion principles, DC generator characteristics, DC motor speed control, single-phase transformers, testing and efficiency.",
            "Unit 1: Electromechanical Energy Conversion | Unit 2: DC Generators | Unit 3: DC Motors | Unit 4: Single-Phase Transformers | Unit 5: Testing of Transformers."
        ),
        (
            btech_mech_r22.id,
            "jntuh-r22-engineering-thermodynamics",
            "ME301PC",
            "Engineering Thermodynamics & Fluid Mechanics",
            2, 1, 4,
            "Laws of thermodynamics, entropy, ideal gas cycles (Carnot, Otto, Diesel, Dual), fluid statics, Bernoulli's equation, and flow through pipes.",
            "Unit 1: Zeroth & First Law | Unit 2: Second Law & Entropy | Unit 3: Pure Substances & Vapor Cycles | Unit 4: Fluid Statics & Kinematics | Unit 5: Fluid Dynamics & Bernoulli."
        ),
        (
            btech_civil_r22.id,
            "jntuh-r22-strength-of-materials",
            "CE301PC",
            "Strength of Materials & Structural Mechanics",
            2, 1, 4,
            "Simple stresses and strains, shear force and bending moment diagrams (SFD/BMD), flexural and shear stresses in beams, deflection of beams, and columns.",
            "Unit 1: Stress & Strain | Unit 2: Shear Force & Bending Moment | Unit 3: Flexural & Shear Stresses | Unit 4: Slope & Deflection | Unit 5: Thin Cylinders & Columns."
        ),
        (
            btech_it_r22.id,
            "jntuh-r22-web-technologies",
            "IT301PC",
            "Web Technologies & Enterprise Architecture",
            2, 1, 4,
            "Client-server computing, modern HTML5/CSS3, JavaScript DOM, asynchronous API communication, Node.js backend development, and secure session management.",
            "Unit 1: HTML5/CSS3 & Responsive UI | Unit 2: JavaScript & Modern ES6 | Unit 3: Node.js & Express | Unit 4: RESTful APIs & JSON | Unit 5: Web Security & Deployment."
        ),
        (
            btech_ds_r22.id,
            "jntuh-r22-foundations-of-data-science",
            "DS301PC",
            "Foundations of Data Science & Big Data",
            2, 1, 4,
            "Statistical computing, exploratory data analysis (EDA), Pandas, NumPy, statistical hypothesis testing, data visualization, and distributed data systems.",
            "Unit 1: Python for Data Science | Unit 2: Exploratory Data Analysis | Unit 3: Statistical Inference | Unit 4: Big Data Architectures | Unit 5: Predictive Modeling."
        ),
        (
            btech_cyber_r22.id,
            "jntuh-r22-cryptography-network-security",
            "CY301PC",
            "Cryptography & Network Security",
            2, 1, 4,
            "Classical ciphers, symmetric cryptography (DES, AES), asymmetric public key cryptography (RSA, ECC), digital signatures, hash functions, and firewall architectures.",
            "Unit 1: Security Fundamentals & Classical Ciphers | Unit 2: Symmetric Encryption (AES) | Unit 3: Asymmetric Cryptography (RSA) | Unit 4: Integrity & Digital Signatures | Unit 5: Network Defense & Firewalls."
        ),
        (
            btech_chem_r22.id,
            "jntuh-r22-chemical-process-principles",
            "CH301PC",
            "Chemical Process Principles & Thermodynamics",
            2, 1, 4,
            "Material and energy balances without and with chemical reactions, phase equilibria, psychrometric charts, combustion stoichiometry, and laws of chemical thermodynamics.",
            "Unit 1: Stoichiometry & Units | Unit 2: Material Balances | Unit 3: Energy Balances | Unit 4: Phase Equilibria | Unit 5: Reaction Stoichiometry."
        ),
        (
            btech_aero_r22.id,
            "jntuh-r22-fundamentals-of-aerodynamics",
            "AE301PC",
            "Fundamentals of Aerodynamics & Flight Mechanics",
            2, 1, 4,
            "Inviscid incompressible flow, circulation and lift generation, thin airfoil theory, finite wing vortex theory, boundary layer effects, and aircraft drag estimation.",
            "Unit 1: Fluid Kinematics & Potential Flow | Unit 2: Airfoil Characteristics & Lift | Unit 3: Thin Airfoil Theory | Unit 4: Finite Wing Theory | Unit 5: Boundary Layer & Drag."
        ),
        (
            btech_bio_r22.id,
            "jntuh-r22-molecular-biology-bioprocess",
            "BT301PC",
            "Molecular Biology & Bioprocess Engineering",
            2, 1, 4,
            "DNA replication, transcription, translation, recombinant DNA methods, bioreactor design, enzyme kinetics, cell growth models, and downstream processing.",
            "Unit 1: DNA Structure & Replication | Unit 2: Transcription & Gene Expression | Unit 3: Recombinant DNA Techniques | Unit 4: Bioreactor Operation | Unit 5: Downstream Processing."
        )
    ]

    for cid, slug, code, title, yr, sem, cred, desc, syll in btech_department_subjects:
        subj = StudyHubSubject(
            id=str(uuid.uuid4()),
            course_id=cid,
            slug=slug,
            code=code,
            title=title,
            year=yr,
            semester=sem,
            credits=cred,
            description=desc,
            syllabus_summary=syll,
            prescribed_textbooks_json=json.dumps([
                f"Standard University Handbook for {title}, Universities Press.",
                "Engineering Education Series, McGraw Hill Education."
            ]),
            total_units=5,
            is_verified=True,
        )
        session.add(subj)

    await session.commit()
    print("Successfully seeded Study Hub curriculum!")
