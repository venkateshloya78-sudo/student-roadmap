import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  GraduationCap,
  Layers,
  Cpu,
  Search,
  FileText,
  Video,
  Award,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Library,
  Flame,
} from 'lucide-react';
import AppShell from '../components/Layout/AppShell';
import { fetchStudyHubCategories, searchStudyHub } from '../api/studyHub';
import { StudyHubCategorySummary } from '../types/studyHub';

const LEVEL_ICONS: Record<string, React.ReactNode> = {
  btech: <Cpu className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />,
  intermediate: <Layers className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />,
  ssc: <BookOpen className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  degree: <GraduationCap className="w-8 h-8 text-purple-600 dark:text-purple-400" />,
};

const LEVEL_COLORS: Record<string, { bg: string; border: string; badge: string }> = {
  btech: {
    bg: 'from-indigo-500/10 to-blue-500/5 dark:from-indigo-900/20 dark:to-blue-900/10',
    border: 'border-indigo-200 dark:border-indigo-800/60 hover:border-indigo-400',
    badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300',
  },
  intermediate: {
    bg: 'from-emerald-500/10 to-teal-500/5 dark:from-emerald-900/20 dark:to-teal-900/10',
    border: 'border-emerald-200 dark:border-emerald-800/60 hover:border-emerald-400',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
  },
  ssc: {
    bg: 'from-blue-500/10 to-cyan-500/5 dark:from-blue-900/20 dark:to-cyan-900/10',
    border: 'border-blue-200 dark:border-blue-800/60 hover:border-blue-400',
    badge: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  },
  degree: {
    bg: 'from-purple-500/10 to-pink-500/5 dark:from-purple-900/20 dark:to-pink-900/10',
    border: 'border-purple-200 dark:border-purple-800/60 hover:border-purple-400',
    badge: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300',
  },
};

