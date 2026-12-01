export type EducationLevel = 'btech' | 'intermediate' | 'ssc' | 'degree';

export type StudyMaterialType = 'syllabus' | 'notes' | 'important_questions' | 'lab_manual' | 'formula_sheet';

export type LanguageCode = 'english' | 'telugu' | 'hindi';

export interface StudyHubContentBlock {
  type: 'heading' | 'text' | 'formula' | 'code' | 'tip' | 'warning' | 'list' | 'example';
  title?: string;
  content: string | string[];
  latex?: string;
  language?: string;
}

export interface StudyHubImportantQuestion {
  question_type: 'short' | 'long' | 'viva' | 'numerical';
  marks: number;
  question: string;
  answer: string;
  frequently_asked: boolean;
  years_appeared?: string[];
}

export interface StudyHubMaterial {
  id: string;
  subject_id: string;
  unit_number: number;
  unit_title: string;
  chapter_title: string;
  material_type: StudyMaterialType;
  summary: string;
  content_blocks: StudyHubContentBlock[];
  important_questions: StudyHubImportantQuestion[];
  is_verified: boolean;
  estimated_read_time_mins: number;
  source_name?: string;
  source_url?: string;
  is_completed?: boolean;
  is_bookmarked?: boolean;
}

export interface StudyHubVideo {
  id: string;
  subject_id: string;
  unit_number?: number;
  topic?: string;
  topic_name?: string;
  title: string;
  channel?: string;
  channel_name?: string;
  youtube_id: string;
  alternative_youtube_id?: string;
  language: LanguageCode | string;
  duration: string;
  difficulty_level?: 'Beginner' | 'Intermediate' | 'Advanced' | string;
  thumbnail_url?: string;
  key_points?: string[];
  is_verified?: boolean;
  verified?: boolean;
}

export interface StudyHubQuestionPaper {
  id: string;
  subject_id?: string;
  course_id?: string;
  subject_title?: string;
  subject_code?: string;
  board_university?: string;
  education_level?: string;
  regulation?: string;
  stream_branch?: string;
  exam_type: 'Regular' | 'Supplementary' | 'Mid-Term 1' | 'Mid-Term 2' | 'Annual' | 'IPE Public' | 'Pre-Final';
  exam_year: string;
  exam_month?: string;
  paper_title: string;
  max_marks: number;
  duration_hours: number;
  has_solutions: boolean;
  sections?: {
    section_name: string;
    instructions?: string;
    questions: Array<{
      q_no: number;
      question: string;
      marks: number;
      solution_summary?: string;
    }>;
  }[];
}

export interface StudyHubSubjectSummary {
  id: string;
  course_id: string;
  slug: string;
  code: string;
  title: string;
  year: number;
  semester: number;
  credits: number;
  description: string;
  total_units: number;
  is_verified: boolean;
  materials_count: number;
  videos_count: number;
  papers_count: number;
  progress_pct: number;
}

export interface StudyHubCourse {
  id: string;
  slug: string;
  education_level: EducationLevel;
  level_label: string;
  board_university: string;
  state: string;
  stream_branch: string;
  regulation?: string;
  academic_year: string;
  description: string;
  icon: string;
  is_verified: boolean;
  subjects_count: number;
  subjects?: StudyHubSubjectSummary[];
}

export interface StudyHubCategorySummary {
  education_level: EducationLevel;
  level_label: string;
  icon: string;
  description: string;
  boards: string[];
  streams: string[];
  courses_count: number;
  subjects_count: number;
}

export interface StudyHubSubjectDetail {
  id: string;
  course_id: string;
  slug: string;
  code: string;
  title: string;
  year: number;
  semester: number;
  credits: number;
  syllabus_summary?: string;
  prescribed_textbooks?: string[];
  description: string;
  total_units: number;
  is_verified: boolean;
  course?: {
    id: string;
    slug: string;
    education_level: EducationLevel;
    level_label: string;
    board_university: string;
    state: string;
    stream_branch: string;
    regulation?: string;
  };
  materials: StudyHubMaterial[];
  videos: StudyHubVideo[];
  question_papers: StudyHubQuestionPaper[];
  user_progress?: {
    completed_materials: string[];
    bookmarked_materials: string[];
    progress_pct: number;
  };
}

export interface StudyHubProgressUpdate {
  material_id: string;
  is_completed?: boolean;
  is_bookmarked?: boolean;
  personal_note?: string;
}
