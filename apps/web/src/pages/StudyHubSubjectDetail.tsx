import React, { useState, useEffect } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import {
  ChevronLeft,
  BookOpen,
  FileText,
  Video,
  Download,
  Printer,
  Bookmark,
  CheckCircle2,
  HelpCircle,
  Code2,
  ExternalLink,
  Search,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Layers,
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  FlaskConical,
  Award,
  FolderArchive,
  Tv
} from 'lucide-react';
import AppShell from '../components/Layout/AppShell';
import { fetchStudyHubSubjectDetail, updateStudyHubProgress } from '../api/studyHub';
import { StudyHubVideoLearningSection } from '../components/StudyHub/StudyHubVideoLearningSection';
import { StudyHubSubjectIntro } from '../components/StudyHub/StudyHubSubjectIntro';
import { StudyHubSubjectIndex } from '../components/StudyHub/StudyHubSubjectIndex';
import { StudyHubTopicLearningSpectrum } from '../components/StudyHub/StudyHubTopicLearningSpectrum';
import { getSubjectMetadata } from '../data/studyHubSubjectMetadata';
import { SectionErrorBoundary } from '../components/Common/ErrorBoundary';
import {
  StudyHubSubjectDetail as ISubjectDetail,
  StudyHubMaterial,
  StudyHubVideo,
  StudyHubQuestionPaper,
  LanguageCode,
} from '../types/studyHub';
import { downloadStudyMaterialPDF, downloadQuestionPaperPDF } from '../lib/studyHubPdfGenerator';

