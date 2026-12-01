import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  Search,
  Filter,
  BookOpen,
  CheckCircle,
  GraduationCap,
  Layers,
  Cpu,
  ArrowRight,
  ShieldCheck,
  FileText,
  Clock,
  Sparkles,
  Info,
  Video,
} from 'lucide-react';
import AppShell from '../components/Layout/AppShell';
import { fetchStudyHubCourses } from '../api/studyHub';
import { StudyHubCourse, EducationLevel } from '../types/studyHub';
import { POPULAR_BTECH_BRANCHES, BTECH_CATEGORIES } from '../data/btechDepartments';

const LEVEL_META: Record<string, { title: string; subtitle: string; icon: React.ReactNode }> = {
  btech: {
    title: 'B.Tech / Engineering Study Materials',
    subtitle: 'Curricula for all B.Tech branches: CSE, AI&ML, Data Science, Cyber Security, IT, ECE, EEE, Mechanical, Civil, Chemical, Aerospace, Biotechnology & Allied Engineering.',
    icon: <Cpu className="w-6 h-6 text-indigo-600" />,
  },
  intermediate: {
    title: 'Intermediate (1st & 2nd Year) Study Materials',
    subtitle: 'Telangana State Board (TSBIE) & Andhra Pradesh Board (BIEAP) syllabi for MPC, BiPC, MEC & CEC.',
    icon: <Layers className="w-6 h-6 text-emerald-600" />,
  },
  ssc: {
    title: '10th Class / SSC Board Study Materials',
    subtitle: 'Telangana TS BSE, Andhra Pradesh SSC & CBSE Class 10 chapter-wise notes and solved questions.',
    icon: <BookOpen className="w-6 h-6 text-blue-600" />,
  },
  degree: {
    title: 'Degree Courses (UG) Study Materials',
    subtitle: 'Osmania University, Andhra University & Kakatiya University syllabi for B.Sc CS, B.Com and BBA.',
    icon: <GraduationCap className="w-6 h-6 text-purple-600" />,
  },
};

