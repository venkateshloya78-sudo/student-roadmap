import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  FileText,
  Search,
  Download,
  Filter,
  Calendar,
  Layers,
  Sparkles,
  BookOpen,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import AppShell from '../components/Layout/AppShell';
import { fetchStudyHubQuestionPapers } from '../api/studyHub';
import { StudyHubQuestionPaper } from '../types/studyHub';
import { downloadQuestionPaperPDF } from '../lib/studyHubPdfGenerator';

export default function StudyHubPapersPage() {
  const [papers, setPapers] = useState<StudyHubQuestionPaper[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [selectedExamType, setSelectedExamType] = useState<string>('all');
  const [selectedPaperModal, setSelectedPaperModal] = useState<StudyHubQuestionPaper | null>(null);

  useEffect(() => {
    loadPapers();
  }, []);

  const loadPapers = async () => {
    try {
      setLoading(true);
      const data = await fetchStudyHubQuestionPapers();
      setPapers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load papers', err);
      setPapers([]);
    } finally {
      setLoading(false);
    }
  };

  const safePapers = Array.isArray(papers) ? papers : [];
  const filteredPapers = safePapers.filter((p) => {
    if (!p) return false;
    if (selectedLevel !== 'all' && p.education_level !== selectedLevel) return false;
    if (selectedExamType !== 'all' && p.exam_type !== selectedExamType) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = (p.paper_title || '').toLowerCase().includes(q);
      const matchSubject = (p.subject_title || '').toLowerCase().includes(q);
      const matchBoard = (p.board_university || '').toLowerCase().includes(q);
      if (!matchTitle && !matchSubject && !matchBoard) return false;
    }
    return true;
  });

  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Link to="/study-hub" className="hover:text-indigo-600 flex items-center gap-1 font-medium">
            <ChevronLeft className="w-4 h-4" /> Study Hub Home
          </Link>
          <span>/</span>
          <span className="text-slate-900 dark:text-white font-semibold">
            Previous Year Question Papers (PYQs)
          </span>
        </div>

        {/* Hero Section */}
        <div className="rounded-3xl bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white p-8 sm:p-10 shadow-lg border border-purple-800/40 relative overflow-hidden">
          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 text-xs font-semibold uppercase tracking-wider border border-purple-400/30">
              <FileText className="w-3.5 h-3.5 text-purple-300" />
              Examination Archives & Solutions
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Previous Question Papers Hub
            </h1>
            <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed">
              Official board and university examination question papers for JNTUH B.Tech, Telangana Intermediate (TSBIE), and SSC Class 10 with section-wise questions and vector PDF downloads.
            </p>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by subject, code, or board..."
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div className="flex flex-wrap gap-2 w-full md:w-auto text-xs">
            {/* Education level filter */}
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white font-medium focus:outline-none"
            >
              <option value="all">All Education Levels</option>
              <option value="btech">B.Tech Engineering</option>
              <option value="intermediate">Intermediate (TSBIE)</option>
              <option value="ssc">10th Class / SSC</option>
              <option value="degree">Degree Courses</option>
            </select>

            {/* Exam type filter */}
            <select
              value={selectedExamType}
              onChange={(e) => setSelectedExamType(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white font-medium focus:outline-none"
            >
              <option value="all">All Exam Sessions</option>
              <option value="Regular">Regular Examination</option>
              <option value="Supplementary">Supplementary</option>
              <option value="Mid-Term 1">Mid-Term 1</option>
              <option value="Mid-Term 2">Mid-Term 2</option>
              <option value="IPE Public">IPE Public Exam</option>
            </select>
          </div>
        </div>

        {/* Papers Grid */}
        {loading ? (
          <div className="py-20 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent" />
            <p className="mt-3 text-sm text-slate-500">Loading Question Papers Archives...</p>
          </div>
        ) : filteredPapers.length === 0 ? (
          <div className="rounded-3xl p-12 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center space-y-2">
            <p className="text-sm text-slate-500">No question papers matching your search criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPapers.map((paper) => (
              <div
                key={paper.id}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300">
                      {paper.exam_type}
                    </span>
                    <span className="font-semibold text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {paper.exam_month} {paper.exam_year}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">
                      {paper.paper_title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {paper.board_university} {paper.regulation ? `• ${paper.regulation}` : ''}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-700">
                    <span>Max Marks: {paper.max_marks}</span>
                    <span>•</span>
                    <span>Duration: {paper.duration_hours} hrs</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => setSelectedPaperModal(paper)}
                    className="flex-1 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 text-xs font-bold transition cursor-pointer"
                  >
                    View Online
                  </button>
                  <button
                    onClick={() => downloadQuestionPaperPDF({ paper })}
                    className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition cursor-pointer shadow-sm"
                    title="Download vector PDF"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Paper Modal Viewer */}
        {selectedPaperModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 dark:border-slate-700">
              <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-700 pb-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                    {selectedPaperModal.board_university} • {selectedPaperModal.regulation}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                    {selectedPaperModal.paper_title}
                  </h3>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Session: {selectedPaperModal.exam_month} {selectedPaperModal.exam_year} ({selectedPaperModal.exam_type}) • Max Marks: {selectedPaperModal.max_marks}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPaperModal(null)}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-500 hover:text-slate-900 cursor-pointer text-xs font-bold"
                >
                  ✕ Close
                </button>
              </div>

              {/* Sections list */}
              <div className="space-y-6">
                {selectedPaperModal.sections?.map((sec, sIdx) => (
                  <div key={sIdx} className="space-y-3">
                    <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-700 font-bold text-xs text-slate-800 dark:text-slate-200">
                      {sec.section_name} {sec.instructions ? `— ${sec.instructions}` : ''}
                    </div>
                    <div className="space-y-3 pl-2">
                      {sec.questions.map((q) => (
                        <div key={q.q_no} className="text-xs sm:text-sm space-y-1">
                          <div className="flex items-start justify-between gap-4 font-semibold text-slate-900 dark:text-white">
                            <span>{q.q_no}. {q.question}</span>
                            <span className="font-mono text-slate-500 shrink-0">[{q.marks}M]</span>
                          </div>
                          {q.solution_summary && (
                            <div className="p-2.5 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 text-xs text-indigo-950 dark:text-indigo-200 border border-indigo-100 dark:border-indigo-900/30">
                              <span className="font-bold">Answer Hint: </span>{q.solution_summary}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-end gap-3">
                <button
                  onClick={() => downloadQuestionPaperPDF({ paper: selectedPaperModal })}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Download className="w-4 h-4" /> Download PDF Version
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
