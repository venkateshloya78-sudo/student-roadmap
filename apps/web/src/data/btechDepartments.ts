export interface BTechDepartment {
  code: string;
  name: string;
  shortName: string;
  category: string;
  description: string;
  iconName: string;
  popularCareers: string[];
  coreSubjects: string[];
}

export interface BTechDepartmentCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  departments: BTechDepartment[];
}

export const BTECH_CATEGORIES: BTechDepartmentCategory[] = [
  {
    id: 'computing',
    name: 'Computer Science, AI & IT',
    icon: 'Cpu',
    description: 'Software development, artificial intelligence, algorithms, networks, and data systems.',
    departments: [
      {
        code: 'CSE',
        name: 'Computer Science & Engineering',
        shortName: 'CSE',
        category: 'Computer Science, AI & IT',
        description: 'Design, analysis, and implementation of algorithms, software architectures, distributed computing, and computer systems.',
        iconName: 'Cpu',
        popularCareers: ['Software Engineer', 'Full Stack Developer', 'Systems Architect', 'Cloud Engineer'],
        coreSubjects: ['Data Structures & Algorithms', 'Operating Systems', 'DBMS', 'Computer Networks', 'Compiler Design', 'Theory of Computation']
      },
      {
        code: 'AI_ML',
        name: 'Artificial Intelligence & Machine Learning',
        shortName: 'AI & ML',
        category: 'Computer Science, AI & IT',
        description: 'Advanced machine learning, deep neural networks, computer vision, natural language processing, and cognitive systems.',
        iconName: 'Sparkles',
        popularCareers: ['AI/ML Engineer', 'Machine Learning Researcher', 'Data Scientist', 'NLP Engineer'],
        coreSubjects: ['Mathematics for ML', 'Machine Learning Algorithms', 'Deep Learning', 'Natural Language Processing', 'Computer Vision', 'Reinforcement Learning']
      },
      {
        code: 'DS',
        name: 'Data Science',
        shortName: 'Data Science',
        category: 'Computer Science, AI & IT',
        description: 'Big data analytics, statistical modeling, data pipelines, predictive intelligence, and visual analytics.',
        iconName: 'Database',
        popularCareers: ['Data Scientist', 'Data Analyst', 'Big Data Engineer', 'BI Developer'],
        coreSubjects: ['Statistical Foundations', 'Data Mining & Warehousing', 'Big Data Technologies (Hadoop/Spark)', 'Predictive Analytics', 'Data Visualization']
      },
      {
        code: 'IT',
        name: 'Information Technology',
        shortName: 'IT',
        category: 'Computer Science, AI & IT',
        description: 'Application development, enterprise information systems, web technologies, network administration, and IT infrastructure.',
        iconName: 'Globe',
        popularCareers: ['IT Consultant', 'Full Stack Developer', 'Network Administrator', 'DevOps Specialist'],
        coreSubjects: ['Web Technologies', 'Software Engineering', 'Information Security', 'Cloud Computing', 'Database Management Systems']
      },
      {
        code: 'CYBER',
        name: 'Cyber Security',
        shortName: 'Cyber Security',
        category: 'Computer Science, AI & IT',
        description: 'Information security, cryptographic protocols, ethical hacking, vulnerability assessment, cyber defense, and digital forensics.',
        iconName: 'Shield',
        popularCareers: ['Cybersecurity Analyst', 'Security Engineer', 'Penetration Tester', 'SOC Analyst'],
        coreSubjects: ['Cryptography & Network Security', 'Ethical Hacking', 'Digital Forensics', 'Cyber Laws & Compliance', 'Application Security']
      },
      {
        code: 'IOT',
        name: 'Internet of Things (IoT)',
        shortName: 'IoT',
        category: 'Computer Science, AI & IT',
        description: 'Smart connected devices, embedded sensor networks, edge computing, microcontroller programming, and industrial IoT protocols.',
        iconName: 'Wifi',
        popularCareers: ['IoT Solutions Architect', 'Embedded Systems Engineer', 'Firmware Developer', 'Smart Systems Specialist'],
        coreSubjects: ['Microcontrollers & Sensors', 'IoT Architecture & Protocols', 'Edge & Cloud Analytics', 'Wireless Sensor Networks', 'Embedded Linux']
      },
      {
        code: 'SE',
        name: 'Software Engineering',
        shortName: 'Software Engg',
        category: 'Computer Science, AI & IT',
        description: 'Software development lifecycle, Agile methodologies, software testing, architecture patterns, and DevOps pipelines.',
        iconName: 'Code',
        popularCareers: ['Software Development Engineer', 'QA Automation Engineer', 'DevOps Engineer', 'Product Engineer'],
        coreSubjects: ['Agile Methodologies', 'Software Design Patterns', 'Software Quality & Testing', 'DevOps & CI/CD', 'Microservices Architecture']
      },
      {
        code: 'BLOCKCHAIN',
        name: 'Blockchain Technology',
        shortName: 'Blockchain',
        category: 'Computer Science, AI & IT',
        description: 'Distributed ledger technology, smart contracts, decentralized finance (DeFi), cryptography, and Web3 systems.',
        iconName: 'Layers',
        popularCareers: ['Blockchain Developer', 'Smart Contract Auditor', 'Web3 Systems Architect'],
        coreSubjects: ['Decentralized Ledger Tech', 'Smart Contract Development', 'Consensus Algorithms', 'Applied Cryptography', 'Tokenomics']
      }
    ]
  },
  {
    id: 'electrical_electronics',
    name: 'Electronics & Electrical',
    icon: 'Zap',
    description: 'Circuits, semiconductor devices, communication networks, power grids, and VLSI design.',
    departments: [
      {
        code: 'ECE',
        name: 'Electronics & Communication Engineering',
        shortName: 'ECE',
        category: 'Electronics & Electrical',
        description: 'Analog and digital communications, signal processing, VLSI design, semiconductor devices, radar, and RF systems.',
        iconName: 'Radio',
        popularCareers: ['VLSI Design Engineer', 'Embedded Systems Engineer', 'Telecom Engineer', 'Signal Processing Engineer'],
        coreSubjects: ['Digital Logic Design', 'Analog & Digital Communication', 'Signals & Systems', 'VLSI Design', 'Electromagnetic Fields', 'Microprocessors & Microcontrollers']
      },
      {
        code: 'EEE',
        name: 'Electrical & Electronics Engineering',
        shortName: 'EEE',
        category: 'Electronics & Electrical',
        description: 'Power generation, high voltage transmission, electrical machines, power electronics, renewable grids, and control systems.',
        iconName: 'Zap',
        popularCareers: ['Power Systems Engineer', 'Control Systems Engineer', 'Electrical Design Engineer', 'Renewable Energy Specialist'],
        coreSubjects: ['Electrical Machines', 'Power Systems', 'Power Electronics', 'Control Systems', 'High Voltage Engineering', 'Renewable Energy Systems']
      },
      {
        code: 'EIE',
        name: 'Electronics & Instrumentation Engineering',
        shortName: 'EIE',
        category: 'Electronics & Electrical',
        description: 'Industrial automation, sensor calibration, process control instrumentation, biomedical devices, and telemetry.',
        iconName: 'Gauge',
        popularCareers: ['Instrumentation Engineer', 'Automation Engineer', 'Process Control Specialist', 'PLC/SCADA Engineer'],
        coreSubjects: ['Transducers & Sensors', 'Industrial Instrumentation', 'Process Control', 'Biomedical Instrumentation', 'PLC and Distributed Control Systems']
      },
      {
        code: 'VLSI',
        name: 'VLSI Design & Technology',
        shortName: 'VLSI',
        category: 'Electronics & Electrical',
        description: 'Semiconductor manufacturing, ASIC design, FPGA synthesis, RTL coding, physical design, and chip verification.',
        iconName: 'Cpu',
        popularCareers: ['ASIC Physical Design Engineer', 'RTL Design Engineer', 'Verification Engineer', 'Semiconductor Process Engineer'],
        coreSubjects: ['CMOS VLSI Design', 'Digital IC Design', 'Verilog / VHDL & SystemVerilog', 'Analog IC Design', 'Testing & Verification of ICs']
      },
      {
        code: 'ETE',
        name: 'Electronics & Telecommunication Engineering',
        shortName: 'Telecommunication',
        category: 'Electronics & Electrical',
        description: '5G/6G wireless networks, fiber optic communications, satellite systems, microwave engineering, and antenna design.',
        iconName: 'Antenna',
        popularCareers: ['Telecommunications Engineer', 'RF Engineer', 'Network Planning Engineer', 'Wireless Communications Specialist'],
        coreSubjects: ['Optical Fiber Communication', 'Wireless & Mobile Communication', 'Microwave & Radar Engineering', 'Antenna Theory', 'Digital Signal Processors']
      }
    ]
  },
  {
    id: 'mechanical_aerospace',
    name: 'Mechanical, Aerospace & Robotics',
    icon: 'Cog',
    description: 'Thermal systems, machine design, kinematics, aerospace vehicles, robotics, and manufacturing.',
    departments: [
      {
        code: 'ME',
        name: 'Mechanical Engineering',
        shortName: 'Mechanical',
        category: 'Mechanical, Aerospace & Robotics',
        description: 'Thermodynamics, heat transfer, fluid mechanics, CAD/CAM, machine kinematics, manufacturing processes, and automobile design.',
        iconName: 'Cog',
        popularCareers: ['Mechanical Design Engineer', 'Thermal Engineer', 'CAD/CAE Specialist', 'Manufacturing Engineer'],
        coreSubjects: ['Thermodynamics', 'Fluid Mechanics & Hydraulic Machinery', 'Strength of Materials', 'Kinematics & Dynamics of Machinery', 'Machine Design', 'Manufacturing Technology']
      },
      {
        code: 'MECHATRONICS',
        name: 'Mechatronics Engineering',
        shortName: 'Mechatronics',
        category: 'Mechanical, Aerospace & Robotics',
        description: 'Synergistic combination of precision mechanical engineering, electronics, computer control, and electromechanical systems.',
        iconName: 'Cpu',
        popularCareers: ['Mechatronics Engineer', 'Robotics Systems Engineer', 'Automation Architect', 'Control Systems Engineer'],
        coreSubjects: ['Sensors & Actuators', 'Mechatronic System Design', 'Microcontroller Applications', 'Robotics & Machine Vision', 'Hydraulics & Pneumatics']
      },
      {
        code: 'AEROSPACE',
        name: 'Aerospace Engineering',
        shortName: 'Aerospace',
        category: 'Mechanical, Aerospace & Robotics',
        description: 'Atmospheric flight and space propulsion, aerodynamic design, aircraft structures, rocketry, avionics, and orbital mechanics.',
        iconName: 'Rocket',
        popularCareers: ['Aerospace Engineer', 'Aerodynamics Specialist', 'Propulsion Engineer', 'Flight Test Engineer'],
        coreSubjects: ['Aerodynamics', 'Aerospace Propulsion', 'Flight Mechanics', 'Aircraft Structures', 'Rocketry & Spacecraft Dynamics', 'Avionics']
      },
      {
        code: 'AERO',
        name: 'Aeronautical Engineering',
        shortName: 'Aeronautical',
        category: 'Mechanical, Aerospace & Robotics',
        description: 'Aviation systems, aircraft aerodynamics, flight stability, maintenance engineering, gas turbines, and structural integrity.',
        iconName: 'Plane',
        popularCareers: ['Aeronautical Engineer', 'Aircraft Maintenance Engineer', 'Flight Dynamics Engineer', 'Structural Analyst'],
        coreSubjects: ['Aerodynamics & Wind Tunnel Testing', 'Aircraft Propulsion', 'Airframe Structural Design', 'Aircraft Stability & Control', 'Gas Dynamics']
      },
      {
        code: 'AUTO',
        name: 'Automobile Engineering',
        shortName: 'Automobile',
        category: 'Mechanical, Aerospace & Robotics',
        description: 'Internal combustion engines, electric vehicle (EV) battery systems, chassis design, automotive electronics, and vehicle dynamics.',
        iconName: 'Car',
        popularCareers: ['Automotive Engineer', 'EV Powertrain Engineer', 'Vehicle Dynamics Specialist', 'Safety & Crash Test Analyst'],
        coreSubjects: ['Automotive Chassis & Transmission', 'Internal Combustion Engines & Hybrid Vehicles', 'Electric Vehicle Technology', 'Automotive Electrical & Electronics', 'Vehicle Dynamics']
      },
      {
        code: 'ROBOTICS',
        name: 'Robotics & Automation',
        shortName: 'Robotics',
        category: 'Mechanical, Aerospace & Robotics',
        description: 'Kinematics of manipulators, autonomous mobile robots (AMR), computer vision for robotics, ROS, and industrial factory automation.',
        iconName: 'Bot',
        popularCareers: ['Robotics Engineer', 'Industrial Automation Specialist', 'Autonomous Systems Developer', 'ROS Software Engineer'],
        coreSubjects: ['Robot Kinematics & Dynamics', 'Robot Operating System (ROS)', 'Motion Planning & SLAM', 'Industrial Robotics & Automation', 'Computer Vision for Robotics']
      },
      {
        code: 'PROD',
        name: 'Production & Industrial Engineering',
        shortName: 'Industrial / Production',
        category: 'Mechanical, Aerospace & Robotics',
        description: 'Supply chain optimization, operations research, total quality management, lean manufacturing, CNC machining, and facility design.',
        iconName: 'Factory',
        popularCareers: ['Industrial Engineer', 'Supply Chain Analyst', 'Operations Manager', 'Quality Assurance Lead'],
        coreSubjects: ['Operations Research', 'Supply Chain Management', 'Work Study & Ergonomics', 'Quality Control & Six Sigma', 'Manufacturing Planning & Control']
      }
    ]
  },
  {
    id: 'civil_infra',
    name: 'Civil & Infrastructure',
    icon: 'Building2',
    description: 'Structural engineering, transportation, geotechnics, environmental sanitation, and water resources.',
    departments: [
      {
        code: 'CE',
        name: 'Civil Engineering',
        shortName: 'Civil',
        category: 'Civil & Infrastructure',
        description: 'Structural analysis, reinforced concrete design, soil mechanics, fluid hydraulics, surveying, and highway engineering.',
        iconName: 'Building',
        popularCareers: ['Structural Engineer', 'Site Engineer', 'Geotechnical Consultant', 'Transportation Planner'],
        coreSubjects: ['Strength of Materials', 'Structural Analysis', 'Reinforced Concrete Structures', 'Geotechnical Engineering', 'Surveying & Geomatics', 'Hydrology & Water Resources']
      },
      {
        code: 'ENV',
        name: 'Environmental Engineering',
        shortName: 'Environmental',
        category: 'Civil & Infrastructure',
        description: 'Water and wastewater treatment, air pollution monitoring, solid waste management, environmental impact assessment (EIA), and sustainability.',
        iconName: 'Trees',
        popularCareers: ['Environmental Engineer', 'Water Resource Specialist', 'Sustainability Consultant', 'EIA Assessor'],
        coreSubjects: ['Water Supply & Wastewater Treatment', 'Air Pollution & Noise Control', 'Solid & Hazardous Waste Management', 'Environmental Impact Assessment', 'Renewable Energy & Ecology']
      },
      {
        code: 'CONST',
        name: 'Construction Technology & Management',
        shortName: 'Construction Tech',
        category: 'Civil & Infrastructure',
        description: 'BIM modeling, modern construction equipment, project scheduling (Primavera/MS Project), contract law, and construction safety.',
        iconName: 'HardHat',
        popularCareers: ['Construction Project Manager', 'BIM Coordinator', 'Quantity Surveyor', 'Project Planning Engineer'],
        coreSubjects: ['Construction Planning & Scheduling', 'Building Information Modeling (BIM)', 'Advanced Concrete Technology', 'Construction Contracts & Specifications', 'Cost Estimation & Valuation']
      }
    ]
  },
  {
    id: 'chemical_materials',
    name: 'Chemical, Materials & Petroleum',
    icon: 'FlaskConical',
    description: 'Process engineering, materials synthesis, polymers, petrochemicals, and metallurgy.',
    departments: [
      {
        code: 'CHEM',
        name: 'Chemical Engineering',
        shortName: 'Chemical',
        category: 'Chemical, Materials & Petroleum',
        description: 'Chemical reaction engineering, mass and heat transfer, thermodynamics, plant design, process dynamics, and separation techniques.',
        iconName: 'FlaskConical',
        popularCareers: ['Chemical Process Engineer', 'Plant Design Engineer', 'R&D Process Scientist', 'Refinery Operations Specialist'],
        coreSubjects: ['Chemical Engineering Thermodynamics', 'Heat Transfer Operations', 'Mass Transfer Operations', 'Chemical Reaction Engineering', 'Process Dynamics & Control', 'Plant Design & Economics']
      },
      {
        code: 'MME',
        name: 'Metallurgical & Materials Engineering',
        shortName: 'Metallurgy & Materials',
        category: 'Chemical, Materials & Petroleum',
        description: 'Physical metallurgy, material characterization, phase transformations, corrosion engineering, nanomaterials, and extractive metallurgy.',
        iconName: 'ShieldAlert',
        popularCareers: ['Metallurgical Engineer', 'Materials Scientist', 'Quality Control Metallurgist', 'Corrosion Engineer'],
        coreSubjects: ['Physical Metallurgy', 'Thermodynamics of Materials', 'Mechanical Behavior of Materials', 'Iron & Steel Making', 'Corrosion & Surface Engineering', 'Non-Destructive Testing']
      },
      {
        code: 'PETRO',
        name: 'Petroleum Engineering',
        shortName: 'Petroleum',
        category: 'Chemical, Materials & Petroleum',
        description: 'Reservoir engineering, drilling techniques, oil and gas exploration, offshore engineering, well logging, and refining.',
        iconName: 'Fuel',
        popularCareers: ['Petroleum Engineer', 'Reservoir Engineer', 'Drilling Operations Engineer', 'Production Technologist'],
        coreSubjects: ['Drilling Engineering', 'Reservoir Engineering', 'Petroleum Production Operations', 'Well Logging & Formation Evaluation', 'Offshore Technology']
      },
      {
        code: 'POLY',
        name: 'Polymer Technology',
        shortName: 'Polymer Tech',
        category: 'Chemical, Materials & Petroleum',
        description: 'Polymer chemistry, synthesis of plastics, elastomer engineering, composite materials, and injection molding manufacturing.',
        iconName: 'Beaker',
        popularCareers: ['Polymer Engineer', 'Materials Formulation Chemist', 'Packaging Specialist', 'R&D Scientist'],
        coreSubjects: ['Polymer Chemistry & Physics', 'Polymer Processing & Testing', 'Elastomer Technology', 'Polymer Composites', 'Mould & Die Design']
      },
      {
        code: 'MINING',
        name: 'Mining Engineering',
        shortName: 'Mining',
        category: 'Chemical, Materials & Petroleum',
        description: 'Mineral extraction, underground and surface mining methods, rock mechanics, mine ventilation, safety regulations, and surveying.',
        iconName: 'Mountain',
        popularCareers: ['Mining Engineer', 'Mine Planning Specialist', 'Rock Mechanics Consultant', 'Safety Director'],
        coreSubjects: ['Surface & Underground Mining', 'Rock Mechanics', 'Mine Ventilation & Environmental Engineering', 'Drilling & Blasting', 'Mine Economics & Surveying']
      }
    ]
  },
  {
    id: 'bio_life',
    name: 'Biotechnology, Biomedical & Agriculture',
    icon: 'Dna',
    description: 'Genetic engineering, bioprocesses, medical equipment, agriculture tech, and food science.',
    departments: [
      {
        code: 'BIO',
        name: 'Biotechnology',
        shortName: 'Biotechnology',
        category: 'Biotechnology, Biomedical & Agriculture',
        description: 'Recombinant DNA technology, bioprocess engineering, bioinformatics, immunology, downstream processing, and enzyme engineering.',
        iconName: 'Dna',
        popularCareers: ['Biotechnologist', 'Bioinformatics Analyst', 'Bioprocess Scientist', 'Clinical Research Associate'],
        coreSubjects: ['Molecular Biology & Genetic Engineering', 'Bioprocess Engineering', 'Bioinformatics', 'Immunology & Microbiology', 'Downstream Processing', 'Enzyme Technology']
      },
      {
        code: 'BME',
        name: 'Biomedical Engineering',
        shortName: 'Biomedical',
        category: 'Biotechnology, Biomedical & Agriculture',
        description: 'Medical imaging (MRI/CT), biomaterials, prosthetic design, physiological sensors, diagnostic devices, and clinical engineering.',
        iconName: 'HeartPulse',
        popularCareers: ['Biomedical Equipment Specialist', 'Medical Device R&D Engineer', 'Clinical Engineer', 'Healthcare Technology Consultant'],
        coreSubjects: ['Biomedical Instrumentation', 'Human Anatomy & Physiology', 'Medical Imaging Systems', 'Biomaterials & Artificial Organs', 'Biosensors & Signal Processing']
      },
      {
        code: 'AGRI',
        name: 'Agricultural Engineering',
        shortName: 'Agricultural',
        category: 'Biotechnology, Biomedical & Agriculture',
        description: 'Farm machinery, precision agriculture, soil & water conservation, micro-irrigation systems, post-harvest tech, and renewable energy in agriculture.',
        iconName: 'Sprout',
        popularCareers: ['Agricultural Engineer', 'Irrigation Systems Designer', 'Farm Machinery Specialist', 'Precision Ag Technologist'],
        coreSubjects: ['Farm Power & Machinery', 'Soil & Water Conservation Engineering', 'Irrigation & Drainage Engineering', 'Post-Harvest & Processing Tech', 'Greenhouse Technology']
      },
      {
        code: 'FOOD',
        name: 'Food Technology',
        shortName: 'Food Tech',
        category: 'Biotechnology, Biomedical & Agriculture',
        description: 'Food preservation, dairy engineering, packaging technology, quality assurance (HACCP), and nutraceutical processing.',
        iconName: 'Utensils',
        popularCareers: ['Food Process Engineer', 'Quality Assurance Manager', 'Food Product Developer', 'Sensory Analyst'],
        coreSubjects: ['Food Microbiology & Safety', 'Food Process Engineering', 'Dairy Plant Engineering', 'Food Packaging Technology', 'Quality Control & HACCP Regulations']
      }
    ]
  },
  {
    id: 'specialized_emerging',
    name: 'Specialized & Allied Engineering',
    icon: 'Compass',
    description: 'Marine, textile, ceramic, ocean engineering, and advanced specialized industrial domains.',
    departments: [
      {
        code: 'MARINE',
        name: 'Marine Engineering / Ocean Engineering',
        shortName: 'Marine & Ocean',
        category: 'Specialized & Allied Engineering',
        description: 'Ship propulsion, marine boilers, naval architecture, offshore platforms, steering gear, and maritime safety standards.',
        iconName: 'Anchor',
        popularCareers: ['Marine Engineer', 'Naval Architect', 'Offshore Structural Engineer', 'Chief Ship Engineer'],
        coreSubjects: ['Marine Diesel Engines', 'Naval Architecture & Ship Construction', 'Marine Electrical Systems', 'Offshore Structures', 'Marine Auxiliary Machinery']
      },
      {
        code: 'TEXTILE',
        name: 'Textile Engineering',
        shortName: 'Textile',
        category: 'Specialized & Allied Engineering',
        description: 'Fiber science, yarn manufacturing, fabric weaving & knitting, chemical processing, technical textiles, and garment manufacturing.',
        iconName: 'Scissors',
        popularCareers: ['Textile Technologist', 'Fabric Quality Manager', 'Technical Textile Specialist', 'Production Planner'],
        coreSubjects: ['Fiber Science & Technology', 'Yarn & Fabric Manufacturing', 'Textile Chemical Processing', 'Technical Textiles', 'Garment Manufacturing Technology']
      },
      {
        code: 'NANO',
        name: 'Nanotechnology',
        shortName: 'Nanotech',
        category: 'Specialized & Allied Engineering',
        description: 'Synthesis of nanostructures, carbon nanotubes, quantum dots, characterization techniques (SEM/TEM/AFM), and nanoelectronics.',
        iconName: 'Sparkle',
        popularCareers: ['Nanotechnology Research Scientist', 'Materials Development Engineer', 'Semiconductor Nanotech Specialist'],
        coreSubjects: ['Nanomaterials Synthesis', 'Nanoscale Characterization (SEM/TEM)', 'Nanoelectronics & Spintronics', 'Bionanotechnology', 'Nanophotonics']
      }
    ]
  }
];

