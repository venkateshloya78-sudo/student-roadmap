export interface CareerReference {
  slug: string;
  title: string;
}

export interface CourseCareerMapping {
  courseSlug: string;
  relatedCareers: CareerReference[];
}

export const COURSE_CAREERS_MAP: Record<string, CareerReference[]> = {
  // ── Existing 12 Courses ──────────────────────────────────────────────────
  'data-structures-algorithms': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'ml-engineer', title: 'ML Engineer' },
    { slug: 'devops-engineer', title: 'DevOps Engineer' },
  ],
  'git-github': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'devops-engineer', title: 'DevOps Engineer' },
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
  ],
  'cloud-computing': [
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
    { slug: 'devops-engineer', title: 'DevOps Engineer' },
    { slug: 'software-developer', title: 'Software Developer' },
  ],
  'linux-system-administration': [
    { slug: 'devops-engineer', title: 'DevOps Engineer' },
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
    { slug: 'cybersecurity-analyst', title: 'Cybersecurity Analyst' },
  ],
  'devops-engineering': [
    { slug: 'devops-engineer', title: 'DevOps Engineer' },
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
    { slug: 'software-developer', title: 'Software Developer' },
  ],
  'cybersecurity-fundamentals': [
    { slug: 'cybersecurity-analyst', title: 'Cybersecurity Analyst' },
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
    { slug: 'software-developer', title: 'Software Developer' },
  ],
  'software-engineering': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'product-manager', title: 'Product Manager' },
    { slug: 'business-analyst', title: 'Business Analyst' },
  ],
  'mobile-app-development': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'ui-ux-designer', title: 'UI/UX Designer' },
  ],
  'python-programming': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'data-analyst', title: 'Data Analyst' },
    { slug: 'data-scientist', title: 'Data Scientist' },
    { slug: 'ml-engineer', title: 'ML Engineer' },
  ],
  'sql-fundamentals': [
    { slug: 'data-analyst', title: 'Data Analyst' },
    { slug: 'business-analyst', title: 'Business Analyst' },
    { slug: 'financial-analyst', title: 'Financial Analyst' },
    { slug: 'software-developer', title: 'Software Developer' },
  ],
  'data-analytics': [
    { slug: 'data-analyst', title: 'Data Analyst' },
    { slug: 'business-analyst', title: 'Business Analyst' },
    { slug: 'financial-analyst', title: 'Financial Analyst' },
    { slug: 'digital-marketing-analyst', title: 'Digital Marketing Analyst' },
  ],
  'web-development': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'ui-ux-designer', title: 'UI/UX Designer' },
    { slug: 'product-manager', title: 'Product Manager' },
  ],

  // ── Track 1: Data & Analytics (6 New Courses) ───────────────────────────
  'business-intelligence': [
    { slug: 'data-analyst', title: 'Data Analyst' },
    { slug: 'business-analyst', title: 'Business Analyst' },
  ],
  'data-engineering': [
    { slug: 'data-scientist', title: 'Data Scientist' },
    { slug: 'data-analyst', title: 'Data Analyst' },
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
  ],
  'business-analytics': [
    { slug: 'business-analyst', title: 'Business Analyst' },
    { slug: 'data-analyst', title: 'Data Analyst' },
    { slug: 'financial-analyst', title: 'Financial Analyst' },
  ],
  'statistical-analysis': [
    { slug: 'data-scientist', title: 'Data Scientist' },
    { slug: 'data-analyst', title: 'Data Analyst' },
    { slug: 'financial-analyst', title: 'Financial Analyst' },
  ],
  'data-visualization': [
    { slug: 'data-analyst', title: 'Data Analyst' },
    { slug: 'business-analyst', title: 'Business Analyst' },
    { slug: 'digital-marketing-analyst', title: 'Digital Marketing Analyst' },
  ],
  'big-data-analytics': [
    { slug: 'data-scientist', title: 'Data Scientist' },
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
    { slug: 'data-analyst', title: 'Data Analyst' },
  ],

  // ── Track 2: Programming & Software Dev (5 New Courses) ─────────────────
  'full-stack-python': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'ml-engineer', title: 'ML Engineer' },
  ],
  'java-development': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
  ],
  'cpp-programming': [
    { slug: 'software-developer', title: 'Software Developer' },
  ],
  'api-development': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
    { slug: 'devops-engineer', title: 'DevOps Engineer' },
  ],
  'software-testing-qa': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'devops-engineer', title: 'DevOps Engineer' },
  ],

  // ── Track 3: Artificial Intelligence & ML (6 New Courses) ───────────────
  'generative-ai': [
    { slug: 'ml-engineer', title: 'ML Engineer' },
    { slug: 'data-scientist', title: 'Data Scientist' },
    { slug: 'software-developer', title: 'Software Developer' },
  ],
  'llm-engineering': [
    { slug: 'ml-engineer', title: 'ML Engineer' },
    { slug: 'data-scientist', title: 'Data Scientist' },
    { slug: 'software-developer', title: 'Software Developer' },
  ],
  'natural-language-processing': [
    { slug: 'ml-engineer', title: 'ML Engineer' },
    { slug: 'data-scientist', title: 'Data Scientist' },
  ],
  'computer-vision': [
    { slug: 'ml-engineer', title: 'ML Engineer' },
    { slug: 'data-scientist', title: 'Data Scientist' },
  ],
  'ai-automation': [
    { slug: 'ml-engineer', title: 'ML Engineer' },
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'devops-engineer', title: 'DevOps Engineer' },
  ],
  'prompt-engineering': [
    { slug: 'product-manager', title: 'Product Manager' },
    { slug: 'digital-marketing-analyst', title: 'Digital Marketing Analyst' },
    { slug: 'ml-engineer', title: 'ML Engineer' },
  ],

  // ── Track 4: Cloud & DevOps (4 New Courses) ─────────────────────────────
  'aws-cloud-computing': [
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
    { slug: 'devops-engineer', title: 'DevOps Engineer' },
    { slug: 'software-developer', title: 'Software Developer' },
  ],
  'azure-cloud-computing': [
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
    { slug: 'devops-engineer', title: 'DevOps Engineer' },
  ],
  'google-cloud-platform': [
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
    { slug: 'data-analyst', title: 'Data Analyst' },
  ],
  'docker-kubernetes': [
    { slug: 'devops-engineer', title: 'DevOps Engineer' },
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
    { slug: 'software-developer', title: 'Software Developer' },
  ],

  // ── Track 5: Cybersecurity & Defense Operations (4 New Courses) ─────────
  'ethical-hacking': [
    { slug: 'cybersecurity-analyst', title: 'Cybersecurity Analyst' },
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
  ],
  'network-security': [
    { slug: 'cybersecurity-analyst', title: 'Cybersecurity Analyst' },
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
  ],
  'soc-fundamentals': [
    { slug: 'cybersecurity-analyst', title: 'Cybersecurity Analyst' },
  ],
  'digital-forensics': [
    { slug: 'cybersecurity-analyst', title: 'Cybersecurity Analyst' },
  ],

  // ── Track 6: Business, Design & Career Productivity (6 New Courses) ─────
  'product-management': [
    { slug: 'product-manager', title: 'Product Manager' },
    { slug: 'business-analyst', title: 'Business Analyst' },
  ],
  'ui-ux-design': [
    { slug: 'ui-ux-designer', title: 'UI/UX Designer' },
    { slug: 'product-manager', title: 'Product Manager' },
  ],
  'technical-writing': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'product-manager', title: 'Product Manager' },
    { slug: 'business-analyst', title: 'Business Analyst' },
  ],
  'advanced-excel': [
    { slug: 'financial-analyst', title: 'Financial Analyst' },
    { slug: 'business-analyst', title: 'Business Analyst' },
    { slug: 'data-analyst', title: 'Data Analyst' },
    { slug: 'digital-marketing-analyst', title: 'Digital Marketing Analyst' },
  ],
  'financial-data-analysis': [
    { slug: 'financial-analyst', title: 'Financial Analyst' },
    { slug: 'business-analyst', title: 'Business Analyst' },
    { slug: 'data-analyst', title: 'Data Analyst' },
  ],
  'agile-scrum-mastery': [
    { slug: 'product-manager', title: 'Product Manager' },
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'devops-engineer', title: 'DevOps Engineer' },
  ],

  // ── JNTUH R22 CSE / Core Engineering Curriculum (from cselnr223.ccbp.tech) ──
  'operating-systems': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'devops-engineer', title: 'DevOps Engineer' },
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
  ],
  'computer-networks': [
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
    { slug: 'cybersecurity-analyst', title: 'Cybersecurity Analyst' },
    { slug: 'devops-engineer', title: 'DevOps Engineer' },
  ],
  'compiler-design': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'ml-engineer', title: 'ML Engineer' },
  ],
  'design-analysis-algorithms': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'ml-engineer', title: 'ML Engineer' },
    { slug: 'data-scientist', title: 'Data Scientist' },
  ],
  'automata-theory-flat': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'data-scientist', title: 'Data Scientist' },
  ],
  'iot-embedded-systems': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
  ],
  'c-programming-pps': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'devops-engineer', title: 'DevOps Engineer' },
  ],
  'computer-organization-architecture': [
    { slug: 'software-developer', title: 'Software Developer' },
    { slug: 'cloud-engineer', title: 'Cloud Engineer' },
  ],
};

