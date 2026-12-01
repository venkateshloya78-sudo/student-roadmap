import React, { useState, useMemo, useEffect } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Bookmark,
  Search,
  Sparkles,
  ChevronRight,
  ChevronDown,
  Layers,
  ArrowLeft,
  ArrowRight,
  Video,
  FileText,
  HelpCircle,
  Zap,
  Globe2,
  Code2,
  Star,
  Check,
  Copy,
  ExternalLink,
  Flame,
  Lightbulb,
  Clock,
  Printer,
  Download
} from 'lucide-react';
import { SubjectCurriculumData, UnitIndexItem } from '../../data/studyHubSubjectMetadata';
import {
  TopicLearningSpectrum,
  getTopicLearningSpectrum
} from '../../data/studyHubLearningSpectrum';
import { downloadTopicSpectrumNotesPDF } from '../../lib/studyHubPdfGenerator';

interface StudyHubTopicLearningSpectrumProps {
  metadata: SubjectCurriculumData;
  initialUnitNumber?: number;
  initialTopicTitle?: string;
  onBackToIndex?: () => void;
  onOpenVideosTab?: (unitNumber?: number) => void;
  driveUrl?: string;
}

type SpectrumTabId =
  | 'overview'
  | 'fundamentals'
  | 'explanation'
  | 'diagrams'
  | 'applications'
  | 'examples'
  | 'questions'
  | 'revision'
  | 'videos'
  | 'resources';

const SPECTRUM_TABS: Array<{ id: SpectrumTabId; label: string; icon: string }> = [
  { id: 'overview', label: '1. Overview', icon: '📋' },
  { id: 'fundamentals', label: '2. Fundamentals', icon: '🧠' },
  { id: 'explanation', label: '3. Explanation', icon: '📖' },
  { id: 'diagrams', label: '4. Diagrams', icon: '📊' },
  { id: 'applications', label: '5. Real-World', icon: '🌍' },
  { id: 'examples', label: '6. Examples & Practice', icon: '✏️' },
  { id: 'questions', label: '7. Exam Q&A', icon: '🎯' },
  { id: 'revision', label: '8. Quick Revision', icon: '⚡' },
  { id: 'videos', label: '9. YouTube Videos', icon: '🎬' },
  { id: 'resources', label: '10. Notes & Resources', icon: '📂' },
];

