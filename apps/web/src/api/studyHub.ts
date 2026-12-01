import api from '../lib/api';
import {
  StudyHubCategorySummary,
  StudyHubCourse,
  StudyHubSubjectDetail,
  StudyHubQuestionPaper,
  StudyHubProgressUpdate,
} from '../types/studyHub';

export async function fetchStudyHubCategories(): Promise<StudyHubCategorySummary[]> {
  const res = await api.get('/study-hub/categories');
  return res.data;
}

export async function fetchStudyHubCourses(params?: {
  education_level?: string;
  board?: string;
  state?: string;
  stream?: string;
  regulation?: string;
}): Promise<StudyHubCourse[]> {
  const res = await api.get('/study-hub/courses', { params });
  return res.data;
}

export async function fetchStudyHubSubjectDetail(idOrSlug: string): Promise<StudyHubSubjectDetail> {
  const res = await api.get(`/study-hub/subjects/${idOrSlug}`);
  return res.data;
}

export async function fetchStudyHubQuestionPapers(params?: {
  education_level?: string;
  board?: string;
  stream?: string;
  exam_type?: string;
  exam_year?: string;
  q?: string;
}): Promise<StudyHubQuestionPaper[]> {
  const res = await api.get('/study-hub/papers', { params });
  return res.data;
}

export async function searchStudyHub(params: {
  q: string;
  education_level?: string;
  language?: string;
}): Promise<any> {
  const res = await api.get('/study-hub/search', { params });
  return res.data;
}

export async function updateStudyHubProgress(
  subjectIdOrSlug: string,
  data: StudyHubProgressUpdate
): Promise<any> {
  const res = await api.post(`/study-hub/subjects/${subjectIdOrSlug}/progress`, data);
  return res.data;
}

export async function searchStudyHubVideos(params: {
  q: string;
  subject_id?: string;
  language?: string;
  level?: string;
}): Promise<{ source: string; videos: any[] }> {
  const res = await api.get('/study-hub/videos/search', { params });
  return res.data;
}