// Flat list of all B.Tech departments
export const ALL_BTECH_DEPARTMENTS: BTechDepartment[] = BTECH_CATEGORIES.flatMap(
  (category) => category.departments
);

// All B.Tech Department Names (for dropdowns, autocomplete, selects)
export const BTECH_DEPARTMENT_NAMES: string[] = ALL_BTECH_DEPARTMENTS.map(
  (dept) => dept.name
);

// Map of code to department
export const BTECH_DEPARTMENTS_BY_CODE: Record<string, BTechDepartment> = ALL_BTECH_DEPARTMENTS.reduce(
  (acc, dept) => {
    acc[dept.code] = dept;
    return acc;
  },
  {} as Record<string, BTechDepartment>
);

// Helper to find a department by partial query or exact name
export function findBTechDepartment(nameOrCode: string): BTechDepartment | undefined {
  if (!nameOrCode) return undefined;
  const clean = nameOrCode.trim().toLowerCase();

  return ALL_BTECH_DEPARTMENTS.find(
    (dept) =>
      dept.code.toLowerCase() === clean ||
      dept.name.toLowerCase() === clean ||
      dept.shortName.toLowerCase() === clean ||
      dept.name.toLowerCase().includes(clean) ||
      clean.includes(dept.shortName.toLowerCase())
  );
}

// Popular / Top 10 B.Tech Branches for Quick Select Chips
export const POPULAR_BTECH_BRANCHES = [
  'Computer Science & Engineering',
  'Artificial Intelligence & Machine Learning',
  'Data Science',
  'Information Technology',
  'Cyber Security',
  'Electronics & Communication Engineering',
  'Electrical & Electronics Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Aerospace Engineering',
  'Biotechnology',
  'Chemical Engineering',
];