export const StudyHubTopicLearningSpectrum: React.FC<StudyHubTopicLearningSpectrumProps> = ({
  metadata,
  initialUnitNumber = 1,
  initialTopicTitle,
  onBackToIndex,
  onOpenVideosTab,
  driveUrl
}) => {
  // Flatten all topics across all units
  const allTopicItems = useMemo(() => {
    const list: Array<{
      unitNumber: number;
      unitTitle: string;
      chapterTitle: string;
      topicTitle: string;
      subtopics: string[];
      isHighYield?: boolean;
    }> = [];

    metadata.unitsIndex.forEach(unit => {
      unit.chapters.forEach(chap => {
        chap.subtopics.forEach(sub => {
          list.push({
            unitNumber: unit.unitNumber,
            unitTitle: unit.unitTitle,
            chapterTitle: chap.chapterTitle,
            topicTitle: sub,
            subtopics: [sub],
            isHighYield: chap.isHighYield
          });
        });
      });
    });

    return list;
  }, [metadata]);

  // Selected topic index in allTopicItems
  const [selectedTopicIdx, setSelectedTopicIdx] = useState<number>(() => {
    if (initialTopicTitle) {
      const idx = allTopicItems.findIndex(
        t => t.topicTitle.toLowerCase().includes(initialTopicTitle.toLowerCase())
      );
      if (idx !== -1) return idx;
    }
    const unitIdx = allTopicItems.findIndex(t => t.unitNumber === initialUnitNumber);
    return unitIdx !== -1 ? unitIdx : 0;
  });

  // Active Spectrum Tab (1 to 10)
  const [activeSpectrumTab, setActiveSpectrumTab] = useState<SpectrumTabId>('overview');

  // Topic search filter
  const [topicSearch, setTopicSearch] = useState('');

  // Local storage keys
  const completedStorageKey = `srm_completed_topics_${metadata.code}`;
  const bookmarkedStorageKey = `srm_bookmarked_topics_${metadata.code}`;

  // Completed Topics
  const [completedTopicIds, setCompletedTopicIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(completedStorageKey);
      if (saved) return new Set(JSON.parse(saved));
    } catch {}
    return new Set<string>();
  });

  // Bookmarked Topics
  const [bookmarkedTopicIds, setBookmarkedTopicIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(bookmarkedStorageKey);
      if (saved) return new Set(JSON.parse(saved));
    } catch {}
    return new Set<string>();
  });

  // Q&A accordion state
  const [openQuestionKeys, setOpenQuestionKeys] = useState<Record<string, boolean>>({});
  const [copiedCode, setCopiedCode] = useState(false);

  const currentTopicItem = allTopicItems[selectedTopicIdx] || allTopicItems[0] || {
    unitNumber: 1,
    unitTitle: 'Unit I',
    chapterTitle: 'Overview',
    topicTitle: 'Introduction',
    subtopics: []
  };

  const currentTopicKey = `${currentTopicItem.unitNumber}-${currentTopicItem.topicTitle}`;
  const isCurrentCompleted = completedTopicIds.has(currentTopicKey);
  const isCurrentBookmarked = bookmarkedTopicIds.has(currentTopicKey);

  // Generate or retrieve the complete 10-Spectrum Data for current topic
  const spectrumData: TopicLearningSpectrum = useMemo(() => {
    return getTopicLearningSpectrum(
      metadata.code,
      metadata.title,
      currentTopicItem.unitNumber,
      currentTopicItem.topicTitle,
      currentTopicItem.subtopics
    );
  }, [metadata, currentTopicItem]);

  // Toggle complete
  const toggleComplete = (key: string) => {
    setCompletedTopicIds(prev => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      try {
        localStorage.setItem(completedStorageKey, JSON.stringify(Array.from(next)));
      } catch {}
      return next;
    });
  };

  // Toggle bookmark
  const toggleBookmark = (key: string) => {
    setBookmarkedTopicIds(prev => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      try {
        localStorage.setItem(bookmarkedStorageKey, JSON.stringify(Array.from(next)));
      } catch {}
      return next;
    });
  };

  // Navigation handlers
  const handlePrevTopic = () => {
    if (selectedTopicIdx > 0) {
      setSelectedTopicIdx(selectedTopicIdx - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextTopic = () => {
    if (selectedTopicIdx < allTopicItems.length - 1) {
      setSelectedTopicIdx(selectedTopicIdx + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Progress metrics
  const totalTopicsCount = allTopicItems.length;
  const completedCount = completedTopicIds.size;
  const overallProgressPct =
    totalTopicsCount > 0 ? Math.round((completedCount / totalTopicsCount) * 100) : 0;

  // Filtered topics for sidebar
  const filteredTopics = useMemo(() => {
    if (!topicSearch.trim()) return allTopicItems;
    const q = topicSearch.toLowerCase();
    return allTopicItems.filter(
      t =>
        t.topicTitle.toLowerCase().includes(q) ||
        t.chapterTitle.toLowerCase().includes(q) ||
        `unit ${t.unitNumber}`.includes(q)
    );
  }, [allTopicItems, topicSearch]);

  const toggleQuestion = (key: string) => {
    setOpenQuestionKeys(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopyCode = (code: string) => {
    try {
      navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {}
  };

  const handleDownloadNotesPDF = () => {
    downloadTopicSpectrumNotesPDF({
      subjectTitle: metadata.title,
      subjectCode: metadata.code,
      spectrum: spectrumData,
    });
  };

  return (
    <div className="space-y-6">
      {/* ── TOP HERO BANNER: LEARNING SPECTRUM NAVIGATION ── */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 border border-slate-800 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 flex items-center gap-1.5">
                <Sparkles size={13} />
                Complete Topic Learning Spectrum
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-white/10 text-slate-300">
                {metadata.code}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                10-Pill Exhaustive Spectrum
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {currentTopicItem.topicTitle}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Unit {currentTopicItem.unitNumber} • {currentTopicItem.chapterTitle} • Structured according to the official JNTUH R22 syllabus.
            </p>
          </div>

          {/* Quick Metrics & Action Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-black/40 border border-white/10 rounded-2xl p-4 shrink-0">
            <div>
              <div className="text-xs text-slate-400">Spectrum Completion</div>
              <div className="text-xl font-black text-emerald-400">
                {overallProgressPct}%{' '}
                <span className="text-xs font-normal text-slate-400">
                  ({completedCount}/{totalTopicsCount} topics)
                </span>
              </div>
              <div className="w-36 bg-slate-800 rounded-full h-1.5 mt-1.5 overflow-hidden">
                <div
                  className="bg-emerald-500 h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${overallProgressPct}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 border-t sm:border-t-0 sm:border-l border-white/10 pt-2 sm:pt-0 sm:pl-3">
              <button
                type="button"
                onClick={() => toggleComplete(currentTopicKey)}
                className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  isCurrentCompleted
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white/10 hover:bg-white/20 text-slate-200 border border-white/10'
                }`}
                title={isCurrentCompleted ? 'Mark as Incomplete' : 'Mark as Mastered'}
              >
                {isCurrentCompleted ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                <span>{isCurrentCompleted ? 'Mastered' : 'Mark Done'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleBookmark(currentTopicKey)}
                className={`p-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  isCurrentBookmarked
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-white/10 hover:bg-white/20 text-slate-300'
                }`}
                title={isCurrentBookmarked ? 'Remove Bookmark' : 'Bookmark for Exam'}
              >
                <Bookmark size={16} className={isCurrentBookmarked ? 'fill-current' : ''} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT GRID: SIDEBAR TOPIC NAV + 10-PILL SPECTRUM ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* ── LEFT COLUMN: TOPIC DIRECTORY & SEARCH (4 COLS) ── */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                  Syllabus Topics
                </h3>
              </div>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 font-semibold">
                {allTopicItems.length} Total
              </span>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                placeholder="Search any topic, theorem, unit..."
                value={topicSearch}
                onChange={e => setTopicSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white"
              />
            </div>

            {/* Topics Tree List */}
            <div className="space-y-1.5 max-h-[620px] overflow-y-auto pr-1">
              {filteredTopics.map((topicItem, tIdx) => {
                const globalIdx = allTopicItems.findIndex(
                  item =>
                    item.unitNumber === topicItem.unitNumber &&
                    item.topicTitle === topicItem.topicTitle
                );
                const isSelected = globalIdx === selectedTopicIdx;
                const itemKey = `${topicItem.unitNumber}-${topicItem.topicTitle}`;
                const isDone = completedTopicIds.has(itemKey);
                const isSaved = bookmarkedTopicIds.has(itemKey);

                return (
                  <button
                    key={tIdx}
                    type="button"
                    onClick={() => {
                      setSelectedTopicIdx(globalIdx);
                      window.scrollTo({ top: 120, behavior: 'smooth' });
                    }}
                    className={`w-full text-left p-3 rounded-2xl transition flex items-start gap-2.5 cursor-pointer text-xs ${
                      isSelected
                        ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/25'
                        : isDone
                        ? 'bg-emerald-950/20 text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-emerald-500/20'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {/* Status Checkbox */}
                    <span
                      onClick={e => {
                        e.stopPropagation();
                        toggleComplete(itemKey);
                      }}
                      className={`shrink-0 mt-0.5 rounded transition ${
                        isDone
                          ? isSelected
                            ? 'text-white'
                            : 'text-emerald-400'
                          : isSelected
                          ? 'text-white/60'
                          : 'text-slate-400'
                      }`}
                    >
                      {isDone ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span
                          className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                          }`}
                        >
                          U{topicItem.unitNumber}
                        </span>

                        {topicItem.isHighYield && (
                          <span
                            className={`text-[10px] px-1 rounded flex items-center gap-0.5 ${
                              isSelected
                                ? 'bg-amber-400 text-slate-950 font-bold'
                                : 'text-amber-400 font-bold'
                            }`}
                          >
                            <Star size={9} className="fill-current" /> High-Yield
                          </span>
                        )}

                        {isSaved && (
                          <Bookmark
                            size={11}
                            className={`fill-current ${
                              isSelected ? 'text-amber-300' : 'text-amber-400'
                            }`}
                          />
                        )}
                      </div>

                      <div
                        className={`truncate mt-1 ${
                          isSelected ? 'text-white font-bold' : ''
                        }`}
                      >
                        {topicItem.topicTitle}
                      </div>

                      <div
                        className={`text-[10px] truncate ${
                          isSelected ? 'text-indigo-200' : 'text-slate-500'
                        }`}
                      >
                        {topicItem.chapterTitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN: 10-PILL LEARNING SPECTRUM (8 COLS) ── */}
        <div className="lg:col-span-8 space-y-6">
          {/* Navigation Controls: Prev / Next */}
          <div className="flex items-center justify-between gap-3 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm text-xs">
            <button
              type="button"
              onClick={handlePrevTopic}
              disabled={selectedTopicIdx <= 0}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1.5 font-semibold transition cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>Previous Topic</span>
            </button>

            <span className="text-slate-500 font-medium hidden sm:inline">
              Topic {selectedTopicIdx + 1} of {allTopicItems.length}
            </span>

            <button
              type="button"
              onClick={handleNextTopic}
              disabled={selectedTopicIdx >= allTopicItems.length - 1}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1.5 font-semibold transition shadow-sm cursor-pointer"
            >
              <span>Next Topic</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* 10-Pill Learning Spectrum Tab Bar */}
          <div className="flex overflow-x-auto no-scrollbar gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
            {SPECTRUM_TABS.map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSpectrumTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  activeSpectrumTab === tab.id
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* ── SPECTRUM TAB CONTENTS ── */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 min-h-[500px]">
            {/* ── 1. OVERVIEW ── */}
            {activeSpectrumTab === 'overview' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Spectrum Pill 1 of 10
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    Topic Overview & Intuition
                  </h2>
                </div>

                <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 space-y-2">
                  <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-bold text-xs uppercase tracking-wide">
                    <Lightbulb size={16} /> Beginner-Friendly Explanation
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {spectrumData.overview.beginnerExplanation}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      What is it?
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      {spectrumData.overview.whatIsIt}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Why is it important?
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      {spectrumData.overview.whyImportant}
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Where is it used in the real world?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                    {spectrumData.overview.whereUsed}
                  </p>
                </div>
              </div>
            )}

            {/* ── 2. FUNDAMENTALS ── */}
            {activeSpectrumTab === 'fundamentals' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Spectrum Pill 2 of 10
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    Foundational Knowledge & Core Terminology
                  </h2>
                </div>

                {/* Formal Definitions */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Formal Academic Definitions
                  </h3>
                  <div className="space-y-3">
                    {spectrumData.fundamentals.definitions.map((def, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1"
                      >
                        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                          {def.term}
                        </span>
                        <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                          {def.definition}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Basic Concepts Checklist */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Core Concepts
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {spectrumData.fundamentals.basicConcepts.map((c, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-xs flex items-start gap-2.5"
                      >
                        <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-slate-800 dark:text-slate-200 leading-relaxed">{c}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Terminology Dictionary */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Technical Glossary
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {spectrumData.fundamentals.terminology.map((t, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1 text-xs"
                      >
                        <span className="font-bold text-slate-900 dark:text-white">{t.term}:</span>
                        <p className="text-slate-600 dark:text-slate-400">{t.explanation}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── 3. DETAILED EXPLANATION ── */}
            {activeSpectrumTab === 'explanation' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Spectrum Pill 3 of 10
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    Step-by-Step Detailed Explanation
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    {spectrumData.detailedExplanation.introduction}
                  </p>
                </div>

                <div className="space-y-5">
                  {spectrumData.detailedExplanation.sections.map((sec, idx) => (
                    <div
                      key={idx}
                      className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3"
                    >
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {sec.heading}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                        {sec.content}
                      </p>

                      {sec.keyPoints && sec.keyPoints.length > 0 && (
                        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-500">
                            Key Highlights:
                          </span>
                          <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-400 space-y-1">
                            {sec.keyPoints.map((kp, kIdx) => (
                              <li key={kIdx}>{kp}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Shortcut to Full Printable Lecture Notes */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-indigo-500/10 border border-indigo-500/20 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="space-y-0.5 text-center sm:text-left">
                    <div className="text-xs font-bold text-indigo-400 flex items-center justify-center sm:justify-start gap-1.5">
                      <BookOpen size={14} /> Full Printable Lecture Notes & Model Exam Solutions
                    </div>
                    <p className="text-xs text-slate-400">
                      Access the complete compiled lesson notes with code snippets, worked problems, and PDF download.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveSpectrumTab('resources')}
                      className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                    >
                      <span>Read Topic Notes</span>
                      <ArrowRight size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadNotesPDF}
                      className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition cursor-pointer"
                    >
                      <Download size={13} />
                      <span>PDF</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── 4. DIAGRAMS ── */}
            {activeSpectrumTab === 'diagrams' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Spectrum Pill 4 of 10
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    Visual Learning, Schematics & Process Flowcharts
                  </h2>
                </div>

                <div className="space-y-6">
                  {spectrumData.visualDiagrams.map((diag, idx) => (
                    <div
                      key={idx}
                      className="p-6 rounded-2xl bg-slate-950 border border-slate-800 text-white space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-indigo-300 flex items-center gap-2">
                          <Layers size={16} />
                          {diag.title}
                        </h3>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-slate-300 uppercase">
                          {diag.diagramType}
                        </span>
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed">
                        {diag.description}
                      </p>

                      {/* ASCII Diagram Code Box */}
                      <pre className="p-4 rounded-xl bg-black/80 border border-white/10 font-mono text-[11px] sm:text-xs text-emerald-400 overflow-x-auto leading-relaxed">
                        {diag.diagramCode.trim()}
                      </pre>

                      {diag.stepsExplanation && diag.stepsExplanation.length > 0 && (
                        <div className="space-y-1.5 pt-2 border-t border-slate-800 text-xs">
                          <span className="font-bold text-slate-300">Execution Walkthrough:</span>
                          <ol className="list-decimal list-inside space-y-1 text-slate-400">
                            {diag.stepsExplanation.map((step, sIdx) => (
                              <li key={sIdx}>{step}</li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── 5. REAL-WORLD APPLICATIONS ── */}
            {activeSpectrumTab === 'applications' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Spectrum Pill 5 of 10
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    Real-World Applications & Industry Use Cases
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {spectrumData.realWorldApplications.map((app, idx) => (
                    <div
                      key={idx}
                      className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                          <Globe2 className="w-4 h-4 text-emerald-500" />
                          {app.title}
                        </h3>
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-500/20">
                          {app.industry}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {app.scenario}
                      </p>

                      {app.caseStudy && (
                        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          <strong className="text-slate-900 dark:text-white">Case Study: </strong>
                          {app.caseStudy}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── 6. EXAMPLES & PROBLEMS ── */}
            {activeSpectrumTab === 'examples' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Spectrum Pill 6 of 10
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    Worked Examples & Practical Exercises
                  </h2>
                </div>

                <div className="space-y-6">
                  {spectrumData.examplesAndPractice.map((ex, idx) => (
                    <div
                      key={idx}
                      className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4"
                    >
                      <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Code2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                        {ex.title}
                      </h3>

                      <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                        <strong className="text-indigo-600 dark:text-indigo-400">Problem: </strong>
                        {ex.problemStatement}
                      </div>

                      <div className="space-y-2 text-xs">
                        <span className="font-bold uppercase tracking-wider text-slate-500">
                          Step-by-Step Solution:
                        </span>
                        <div className="space-y-1.5">
                          {ex.stepByStepSolution.map((step, sIdx) => (
                            <div
                              key={sIdx}
                              className="p-2.5 rounded-lg bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 leading-relaxed"
                            >
                              {step}
                            </div>
                          ))}
                        </div>
                      </div>

                      {ex.codeSnippet && (
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs text-slate-400">
                            <span>Implementation ({ex.codeSnippet.language})</span>
                            <button
                              type="button"
                              onClick={() => handleCopyCode(ex.codeSnippet!.code)}
                              className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition cursor-pointer"
                            >
                              {copiedCode ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                              <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                            </button>
                          </div>
                          <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 font-mono text-xs overflow-x-auto leading-relaxed">
                            {ex.codeSnippet.code}
                          </pre>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── 7. IMPORTANT QUESTIONS ── */}
            {activeSpectrumTab === 'questions' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Spectrum Pill 7 of 10
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    Important University Exam Questions (2M, 5M, 10M)
                  </h2>
                </div>

                {/* 2-Mark Short Questions */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                      2-Mark Short Questions
                    </span>
                  </div>
                  <div className="space-y-2">
                    {spectrumData.importantQuestions.twoMarks.map((q, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                      >
                        <div
                          onClick={() => toggleQuestion(`2M-${idx}`)}
                          className="p-3.5 bg-slate-50 dark:bg-slate-950 flex items-center justify-between cursor-pointer text-xs sm:text-sm font-semibold text-slate-900 dark:text-white"
                        >
                          <span>Q{idx + 1}. {q.question}</span>
                          <ChevronDown
                            size={16}
                            className={`transform transition ${
                              openQuestionKeys[`2M-${idx}`] ? 'rotate-180' : ''
                            }`}
                          />
                        </div>
                        {openQuestionKeys[`2M-${idx}`] && (
                          <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                            {q.answer}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5-Mark Medium Questions */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      5-Mark Descriptive Questions
                    </span>
                  </div>
                  <div className="space-y-2">
                    {spectrumData.importantQuestions.fiveMarks.map((q, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                      >
                        <div
                          onClick={() => toggleQuestion(`5M-${idx}`)}
                          className="p-3.5 bg-slate-50 dark:bg-slate-950 flex items-center justify-between cursor-pointer text-xs sm:text-sm font-semibold text-slate-900 dark:text-white"
                        >
                          <span>Q{idx + 1}. {q.question}</span>
                          <ChevronDown
                            size={16}
                            className={`transform transition ${
                              openQuestionKeys[`5M-${idx}`] ? 'rotate-180' : ''
                            }`}
                          />
                        </div>
                        {openQuestionKeys[`5M-${idx}`] && (
                          <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                            {q.answer}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 10-Mark Essay Questions */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                      10-Mark University Essay Questions
                    </span>
                  </div>
                  <div className="space-y-2">
                    {spectrumData.importantQuestions.tenMarks.map((q, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                      >
                        <div
                          onClick={() => toggleQuestion(`10M-${idx}`)}
                          className="p-3.5 bg-slate-50 dark:bg-slate-950 flex items-center justify-between cursor-pointer text-xs sm:text-sm font-semibold text-slate-900 dark:text-white"
                        >
                          <span>Q{idx + 1}. {q.question}</span>
                          <ChevronDown
                            size={16}
                            className={`transform transition ${
                              openQuestionKeys[`10M-${idx}`] ? 'rotate-180' : ''
                            }`}
                          />
                        </div>
                        {openQuestionKeys[`10M-${idx}`] && (
                          <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                            <p>{q.answer}</p>
                            {q.examTips && (
                              <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/40 text-amber-800 dark:text-amber-300 font-medium">
                                💡 <strong>Exam Strategy: </strong>
                                {q.examTips}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── 8. QUICK REVISION ── */}
            {activeSpectrumTab === 'revision' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Spectrum Pill 8 of 10
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    Quick Revision & Exam Cheat Sheet
                  </h2>
                </div>

                {/* Key Points */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    High-Yield Bullet Notes
                  </h3>
                  <div className="space-y-2">
                    {spectrumData.quickRevision.keyPoints.map((pt, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-start gap-2.5 text-xs text-slate-800 dark:text-slate-200"
                      >
                        <Zap size={14} className="text-amber-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Formulas & Theorems */}
                {spectrumData.quickRevision.formulasAndTheorems.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Formulas & Mathematical Theorems
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {spectrumData.quickRevision.formulasAndTheorems.map((f, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 space-y-1 text-xs"
                        >
                          <span className="font-bold text-indigo-700 dark:text-indigo-300">
                            {f.name}
                          </span>
                          <div className="font-mono text-xs py-1 text-slate-900 dark:text-white font-bold">
                            {f.formula}
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-400">{f.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Memory Tricks */}
                {spectrumData.quickRevision.memoryTricks.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Memory Mnemonics
                    </h3>
                    <div className="space-y-2">
                      {spectrumData.quickRevision.memoryTricks.map((trick, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800/50 text-xs text-purple-900 dark:text-purple-300 font-medium"
                        >
                          🧠 {trick}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ── 9. YOUTUBE VIDEOS ── */}
            {activeSpectrumTab === 'videos' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Spectrum Pill 9 of 10
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    Curated YouTube Video Lessons
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {spectrumData.youtubeVideos.map((vid, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-950 space-y-3 p-4"
                    >
                      {/* Embedded Player */}
                      <div className="relative aspect-video rounded-xl overflow-hidden bg-black shadow-md">
                        <iframe
                          src={`https://www.youtube.com/embed/${vid.youtubeId}`}
                          title={vid.title}
                          className="w-full h-full border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] text-slate-500">
                          <span>{vid.channel}</span>
                          <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                            {vid.language} • {vid.duration}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2">
                          {vid.title}
                        </h4>
                      </div>
                    </div>
                  ))}
                </div>

                {onOpenVideosTab && (
                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={() => onOpenVideosTab(currentTopicItem.unitNumber)}
                      className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs inline-flex items-center gap-2 cursor-pointer shadow-sm"
                    >
                      <Video size={14} />
                      <span>Open Full Video Classes Portal</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ── 10. NOTES & RESOURCES ── */}
            {activeSpectrumTab === 'resources' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Spectrum Pill 10 of 10
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    Study Notes, Textbooks & Materials
                  </h2>
                </div>

                {/* ── TOPIC LECTURE NOTES & EXHAUSTIVE STUDY GUIDE ── */}
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 shadow-sm overflow-hidden space-y-6 p-6">
                  {/* Notes Header & Action Toolbar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                        <BookOpen size={14} />
                        <span>Comprehensive Topic Study Notes</span>
                      </div>
                      <h3 className="text-xl font-black text-slate-900 dark:text-white mt-1">
                        {currentTopicItem.topicTitle}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Unit {currentTopicItem.unitNumber} • {metadata.code} — {metadata.title} (JNTUH R22)
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={handleDownloadNotesPDF}
                        className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                        title="Download this topic's complete notes as a clean PDF"
                      >
                        <Download size={14} />
                        <span>Download Notes (PDF)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 transition cursor-pointer"
                        title="Print Topic Notes"
                      >
                        <Printer size={15} />
                      </button>
                    </div>
                  </div>

                  {/* Section A: Topic Overview & Foundations */}
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Part 1: Concept Foundation & Core Objectives
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {spectrumData.overview.whatIsIt}
                    </p>
                    <div className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                      <strong>Why It Matters: </strong>
                      {spectrumData.overview.whyImportant}
                    </div>
                  </div>

                  {/* Section B: In-Depth Lecture Breakdown */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      Part 2: Detailed Technical Theory & Core Concepts
                    </h4>

                    {spectrumData.detailedExplanation.sections.map((sec, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2"
                      >
                        <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                          {sec.heading}
                        </h5>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                          {sec.content}
                        </p>

                        {sec.keyPoints && sec.keyPoints.length > 0 && (
                          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                              Essential Points:
                            </span>
                            <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-400 space-y-0.5">
                              {sec.keyPoints.map((kp, kIdx) => (
                                <li key={kIdx}>{kp}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Section C: Code / Procedural Implementations */}
                  {spectrumData.examplesAndPractice.some(ex => ex.codeSnippet) && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        Part 3: Algorithmic Implementation & Code Reference
                      </h4>
                      {spectrumData.examplesAndPractice
                        .filter(ex => ex.codeSnippet)
                        .map((ex, cIdx) => (
                          <div
                            key={cIdx}
                            className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 space-y-1 p-3"
                          >
                            <div className="flex items-center justify-between text-xs text-slate-400 pb-1 border-b border-slate-800">
                              <span className="font-semibold text-slate-300">{ex.title}</span>
                              <span className="font-mono text-[11px] text-indigo-400">
                                {ex.codeSnippet?.language}
                              </span>
                            </div>
                            <pre className="p-3 text-emerald-400 font-mono text-xs overflow-x-auto leading-relaxed">
                              {ex.codeSnippet?.code}
                            </pre>
                          </div>
                        ))}
                    </div>
                  )}

                  {/* Section D: High-Yield University Exam Questions & Model Answers */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                      Part 4: High-Yield University Exam Review
                    </h4>
                    <div className="space-y-2">
                      {spectrumData.importantQuestions.twoMarks.slice(0, 2).map((q, qIdx) => (
                        <div
                          key={qIdx}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs space-y-1"
                        >
                          <div className="font-bold text-slate-900 dark:text-white">
                            [2M] Q: {q.question}
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            <strong>Ans: </strong>{q.answer}
                          </p>
                        </div>
                      ))}

                      {spectrumData.importantQuestions.tenMarks.slice(0, 1).map((q, qIdx) => (
                        <div
                          key={qIdx}
                          className="p-3.5 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/40 text-xs space-y-1.5"
                        >
                          <div className="font-bold text-indigo-950 dark:text-indigo-200">
                            [10M Essay] Q: {q.question}
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                            <strong>Model Solution: </strong>{q.answer}
                          </p>
                          {q.examTips && (
                            <div className="text-[11px] text-amber-700 dark:text-amber-300 font-medium">
                              💡 <strong>Scoring Strategy: </strong>{q.examTips}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Section E: Quick Revision Formulas & Cheat Sheet */}
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      Part 5: Quick Revision Cheat Sheet
                    </h4>
                    <ul className="list-disc list-inside text-xs text-slate-700 dark:text-slate-300 space-y-1">
                      {spectrumData.quickRevision.keyPoints.slice(0, 4).map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Drive Notes Link */}
                {driveUrl && (
                  <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                        <CheckCircle2 size={15} /> Official Google Drive Study Notes
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Access authentic compiled lecture PDFs and professor notes for this subject.
                      </p>
                    </div>

                    <a
                      href={driveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition shrink-0"
                    >
                      <ExternalLink size={13} />
                      <span>Open Drive Notes</span>
                    </a>
                  </div>
                )}

                {/* Prescribed Reference Books */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Prescribed Textbooks (JNTUH R22)
                  </h3>
                  <div className="space-y-2">
                    {spectrumData.resources.referenceBooks.map((b, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs flex items-center gap-2.5 text-slate-800 dark:text-slate-200"
                      >
                        <BookOpen size={16} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
                        <span className="font-medium">{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Syllabus Chapter Mapping */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Syllabus Section Reference
                  </h3>
                  <div className="space-y-2">
                    {spectrumData.resources.textbookChapters.map((ch, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300"
                      >
                        📄 {ch}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