export default function StudyHubSubjectDetail() {
  const { educationLevel, subjectSlug } = useParams<{ educationLevel: string; subjectSlug: string }>();
  const [searchParams] = useSearchParams();

  const [subject, setSubject] = useState<ISubjectDetail | null>(null);
  const [loading, setLoading] = useState(true);

  const initialTab = (searchParams.get('tab') as any) || 'overview';
  const VALID_TABS = ['overview', 'index', 'spectrum', 'notes', 'qa', 'videos', 'lab', 'papers', 'syllabus'] as const;
  type TabType = typeof VALID_TABS[number];

  const [activeTab, setActiveTab] = useState<TabType>(
    VALID_TABS.includes(initialTab) ? initialTab : 'overview'
  );

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && VALID_TABS.includes(tabParam as any)) {
      setActiveTab(tabParam as TabType);
    }
  }, [searchParams]);

  // Topic Learning Spectrum state
  const [selectedSpectrumTopic, setSelectedSpectrumTopic] = useState<string | undefined>(undefined);
  const [selectedSpectrumUnit, setSelectedSpectrumUnit] = useState<number>(1);

  // Unit Notes state
  const [selectedUnitNumber, setSelectedUnitNumber] = useState<number>(1);
  const [notesSearch, setNotesSearch] = useState<string>('');
  const [completedUnits, setCompletedUnits] = useState<string[]>([]);
  const [bookmarkedUnits, setBookmarkedUnits] = useState<string[]>([]);
  const [savingProgress, setSavingProgress] = useState(false);

  // Video Language state
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>('english');
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  // Q&A filter state
  const [qaFilter, setQaFilter] = useState<'all' | 'short' | 'long' | 'viva'>('all');
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});

  // Question Papers state
  const [selectedPaper, setSelectedPaper] = useState<StudyHubQuestionPaper | null>(null);

  useEffect(() => {
    loadSubjectData();
  }, [subjectSlug]);

  const loadSubjectData = async () => {
    if (!subjectSlug) return;
    try {
      setLoading(true);
      const data = await fetchStudyHubSubjectDetail(subjectSlug);
      setSubject(data);

      if (data.materials && data.materials.length > 0) {
        setSelectedUnitNumber(data.materials[0].unit_number);
      }
      if (data.videos && data.videos.length > 0) {
        setActiveVideoId(data.videos[0].youtube_id);
      }
      if (data.question_papers && data.question_papers.length > 0) {
        setSelectedPaper(data.question_papers[0]);
      }
      if (data.user_progress) {
        setCompletedUnits(data.user_progress.completed_materials || []);
        setBookmarkedUnits(data.user_progress.bookmarked_materials || []);
      }
    } catch (err) {
      console.error('Failed to load subject details', err);
    } finally {
      setLoading(false);
    }
  };

  // Get active material
  const activeMaterial = subject?.materials?.find(
    (m) => m.unit_number === selectedUnitNumber && m.material_type === 'notes'
  ) || subject?.materials?.[0];

  const handleToggleComplete = async (materialId: string) => {
    if (!subject) return;
    const isCurrentlyDone = completedUnits.includes(materialId);
    const updated = isCurrentlyDone
      ? completedUnits.filter((id) => id !== materialId)
      : [...completedUnits, materialId];
    setCompletedUnits(updated);

    try {
      setSavingProgress(true);
      await updateStudyHubProgress(subject.id, {
        material_id: materialId,
        is_completed: !isCurrentlyDone,
      });
    } catch (e) {
      console.warn('Progress update saved locally', e);
    } finally {
      setSavingProgress(false);
    }
  };

  const handleToggleBookmark = async (materialId: string) => {
    if (!subject) return;
    const isCurrentlyBookmarked = bookmarkedUnits.includes(materialId);
    const updated = isCurrentlyBookmarked
      ? bookmarkedUnits.filter((id) => id !== materialId)
      : [...bookmarkedUnits, materialId];
    setBookmarkedUnits(updated);

    try {
      await updateStudyHubProgress(subject.id, {
        material_id: materialId,
        is_bookmarked: !isCurrentlyBookmarked,
      });
    } catch (e) {
      console.warn('Bookmark update saved locally', e);
    }
  };

  const handleDownloadPDF = () => {
    if (!subject || !activeMaterial) return;
    downloadStudyMaterialPDF({
      subjectTitle: subject.title,
      subjectCode: subject.code,
      regulation: subject.course?.regulation,
      board: subject.course?.board_university,
      material: activeMaterial,
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const toggleAnswer = (key: string) => {
    setOpenAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Unit navigation
  const availableUnits = subject?.materials
    ?.filter((m) => m.material_type === 'notes')
    ?.map((m) => m.unit_number)
    ?.sort((a, b) => a - b) || [1];

  const currentUnitIndex = availableUnits.indexOf(selectedUnitNumber);
  const prevUnit = currentUnitIndex > 0 ? availableUnits[currentUnitIndex - 1] : null;
  const nextUnit = currentUnitIndex < availableUnits.length - 1 ? availableUnits[currentUnitIndex + 1] : null;

  // Filtered videos by language
  const filteredVideos = subject?.videos?.filter((v) => v.language === selectedLanguage) || [];

  // Important Questions compilation
  const allQuestions = subject?.materials?.flatMap((m) =>
    (m.important_questions || []).map((q, idx) => ({
      ...q,
      key: `${m.id}-${idx}`,
      unit_number: m.unit_number,
      chapter_title: m.chapter_title,
    }))
  ) || [];

  const filteredQuestions = allQuestions.filter((q) => {
    if (qaFilter === 'all') return true;
    return q.question_type === qaFilter;
  });

  if (loading) {
    return (
      <AppShell>
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="inline-block animate-spin rounded-full h-10 w-10 border-4 border-indigo-600 border-t-transparent" />
          <p className="mt-4 text-slate-500 font-medium">Loading Subject Learning Hub...</p>
        </div>
      </AppShell>
    );
  }

  if (!subject) {
    return (
      <AppShell>
        <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Subject Not Found</h2>
          <p className="text-slate-500">The requested subject syllabus could not be located.</p>
          <Link
            to="/study-hub"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white font-medium"
          >
            Return to Study Hub
          </Link>
        </div>
      </AppShell>
    );
  }

  // Generate or load curriculum metadata (Intro, Objectives, TOC Roadmap)
  const metadata = getSubjectMetadata(subject.code, subject.title);

  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <Link to="/study-hub" className="hover:text-indigo-600 font-medium">
            Study Hub
          </Link>
          <span>/</span>
          <Link to={`/study-hub/${educationLevel || subject.course?.education_level}`} className="hover:text-indigo-600 font-medium capitalize">
            {subject.course?.level_label || educationLevel}
          </Link>
          <span>/</span>
          <span className="text-slate-900 dark:text-white font-semibold">
            {subject.code} - {subject.title}
          </span>
        </div>

        {/* Subject Header Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 shadow-lg border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono font-bold px-2.5 py-1 rounded bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
                {subject.code}
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">
                {subject.course?.board_university}
              </span>
              {subject.course?.regulation && (
                <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold">
                  {subject.course.regulation}
                </span>
              )}
              <span className="px-2 py-1 rounded bg-slate-800 text-slate-400">
                Year {subject.year}, Sem {subject.semester} • {subject.credits} Credits
              </span>
              {subject.is_verified && (
                <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified Curriculum
                </span>
              )}
            </div>

            {/* Quick action buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActiveTab('videos')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer ${
                  activeTab === 'videos'
                    ? 'bg-red-600 text-white shadow-red-500/30'
                    : 'bg-red-500/20 text-red-200 border border-red-500/40 hover:bg-red-500/30'
                }`}
                title="Watch topic-wise video classes"
              >
                <Video className="w-3.5 h-3.5" /> Watch Videos ({subject.videos?.length || 0})
              </button>
              {activeMaterial?.source_url && (
                <a
                  href={activeMaterial.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                  title="Open Official Google Drive Notes & Materials"
                >
                  <FolderArchive className="w-3.5 h-3.5" /> Drive Notes 📂
                </a>
              )}
              <button
                onClick={handleDownloadPDF}
                className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                title="Download this unit as formatted vector PDF"
              >
                <Download className="w-3.5 h-3.5" /> Download Unit PDF
              </button>
              <button
                onClick={handlePrint}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700 transition cursor-pointer"
                title="Print Notes"
              >
                <Printer className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {subject.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-4xl leading-relaxed">
              {subject.description}
            </p>
          </div>

          {/* Progress Tracker Bar */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-slate-800 text-xs text-slate-300">
            <div className="flex items-center gap-3">
              <span>Overall Completion:</span>
              <div className="w-40 bg-slate-800 rounded-full h-2.5 overflow-hidden border border-slate-700">
                <div
                  className="bg-emerald-500 h-2.5 rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round(((completedUnits.length || 0) / Math.max(1, subject.total_units || 5)) * 100)
                    )}%`,
                  }}
                />
              </div>
              <span className="font-bold text-emerald-400">
                {Math.round(((completedUnits.length || 0) / Math.max(1, subject.total_units || 5)) * 100)}%
              </span>
            </div>
            <span className="text-slate-400">
              {completedUnits.length} of {subject.total_units || 5} Units Mastered
            </span>
          </div>
        </div>

        {/* Feature Navigation Tabs */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 border-b border-slate-200 dark:border-slate-700 pb-2">
          {[
            { id: 'overview', label: 'Subject Introduction', icon: <Sparkles className="w-4 h-4" /> },
            { id: 'index', label: 'Syllabus Index', icon: <Layers className="w-4 h-4" />, count: metadata.unitsIndex.length },
            { id: 'spectrum', label: '10-Pill Spectrum', icon: <Sparkles className="w-4 h-4 text-amber-400" /> },
            { id: 'notes', label: 'Unit Notes & Reader', icon: <BookOpen className="w-4 h-4" />, count: subject.materials?.length },
            { id: 'qa', label: 'Important Q&A', icon: <HelpCircle className="w-4 h-4" />, count: allQuestions.length },
            { id: 'videos', label: 'Video Classes', icon: <Video className="w-4 h-4" />, count: subject.videos?.length },
            { id: 'papers', label: 'Previous Papers (PYQs)', icon: <FileText className="w-4 h-4" />, count: subject.question_papers?.length },
            { id: 'lab', label: 'Lab Manual & Viva', icon: <FlaskConical className="w-4 h-4" /> },
            { id: 'syllabus', label: 'Official Syllabus', icon: <Layers className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && (
                <span className={`text-xs px-1.5 py-0.2 rounded-full ${
                  activeTab === tab.id ? 'bg-indigo-700 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* =========================================================================
            TAB 0: SUBJECT INTRODUCTION & COMPREHENSIVE OVERVIEW
        ========================================================================= */}
        {activeTab === 'overview' && (
          <SectionErrorBoundary title="Subject Overview">
            <StudyHubSubjectIntro
              metadata={metadata}
              onExploreIndex={() => setActiveTab('index')}
              onStartLearning={() => {
                setActiveTab('spectrum');
                setSelectedSpectrumUnit(1);
              }}
              onWatchVideos={() => setActiveTab('videos')}
            />
          </SectionErrorBoundary>
        )}

        {/* =========================================================================
            TAB 0.5: SYLLABUS TABLE OF CONTENTS / CHAPTER-WISE INDEX ROADMAP
        ========================================================================= */}
        {activeTab === 'index' && (
          <SectionErrorBoundary title="Syllabus Index">
            <StudyHubSubjectIndex
              metadata={metadata}
              completedUnits={completedUnits}
              onSelectTopicSpectrum={(uNum, topicTitle) => {
                setSelectedSpectrumUnit(uNum);
                setSelectedSpectrumTopic(topicTitle);
                setActiveTab('spectrum');
              }}
              onSelectUnitNotes={(uNum) => {
                setSelectedUnitNumber(uNum);
                setActiveTab('notes');
              }}
              onSelectUnitVideos={() => {
                setActiveTab('videos');
              }}
              onSelectUnitQA={() => {
                setActiveTab('qa');
              }}
              driveUrl={activeMaterial?.source_url}
            />
          </SectionErrorBoundary>
        )}

        {/* =========================================================================
            TAB 0.7: TOPIC LEARNING SPECTRUM (10-PILL COMPREHENSIVE CURRICULUM)
        ========================================================================= */}
        {activeTab === 'spectrum' && (
          <SectionErrorBoundary title="Topic Learning Spectrum">
            <StudyHubTopicLearningSpectrum
              metadata={metadata}
              initialUnitNumber={selectedSpectrumUnit}
              initialTopicTitle={selectedSpectrumTopic}
              onBackToIndex={() => setActiveTab('index')}
              onOpenVideosTab={(uNum) => {
                if (uNum) setSelectedUnitNumber(uNum);
                setActiveTab('videos');
              }}
              driveUrl={activeMaterial?.source_url}
            />
          </SectionErrorBoundary>
        )}

        {/* =========================================================================
            TAB 1: UNIT NOTES & INLINE DOCUMENT VIEWER
        ========================================================================= */}
        {activeTab === 'notes' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Sidebar: Unit Selector */}
            <div className="lg:col-span-4 space-y-3">
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 space-y-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                    Units & Chapters
                  </h3>
                  <span className="text-xs text-slate-400 font-medium">
                    {subject.total_units || 5} Total
                  </span>
                </div>

                <div className="space-y-2">
                  {subject.materials
                    ?.filter((m) => m.material_type === 'notes')
                    ?.map((mat) => {
                      const isSelected = mat.unit_number === selectedUnitNumber;
                      const isDone = completedUnits.includes(mat.id);
                      return (
                        <button
                          key={mat.id}
                          onClick={() => setSelectedUnitNumber(mat.unit_number)}
                          className={`w-full text-left p-3.5 rounded-xl border transition flex items-start gap-3 cursor-pointer ${
                            isSelected
                              ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500 shadow-sm'
                              : 'bg-slate-50/60 dark:bg-slate-750 border-slate-200 dark:border-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                            isDone
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'
                              : isSelected
                              ? 'bg-indigo-600 text-white'
                              : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                          }`}>
                            {isDone ? '✓' : mat.unit_number}
                          </div>
                          <div className="space-y-0.5 overflow-hidden">
                            <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                              Unit {mat.unit_number}: {mat.unit_title}
                            </div>
                            <div className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm truncate">
                              {mat.chapter_title}
                            </div>
                            <div className="text-[11px] text-slate-400">
                              {mat.estimated_read_time_mins || 35} mins read
                            </div>
                          </div>
                        </button>
                      );
                    })}
                </div>
              </div>

              {/* Prescribed Textbooks Card */}
              {subject.prescribed_textbooks && subject.prescribed_textbooks.length > 0 && (
                <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 text-xs space-y-2">
                  <div className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-500" /> Prescribed Standard Textbooks
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-400">
                    {subject.prescribed_textbooks.map((tb, idx) => (
                      <li key={idx}>{tb}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right Document Viewer */}
            <div className="lg:col-span-8 space-y-4">
              {activeMaterial ? (
                <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
                  {/* Document Header Controls */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        Unit {activeMaterial.unit_number} • {activeMaterial.unit_title}
                      </div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                        {activeMaterial.chapter_title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleBookmark(activeMaterial.id)}
                        className={`p-2.5 rounded-xl border transition cursor-pointer text-xs font-semibold flex items-center gap-1.5 ${
                          bookmarkedUnits.includes(activeMaterial.id)
                            ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 text-amber-700 dark:text-amber-300'
                            : 'bg-slate-50 dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                        }`}
                        title="Bookmark this unit"
                      >
                        <Bookmark className="w-4 h-4" />
                        <span className="hidden sm:inline">
                          {bookmarkedUnits.includes(activeMaterial.id) ? 'Saved' : 'Save'}
                        </span>
                      </button>

                      <button
                        onClick={() => handleToggleComplete(activeMaterial.id)}
                        disabled={savingProgress}
                        className={`px-3.5 py-2.5 rounded-xl border transition cursor-pointer text-xs font-bold flex items-center gap-1.5 shadow-sm ${
                          completedUnits.includes(activeMaterial.id)
                            ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                            : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300 hover:bg-emerald-100'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{completedUnits.includes(activeMaterial.id) ? 'Unit Completed ✓' : 'Mark Completed'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Summary Callout */}
                  {activeMaterial.summary && (
                    <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 text-indigo-950 dark:text-indigo-200 text-xs sm:text-sm leading-relaxed">
                      <span className="font-bold">Chapter Overview: </span>
                      {activeMaterial.summary}
                    </div>
                  )}

                  {/* Official Google Drive Materials Banner */}
                  {activeMaterial.source_url && (
                    <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
                      <div className="flex items-center gap-2.5 text-emerald-900 dark:text-emerald-200">
                        <FolderArchive className="w-5 h-5 text-emerald-600 shrink-0" />
                        <div>
                          <span className="font-bold block">Official Drive Materials & Question Bank:</span>
                          <span className="text-emerald-700 dark:text-emerald-300 text-xs">
                            Access JNTUH R22 Units 1-5 handwritten notes, PPTs, and previous exam question bank from cselnr223.ccbp.tech.
                          </span>
                        </div>
                      </div>
                      <a
                        href={activeMaterial.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-sm transition shrink-0"
                      >
                        <span>Open Google Drive</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}

                  {/* Search within notes */}
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="text"
                      value={notesSearch}
                      onChange={(e) => setNotesSearch(e.target.value)}
                      placeholder="Filter concepts or topics inside this unit..."
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  {/* Render Unit Content Blocks */}
                  <div className="space-y-6 pt-2">
                    {activeMaterial.content_blocks
                      ?.filter((b) => {
                        if (!notesSearch.trim()) return true;
                        const q = notesSearch.toLowerCase();
                        return (
                          (b.title && b.title.toLowerCase().includes(q)) ||
                          (typeof b.content === 'string' && b.content.toLowerCase().includes(q))
                        );
                      })
                      .map((block, bIdx) => (
                        <div key={bIdx} className="space-y-2">
                          {block.type === 'heading' && (
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white pt-3 pb-1 border-b border-slate-100 dark:border-slate-700">
                              {block.title || block.content}
                            </h3>
                          )}

                          {block.type === 'text' && (
                            <div className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line">
                              {block.title && <div className="font-bold text-slate-900 dark:text-white mb-1">{block.title}</div>}
                              {block.content}
                            </div>
                          )}

                          {block.type === 'code' && (
                            <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 text-slate-100">
                              <div className="px-4 py-2 bg-slate-900 flex items-center justify-between text-xs text-slate-400 font-mono">
                                <span>{block.title || 'Code Example'}</span>
                                <span className="uppercase text-[10px] px-2 py-0.5 rounded bg-slate-800 text-indigo-400">
                                  {block.language || 'c'}
                                </span>
                              </div>
                              <pre className="p-4 text-xs font-mono overflow-x-auto leading-relaxed text-emerald-300">
                                <code>{block.content}</code>
                              </pre>
                            </div>
                          )}

                          {block.type === 'formula' && (
                            <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 text-amber-950 dark:text-amber-200 space-y-1">
                              <div className="font-bold text-xs uppercase tracking-wide text-amber-800 dark:text-amber-400">
                                {block.title || 'Important Formula & Theorem'}
                              </div>
                              <div className="text-sm font-semibold">{block.content}</div>
                              {block.latex && (
                                <div className="p-2 rounded bg-white/70 dark:bg-slate-900/60 font-mono text-xs text-indigo-700 dark:text-indigo-300 mt-2">
                                  {block.latex}
                                </div>
                              )}
                            </div>
                          )}

                          {block.type === 'tip' && (
                            <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40 text-emerald-950 dark:text-emerald-200 text-xs sm:text-sm">
                              <div className="font-bold text-emerald-800 dark:text-emerald-400 mb-1 flex items-center gap-1.5">
                                <Sparkles className="w-3.5 h-3.5" /> {block.title || 'Exam Tip & Shortcut'}
                              </div>
                              <div>{block.content}</div>
                            </div>
                          )}

                          {block.type === 'warning' && (
                            <div className="p-4 rounded-2xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 text-rose-950 dark:text-rose-200 text-xs sm:text-sm">
                              <div className="font-bold text-rose-800 dark:text-rose-400 mb-1 flex items-center gap-1.5">
                                <AlertCircle className="w-3.5 h-3.5" /> {block.title || 'Common Exam Mistake'}
                              </div>
                              <div>{block.content}</div>
                            </div>
                          )}

                          {block.type === 'list' && (
                            <div className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                              {block.title && <div className="font-bold text-slate-900 dark:text-white">{block.title}</div>}
                              <ul className="list-disc pl-5 space-y-1">
                                {Array.isArray(block.content) ? (
                                  block.content.map((li, lIdx) => <li key={lIdx}>{li}</li>)
                                ) : (
                                  <li>{block.content}</li>
                                )}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>

                  {/* Previous / Next Unit Navigation footer */}
                  <div className="pt-6 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between gap-4">
                    {prevUnit ? (
                      <button
                        onClick={() => setSelectedUnitNumber(prevUnit)}
                        className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2 cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" /> Previous: Unit {prevUnit}
                      </button>
                    ) : <div />}

                    {nextUnit ? (
                      <button
                        onClick={() => setSelectedUnitNumber(nextUnit)}
                        className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white flex items-center gap-2 shadow-sm cursor-pointer"
                      >
                        Next: Unit {nextUnit} <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> End of Syllabus Units
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="rounded-3xl p-12 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
                  <p className="text-slate-500">No unit notes available for this selection.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 2: IMPORTANT QUESTIONS & ANSWERS (Q&A)
        ========================================================================= */}
        {activeTab === 'qa' && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-indigo-600" />
                  Important Examination Questions & Model Answers
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Frequently repeated short answer (2-3M) and essay questions (10-15M) with step-by-step model solutions.
                </p>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap gap-1.5 text-xs">
                {(['all', 'short', 'long', 'viva'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setQaFilter(cat)}
                    className={`px-3 py-1.5 rounded-xl font-bold capitalize transition cursor-pointer ${
                      qaFilter === cat
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    {cat === 'all' ? 'All Questions' : cat === 'short' ? 'Short Answer (2-3M)' : cat === 'long' ? 'Long Answer (10-15M)' : 'Viva / Lab'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredQuestions.map((q, idx) => {
                const isOpen = openAnswers[q.key] ?? false;
                return (
                  <div
                    key={q.key}
                    className="rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-50/50 dark:bg-slate-750 transition"
                  >
                    <div
                      onClick={() => toggleAnswer(q.key)}
                      className="p-5 flex items-start justify-between gap-4 cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-700/50"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
                            Unit {q.unit_number} • {q.marks} Marks
                          </span>
                          {q.frequently_asked && (
                            <span className="font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300 flex items-center gap-1">
                              <Sparkles className="w-3 h-3 text-amber-500" /> Frequently Asked
                            </span>
                          )}
                          {q.years_appeared && q.years_appeared.length > 0 && (
                            <span className="text-slate-500 dark:text-slate-400">
                              Appeared in: {q.years_appeared.join(', ')}
                            </span>
                          )}
                        </div>
                        <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                          Q{idx + 1}. {q.question}
                        </h4>
                      </div>

                      <button className="text-xs font-bold text-indigo-600 dark:text-indigo-400 shrink-0 mt-1">
                        {isOpen ? 'Hide Answer' : 'Show Answer'}
                      </button>
                    </div>

                    {isOpen && (
                      <div className="p-5 pt-0 border-t border-slate-200/60 dark:border-slate-700/60 mt-2 bg-white dark:bg-slate-800">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-400 pt-3 mb-2">
                          Model Answer & Explanation:
                        </div>
                        <div className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm whitespace-pre-line leading-relaxed">
                          {q.answer}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 3: VIDEO CLASSES & LEARNING STREAM
        ========================================================================= */}
        {activeTab === 'videos' && (
          <StudyHubVideoLearningSection
            subjectId={subject.id}
            subjectTitle={subject.title}
            subjectCode={subject.code}
            videos={subject.videos || []}
          />
        )}

        {/* =========================================================================
            TAB 4: PREVIOUS QUESTION PAPERS (PYQs)
        ========================================================================= */}
        {activeTab === 'papers' && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-600" />
                  Previous Examination Question Papers (PYQs)
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Official regular and supplementary question papers with marks distribution and solution outlines.
                </p>
              </div>

              {selectedPaper && (
                <button
                  onClick={() => downloadQuestionPaperPDF({ paper: selectedPaper })}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" /> Download Paper PDF
                </button>
              )}
            </div>

            {subject.question_papers && subject.question_papers.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Papers list */}
                <div className="lg:col-span-4 space-y-2.5">
                  <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400">
                    Available Exam Sessions
                  </h4>
                  {subject.question_papers.map((paper) => {
                    const isSelected = selectedPaper?.id === paper.id;
                    return (
                      <div
                        key={paper.id}
                        onClick={() => setSelectedPaper(paper)}
                        className={`p-4 rounded-2xl border transition cursor-pointer space-y-1.5 ${
                          isSelected
                            ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500 shadow-sm'
                            : 'bg-slate-50/70 dark:bg-slate-750 border-slate-200 dark:border-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                            {paper.exam_year}
                          </span>
                          <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                            {paper.exam_type}
                          </span>
                        </div>
                        <h5 className="font-bold text-slate-900 dark:text-white text-sm">
                          {paper.paper_title}
                        </h5>
                        <div className="text-xs text-slate-500">
                          Max Marks: {paper.max_marks} • Duration: {paper.duration_hours} hrs
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Question paper viewer */}
                <div className="lg:col-span-8">
                  {selectedPaper ? (
                    <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-750 space-y-6">
                      <div className="border-b border-slate-200 dark:border-slate-700 pb-4 text-center space-y-1">
                        <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                          {selectedPaper.board_university} • {selectedPaper.regulation}
                        </div>
                        <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                          {selectedPaper.paper_title}
                        </h3>
                        <div className="text-xs text-slate-500">
                          Session: {selectedPaper.exam_month} {selectedPaper.exam_year} | Time: {selectedPaper.duration_hours} Hours | Max Marks: {selectedPaper.max_marks}
                        </div>
                      </div>

                      {/* Sections */}
                      <div className="space-y-6">
                        {selectedPaper.sections?.map((sec, sIdx) => (
                          <div key={sIdx} className="space-y-3">
                            <div className="p-2.5 rounded-xl bg-slate-200 dark:bg-slate-700/60 font-bold text-xs text-slate-800 dark:text-slate-200">
                              {sec.section_name} {sec.instructions && `— (${sec.instructions})`}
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
                    </div>
                  ) : (
                    <div className="p-8 text-center text-slate-400">Select a paper to view online.</div>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-750 border border-slate-200 dark:border-slate-700 text-center text-xs text-slate-500">
                Official question papers are being compiled for this examination regulation.
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 5: LAB MANUAL & VIVA QUESTIONS
        ========================================================================= */}
        {activeTab === 'lab' && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-700">
              <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600">
                <FlaskConical className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  Practical Lab Manual & Viva Voce
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Laboratory experiment objectives, C/C++ source code, time complexities, and viva questions.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-750 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-indigo-600">
                  <span>Experiment 1: Stacks Implementation using Arrays</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">Verified Code</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  <strong>Aim:</strong> Write a C program that implements a Stack data structure using arrays, supporting PUSH, POP, and DISPLAY operations with overflow and underflow conditions.
                </p>
                <div className="p-3 rounded-xl bg-slate-950 font-mono text-xs text-emerald-300 overflow-x-auto">
                  <code>{`#include <stdio.h>\n#define MAX 5\nint stack[MAX], top = -1;\nvoid push(int val) { if (top == MAX-1) printf("Overflow!\\n"); else stack[++top] = val; }\nint pop() { if (top == -1) { printf("Underflow!\\n"); return -1; } return stack[top--]; }`}</code>
                </div>
                <div className="text-xs text-slate-500 space-y-1 pt-1">
                  <div><strong>Common Viva Question:</strong> What is the time complexity of Push and Pop operations?</div>
                  <div className="text-indigo-600 dark:text-indigo-400"><strong>Answer:</strong> Both Push and Pop are strictly O(1) constant time as they only involve modifying the top pointer index.</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 6: OFFICIAL SYLLABUS
        ========================================================================= */}
        {activeTab === 'syllabus' && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
            <div className="pb-4 border-b border-slate-100 dark:border-slate-700">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-indigo-600" />
                Official Syllabus & Course Objectives
              </h2>
              <div className="text-xs text-slate-500 mt-1">
                Prescribed by {subject.course?.board_university} ({subject.course?.regulation || 'Standard'})
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 text-indigo-950 dark:text-indigo-200">
                <span className="font-bold">Course Objectives: </span>
                {subject.syllabus_summary || 'Equip students with strong fundamentals in linear and non-linear data structures, algorithm analysis, recursion, memory management, and practical programming skills.'}
              </div>

              <div className="space-y-3 pt-2">
                <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs">
                  Units Breakdown:
                </h4>
                {subject.materials?.map((m) => (
                  <div key={m.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1">
                    <div className="font-bold text-indigo-600 dark:text-indigo-400">
                      Unit {m.unit_number}: {m.unit_title}
                    </div>
                    <div className="font-semibold text-slate-900 dark:text-white">{m.chapter_title}</div>
                    <div className="text-xs text-slate-500">{m.summary}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
