export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  country: string;
  linkedin: string;
  github: string;
  portfolio: string;
  targetTitle: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  branch: string;
  institution: string;
  location: string;
  startYear: string;
  endYear: string;
  gpa: string;
  honors: string;
}

export interface SkillCategory {
  languages: string[];
  frameworks: string[];
  databases: string[];
  tools: string[];
  softSkills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  role: string;
  liveUrl: string;
  githubUrl: string;
  bullets: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  credentialId: string;
  url: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface CustomSectionItem {
  id: string;
  heading: string;
  items: string[];
}

export interface ResumeData {
  id?: string;
  title: string;
  targetRole: string;
  templateId: string;
  personalInfo: PersonalInfo;
  summary: string;
  education: EducationItem[];
  skills: SkillCategory;
  projects: ProjectItem[];
  experience: ExperienceItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  customSections: CustomSectionItem[];
  atsScore?: number;
  atsAnalysis?: ATSAnalysis;
  createdAt?: string;
  updatedAt?: string;
}

export interface ATSCategoryScore {
  category: string;
  score: number;
  max_score: number;
  feedback: string;
}

export interface ATSAnalysis {
  overall_score: number;
  keyword_score: number;
  impact_score: number;
  completeness_score: number;
  readability_score: number;
  target_role: string;
  category_breakdown: ATSCategoryScore[];
  matched_keywords: string[];
  missing_keywords: string[];
  action_verb_count: number;
  quantifiable_metrics_count: number;
  actionable_suggestions: string[];
  section_statuses: Record<string, boolean>;
  disclaimer: string;
}

export interface ResumeSummary {
  id: string;
  title: string;
  target_role: string;
  template_id: string;
  ats_score?: number;
  created_at: string;
  updated_at: string;
}

export interface TemplateMeta {
  id: string;
  name: string;
  description: string;
  badge: string;
  idealFor: string;
  accentColor: string;
}

export const RESUME_TEMPLATES: TemplateMeta[] = [
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    description: 'Clean typography, subtle accent dividers, and high readability. The gold standard for modern tech roles.',
    badge: 'Popular',
    idealFor: 'Software Engineers, Full Stack, Product Roles',
    accentColor: '#4f46e5',
  },
  {
    id: 'classic-professional',
    name: 'Classic Professional',
    description: 'Traditional centered header with classic serif accents and timeless horizontal dividers.',
    badge: 'ATS Classic',
    idealFor: 'Enterprise Tech, Finance, Business Analysis, Traditional Firms',
    accentColor: '#1e293b',
  },
  {
    id: 'software-developer',
    name: 'Software Developer',
    description: 'Emphasizes technical skills grid at top, code repositories, architecture highlights, and live URLs.',
    badge: 'Dev Focused',
    idealFor: 'Backend, Frontend, Full Stack & Mobile Engineers',
    accentColor: '#0284c7',
  },
  {
    id: 'data-analyst',
    name: 'Data Analyst & AI',
    description: 'Highlights analytical tools (SQL, Python, BI), data pipelines, dashboarding, and quantifiable business metrics.',
    badge: 'Metrics First',
    idealFor: 'Data Analysts, Data Scientists, BI Developers',
    accentColor: '#059669',
  },
  {
    id: 'cs-fresher',
    name: 'Computer Science Fresher',
    description: 'Education & academic coursework first, with strong prominence on college projects, LeetCode, and hackathons.',
    badge: 'Campus & New Grad',
    idealFor: 'Undergraduate Students, Freshers, 0-2 Years Experience',
    accentColor: '#7c3aed',
  },
  {
    id: 'internship-app',
    name: 'Internship Application',
    description: 'Objective-oriented summary, fast-scan skills hierarchy, student leadership, and fast recruiter evaluation.',
    badge: 'Internship',
    idealFor: 'Summer Internships, Co-op Roles, Research Assistants',
    accentColor: '#ea580c',
  },
  {
    id: 'simple-one-page',
    name: 'Simple One-Page',
    description: 'Compact micro-spacing engineered to fit all your key qualifications cleanly onto a single A4 page.',
    badge: 'Compact',
    idealFor: 'Quick Apply, Career Fairs, Strict 1-Page Limits',
    accentColor: '#334155',
  },
];

export const TARGET_ROLE_OPTIONS = [
  'Software Developer',
  'Full Stack Developer',
  'Data Analyst',
  'Data Scientist',
  'AI/ML Engineer',
  'Cloud Engineer',
  'DevOps Engineer',
  'Cybersecurity Analyst',
  'UI/UX Designer',
  'Product Manager',
  'Business Analyst',
  'Computer Science Fresher',
  'Digital Marketing Analyst',
  'Financial Analyst',
];
