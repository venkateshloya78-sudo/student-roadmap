import React, { useState, useEffect, useMemo } from 'react';
import {
  Play,
  Clock,
  Sparkles,
  Tv,
  CheckCircle2,
  Circle,
  Video,
  ExternalLink,
  Check,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Plus,
  Edit3,
  Trash2,
  Eye,
  Settings,
  Layers,
  Award,
  BookOpen,
  Code,
  ShieldCheck,
  Search,
  ChevronRight,
  Maximize2
} from 'lucide-react';
import {
  getCourseComprehensiveVideos,
  saveAdminVideos,
  resetAdminVideos,
  ComprehensiveCourseVideos,
  CourseLevelVideoData,
  TopicVideoItem,
  CompleteCourseVideo,
  VideoChapter
} from '../../data/courseVideos';

interface ComprehensiveVideoLearningSystemProps {
  courseSlug: string;
  courseTitle: string;
  initialLevel?: 'beginner' | 'intermediate' | 'advanced';
  initialMode?: 'complete' | 'topics';
  initialTopicId?: string;
  onBackToCourse?: () => void;
  className?: string;
}

export default function ComprehensiveVideoLearningSystem({
  courseSlug,
  courseTitle,
  initialLevel = 'beginner',
  initialMode = 'topics',
  initialTopicId,
  onBackToCourse,
  className = ''
}: ComprehensiveVideoLearningSystemProps) {
  // Load comprehensive course data
  const [courseVideos, setCourseVideos] = useState<ComprehensiveCourseVideos>(() =>
    getCourseComprehensiveVideos(courseSlug)
  );

  // Active level: 'beginner' | 'intermediate' | 'advanced'
  const [selectedLevel, setSelectedLevel] = useState<'beginner' | 'intermediate' | 'advanced'>(initialLevel);

  // Active learning mode: 'complete' | 'topics'
  const [activeMode, setActiveMode] = useState<'complete' | 'topics'>(initialMode);

  // Progress storage keys
  const progressStorageKey = `sr_video_progress_${courseSlug}`;

  // Completed topics & last watched state
  const [completedTopicIds, setCompletedTopicIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(progressStorageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        return new Set(parsed.completedTopicIds || []);
      }
    } catch (e) {
      // ignore
    }
    return new Set();
  });

  const [lastWatchedPositions, setLastWatchedPositions] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(progressStorageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.lastPositions || {};
      }
    } catch (e) {
      // ignore
    }
    return {};
  });

  // Current level video data (with foolproof fallback)
  const currentLevelData: CourseLevelVideoData =
    courseVideos?.levels?.[selectedLevel] ||
    courseVideos?.levels?.beginner || {
      levelLabel: 'Beginner',
      completeVideo: {
        youtubeId: 'kqtD5dpn9C8',
        title: 'Course Lecture',
        channel: 'Educational Hub',
        duration: '1 hr',
        description: '',
        topicsCovered: [],
        keyTakeaways: [],
      },
      topicVideos: [],
    };
  const topicList: TopicVideoItem[] = currentLevelData?.topicVideos || [];

  // Active topic index within current level
  const [activeTopicIdx, setActiveTopicIdx] = useState<number>(() => {
    if (initialTopicId) {
      const foundIdx = topicList.findIndex(t => t.id === initialTopicId);
      if (foundIdx !== -1) return foundIdx;
    }
    return 0;
  });

  // Start seconds for seeking
  const [seekSeconds, setSeekSeconds] = useState<number>(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [topicSearch, setTopicSearch] = useState('');

  // Admin Modal state
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminActiveTab, setAdminActiveTab] = useState<'topics' | 'complete'>('topics');
  const [editingTopic, setEditingTopic] = useState<TopicVideoItem | null>(null);
  const [isAddingNewTopic, setIsAddingNewTopic] = useState(false);
  const [adminSuccessMsg, setAdminSuccessMsg] = useState('');

  // Form states for Admin Edit
  const [formTitle, setFormTitle] = useState('');
  const [formYoutubeId, setFormYoutubeId] = useState('');
  const [formChannel, setFormChannel] = useState('');
  const [formDuration, setFormDuration] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formObjectives, setFormObjectives] = useState('');
  const [formExercise, setFormExercise] = useState('');

  // Complete Video Edit states
  const [completeFormTitle, setCompleteFormTitle] = useState('');
  const [completeFormYoutubeId, setCompleteFormYoutubeId] = useState('');
  const [completeFormChannel, setCompleteFormChannel] = useState('');
  const [completeFormDuration, setCompleteFormDuration] = useState('');
  const [completeFormDescription, setCompleteFormDescription] = useState('');

  // Reload videos when courseSlug changes
  useEffect(() => {
    const updated = getCourseComprehensiveVideos(courseSlug);
    setCourseVideos(updated);
  }, [courseSlug]);

  // Adjust active topic index if out of bounds on level change
  useEffect(() => {
    if (activeTopicIdx >= topicList.length) {
      setActiveTopicIdx(0);
    }
    setSeekSeconds(0);
  }, [selectedLevel, topicList.length]);

  // Active topic item
  const currentTopic: TopicVideoItem | undefined = topicList[activeTopicIdx] || topicList[0];
  const completeVideo: CompleteCourseVideo = currentLevelData.completeVideo;

  // Save progress changes to localStorage
  const saveProgressToStorage = (updatedCompleted: Set<string>, updatedPositions: Record<string, number>) => {
    try {
      const payload = {
        completedTopicIds: Array.from(updatedCompleted),
        lastPositions: updatedPositions,
        lastWatchedLevel: selectedLevel,
        lastWatchedTopicId: currentTopic?.id,
        lastMode: activeMode
      };
      localStorage.setItem(progressStorageKey, JSON.stringify(payload));
    } catch (e) {
      console.error('Failed to save progress:', e);
    }
  };

  // Toggle topic completion
  const handleToggleTopicComplete = (topicId: string) => {
    setCompletedTopicIds(prev => {
      const next = new Set(prev);
      if (next.has(topicId)) {
        next.delete(topicId);
      } else {
        next.add(topicId);
      }
      saveProgressToStorage(next, lastWatchedPositions);
      return next;
    });
  };

  // Navigate to previous topic
  const handlePrevTopic = () => {
    if (activeTopicIdx > 0) {
      const nextIdx = activeTopicIdx - 1;
      setActiveTopicIdx(nextIdx);
      setSeekSeconds(0);
      recordTopicView(topicList[nextIdx].id);
    }
  };

  // Navigate to next topic
  const handleNextTopic = () => {
    if (activeTopicIdx < topicList.length - 1) {
      const nextIdx = activeTopicIdx + 1;
      setActiveTopicIdx(nextIdx);
      setSeekSeconds(0);
      recordTopicView(topicList[nextIdx].id);
    }
  };

  // Record playback position / view
  const recordTopicView = (topicId: string, seconds: number = 0) => {
    const updatedPositions = {
      ...lastWatchedPositions,
      [topicId]: seconds
    };
    setLastWatchedPositions(updatedPositions);
    saveProgressToStorage(completedTopicIds, updatedPositions);
  };

  // Completion calculation for current level
  const totalTopics = topicList.length;
  const completedTopicsCount = topicList.filter(t => completedTopicIds.has(t.id)).length;
  const progressPct = totalTopics > 0 ? Math.round((completedTopicsCount / totalTopics) * 100) : 0;

  // Copy share URL
  const handleCopyLink = () => {
    const activeYt = activeMode === 'complete' ? completeVideo.youtubeId : currentTopic?.youtubeId;
    const url = `https://www.youtube.com/watch?v=${activeYt}${seekSeconds > 0 ? `&t=${seekSeconds}s` : ''}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Active YouTube ID
  const currentYoutubeId = activeMode === 'complete' ? completeVideo.youtubeId : currentTopic?.youtubeId || 'kqtD5dpn9C8';

  // Embed URL with controls and modest branding
  const embedUrl = `https://www.youtube.com/embed/${currentYoutubeId}?rel=0&modestbranding=1&controls=1&showinfo=0${
    seekSeconds > 0 ? `&start=${seekSeconds}&autoplay=1` : ''
  }`;

  // Filtered topics for search
  const filteredTopics = useMemo(() => {
    if (!topicSearch.trim()) return topicList;
    const q = topicSearch.toLowerCase();
    return topicList.filter(t =>
      t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
    );
  }, [topicList, topicSearch]);

  // ─── ADMIN MANAGEMENT HANDLERS ──────────────────────────────────────────

  const handleOpenAdmin = () => {
    // Populate complete video form
    setCompleteFormTitle(completeVideo.title);
    setCompleteFormYoutubeId(completeVideo.youtubeId);
    setCompleteFormChannel(completeVideo.channel);
    setCompleteFormDuration(completeVideo.duration);
    setCompleteFormDescription(completeVideo.description);

    setEditingTopic(null);
    setIsAddingNewTopic(false);
    setAdminSuccessMsg('');
    setShowAdminModal(true);
  };

  const handleEditTopicClick = (topic: TopicVideoItem) => {
    setEditingTopic(topic);
    setIsAddingNewTopic(false);
    setFormTitle(topic.title);
    setFormYoutubeId(topic.youtubeId);
    setFormChannel(topic.channel);
    setFormDuration(topic.duration);
    setFormDescription(topic.description);
    setFormObjectives(topic.learningObjectives.join('\n'));
    setFormExercise(topic.practicalExercise || '');
  };

  const handleAddNewTopicClick = () => {
    setEditingTopic(null);
    setIsAddingNewTopic(true);
    setFormTitle(`Topic ${topicList.length + 1}: `);
    setFormYoutubeId('');
    setFormChannel('freeCodeCamp.org');
    setFormDuration('20 min');
    setFormDescription('Comprehensive video lesson covering key concepts and implementation.');
    setFormObjectives('Understand core mechanics\nFollow step-by-step example\nComplete the assignment');
    setFormExercise('Implement a working code example demonstrating the topic concepts.');
  };

  const handleSaveTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formYoutubeId.trim() || !formTitle.trim()) return;

    const cleanedYtId = formYoutubeId.includes('v=')
      ? formYoutubeId.split('v=')[1].split('&')[0]
      : formYoutubeId.trim();

    const objectivesList = formObjectives
      .split('\n')
      .map(o => o.trim())
      .filter(Boolean);

    let updatedTopics: TopicVideoItem[];

    if (isAddingNewTopic) {
      const newTopicItem: TopicVideoItem = {
        id: `${courseSlug}-${selectedLevel.charAt(0)}-${Date.now()}`,
        topicNumber: topicList.length + 1,
        title: formTitle.trim(),
        youtubeId: cleanedYtId,
        channel: formChannel.trim() || 'Instructor',
        duration: formDuration.trim() || '20 min',
        description: formDescription.trim(),
        learningObjectives: objectivesList.length > 0 ? objectivesList : ['Master topic concepts'],
        practicalExercise: formExercise.trim()
      };
      updatedTopics = [...topicList, newTopicItem];
    } else if (editingTopic) {
      updatedTopics = topicList.map(t => {
        if (t.id === editingTopic.id) {
          return {
            ...t,
            title: formTitle.trim(),
            youtubeId: cleanedYtId,
            channel: formChannel.trim(),
            duration: formDuration.trim(),
            description: formDescription.trim(),
            learningObjectives: objectivesList,
            practicalExercise: formExercise.trim()
          };
        }
        return t;
      });
    } else {
      return;
    }

    const updatedData: ComprehensiveCourseVideos = {
      ...courseVideos,
      levels: {
        ...courseVideos.levels,
        [selectedLevel]: {
          ...currentLevelData,
          topicVideos: updatedTopics
        }
      }
    };

    setCourseVideos(updatedData);
    saveAdminVideos(courseSlug, updatedData);
    setAdminSuccessMsg('Topic saved successfully!');
    setEditingTopic(null);
    setIsAddingNewTopic(false);
    setTimeout(() => setAdminSuccessMsg(''), 2500);
  };

  const handleDeleteTopic = (topicId: string) => {
    if (!window.confirm('Are you sure you want to delete this topic video?')) return;
    const updatedTopics = topicList
      .filter(t => t.id !== topicId)
      .map((t, idx) => ({ ...t, topicNumber: idx + 1 }));

    const updatedData: ComprehensiveCourseVideos = {
      ...courseVideos,
      levels: {
        ...courseVideos.levels,
        [selectedLevel]: {
          ...currentLevelData,
          topicVideos: updatedTopics
        }
      }
    };

    setCourseVideos(updatedData);
    saveAdminVideos(courseSlug, updatedData);
    if (activeTopicIdx >= updatedTopics.length) {
      setActiveTopicIdx(Math.max(0, updatedTopics.length - 1));
    }
  };

  const handleSaveCompleteVideo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedYtId = completeFormYoutubeId.includes('v=')
      ? completeFormYoutubeId.split('v=')[1].split('&')[0]
      : completeFormYoutubeId.trim();

    const updatedData: ComprehensiveCourseVideos = {
      ...courseVideos,
      levels: {
        ...courseVideos.levels,
        [selectedLevel]: {
          ...currentLevelData,
          completeVideo: {
            ...completeVideo,
            title: completeFormTitle.trim(),
            youtubeId: cleanedYtId,
            channel: completeFormChannel.trim(),
            duration: completeFormDuration.trim(),
            description: completeFormDescription.trim()
          }
        }
      }
    };

    setCourseVideos(updatedData);
    saveAdminVideos(courseSlug, updatedData);
    setAdminSuccessMsg('Complete course video updated successfully!');
    setTimeout(() => setAdminSuccessMsg(''), 2500);
  };

  const handleResetToDefaults = () => {
    if (window.confirm('Reset all videos for this course back to default verified curriculum?')) {
      resetAdminVideos(courseSlug);
      setCourseVideos(getCourseComprehensiveVideos(courseSlug));
      setShowAdminModal(false);
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* ─── TOP CONTROL BAR ─── */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Title & Level Info */}
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              {onBackToCourse && (
                <button
                  onClick={onBackToCourse}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 bg-slate-100 hover:bg-indigo-50 px-2.5 py-1 rounded-lg transition-colors mr-1"
                >
                  <ArrowLeft size={13} /> Back to Course
                </button>
              )}
              <span className="font-extrabold text-xs uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                🎬 Video Learning System
              </span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                {currentLevelData.badge}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              {courseTitle}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 line-clamp-1">
              Choose between watching the comprehensive full-course lecture or exploring topic-by-topic modules.
            </p>
          </div>

          {/* Action Tools: Admin Video Studio & Copy Link */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <button
              onClick={handleCopyLink}
              className="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-1.5 shadow-2xs"
            >
              {copiedLink ? (
                <>
                  <Check size={14} className="text-emerald-500" />
                  <span className="text-emerald-600">Copied!</span>
                </>
              ) : (
                <>
                  <ExternalLink size={14} />
                  <span>Share Video</span>
                </>
              )}
            </button>

            <button
              onClick={handleOpenAdmin}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white transition-colors flex items-center gap-1.5 shadow-sm"
              title="Admin Video Studio"
            >
              <Settings size={14} className="text-indigo-400" />
              <span>Admin Studio</span>
            </button>
          </div>
        </div>

        {/* Level Switcher (Beginner | Intermediate | Advanced) */}
        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">
              Level:
            </span>
            {(['beginner', 'intermediate', 'advanced'] as const).map(lvl => {
              const isActive = selectedLevel === lvl;
              const icons = { beginner: '🌱', intermediate: '🌿', advanced: '🚀' };
              const labels = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };

              return (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20 ring-2 ring-indigo-600/30'
                      : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
                  }`}
                >
                  <span>{icons[lvl]}</span>
                  <span>{labels[lvl]}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-indigo-700 text-white' : 'bg-slate-200 text-slate-600'}`}>
                    {courseVideos.levels[lvl].topicVideos.length} topics
                  </span>
                </button>
              );
            })}
          </div>

          {/* Progress Tracker Pill */}
          <div className="flex items-center gap-3 bg-slate-50 px-3.5 py-1.5 rounded-xl border border-slate-200/80 text-xs">
            <div className="w-20 bg-slate-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="font-bold text-slate-700">
              {completedTopicsCount}/{totalTopics} Completed ({progressPct}%)
            </span>
          </div>
        </div>
      </div>

      {/* ─── LEARNING MODE TABS (Complete Course Video VS Topic-Wise Videos) ─── */}
      <div className="flex border-b border-slate-200 gap-2">
        <button
          onClick={() => {
            setActiveMode('topics');
            setSeekSeconds(0);
          }}
          className={`px-5 py-3 rounded-t-2xl font-bold text-sm flex items-center gap-2.5 transition-all border-t border-x ${
            activeMode === 'topics'
              ? 'bg-slate-950 text-white border-slate-950 shadow-sm translate-y-px z-10'
              : 'bg-white text-slate-600 hover:text-slate-900 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <BookOpen size={16} className={activeMode === 'topics' ? 'text-indigo-400' : 'text-slate-400'} />
          <span>Topic-Wise Video Classes</span>
          <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${activeMode === 'topics' ? 'bg-indigo-950 text-indigo-300 border border-indigo-800' : 'bg-slate-100 text-slate-600'}`}>
            {topicList.length} Videos
          </span>
        </button>

        <button
          onClick={() => {
            setActiveMode('complete');
            setSeekSeconds(0);
          }}
          className={`px-5 py-3 rounded-t-2xl font-bold text-sm flex items-center gap-2.5 transition-all border-t border-x ${
            activeMode === 'complete'
              ? 'bg-slate-950 text-white border-slate-950 shadow-sm translate-y-px z-10'
              : 'bg-white text-slate-600 hover:text-slate-900 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Tv size={16} className={activeMode === 'complete' ? 'text-red-400' : 'text-slate-400'} />
          <span>Complete Course Video</span>
          <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${activeMode === 'complete' ? 'bg-red-950 text-red-300 border border-red-800' : 'bg-slate-100 text-slate-600'}`}>
            Full Lecture ({completeVideo.duration})
          </span>
        </button>
      </div>

      {/* ─── MAIN VIDEO PLAYER & TOPIC NAVIGATION CONTAINER ─── */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Video Player & Controls (8 cols on lg) */}
        <div className="lg:col-span-8 space-y-5">
          {/* Cinema Video Container */}
          <div className="bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
            {/* Header bar on top of video */}
            <div className="px-5 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs text-slate-300">
              <div className="flex items-center gap-2 truncate">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                <span className="font-bold text-white uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                  <Tv size={13} className="text-red-400" />
                  {activeMode === 'complete' ? 'Complete Course Stream' : 'Topic Class Video'}
                </span>
                <span className="text-slate-500">•</span>
                <span className="truncate text-slate-400">
                  {activeMode === 'complete' ? completeVideo.title : currentTopic?.title}
                </span>
              </div>

              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-300 bg-slate-800 px-2 py-0.5 rounded-md">
                  <Clock size={12} className="text-indigo-400" />
                  {activeMode === 'complete' ? completeVideo.duration : currentTopic?.duration}
                </span>
              </div>
            </div>

            {/* 16:9 Video iFrame */}
            <div className="w-full bg-black relative" style={{ aspectRatio: '16/9' }}>
              <iframe
                key={`${currentYoutubeId}-${seekSeconds}`}
                src={embedUrl}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                frameBorder="0"
                title={activeMode === 'complete' ? completeVideo.title : currentTopic?.title}
              />
            </div>

            {/* Controls Strip Below Video */}
            <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border-t border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-indigo-400 bg-indigo-950/70 border border-indigo-800/50 px-2.5 py-0.5 rounded-md text-[11px]">
                      📺 {activeMode === 'complete' ? completeVideo.channel : currentTopic?.channel}
                    </span>
                    <span className="text-slate-500 text-xs">•</span>
                    <span className="text-emerald-400 text-xs font-medium">✓ Verified Video</span>
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                    {activeMode === 'complete' ? completeVideo.title : currentTopic?.title}
                  </h2>
                </div>

                {/* Topic Navigation Buttons (Only in Topic Mode) */}
                {activeMode === 'topics' && currentTopic && (
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={handlePrevTopic}
                      disabled={activeTopicIdx === 0}
                      className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-200 transition-colors flex items-center gap-1"
                    >
                      <ArrowLeft size={13} /> Prev Topic
                    </button>

                    <button
                      onClick={() => handleToggleTopicComplete(currentTopic.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm ${
                        completedTopicIds.has(currentTopic.id)
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      }`}
                    >
                      <CheckCircle2 size={14} />
                      <span>{completedTopicIds.has(currentTopic.id) ? 'Completed' : 'Mark Complete'}</span>
                    </button>

                    <button
                      onClick={handleNextTopic}
                      disabled={activeTopicIdx === topicList.length - 1}
                      className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-200 transition-colors flex items-center gap-1"
                    >
                      Next Topic <ArrowRight size={13} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Current Topic Description, Learning Objectives & Practical Exercise */}
          {activeMode === 'topics' && currentTopic && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <BookOpen size={18} className="text-indigo-600" />
                  <span>Topic Description</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {currentTopic.description}
                </p>
              </div>

              {/* Learning Objectives Grid */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-emerald-500" />
                  What You'll Learn in this Topic
                </h4>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {currentTopic.learningObjectives.map((obj, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Practical Exercise Box */}
              {currentTopic.practicalExercise && (
                <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-900 mb-1.5 flex items-center gap-1.5">
                    <Code size={15} className="text-indigo-600" />
                    Practical Hands-on Exercise
                  </h4>
                  <p className="text-xs sm:text-sm text-indigo-950 font-medium">
                    {currentTopic.practicalExercise}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Complete Course Video: Topics Covered & Chapters */}
          {activeMode === 'complete' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Clock size={18} className="text-red-500" />
                    <span>Topics & Timestamps in this Complete Video</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Click any timestamp below to jump directly to that topic in the video player.
                  </p>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                  {completeVideo.topicsCovered.length} Chapters
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5">
                {completeVideo.topicsCovered.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSeekSeconds(item.timestampSeconds)}
                    className={`flex items-center justify-between p-3 rounded-xl text-left border transition-all ${
                      seekSeconds === item.timestampSeconds
                        ? 'bg-indigo-50 border-indigo-300 font-bold text-indigo-900 shadow-2xs'
                        : 'bg-slate-50/70 hover:bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <div className="w-5 h-5 rounded-md bg-indigo-100 text-indigo-700 flex items-center justify-center flex-shrink-0">
                        <Play size={10} className="fill-indigo-700 ml-0.5" />
                      </div>
                      <span className="text-xs sm:text-sm truncate">{item.title}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200 flex-shrink-0 ml-2">
                      {item.timestampLabel}
                    </span>
                  </button>
                ))}
              </div>

              {/* Key Takeaways */}
              <div className="pt-4 border-t border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-emerald-500" />
                  Key Takeaways
                </h4>
                <div className="space-y-2">
                  {completeVideo.keyTakeaways.map((takeaway, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                      <CheckCircle2 size={15} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>{takeaway}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Topics List Sidebar (4 cols on lg) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs sticky top-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <span>Topic Syllabus ({topicList.length})</span>
                </h3>
                <p className="text-[11px] text-slate-400">
                  {currentLevelData.levelLabel} Curriculum
                </p>
              </div>
              <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                {completedTopicsCount}/{totalTopics} Done
              </span>
            </div>

            {/* Quick Search */}
            <div className="relative mb-3.5">
              <Search size={14} className="absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                value={topicSearch}
                onChange={e => setTopicSearch(e.target.value)}
                placeholder="Search topics in this level..."
                className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800"
              />
            </div>

            {/* Topics Scrollable List */}
            <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
              {filteredTopics.map((topic) => {
                const isSelected = activeMode === 'topics' && topic.id === currentTopic?.id;
                const isCompleted = completedTopicIds.has(topic.id);
                const originalIndex = topicList.findIndex(t => t.id === topic.id);

                return (
                  <div
                    key={topic.id}
                    onClick={() => {
                      setActiveMode('topics');
                      setActiveTopicIdx(originalIndex);
                      setSeekSeconds(0);
                      recordTopicView(topic.id);
                    }}
                    className={`w-full p-3 rounded-2xl cursor-pointer border text-left transition-all ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20'
                        : isCompleted
                        ? 'bg-emerald-50/50 hover:bg-emerald-50 border-emerald-200 text-slate-800'
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleTopicComplete(topic.id);
                          }}
                          className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-transform hover:scale-110 ${
                            isSelected
                              ? isCompleted ? 'bg-white text-indigo-600' : 'border border-white/60 text-white'
                              : isCompleted ? 'bg-emerald-500 text-white' : 'border border-slate-300 text-transparent hover:border-indigo-500'
                          }`}
                          title={isCompleted ? 'Mark incomplete' : 'Mark complete'}
                        >
                          <Check size={11} strokeWidth={3} />
                        </button>
                        <span className={`text-[11px] font-bold uppercase tracking-wider ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`}>
                          Topic {topic.topicNumber}
                        </span>
                      </div>

                      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        isSelected ? 'bg-indigo-700 text-indigo-100' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {topic.duration}
                      </span>
                    </div>

                    <h4 className={`text-xs sm:text-sm font-bold line-clamp-2 leading-snug pl-7 ${
                      isSelected ? 'text-white' : 'text-slate-900'
                    }`}>
                      {topic.title.replace(/^Topic \d+:\s*/, '')}
                    </h4>

                    <div className="pl-7 mt-1.5 flex items-center justify-between text-[11px]">
                      <span className={`truncate max-w-[140px] ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`}>
                        {topic.channel}
                      </span>
                      {isCompleted && (
                        <span className={`font-semibold text-[10px] ${isSelected ? 'text-emerald-200' : 'text-emerald-600'}`}>
                          ✓ Done
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Switch to Full Course Mode in sidebar */}
            <div className="mt-4 pt-4 border-t border-slate-100">
              <button
                onClick={() => {
                  setActiveMode('complete');
                  setSeekSeconds(0);
                }}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-2 ${
                  activeMode === 'complete'
                    ? 'bg-red-50 text-red-700 border-red-200 font-extrabold'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <Tv size={14} className="text-red-500" />
                <span>Switch to Complete Full Course Video</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ─── ADMIN VIDEO STUDIO MODAL ─── */}
      {showAdminModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 relative border border-slate-100 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-600/20">
                  <Settings size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900">Admin Video Studio</h3>
                  <p className="text-xs text-slate-500">
                    Manage full course videos and topic videos for {courseTitle} ({currentLevelData.levelLabel})
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAdminModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
              >
                ✕
              </button>
            </div>

            {adminSuccessMsg && (
              <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-bold flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-600" />
                <span>{adminSuccessMsg}</span>
              </div>
            )}

            {/* Admin Tabs */}
            <div className="flex gap-2 border-b border-slate-200 pb-3 mb-5">
              <button
                onClick={() => {
                  setAdminActiveTab('topics');
                  setEditingTopic(null);
                  setIsAddingNewTopic(false);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                  adminActiveTab === 'topics' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Topic Videos ({topicList.length})
              </button>
              <button
                onClick={() => setAdminActiveTab('complete')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                  adminActiveTab === 'complete' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Complete Course Video
              </button>
            </div>

            {/* TAB 1: TOPIC VIDEOS MANAGEMENT */}
            {adminActiveTab === 'topics' && !editingTopic && !isAddingNewTopic && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600">
                    Showing {topicList.length} topic videos in {currentLevelData.levelLabel}
                  </span>
                  <button
                    onClick={handleAddNewTopicClick}
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <Plus size={14} /> Add New Topic Video
                  </button>
                </div>

                <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {topicList.map((topic) => (
                    <div key={topic.id} className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">
                            Topic {topic.topicNumber}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">
                            YT: {topic.youtubeId}
                          </span>
                          <span className="text-[10px] text-slate-400">•</span>
                          <span className="text-[10px] text-slate-500">{topic.duration}</span>
                        </div>
                        <h4 className="text-xs font-bold text-slate-900 truncate">{topic.title}</h4>
                      </div>

                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <button
                          onClick={() => handleEditTopicClick(topic)}
                          className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold"
                          title="Edit"
                        >
                          <Edit3 size={13} />
                        </button>
                        <button
                          onClick={() => handleDeleteTopic(topic.id)}
                          className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-red-50 text-red-600 text-xs font-bold"
                          title="Delete"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 1: EDIT OR ADD TOPIC FORM */}
            {adminActiveTab === 'topics' && (editingTopic || isAddingNewTopic) && (
              <form onSubmit={handleSaveTopic} className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <h4 className="text-sm font-bold text-slate-900">
                    {isAddingNewTopic ? 'Add New Topic Video' : `Edit ${editingTopic?.title}`}
                  </h4>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingTopic(null);
                      setIsAddingNewTopic(false);
                    }}
                    className="text-xs text-slate-500 hover:text-slate-800"
                  >
                    Cancel
                  </button>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Topic Title</label>
                  <input
                    type="text"
                    value={formTitle}
                    onChange={e => setFormTitle(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    required
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">YouTube ID or URL</label>
                    <input
                      type="text"
                      value={formYoutubeId}
                      onChange={e => setFormYoutubeId(e.target.value)}
                      placeholder="e.g. kqtD5dpn9C8"
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Channel / Instructor</label>
                    <input
                      type="text"
                      value={formChannel}
                      onChange={e => setFormChannel(e.target.value)}
                      placeholder="e.g. freeCodeCamp.org"
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Duration</label>
                    <input
                      type="text"
                      value={formDuration}
                      onChange={e => setFormDuration(e.target.value)}
                      placeholder="e.g. 24 min 15 sec"
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Topic Description</label>
                  <textarea
                    rows={2}
                    value={formDescription}
                    onChange={e => setFormDescription(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Learning Objectives (one per line)
                  </label>
                  <textarea
                    rows={2}
                    value={formObjectives}
                    onChange={e => setFormObjectives(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Practical Exercise</label>
                  <input
                    type="text"
                    value={formExercise}
                    onChange={e => setFormExercise(e.target.value)}
                    placeholder="Practical task prompt"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>

                {/* Preview Box */}
                {formYoutubeId && (
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-[11px] font-bold text-slate-500 block mb-1.5 flex items-center gap-1">
                      <Eye size={13} /> Live Preview
                    </span>
                    <div className="w-full rounded-lg overflow-hidden bg-black" style={{ aspectRatio: '16/9', maxHeight: '180px' }}>
                      <iframe
                        src={`https://www.youtube.com/embed/${
                          formYoutubeId.includes('v=') ? formYoutubeId.split('v=')[1].split('&')[0] : formYoutubeId.trim()
                        }?controls=1`}
                        className="w-full h-full"
                        frameBorder="0"
                        title="Preview"
                      />
                    </div>
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingTopic(null);
                      setIsAddingNewTopic(false);
                    }}
                    className="flex-1 py-2 rounded-xl text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
                  >
                    Save Topic Video
                  </button>
                </div>
              </form>
            )}

            {/* TAB 2: COMPLETE COURSE VIDEO MANAGEMENT */}
            {adminActiveTab === 'complete' && (
              <form onSubmit={handleSaveCompleteVideo} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Complete Course Video Title</label>
                  <input
                    type="text"
                    value={completeFormTitle}
                    onChange={e => setCompleteFormTitle(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    required
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">YouTube ID or URL</label>
                    <input
                      type="text"
                      value={completeFormYoutubeId}
                      onChange={e => setCompleteFormYoutubeId(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Channel / Instructor</label>
                    <input
                      type="text"
                      value={completeFormChannel}
                      onChange={e => setCompleteFormChannel(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Total Duration</label>
                    <input
                      type="text"
                      value={completeFormDuration}
                      onChange={e => setCompleteFormDuration(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Course Description</label>
                  <textarea
                    rows={3}
                    value={completeFormDescription}
                    onChange={e => setCompleteFormDescription(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>

                {completeFormYoutubeId && (
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-[11px] font-bold text-slate-500 block mb-1.5 flex items-center gap-1">
                      <Eye size={13} /> Live Preview
                    </span>
                    <div className="w-full rounded-lg overflow-hidden bg-black" style={{ aspectRatio: '16/9', maxHeight: '180px' }}>
                      <iframe
                        src={`https://www.youtube.com/embed/${
                          completeFormYoutubeId.includes('v=') ? completeFormYoutubeId.split('v=')[1].split('&')[0] : completeFormYoutubeId.trim()
                        }?controls=1`}
                        className="w-full h-full"
                        frameBorder="0"
                        title="Preview"
                      />
                    </div>
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
                  >
                    Save Complete Course Video
                  </button>
                </div>
              </form>
            )}

            {/* Reset to Curated Defaults Action */}
            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Need to restore original verified video curriculum?</span>
              <button
                type="button"
                onClick={handleResetToDefaults}
                className="text-red-600 hover:text-red-700 font-bold flex items-center gap-1"
              >
                <RotateCcw size={12} /> Reset to Defaults
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