export default function StudyHubLevelCatalog() {
  const { educationLevel } = useParams<{ educationLevel: string }>();
  const navigate = useNavigate();

  const [courses, setCourses] = useState<StudyHubCourse[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [selectedBoard, setSelectedBoard] = useState<string>('All');
  const [selectedState, setSelectedState] = useState<string>('All');
  const [selectedStream, setSelectedStream] = useState<string>('All');
  const [selectedRegulation, setSelectedRegulation] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedYear, setSelectedYear] = useState<number | 'All'>('All');

  const currentLevel = (educationLevel || 'btech') as EducationLevel;
  const meta = LEVEL_META[currentLevel] || LEVEL_META.btech;

  useEffect(() => {
    loadCourses();
  }, [educationLevel]);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const data = await fetchStudyHubCourses({ education_level: currentLevel });
      setCourses(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load courses', err);
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  // Derive filter option sets safely
  const safeCourses = Array.isArray(courses) ? courses : [];
  const boards = Array.from(new Set(safeCourses.map((c) => c?.board_university).filter(Boolean)));
  const states = Array.from(new Set(safeCourses.map((c) => c?.state).filter(Boolean)));
  const streams = Array.from(new Set(safeCourses.map((c) => c?.stream_branch).filter(Boolean)));
  const regulations = Array.from(new Set(safeCourses.map((c) => c?.regulation).filter(Boolean) as string[]));

  // Filtered courses safely
  const filteredCourses = safeCourses.filter((c) => {
    if (!c) return false;
    if (selectedBoard !== 'All' && c.board_university !== selectedBoard) return false;
    if (selectedState !== 'All' && c.state !== selectedState) return false;
    if (selectedStream !== 'All' && c.stream_branch !== selectedStream) return false;
    if (selectedRegulation !== 'All' && c.regulation !== selectedRegulation) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchCourse =
        (c.stream_branch || '').toLowerCase().includes(q) ||
        (c.board_university || '').toLowerCase().includes(q) ||
        ((c.regulation || '').toLowerCase().includes(q));
      const matchSubject = Array.isArray(c.subjects) && c.subjects.some(
        s => (s?.title || '').toLowerCase().includes(q) || (s?.code || '').toLowerCase().includes(q)
      );
      if (!matchCourse && !matchSubject) return false;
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
          <span className="text-slate-900 dark:text-white font-semibold capitalize">
            {currentLevel}
          </span>
        </div>

        {/* Level Header Banner */}
        <div className="rounded-3xl bg-white dark:bg-slate-800 p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-900/40">
                {meta.icon}
              </span>
              <span className="text-xs uppercase font-bold tracking-wider text-indigo-600 dark:text-indigo-400">
                Course Selection Catalog
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {meta.title}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-3xl">
              {meta.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            {(['btech', 'intermediate', 'ssc', 'degree'] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => navigate(`/study-hub/${lvl}`)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition cursor-pointer ${
                  currentLevel === lvl
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {lvl === 'ssc' ? '10th / SSC' : lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Filter Bar */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm">
              <Filter className="w-4 h-4 text-indigo-600" /> Filter by Board, State & Regulation
            </div>
            {(selectedBoard !== 'All' || selectedState !== 'All' || selectedStream !== 'All' || selectedRegulation !== 'All' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedBoard('All');
                  setSelectedState('All');
                  setSelectedStream('All');
                  setSelectedRegulation('All');
                  setSearchQuery('');
                }}
                className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline font-semibold"
              >
                Reset Filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {/* Search */}
            <div>
              <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">
                Search Subject / Code
              </label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. CS301PC, Maths..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Board / University */}
            <div>
              <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">
                Board / University
              </label>
              <select
                value={selectedBoard}
                onChange={(e) => setSelectedBoard(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="All">All Boards ({boards.length})</option>
                {boards.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            {/* State */}
            <div>
              <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">
                State
              </label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="All">All States</option>
                {states.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Regulation */}
            <div>
              <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">
                Regulation / Syllabus Version
              </label>
              <select
                value={selectedRegulation}
                onChange={(e) => setSelectedRegulation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="All">All Regulations</option>
                {regulations.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* B.Tech Department Pills */}
          {currentLevel === 'btech' && (
            <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold mb-2">
                <Cpu className="w-3.5 h-3.5 text-indigo-600" />
                <span>Filter by B.Tech Department:</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className={`text-xs px-2.5 py-1 rounded-lg font-medium transition cursor-pointer ${
                    !searchQuery
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  All Departments
                </button>
                {POPULAR_BTECH_BRANCHES.map((bName) => {
                  const isActive = searchQuery.toLowerCase() === bName.toLowerCase() ||
                    (searchQuery.length > 3 && bName.toLowerCase().includes(searchQuery.toLowerCase()));
                  return (
                    <button
                      key={bName}
                      type="button"
                      onClick={() => setSearchQuery(isActive ? '' : bName.split(' ')[0])}
                      className={`text-xs px-2.5 py-1 rounded-lg font-medium transition cursor-pointer ${
                        isActive
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      {bName}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Course & Subjects List */}
        {loading ? (
          <div className="py-20 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent" />
            <p className="mt-3 text-sm text-slate-500">Loading verified curriculum data...</p>
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="rounded-3xl p-12 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center space-y-4">
            <Info className="w-10 h-10 text-amber-500 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              No matching courses found
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Try adjusting your board or regulation filters. Verified notes for selected streams are updated periodically in accordance with state guidelines.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6"
              >
                {/* Course Header Banner */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
                        {course.board_university}
                      </span>
                      {course.regulation && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">
                          {course.regulation}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                        {course.state}
                      </span>
                      {course.is_verified && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                          <ShieldCheck className="w-4 h-4" /> Official Syllabus
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white pt-1">
                      {course.stream_branch}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl">
                      {course.description}
                    </p>
                  </div>
                </div>

                {/* Subjects Grid inside Course */}
                {course.subjects && course.subjects.length > 0 ? (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                      <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">
                        Subject Workspaces ({course.subjects.filter(s => selectedYear === 'All' || s.year === selectedYear).length})
                      </h4>
                      {currentLevel === 'btech' && (
                        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700/60 p-1 rounded-xl">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1.5">Year:</span>
                          {(['All', 1, 2, 3, 4] as const).map((yr) => (
                            <button
                              key={yr}
                              type="button"
                              onClick={() => setSelectedYear(yr)}
                              className={`text-[11px] px-2.5 py-0.5 rounded-lg font-bold transition cursor-pointer ${
                                selectedYear === yr
                                  ? 'bg-indigo-600 text-white shadow-xs'
                                  : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-600'
                              }`}
                            >
                              {yr === 'All' ? 'All' : `Year ${yr}`}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {course.subjects
                        .filter(s => selectedYear === 'All' || s.year === selectedYear)
                        .map((sub) => (
                        <div
                          key={sub.id}
                          className="rounded-2xl p-5 border border-slate-200 dark:border-slate-700/80 bg-slate-50/50 dark:bg-slate-750 hover:border-indigo-400 hover:shadow-md transition-all flex flex-col justify-between"
                        >
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs font-bold px-2 py-1 rounded bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                                {sub.code}
                              </span>
                              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                <span>{sub.credits} Credits</span>
                                <span>•</span>
                                <span className="font-semibold text-indigo-600 dark:text-indigo-400">Year {sub.year}, Sem {sub.semester}</span>
                              </div>
                            </div>

                            <div>
                              <h5 className="font-bold text-slate-900 dark:text-white text-base">
                                {sub.title}
                              </h5>
                              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                                {sub.description}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200/50 dark:border-slate-700/50">
                              <span className="flex items-center gap-1">
                                <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                                {sub.total_units} Units
                              </span>
                              <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                                Notes
                              </span>
                              <span className="flex items-center gap-1 text-red-600 dark:text-red-400 font-medium">
                                <Video className="w-3.5 h-3.5 text-red-500" />
                                Video Classes
                              </span>
                            </div>
                          </div>

                          <div className="mt-4 pt-3 flex items-center gap-2">
                            <Link
                              to={`/study-hub/${course.education_level}/${sub.slug}`}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm hover:shadow transition"
                            >
                              <span>Open Subject Hub</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                            <Link
                              to={`/study-hub/${course.education_level}/${sub.slug}?tab=videos`}
                              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800 hover:bg-red-100 font-bold text-xs transition"
                              title="Watch YouTube Video Lectures"
                            >
                              <Video className="w-3.5 h-3.5 text-red-500" />
                              <span>Videos</span>
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-750 border border-slate-200 dark:border-slate-700 text-center space-y-2">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Curriculum verified for {course.stream_branch}. Detailed unit notes and solved papers are being finalized according to the latest {course.regulation || 'syllabus'} release.
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
