import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import AppShell from '../components/Layout/AppShell';
import {
  GOVT_EXAM_CATEGORIES,
  GOVT_TOPIC_LESSONS,
  PREP_LANGUAGES,
  GovtExamCategory,
  PrepLanguage,
  GovtTopicLesson,
  searchTopics,
} from '../data/govtExamPrepContent';
import GovtVideoPlayer from '../components/GovtJob/GovtVideoPlayer';
import GovtStudyNotesReader from '../components/GovtJob/GovtStudyNotesReader';
import {
  Video,
  BookOpen,
  Search,
  Filter,
  ArrowLeft,
  Sparkles,
  Clock,
  Layers,
  CheckCircle2,
  Tv,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Building2,
  GraduationCap,
  ShieldCheck,
  AlertCircle,
  Play,
  Languages,
  Globe,
} from 'lucide-react';

export default function GovtPrepClassesAndNotes() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Mode: 'video' | 'notes'
  const modeParam = searchParams.get('mode');
  const [activeMode, setActiveMode] = useState<'video' | 'notes'>(
    modeParam === 'notes' ? 'notes' : 'video'
  );

  // Exam category: default to 'ssc' or from query param
  const examParam = searchParams.get('exam') as GovtExamCategory | null;
  const initialCategory: GovtExamCategory =
    examParam && GOVT_EXAM_CATEGORIES.some((c) => c.id === examParam)
      ? examParam
      : 'ssc';
  const [selectedExam, setSelectedExam] = useState<GovtExamCategory>(initialCategory);

  // Language filter: 'all' | 'english' | 'telugu' | 'hindi'
  const langParam = searchParams.get('lang') as PrepLanguage | 'all' | null;
  const initialLang: 'all' | PrepLanguage =
    langParam && ['english', 'telugu', 'hindi', 'all'].includes(langParam)
      ? langParam
      : 'all';
  const [selectedLanguage, setSelectedLanguage] = useState<'all' | PrepLanguage>(initialLang);

  // Subject filter
  const [selectedSubject, setSelectedSubject] = useState<string>('all');

  // Search keyword
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Mobile sidebar drawer
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Extract counts by language for current exam
  const languageCounts = useMemo(() => {
    const examLessons = GOVT_TOPIC_LESSONS.filter((t) => t.examCategory === selectedExam);
    return {
      all: examLessons.length,
      english: examLessons.filter((t) => t.language === 'english').length,
      telugu: examLessons.filter((t) => t.language === 'telugu').length,
      hindi: examLessons.filter((t) => t.language === 'hindi').length,
    };
  }, [selectedExam]);

  // Filter lessons for selected exam, language, subject, and query
  const filteredLessons = useMemo(() => {
    let list = GOVT_TOPIC_LESSONS.filter((t) => t.examCategory === selectedExam);

    if (selectedLanguage !== 'all') {
      list = list.filter((t) => t.language === selectedLanguage);
    }

    if (selectedSubject !== 'all') {
      list = list.filter((t) => t.subject === selectedSubject);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.topic.toLowerCase().includes(q) ||
          t.subject.toLowerCase().includes(q) ||
          t.video.channel.toLowerCase().includes(q)
      );
    }

    return list;
  }, [selectedExam, selectedLanguage, selectedSubject, searchQuery]);

  // Extract available subjects for current exam category and language
  const availableSubjects = useMemo(() => {
    const subs = new Set<string>();
    let pool = GOVT_TOPIC_LESSONS.filter((t) => t.examCategory === selectedExam);
    if (selectedLanguage !== 'all') {
      pool = pool.filter((t) => t.language === selectedLanguage);
    }
    pool.forEach((t) => {
      subs.add(t.subject);
    });
    return Array.from(subs);
  }, [selectedExam, selectedLanguage]);

  // Active lesson selection
  const topicParam = searchParams.get('topic');
  const [activeLessonId, setActiveLessonId] = useState<string>(() => {
    if (topicParam) {
      const matched = GOVT_TOPIC_LESSONS.find((t) => t.slug === topicParam || t.id === topicParam);
      if (matched) return matched.id;
    }
    return filteredLessons[0]?.id || GOVT_TOPIC_LESSONS[0].id;
  });

  // When exam category or filtered lessons change, ensure valid active lesson
  useEffect(() => {
    if (filteredLessons.length > 0 && !filteredLessons.some((t) => t.id === activeLessonId)) {
      setActiveLessonId(filteredLessons[0].id);
    }
  }, [selectedExam, selectedLanguage, filteredLessons, activeLessonId]);

  // Update query params when mode or exam changes
  const updateMode = (newMode: 'video' | 'notes') => {
    setActiveMode(newMode);
    setSearchParams((prev) => {
      prev.set('mode', newMode);
      return prev;
    });
  };

  const updateExam = (newExam: GovtExamCategory) => {
    setSelectedExam(newExam);
    setSelectedSubject('all');
    setSearchParams((prev) => {
      prev.set('exam', newExam);
      return prev;
    });
  };

  const updateLanguage = (newLang: 'all' | PrepLanguage) => {
    setSelectedLanguage(newLang);
    setSelectedSubject('all');
    setSearchParams((prev) => {
      if (newLang === 'all') {
        prev.delete('lang');
      } else {
        prev.set('lang', newLang);
      }
      return prev;
    });
  };

  const activeLesson: GovtTopicLesson | undefined =
    GOVT_TOPIC_LESSONS.find((t) => t.id === activeLessonId) || filteredLessons[0];

  const currentIdx = filteredLessons.findIndex((t) => t.id === activeLessonId);
  const prevLesson = currentIdx > 0 ? filteredLessons[currentIdx - 1] : undefined;
  const nextLesson = currentIdx >= 0 && currentIdx < filteredLessons.length - 1 ? filteredLessons[currentIdx + 1] : undefined;

  const activeExamMeta = GOVT_EXAM_CATEGORIES.find((c) => c.id === selectedExam);

  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* ─── NAVIGATION BREADCRUMB & BACK LINK ─── */}
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/govt-jobs"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Government Jobs Dashboard</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              to="/govt-jobs/recommendations"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Job Matcher</span>
            </Link>

            <Link
              to="/govt-jobs/tracker"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Application Tracker</span>
            </Link>
          </div>
        </div>

        {/* ─── HERO HEADER: COURSE-STYLE BLUEPRINT ─── */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0c122c] via-[#121938] to-[#1c183a] text-white p-6 sm:p-8 shadow-2xl border border-indigo-900/50">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-indigo-500/20 via-purple-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-indigo-200 text-xs font-semibold border border-white/10 backdrop-blur-md">
              <Tv className="w-3.5 h-3.5 text-indigo-400" />
              <span>GOVERNMENT EXAM PREPARATION CLASSROOM & NOTES</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Exam-Wise Video Classes & <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
                Comprehensive Study Notes
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              Topic-by-topic lectures and formatted study notes covering Quantitative Aptitude, Reasoning, General Studies, and English for SSC, Railways, Banking, UPSC, and State Govt examinations.
            </p>
          </div>

          {/* ─── PRIMARY TOGGLE TABS: VIDEO CLASSES vs STUDY NOTES ─── */}
          <div className="relative z-10 flex flex-wrap items-center gap-3 mt-6 pt-5 border-t border-white/10">
            <button
              onClick={() => updateMode('video')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-md ${
                activeMode === 'video'
                  ? 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 text-white ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-900'
                  : 'bg-white/10 hover:bg-white/15 text-slate-200 border border-white/10'
              }`}
            >
              <Video className="w-4 h-4 text-amber-300" />
              <span>🎥 Video Classes</span>
            </button>

            <button
              onClick={() => updateMode('notes')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-md ${
                activeMode === 'notes'
                  ? 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 text-white ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-900'
                  : 'bg-white/10 hover:bg-white/15 text-slate-200 border border-white/10'
              }`}
            >
              <BookOpen className="w-4 h-4 text-cyan-300" />
              <span>📚 Detailed Study Notes</span>
            </button>
          </div>
        </div>

        {/* ─── EXAM-WISE CATEGORY SELECTOR (6 CATEGORIES) ─── */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <Building2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Select Examination Category</span>
            </h2>
            <span className="text-xs text-slate-400 hidden sm:inline">
              Curriculum updates dynamically for each examination
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {GOVT_EXAM_CATEGORIES.map((cat) => {
              const isActive = selectedExam === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => updateExam(cat.id)}
                  className={`p-3 rounded-2xl text-left transition-all duration-200 border flex flex-col justify-between h-24 ${
                    isActive
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20 ring-2 ring-indigo-400 ring-offset-1'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="text-xl mb-1">{cat.icon}</div>
                  <div>
                    <h3 className={`font-bold text-xs leading-snug line-clamp-1 ${isActive ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                      {cat.shortLabel}
                    </h3>
                    <p className={`text-[10px] mt-0.5 truncate ${isActive ? 'text-indigo-200' : 'text-slate-400'}`}>
                      {cat.targetExams[0]} & more
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ─── LANGUAGE SELECTION BAR (ENGLISH, TELUGU, HINDI) ─── */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Languages className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Select Study Language / మీడియం ఎంచుకోండి / भाषा चुनें
              </h3>
            </div>
            <span className="text-[11px] text-slate-400">
              Classes and study notes are filtered exclusively in your chosen medium
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => updateLanguage('all')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedLanguage === 'all'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm ring-2 ring-indigo-400/50'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>All Languages</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                selectedLanguage === 'all'
                  ? 'bg-slate-700 text-white dark:bg-slate-300 dark:text-slate-900'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}>
                {languageCounts.all}
              </span>
            </button>

            {PREP_LANGUAGES.map((lang) => {
              const isActive = selectedLanguage === lang.id;
              const count = languageCounts[lang.id];

              return (
                <button
                  key={lang.id}
                  onClick={() => updateLanguage(lang.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                    isActive
                      ? `${lang.badgeBg} font-extrabold shadow-sm ring-2 ring-indigo-400/50 scale-[1.02]`
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="text-sm">{lang.flag}</span>
                  <span>{lang.nativeLabel} ({lang.name})</span>
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                    isActive
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ─── SEARCH & SUBJECT FILTER BAR ─── */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Live Search */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes and classes by topic, formula, or concept (e.g. Percentages, Polity, Trains)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Mobile Drawer Toggle */}
            <button
              onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
              className="lg:hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold border border-indigo-200 dark:border-indigo-800"
            >
              <Menu className="w-4 h-4" />
              <span>Select Topic ({filteredLessons.length})</span>
            </button>
          </div>

          {/* Subject Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs text-slate-400 font-medium whitespace-nowrap flex items-center gap-1">
              <Filter className="w-3 h-3" />
              <span>Subject:</span>
            </span>

            <button
              onClick={() => setSelectedSubject('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedSubject === 'all'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              All Subjects
            </button>

            {availableSubjects.map((sub) => {
              const active = selectedSubject === sub;
              return (
                <button
                  key={sub}
                  onClick={() => setSelectedSubject(sub)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-indigo-600 text-white font-bold shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-slate-700'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        </div>

        {/* ─── MAIN TWO-COLUMN CANVAS: TOPIC PLAYLIST & ACTIVE LESSON ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Topic Playlist Sidebar (4 Cols on Desktop) */}
          <div
            className={`lg:col-span-4 space-y-4 ${
              mobileDrawerOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 sticky top-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="space-y-0.5">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>Curriculum Playlist</span>
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    {filteredLessons.length} {activeMode === 'video' ? 'video classes' : 'topic notes'} available
                  </p>
                </div>

                <div className="lg:hidden">
                  <button
                    onClick={() => setMobileDrawerOpen(false)}
                    className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {filteredLessons.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500 space-y-3 bg-slate-50/50 dark:bg-slate-800/30 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
                  <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
                  <p className="font-bold text-slate-800 dark:text-slate-200">
                    No videos available in this language yet.
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Switch your language filter to explore lectures available in other languages:
                  </p>
                  <div className="flex items-center justify-center gap-1.5 flex-wrap pt-1">
                    <button
                      onClick={() => updateLanguage('all')}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 text-white text-[11px] font-semibold hover:bg-slate-700"
                    >
                      All Languages
                    </button>
                    <button
                      onClick={() => updateLanguage('english')}
                      className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-[11px] font-semibold border border-blue-200 dark:border-blue-800"
                    >
                      🇬🇧 English
                    </button>
                    <button
                      onClick={() => updateLanguage('telugu')}
                      className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 text-[11px] font-semibold border border-emerald-200 dark:border-emerald-800"
                    >
                      🌾 తెలుగు
                    </button>
                    <button
                      onClick={() => updateLanguage('hindi')}
                      className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300 text-[11px] font-semibold border border-amber-200 dark:border-amber-800"
                    >
                      🏛️ हिन्दी
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 max-h-[650px] overflow-y-auto pr-1">
                  {filteredLessons.map((item, idx) => {
                    const isCurrent = item.id === activeLessonId;

                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveLessonId(item.id);
                          setMobileDrawerOpen(false);
                        }}
                        className={`w-full text-left p-3.5 rounded-2xl transition-all duration-150 border flex items-start gap-3 ${
                          isCurrent
                            ? 'bg-indigo-50/80 dark:bg-indigo-950/50 border-indigo-300 dark:border-indigo-700 shadow-xs ring-1 ring-indigo-400/50'
                            : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-100 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {activeMode === 'video' ? (
                          <div className="relative w-16 h-11 rounded-xl overflow-hidden shrink-0 bg-slate-900 border border-slate-700/60 shadow-xs">
                            <img
                              src={`https://img.youtube.com/vi/${item.video.youtubeId}/hqdefault.jpg`}
                              alt={item.title}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLElement).style.display = 'none';
                              }}
                            />
                            <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                              <div className="w-5 h-5 rounded-full bg-indigo-600/90 text-white flex items-center justify-center">
                                <Play className="w-2.5 h-2.5 fill-white ml-0.5" />
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div
                            className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 ${
                              isCurrent
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {idx + 1}
                          </div>
                        )}

                        <div className="space-y-1 flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider truncate">
                              {item.subject}
                            </span>
                            <span
                              className={`px-1.5 py-0.2 rounded text-[9px] font-extrabold border ${
                                item.language === 'telugu'
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800'
                                  : item.language === 'english'
                                  ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800'
                                  : 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800'
                              }`}
                            >
                              {item.language === 'telugu' ? '🌾 తెలుగు' : item.language === 'english' ? '🇬🇧 English' : '🏛️ हिन्दी'}
                            </span>
                          </div>
                          <h4
                            className={`text-xs font-bold leading-snug line-clamp-2 ${
                              isCurrent
                                ? 'text-indigo-900 dark:text-indigo-200'
                                : 'text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            {item.title}
                          </h4>
                          <div className="flex items-center gap-2 text-[10px] text-slate-400 pt-0.5">
                            <span className="truncate max-w-[120px] font-medium text-slate-500">
                              {item.video.channel}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-400" />
                              <span>{activeMode === 'video' ? item.video.duration : `${item.estimatedMinutes}m read`}</span>
                            </span>
                          </div>
                        </div>

                        <ChevronRight
                          className={`w-4 h-4 flex-shrink-0 mt-2 ${
                            isCurrent ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-300 dark:text-slate-600'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Active Content Canvas (8 Cols on Desktop) */}
          <div className="lg:col-span-8 space-y-6">
            {activeLesson ? (
              activeMode === 'video' ? (
                <GovtVideoPlayer
                  lesson={activeLesson}
                  onSwitchToNotes={() => updateMode('notes')}
                  onSelectNextTopic={nextLesson ? () => setActiveLessonId(nextLesson.id) : undefined}
                  hasNextTopic={Boolean(nextLesson)}
                />
              ) : (
                <GovtStudyNotesReader
                  lesson={activeLesson}
                  onSwitchToVideo={() => updateMode('video')}
                  onPrevTopic={prevLesson ? () => setActiveLessonId(prevLesson.id) : undefined}
                  onNextTopic={nextLesson ? () => setActiveLessonId(nextLesson.id) : undefined}
                  hasPrevTopic={Boolean(prevLesson)}
                  hasNextTopic={Boolean(nextLesson)}
                  prevTopicTitle={prevLesson?.title}
                  nextTopicTitle={nextLesson?.title}
                />
              )
            ) : (
              <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                <AlertCircle className="w-12 h-12 text-slate-400 mx-auto" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  No Educational Content Available for this Selection
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Try selecting a different exam category or clearing your search filters to browse all video classes and study notes.
                </p>
                <button
                  onClick={() => {
                    setSelectedExam('ssc');
                    setSelectedSubject('all');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
                >
                  View All SSC Classes
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </AppShell>
  );
}