export default function StudyHubDashboard() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<StudyHubCategorySummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await fetchStudyHubCategories();
      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load categories', err);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    try {
      setSearching(true);
      const res = await searchStudyHub({ q: searchQuery.trim() });
      setSearchResults(res.results || []);
    } catch (err) {
      console.error('Search failed', err);
    } finally {
      setSearching(false);
    }
  };

  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 text-white p-8 sm:p-12 shadow-xl border border-indigo-700/40">
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              All-in-One Learning Center
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Study Hub
            </h1>
            <p className="text-base sm:text-lg text-indigo-100/90 leading-relaxed">
              Curated official syllabus, chapter-wise notes, solved numericals, important questions & answers,
              bilingual video lessons (English, Telugu & Hindi), and previous question papers for Telangana, Andhra Pradesh & Central boards.
            </p>

            {/* Global Search Bar */}
            <form onSubmit={handleSearch} className="pt-4 flex flex-col sm:flex-row gap-2 max-w-2xl">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search subject, topic (e.g. Data Structures, Real Numbers, Matrices)..."
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/10 backdrop-blur-md text-white placeholder-indigo-200/60 border border-white/20 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white/15 transition text-sm sm:text-base"
                />
              </div>
              <button
                type="submit"
                disabled={searching}
                className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base shrink-0"
              >
                {searching ? 'Searching...' : 'Search Study Hub'}
              </button>
            </form>

            {/* Quick feature badges */}
            <div className="pt-2 flex flex-wrap gap-4 text-xs sm:text-sm text-indigo-200 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> JNTUH R22 & State Board Syllabi
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> English & Telugu Video Lessons
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Downloadable Vector PDF Notes
              </span>
            </div>
          </div>
        </div>

        {/* Search Results Dropdown / Panel */}
        {searchResults.length > 0 && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md border border-slate-200 dark:border-slate-700 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Search className="w-5 h-5 text-indigo-600" /> Search Results for "{searchQuery}" ({searchResults.length})
              </h3>
              <button
                onClick={() => { setSearchResults([]); setSearchQuery(''); }}
                className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              >
                Clear
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {searchResults.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    if (item.subject_slug) {
                      navigate(`/study-hub/btech/${item.subject_slug}`);
                    }
                  }}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-400 bg-slate-50 dark:bg-slate-700/40 cursor-pointer transition hover:shadow-sm"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
                      {item.type}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {item.subject_title || item.board}
                    </span>
                  </div>
                  <h4 className="font-semibold text-slate-900 dark:text-white text-sm">
                    {item.title}
                  </h4>
                  {item.snippet && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                      {item.snippet}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4 Main Categories Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Library className="w-6 h-6 text-indigo-600" /> Select Education Level
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                Explore syllabus, unit notes, important questions and videos organized by your course
              </p>
            </div>
            <Link
              to="/study-hub/papers"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700"
            >
              Browse All PYQs <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat) => {
              const colors = LEVEL_COLORS[cat.education_level] || LEVEL_COLORS.btech;
              return (
                <Link
                  key={cat.education_level}
                  to={`/study-hub/${cat.education_level}`}
                  className={`group relative rounded-3xl p-6 sm:p-7 border bg-gradient-to-br ${colors.bg} ${colors.border} transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 flex flex-col justify-between`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 group-hover:scale-105 transition-transform">
                        {LEVEL_ICONS[cat.education_level] || <BookOpen className="w-8 h-8 text-indigo-600" />}
                      </div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${colors.badge}`}>
                        {cat.courses_count} Courses Available
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {cat.level_label}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                        {cat.description}
                      </p>
                    </div>

                    {/* Supported Boards & Streams pills */}
                    <div className="space-y-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Boards & Universities:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.boards.map((b, i) => (
                          <span
                            key={i}
                            className="text-xs px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700 font-medium"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 flex items-center justify-between text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                    <span>Explore Subjects & Notes</span>
                    <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Featured Subjects & Quick Navigation */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
          {/* Quick Access Card: JNTUH B.Tech R22 */}
          <div className="rounded-2xl p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold text-sm">
              <Cpu className="w-4 h-4" /> B.Tech Engineering Special
            </div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">
              JNTUH R22 Verified Materials
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Complete unit-wise coverage for Data Structures (CS301PC) and Database Management Systems (CS402PC) with C/C++ code, ER diagrams, and SQL queries.
            </p>
            <Link
              to="/study-hub/btech/jntuh-r22-data-structures"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Open Data Structures Workspace <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Quick Access Card: Intermediate IPE */}
          <div className="rounded-2xl p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-sm">
              <Layers className="w-4 h-4" /> TSBIE Intermediate 1st & 2nd Year
            </div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">
              Maths 1A, 1B, 2A & 2B
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              VSAQ (2M), SAQ (4M) and LAQ (7M) solved problems for Functions, Mathematical Induction, Matrices, and Trigonometry.
            </p>
            <Link
              to="/study-hub/intermediate/tsbie-maths-1a"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Open Maths 1A Workspace <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Quick Access Card: Previous Question Papers Repository */}
          <div className="rounded-2xl p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-semibold text-sm">
              <FileText className="w-4 h-4" /> Dedicated Papers Repository
            </div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">
              Previous Question Papers (PYQs)
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Download and practice regular, supplementary, and annual public question papers with question-wise solutions and marks distribution.
            </p>
            <Link
              to="/study-hub/papers"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline"
            >
              Browse Question Papers Hub <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Accuracy & Genuine Syllabus Guarantee */}
        <div className="rounded-2xl p-5 bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center gap-4 text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
          <div className="p-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="font-bold text-slate-900 dark:text-white">Curriculum Verification Policy: </span>
            All notes, units, textbooks, and examination patterns strictly follow the official syllabus issued by Telangana BSE, TSBIE, Osmania University, and JNTUH (R22 regulation). Content is peer-reviewed by state educators.
          </div>
        </div>
      </div>
    </AppShell>
  );
}