export function getRelatedCareersForCourse(courseSlug: string): CareerReference[] {
  return COURSE_CAREERS_MAP[courseSlug] || [
    { slug: 'software-developer', title: 'Software Developer' },
  ];
}

export const CAREER_COURSES_MAP: Record<string, string[]> = {
  'data-analyst': [
    'data-analytics', 'sql-fundamentals', 'python-programming',
    'business-intelligence', 'business-analytics', 'statistical-analysis',
    'data-visualization', 'advanced-excel', 'data-engineering'
  ],
  'software-developer': [
    'data-structures-algorithms', 'software-engineering', 'git-github',
    'web-development', 'python-programming', 'sql-fundamentals',
    'full-stack-python', 'java-development', 'cpp-programming',
    'api-development', 'software-testing-qa', 'docker-kubernetes',
    'operating-systems', 'design-analysis-algorithms', 'c-programming-pps',
    'computer-organization-architecture', 'compiler-design'
  ],
  'cloud-engineer': [
    'cloud-computing', 'linux-system-administration', 'devops-engineering',
    'cybersecurity-fundamentals', 'python-programming',
    'aws-cloud-computing', 'azure-cloud-computing', 'google-cloud-platform',
    'docker-kubernetes', 'network-security', 'computer-networks', 'operating-systems'
  ],
  'cybersecurity-analyst': [
    'cybersecurity-fundamentals', 'linux-system-administration', 'cloud-computing',
    'ethical-hacking', 'network-security', 'soc-fundamentals', 'digital-forensics'
  ],
  'data-scientist': [
    'data-analytics', 'python-programming', 'data-structures-algorithms', 'sql-fundamentals',
    'statistical-analysis', 'generative-ai', 'llm-engineering', 'natural-language-processing',
    'computer-vision', 'big-data-analytics', 'data-engineering'
  ],
  'devops-engineer': [
    'devops-engineering', 'cloud-computing', 'linux-system-administration', 'git-github',
    'software-engineering', 'docker-kubernetes', 'aws-cloud-computing', 'api-development',
    'software-testing-qa', 'agile-scrum-mastery'
  ],
  'ml-engineer': [
    'data-structures-algorithms', 'python-programming', 'devops-engineering', 'cloud-computing',
    'generative-ai', 'llm-engineering', 'natural-language-processing', 'computer-vision',
    'ai-automation', 'prompt-engineering'
  ],
  'ui-ux-designer': [
    'web-development', 'mobile-app-development', 'software-engineering',
    'ui-ux-design', 'product-management'
  ],
  'business-analyst': [
    'data-analytics', 'sql-fundamentals', 'software-engineering',
    'business-analytics', 'business-intelligence', 'advanced-excel',
    'product-management', 'financial-data-analysis', 'technical-writing'
  ],
  'product-manager': [
    'software-engineering', 'web-development', 'data-analytics',
    'product-management', 'agile-scrum-mastery', 'ui-ux-design',
    'prompt-engineering', 'technical-writing'
  ],
  'digital-marketing-analyst': [
    'data-analytics', 'web-development', 'data-visualization',
    'advanced-excel', 'prompt-engineering'
  ],
  'financial-analyst': [
    'data-analytics', 'sql-fundamentals', 'python-programming',
    'financial-data-analysis', 'advanced-excel', 'business-analytics',
    'statistical-analysis'
  ],
};

export function getRecommendedCoursesForCareer(careerSlug: string): string[] {
  return CAREER_COURSES_MAP[careerSlug] || ['python-programming', 'web-development'];
}
