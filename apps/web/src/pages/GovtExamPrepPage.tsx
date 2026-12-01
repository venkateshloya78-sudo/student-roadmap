import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AppShell from '../components/Layout/AppShell';
import { govtJobsApi } from '../api/govtJobs';
import { PracticeQuestion, StudyPlanDay } from '../types/govtJob';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowLeft,
  ChevronRight,
  Sparkles,
  HelpCircle,
  Award,
  Flame,
  FileText,
  Download,
  ExternalLink,
  RotateCcw,
  Check,
  AlertCircle,
  BookmarkCheck,
  Timer,
  BarChart3,
  Sliders,
  TrendingUp,
  Video,
  Layers,
  Play,
  Languages,
  Globe,
} from 'lucide-react';
import {
  getTopicsByExam,
  GovtExamCategory,
  GovtTopicLesson,
  PREP_LANGUAGES,
  PrepLanguage,
} from '../data/govtExamPrepContent';
import GovtVideoPlayer from '../components/GovtJob/GovtVideoPlayer';
import GovtStudyNotesReader from '../components/GovtJob/GovtStudyNotesReader';

export default function GovtExamPrepPage() {
  const { slug } = useParams<{ slug: string }>();

  // Tabs: 'planner' | 'syllabus' | 'classes' | 'notes' | 'practice' | 'mock' | 'pyq' | 'revision' | 'progress'
  const [activeTab, setActiveTab] = useState<
    'planner' | 'syllabus' | 'classes' | 'notes' | 'practice' | 'mock' | 'pyq' | 'revision' | 'progress'
  >('planner');

  // Exam category resolved from slug for video classes & study notes
  const examCategory: GovtExamCategory = useMemo(() => {
    if (!slug) return 'ssc';
    const s = slug.toLowerCase();
    if (s.includes('rrb') || s.includes('railway') || s.includes('alp') || s.includes('ntpc')) return 'railway';
    if (s.includes('sbi') || s.includes('ibps') || s.includes('bank')) return 'banking';
    if (s.includes('upsc') || s.includes('cds') || s.includes('cse')) return 'upsc';
    if (s.includes('tg') || s.includes('ts') || s.includes('telangana')) return 'telangana';
    if (s.includes('ssc') || s.includes('cgl') || s.includes('chsl') || s.includes('gd')) return 'ssc';
    return 'state';
  }, [slug]);

  const examTopics = useMemo(() => {
    return getTopicsByExam(examCategory);
  }, [examCategory]);

  const [prepLanguage, setPrepLanguage] = useState<'all' | PrepLanguage>('all');

  const displayedExamTopics = useMemo(() => {
    if (prepLanguage === 'all') return examTopics;
    return examTopics.filter((t) => t.language === prepLanguage);
  }, [examTopics, prepLanguage]);

  const [activePrepTopicId, setActivePrepTopicId] = useState<string>('');

  useEffect(() => {
    if (displayedExamTopics.length > 0 && !displayedExamTopics.some((t) => t.id === activePrepTopicId)) {
      setActivePrepTopicId(displayedExamTopics[0].id);
    }
  }, [displayedExamTopics, activePrepTopicId]);

  const activePrepTopic = displayedExamTopics.find((t) => t.id === activePrepTopicId) || displayedExamTopics[0] || examTopics[0];

  // Plan duration: 30, 60, or 90
  const [planDays, setPlanDays] = useState<'30_day' | '60_day' | '90_day'>('60_day');
  const [dailyHours, setDailyHours] = useState(3);

  // Completed topics & days in localStorage
  const [completedTopics, setCompletedTopics] = useState<string[]>([]);
  const [completedDays, setCompletedDays] = useState<number[]>([]);

  // Practice quiz state
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});

  // Mock test simulation state
  const [mockStarted, setMockStarted] = useState(false);
  const [mockCurrentQ, setMockCurrentQ] = useState(0);
  const [mockAnswers, setMockAnswers] = useState<Record<number, number>>({});
  const [mockMarkedReview, setMockMarkedReview] = useState<Record<number, boolean>>({});
  const [mockTimeLeft, setMockTimeLeft] = useState(3600); // 60 mins in seconds
  const [mockSubmitted, setMockSubmitted] = useState(false);

  // Load progress from storage
  useEffect(() => {
    if (!slug) return;
    try {
      const savedTopics = JSON.parse(localStorage.getItem(`srm_prep_topics_${slug}`) || '[]');
      setCompletedTopics(savedTopics);
      const savedDays = JSON.parse(localStorage.getItem(`srm_prep_days_${slug}`) || '[]');
      setCompletedDays(savedDays);
    } catch {}
  }, [slug]);

  // Fetch prep materials
  const { data: prep, isLoading } = useQuery({
    queryKey: ['govt-exam-prep', slug],
    queryFn: () => (slug ? govtJobsApi.getExamPrep(slug) : Promise.reject('No slug')),
    enabled: Boolean(slug),
  });

  // Mock test timer
  useEffect(() => {
    if (!mockStarted || mockSubmitted) return;
    const interval = setInterval(() => {
      setMockTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setMockSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [mockStarted, mockSubmitted]);

  // Toggle topic checklist
  const toggleTopic = (topicKey: string) => {
    if (!slug) return;
    const next = completedTopics.includes(topicKey)
      ? completedTopics.filter((t) => t !== topicKey)
      : [...completedTopics, topicKey];
    setCompletedTopics(next);
    localStorage.setItem(`srm_prep_topics_${slug}`, JSON.stringify(next));
    govtJobsApi.updatePrepProgress(slug, { completed_topics: next });
  };

  // Toggle day completed
  const toggleDay = (dayNum: number) => {
    if (!slug) return;
    const next = completedDays.includes(dayNum)
      ? completedDays.filter((d) => d !== dayNum)
      : [...completedDays, dayNum];
    setCompletedDays(next);
    localStorage.setItem(`srm_prep_days_${slug}`, JSON.stringify(next));
  };

  // Calculate Mock Test Score
  const mockResults = useMemo(() => {
    if (!prep?.mock_tests?.[0]) return null;
    const questions = prep.mock_tests[0].questions;
    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;

    questions.forEach((q, idx) => {
      if (mockAnswers[idx] === undefined) {
        unattempted++;
      } else if (mockAnswers[idx] === q.correct_option_index) {
        correct++;
      } else {
        incorrect++;
      }
    });

    const marksPerQ = 2;
    const negPenalty = prep.mock_tests[0].negative_marking_ratio * marksPerQ;
    const totalScore = Math.max(0, correct * marksPerQ - incorrect * negPenalty);
    const maxScore = questions.length * marksPerQ;
    const accuracy = correct + incorrect > 0 ? Math.round((correct / (correct + incorrect)) * 100) : 0;

    return {
      correct,
      incorrect,
      unattempted,
      totalScore,
      maxScore,
      accuracy,
    };
  }, [prep, mockAnswers]);

  // Total topics count
  const allSyllabusTopics = useMemo(() => {
    if (!prep?.syllabus) return [];
    const list: string[] = [];
    Object.entries(prep.syllabus).forEach(([subject, topics]) => {
      topics.forEach((t) => list.push(`${subject}::${t}`));
    });
    return list;
  }, [prep]);

  const prepCompletionPct = useMemo(() => {
    if (allSyllabusTopics.length === 0) return 0;
    return Math.round((completedTopics.length / allSyllabusTopics.length) * 100);
  }, [completedTopics, allSyllabusTopics]);

  const currentStudyPlan = prep?.study_plans?.[planDays] || [];

  if (isLoading) {
    return (
      <AppShell>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-6">
          <div className="h-8 w-48 bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse" />
          <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-3xl animate-pulse" />
        </div>
      </AppShell>
    );
  }

  if (!prep) {
    return (
      <AppShell>
        <div className="max-w-md mx-auto py-20 text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
          <h2 className="text-xl font-bold">Preparation Hub Not Found</h2>
          <Link to="/govt-jobs" className="text-indigo-600 text-sm font-semibold">
            ← Back to Government Jobs
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            to={`/govt-jobs/${slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Job Notification</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">Readiness Index:</span>
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
              {prepCompletionPct}% Ready
            </span>
          </div>
        </div>

        {/* Hero Hub Header */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0c122c] via-[#141b3a] to-[#1e1a3b] text-white border border-indigo-900/50 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-indigo-300 text-xs font-semibold border border-white/10 backdrop-blur-md">
              <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
              <span>COMPREHENSIVE EXAM PREPARATION BLUEPRINT</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-snug">
              {prep.exam_title}
            </h1>

            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Curated syllabus breakdown, custom daily study schedules, interactive topic-wise question drills, and real-timed examination simulators for {prep.organization}.
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-white/10 text-xs">
              <div>
                <p className="text-slate-400">Total Syllabus Topics</p>
                <p className="text-lg font-bold text-white mt-0.5">{allSyllabusTopics.length} Topics</p>
              </div>
              <div>
                <p className="text-slate-400">Topics Mastered</p>
                <p className="text-lg font-bold text-emerald-400 mt-0.5">{completedTopics.length} Done</p>
              </div>
              <div>
                <p className="text-slate-400">Study Plan Pacing</p>
                <p className="text-lg font-bold text-amber-300 mt-0.5">{planDays.replace('_', ' ')} Plan</p>
              </div>
              <div>
                <p className="text-slate-400">Full Mock Tests</p>
                <p className="text-lg font-bold text-white mt-0.5">{prep.mock_tests.length} Available</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800 scrollbar-none">
          {[
            { id: 'planner', label: 'Study Planner (30/60/90 Days)', icon: Calendar },
            { id: 'syllabus', label: 'Complete Syllabus Checklist', icon: BookOpen },
            { id: 'classes', label: '🎥 Video Classes', icon: Video },
            { id: 'notes', label: '📚 Study Notes & PDF', icon: FileText },
            { id: 'practice', label: 'Topic Practice Quizzes', icon: Sparkles },
            { id: 'mock', label: 'Full Mock Test Simulator', icon: Timer },
            { id: 'pyq', label: 'Previous Year Papers (PYQs)', icon: FileText },
            { id: 'revision', label: 'High-Yield Formula Revision', icon: Flame },
            { id: 'progress', label: 'My Readiness Tracker', icon: BarChart3 },
          ].map((tab) => {
            const active = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  active
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: STUDY PLANNER */}
        {activeTab === 'planner' && (
          <div className="space-y-6">
            {/* Pacing Controller Bar */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Choose Your Preparation Duration</h3>
                <p className="text-xs text-slate-500">
                  Select a schedule matching your timeline until examination day
                </p>
              </div>

              <div className="flex items-center gap-2">
                {(['30_day', '60_day', '90_day'] as const).map((dur) => (
                  <button
                    key={dur}
                    onClick={() => setPlanDays(dur)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      planDays === dur
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    {dur === '30_day' ? '30-Day Sprint (5h/day)' : dur === '60_day' ? '60-Day Standard (3h/day)' : '90-Day Deep (2h/day)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Daily Schedule Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentStudyPlan.map((item: StudyPlanDay) => {
                const isDayDone = completedDays.includes(item.day);

                return (
                  <div
                    key={item.day}
                    className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                      isDayDone
                        ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300">
                          DAY {item.day}
                        </span>
                        <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{item.hours} Hours</span>
                        </span>
                      </div>

                      <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">
                        {item.subject}
                      </p>

                      <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                        {item.topic}
                      </h4>

                      <ul className="space-y-1.5 pt-2 text-xs text-slate-600 dark:text-slate-300">
                        {item.tasks.map((task, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-indigo-500 font-bold">•</span>
                            <span className="leading-tight">{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-800">
                      <button
                        onClick={() => toggleDay(item.day)}
                        className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                          isDayDone
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : 'bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 text-slate-700 dark:text-slate-300 hover:text-indigo-600'
                        }`}
                      >
                        {isDayDone ? <Check className="w-3.5 h-3.5" /> : null}
                        <span>{isDayDone ? 'Completed' : 'Mark Day Completed'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: SYLLABUS CHECKLIST */}
        {activeTab === 'syllabus' && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-900 dark:text-indigo-200 flex items-center justify-between">
              <div>
                <span className="font-bold">Interactive Topic Checklist:</span> Check off topics as you finish studying them. Progress is synced automatically to your personal tracker.
              </div>
              <div className="font-bold text-sm">
                {completedTopics.length} / {allSyllabusTopics.length} Completed
              </div>
            </div>

            <div className="space-y-6">
              {Object.entries(prep.syllabus).map(([subject, topics]) => (
                <div
                  key={subject}
                  className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      <span>{subject}</span>
                    </h3>
                    <span className="text-xs text-slate-400 font-medium">
                      {topics.length} Key Subtopics
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {topics.map((top) => {
                      const topicKey = `${subject}::${top}`;
                      const isDone = completedTopics.includes(topicKey);

                      return (
                        <div
                          key={top}
                          onClick={() => toggleTopic(topicKey)}
                          className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                            isDone
                              ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                              : 'bg-slate-50 dark:bg-slate-800/40 border-slate-100 dark:border-slate-800 hover:border-indigo-300 text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 mt-0.5 ${
                              isDone
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'border-slate-300 dark:border-slate-600'
                            }`}
                          >
                            {isDone && <Check className="w-3.5 h-3.5" />}
                          </div>
                          <div className="flex-1 text-xs">
                            <p className="font-semibold leading-snug">{top}</p>
                            <p className="text-[10px] text-slate-400 mt-1">
                              {isDone ? 'Topic Mastered' : 'Click to mark learned'}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: VIDEO CLASSES */}
        {activeTab === 'classes' && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <span className="font-bold text-indigo-900 dark:text-indigo-200">
                  Topic-by-Topic Video Masterclasses
                </span>
                <p className="text-slate-600 dark:text-slate-300">
                  Curated educational classes for {prep.exam_title}. Select a topic to watch with speed control and key takeaways.
                </p>
              </div>
              <Link
                to={`/govt-jobs/classes?exam=${examCategory}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs whitespace-nowrap shadow-xs"
              >
                <span>Open Full Video Hub</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Language Selector Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-bold whitespace-nowrap flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5 text-indigo-500" />
                <span>Medium / భాష:</span>
              </span>
              <button
                onClick={() => setPrepLanguage('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  prepLanguage === 'all'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs ring-1 ring-slate-400'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                All Languages ({examTopics.length})
              </button>
              {PREP_LANGUAGES.map((lang) => {
                const count = examTopics.filter((t) => t.language === lang.id).length;
                const active = prepLanguage === lang.id;
                return (
                  <button
                    key={lang.id}
                    onClick={() => setPrepLanguage(lang.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                      active
                        ? `${lang.badgeBg} font-black shadow-xs ring-2 ring-indigo-400/40`
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.nativeLabel}</span>
                    <span className="text-[10px] opacity-75 font-mono">({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Topic Switcher Pills */}
            {displayedExamTopics.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 space-y-2">
                <p className="font-semibold text-slate-700 dark:text-slate-300">
                  No video classes available in {prepLanguage} for this specific exam yet.
                </p>
                <button
                  onClick={() => setPrepLanguage('all')}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-bold text-xs"
                >
                  Show All Available Classes
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                <span className="text-xs text-slate-400 font-semibold whitespace-nowrap">Video Classes:</span>
                {displayedExamTopics.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActivePrepTopicId(item.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-2 ${
                      activePrepTopic?.id === item.id
                        ? 'bg-indigo-600 text-white font-bold shadow-xs'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <Play className="w-3 h-3 fill-current shrink-0" />
                    <span>{item.subject}: {item.topic}</span>
                    <span
                      className={`text-[9px] px-1 py-0.2 rounded font-bold uppercase ${
                        item.language === 'telugu'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : item.language === 'english'
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {item.language === 'telugu' ? 'తెలుగు' : item.language === 'english' ? 'Eng' : 'हिन्दी'}
                    </span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                      activePrepTopic?.id === item.id ? 'bg-indigo-700 text-indigo-100' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}>
                      {item.video.duration}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {activePrepTopic && (
              <GovtVideoPlayer
                lesson={activePrepTopic}
                onSwitchToNotes={() => setActiveTab('notes')}
              />
            )}
          </div>
        )}

        {/* TAB: STUDY NOTES */}
        {activeTab === 'notes' && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <span className="font-bold text-indigo-900 dark:text-indigo-200">
                  Topic Study Notes & Instant PDF Download
                </span>
                <p className="text-slate-600 dark:text-slate-300">
                  Concept definitions, competitive shortcuts, solved examples, and printable study notes.
                </p>
              </div>
              <Link
                to={`/govt-jobs/notes?exam=${examCategory}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs whitespace-nowrap shadow-xs"
              >
                <span>Open All Notes Hub</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Topic Switcher Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-xs text-slate-400 font-semibold whitespace-nowrap">Video Classes:</span>
              {examTopics.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActivePrepTopicId(item.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-2 ${
                    activePrepTopic?.id === item.id
                      ? 'bg-indigo-600 text-white font-bold shadow-xs'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <Play className="w-3 h-3 fill-current shrink-0" />
                  <span>{item.subject}: {item.topic}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                    activePrepTopic?.id === item.id ? 'bg-indigo-700 text-indigo-100' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                  }`}>
                    {item.video.duration}
                  </span>
                </button>
              ))}
            </div>

            {activePrepTopic && (
              <GovtStudyNotesReader
                lesson={activePrepTopic}
                onSwitchToVideo={() => setActiveTab('classes')}
              />
            )}
          </div>
        )}

        {/* TAB 3: PRACTICE QUESTIONS */}
        {activeTab === 'practice' && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-900 dark:text-indigo-200">
              <span className="font-bold">Topic Practice Drills:</span> Real examination standard questions with instant answer verification and pedagogical step-by-step explanations.
            </div>

            <div className="space-y-6">
              {prep.practice_questions.map((q: PracticeQuestion, qIdx: number) => {
                const selectedOption = practiceAnswers[q.id];
                const isRevealed = showExplanation[q.id] || selectedOption !== undefined;
                const isCorrect = selectedOption === q.correct_option_index;

                return (
                  <div
                    key={q.id}
                    className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300">
                          Question {qIdx + 1}
                        </span>
                        <span className="text-slate-400">·</span>
                        <span className="font-semibold text-slate-600 dark:text-slate-300">{q.subject}</span>
                      </div>

                      {q.previous_exam_tag && (
                        <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 font-semibold text-[10px]">
                          {q.previous_exam_tag}
                        </span>
                      )}
                    </div>

                    <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed">
                      {q.question}
                    </p>

                    {/* Options Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                      {q.options.map((opt, optIdx) => {
                        const isChosen = selectedOption === optIdx;
                        const isTheCorrectOne = q.correct_option_index === optIdx;

                        let optClass = 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-indigo-50/50';
                        if (isRevealed) {
                          if (isTheCorrectOne) {
                            optClass = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-900 dark:text-emerald-200 font-bold';
                          } else if (isChosen) {
                            optClass = 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-900 dark:text-rose-200 font-bold';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            disabled={isRevealed}
                            onClick={() => setPracticeAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                            className={`p-3.5 rounded-xl border text-left flex items-start gap-2.5 transition-all ${optClass}`}
                          >
                            <span className="w-5 h-5 rounded-md bg-white/60 dark:bg-slate-700/60 border border-current flex items-center justify-center text-xs font-bold flex-shrink-0">
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span className="leading-snug">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation Box */}
                    {isRevealed && (
                      <div
                        className={`p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed ${
                          isCorrect
                            ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200'
                            : 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-950 dark:text-amber-200'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-bold mb-1">
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              <span>Correct Answer! Well done.</span>
                            </>
                          ) : (
                            <>
                              <AlertCircle className="w-4 h-4 text-amber-600" />
                              <span>Incorrect. Correct Option: {String.fromCharCode(65 + q.correct_option_index)}</span>
                            </>
                          )}
                        </div>
                        <p className="mt-1">{q.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: MOCK TEST SIMULATOR */}
        {activeTab === 'mock' && (
          <div className="space-y-6">
            {!mockStarted ? (
              <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-center max-w-2xl mx-auto space-y-6">
                <div className="w-16 h-16 rounded-3xl bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
                  <Timer className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-black text-slate-900 dark:text-white">
                    {prep.mock_tests[0]?.title || 'Full Mock Examination'}
                  </h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    Simulates authentic computer-based testing conditions with negative marking, sectional navigation, and live score reports.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 text-xs">
                  <div>
                    <span className="text-slate-400">Time Allowed</span>
                    <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">60 Minutes</p>
                  </div>
                  <div>
                    <span className="text-slate-400">Total Questions</span>
                    <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                      {prep.mock_tests[0]?.questions.length} Questions
                    </p>
                  </div>
                  <div>
                    <span className="text-slate-400">Negative Penalty</span>
                    <p className="text-sm font-bold text-rose-500 mt-0.5">-0.50 Marks (1/4th)</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setMockStarted(true);
                    setMockAnswers({});
                    setMockSubmitted(false);
                    setMockTimeLeft(3600);
                  }}
                  className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-600/30 transition-all"
                >
                  Start Timed Mock Exam Now
                </button>
              </div>
            ) : mockSubmitted ? (
              /* Score Report */
              <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-center max-w-xl mx-auto space-y-6">
                <div className="w-16 h-16 rounded-3xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <Award className="w-8 h-8" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">Mock Test Result Summary</h3>
                  <p className="text-xs text-slate-500">Evaluation completed with standard negative marking deductions</p>
                </div>

                <div className="p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800">
                  <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">Your Final Score</span>
                  <p className="text-4xl font-black text-indigo-600 dark:text-indigo-400 mt-1">
                    {mockResults?.totalScore.toFixed(2)} / {mockResults?.maxScore}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Accuracy Rate: {mockResults?.accuracy}%</p>
                </div>

                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 font-bold">
                    <span>Correct</span>
                    <p className="text-lg mt-0.5">{mockResults?.correct}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 font-bold">
                    <span>Incorrect</span>
                    <p className="text-lg mt-0.5">{mockResults?.incorrect}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold">
                    <span>Unattempted</span>
                    <p className="text-lg mt-0.5">{mockResults?.unattempted}</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setMockStarted(false);
                    setMockSubmitted(false);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700"
                >
                  Retake Mock Test
                </button>
              </div>
            ) : (
              /* Live Test Simulation */
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Left: Questions area */}
                <div className="lg:col-span-3 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      Question {mockCurrentQ + 1} of {prep.mock_tests[0].questions.length}
                    </span>

                    <div className="flex items-center gap-2 text-xs font-bold text-rose-600 bg-rose-50 dark:bg-rose-950/40 px-3 py-1 rounded-full border border-rose-200 dark:border-rose-900">
                      <Timer className="w-3.5 h-3.5" />
                      <span>
                        {Math.floor(mockTimeLeft / 60)}:{(mockTimeLeft % 60).toString().padStart(2, '0')} Left
                      </span>
                    </div>
                  </div>

                  {/* Question */}
                  <p className="text-base font-bold text-slate-900 dark:text-white leading-relaxed">
                    {prep.mock_tests[0].questions[mockCurrentQ].question}
                  </p>

                  {/* Options */}
                  <div className="space-y-3">
                    {prep.mock_tests[0].questions[mockCurrentQ].options.map((opt, oIdx) => {
                      const selected = mockAnswers[mockCurrentQ] === oIdx;
                      return (
                        <div
                          key={oIdx}
                          onClick={() => setMockAnswers((prev) => ({ ...prev, [mockCurrentQ]: oIdx }))}
                          className={`p-4 rounded-xl border cursor-pointer text-xs sm:text-sm flex items-start gap-3 transition-all ${
                            selected
                              ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500 font-bold text-indigo-900 dark:text-indigo-200'
                              : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                          }`}
                        >
                          <span className="w-5 h-5 rounded-md bg-white/60 dark:bg-slate-700 border border-current flex items-center justify-center text-xs font-bold">
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span className="leading-snug">{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Controls */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                      disabled={mockCurrentQ === 0}
                      onClick={() => setMockCurrentQ((prev) => prev - 1)}
                      className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 disabled:opacity-30"
                    >
                      Previous
                    </button>

                    <button
                      onClick={() => {
                        if (mockCurrentQ < prep.mock_tests[0].questions.length - 1) {
                          setMockCurrentQ((prev) => prev + 1);
                        } else {
                          setMockSubmitted(true);
                        }
                      }}
                      className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs"
                    >
                      {mockCurrentQ < prep.mock_tests[0].questions.length - 1 ? 'Save & Next' : 'Submit Mock Exam'}
                    </button>
                  </div>
                </div>

                {/* Right: Question Palette */}
                <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Question Palette</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {prep.mock_tests[0].questions.map((_, idx) => {
                      const isAnswered = mockAnswers[idx] !== undefined;
                      const isCurrent = mockCurrentQ === idx;
                      return (
                        <button
                          key={idx}
                          onClick={() => setMockCurrentQ(idx)}
                          className={`w-10 h-10 rounded-xl text-xs font-bold transition-all ${
                            isCurrent
                              ? 'ring-2 ring-indigo-500 ring-offset-2 bg-indigo-600 text-white'
                              : isAnswered
                              ? 'bg-emerald-500 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                          }`}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] space-y-1 text-slate-500">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-emerald-500" />
                      <span>Answered</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-slate-200 dark:bg-slate-700" />
                      <span>Unattempted</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setMockSubmitted(true)}
                    className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors"
                  >
                    Finish Test Now
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: PREVIOUS YEAR PAPERS */}
        {activeTab === 'pyq' && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-900 dark:text-indigo-200">
              <span className="font-bold">Official Question Papers & Answer Keys:</span> Download verified previous year papers directly from commission gazette archives.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {prep.previous_year_papers.map((paper, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300">
                      YEAR {paper.year}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">{paper.stage_or_paper}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {paper.exam_title}
                  </h3>

                  <div className="space-y-1.5 text-xs text-slate-500">
                    <p className="font-semibold text-slate-700 dark:text-slate-300">Key High-Weightage Topics:</p>
                    <div className="flex flex-wrap gap-1">
                      {paper.key_topics_covered.map((k) => (
                        <span key={k} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px]">
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">Source: {paper.official_source}</span>
                    <a
                      href={paper.paper_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: HIGH-YIELD REVISION */}
        {activeTab === 'revision' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-transparent border border-amber-500/20 space-y-4">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-sm">
                <Flame className="w-5 h-5" />
                <h3>Last 10-Days Revision Sprint Protocol</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {prep.revision_highlights.last_10_days_protocol.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                High-Yield Formulas & Memory Cheat Sheets
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {prep.revision_highlights.high_yield_formulas.map((f, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">{f.subject}</span>
                      <span className="text-slate-400">{f.title}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-mono text-indigo-900 dark:text-indigo-200">
                      {f.formula}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: READINESS TRACKER */}
        {activeTab === 'progress' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Your Examination Readiness Index</h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1">
                <span className="text-xs text-slate-400">Syllabus Completion</span>
                <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{prepCompletionPct}%</p>
                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden mt-2">
                  <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${prepCompletionPct}%` }} />
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1">
                <span className="text-xs text-slate-400">Study Days Finished</span>
                <p className="text-2xl font-black text-emerald-500">{completedDays.length} Days</p>
                <p className="text-[11px] text-slate-400">Active study consistency</p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1">
                <span className="text-xs text-slate-400">Practice Drills Solved</span>
                <p className="text-2xl font-black text-amber-500">
                  {Object.keys(practiceAnswers).length} Solved
                </p>
                <p className="text-[11px] text-slate-400">Questions reviewed</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </AppShell>
  );
}
