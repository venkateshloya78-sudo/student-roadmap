import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Play,
  Video,
  CheckCircle2,
  Circle,
  ExternalLink,
  Clock,
  Sparkles,
  Search,
  Bookmark,
  Layers,
  Check,
  RotateCcw,
  GraduationCap,
  Tv,
  X
} from 'lucide-react';
import { StudyHubVideo, LanguageCode } from '../../types/studyHub';

interface StudyHubVideoLearningSectionProps {
  subjectId: string;
  subjectTitle: string;
  subjectCode?: string;
  videos: StudyHubVideo[];
}

export const StudyHubVideoLearningSection: React.FC<StudyHubVideoLearningSectionProps> = ({
  subjectId,
  subjectTitle,
  subjectCode,
  videos
}) => {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(videos[0]?.youtube_id || null);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedUnit, setSelectedUnit] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Local storage keys
  const watchedStorageKey = `studyhub_watched_videos_${subjectId}`;
  const lastWatchedStorageKey = `studyhub_last_watched_${subjectId}`;
  const bookmarksStorageKey = `studyhub_saved_videos_${subjectId}`;

  const [watchedVideoIds, setWatchedVideoIds] = useState<string[]>([]);
  const [bookmarkedVideoIds, setBookmarkedVideoIds] = useState<string[]>([]);
  const [hasResumed, setHasResumed] = useState<boolean>(false);

  const playerRef = useRef<HTMLDivElement>(null);

  // Load persistence state from localStorage
  useEffect(() => {
    try {
      const savedWatched = localStorage.getItem(watchedStorageKey);
      if (savedWatched) setWatchedVideoIds(JSON.parse(savedWatched));

      const savedBookmarks = localStorage.getItem(bookmarksStorageKey);
      if (savedBookmarks) setBookmarkedVideoIds(JSON.parse(savedBookmarks));

      const lastWatchedId = localStorage.getItem(lastWatchedStorageKey);
      if (lastWatchedId && videos.some(v => v.youtube_id === lastWatchedId)) {
        setActiveVideoId(lastWatchedId);
        setHasResumed(true);
      } else if (videos.length > 0) {
        setActiveVideoId(videos[0].youtube_id);
      }
    } catch {
      // ignore
    }
  }, [subjectId, videos]);

  // When activeVideoId changes, record as last watched
  useEffect(() => {
    if (activeVideoId) {
      try {
        localStorage.setItem(lastWatchedStorageKey, activeVideoId);
      } catch {
        // ignore
      }
    }
  }, [activeVideoId, lastWatchedStorageKey]);

  // Toggle Watched
  const toggleWatched = (videoId: string) => {
    setWatchedVideoIds(prev => {
      const next = prev.includes(videoId)
        ? prev.filter(id => id !== videoId)
        : [...prev, videoId];
      try {
        localStorage.setItem(watchedStorageKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  // Toggle Bookmark
  const toggleBookmark = (videoId: string) => {
    setBookmarkedVideoIds(prev => {
      const next = prev.includes(videoId)
        ? prev.filter(id => id !== videoId)
        : [...prev, videoId];
      try {
        localStorage.setItem(bookmarksStorageKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  // Active video object
  const activeVideo = useMemo(() => {
    return videos.find(v => v.youtube_id === activeVideoId) || videos[0] || null;
  }, [videos, activeVideoId]);

  // Next / Related videos
  const relatedVideos = useMemo(() => {
    if (!activeVideo) return [];
    return videos.filter(v => v.youtube_id !== activeVideo.youtube_id).slice(0, 4);
  }, [videos, activeVideo]);

  // Filtered videos list
  const filteredVideos = useMemo(() => {
    return (videos || []).filter(v => {
      if (!v) return false;
      // Language filter
      if (selectedLanguage !== 'all' && (v.language || '').toLowerCase() !== selectedLanguage.toLowerCase()) {
        return false;
      }
      // Difficulty filter
      const diff = v.difficulty_level || 'Beginner';
      if (selectedDifficulty !== 'all' && (diff || '').toLowerCase() !== selectedDifficulty.toLowerCase()) {
        return false;
      }
      // Unit filter
      if (selectedUnit !== 'all' && v.unit_number !== selectedUnit) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const titleMatch = (v.title || '').toLowerCase().includes(q);
        const topicMatch = (v.topic_name || v.topic || '').toLowerCase().includes(q);
        const channelMatch = (v.channel || v.channel_name || '').toLowerCase().includes(q);
        if (!titleMatch && !topicMatch && !channelMatch) return false;
      }
      return true;
    });
  }, [videos, selectedLanguage, selectedDifficulty, selectedUnit, searchQuery]);

  // Select video and scroll to player
  const handleSelectVideo = (videoId: string) => {
    setActiveVideoId(videoId);
    if (playerRef.current) {
      playerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Available units from videos
  const availableUnits = useMemo(() => {
    const units = new Set<number>();
    videos.forEach(v => {
      if (typeof v.unit_number === 'number') units.add(v.unit_number);
    });
    return Array.from(units).sort((a, b) => a - b);
  }, [videos]);

  const completionPct = videos.length > 0
    ? Math.round((watchedVideoIds.length / videos.length) * 100)
    : 0;

  return (
    <div className="space-y-8">
      {/* ── TOP BANNER: HERO STATS & RESUME LEARNING ── */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 border border-slate-800 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 flex items-center gap-1.5">
                <Tv size={13} />
                YouTube Educational Lectures
              </span>
              {subjectCode && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-white/10 text-slate-300">
                  {subjectCode}
                </span>
              )}
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Verified Curriculum
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {subjectTitle} — Video Classes
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Curated topic-wise video classes from top universities and educators across English, Telugu, and Hindi. Learn theoretical proofs, code implementations, and exam problem solving.
            </p>
          </div>

          {/* Watch Progress Stat Card */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 shrink-0 self-start md:self-auto min-w-[200px]">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-1 flex items-center justify-between">
              <span>Watch Progress</span>
              <span className="text-emerald-400">{completionPct}%</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden my-2">
              <div
                className="bg-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${completionPct}%` }}
              />
            </div>
            <div className="text-[11px] text-slate-300">
              {watchedVideoIds.length} of {videos.length} videos completed
            </div>
          </div>
        </div>

        {/* Continue Learning Prompt */}
        {hasResumed && activeVideo && (
          <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs bg-indigo-900/30 -mx-2 sm:-mx-4 p-3 rounded-2xl">
            <div className="flex items-center gap-2 text-indigo-200">
              <RotateCcw size={14} className="text-indigo-400 shrink-0" />
              <span>
                <strong>Resume Where You Left Off:</strong> {activeVideo.title}
              </span>
            </div>
            <button
              onClick={() => handleSelectVideo(activeVideo.youtube_id)}
              className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs self-start sm:self-auto transition cursor-pointer"
            >
              Resume Video ▶
            </button>
          </div>
        )}
      </div>

      {/* ── EMBEDDED VIDEO PLAYER SECTION ── */}
      {activeVideo && (
        <div ref={playerRef} className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 8 Cols: Video Embed */}
            <div className="lg:col-span-8 space-y-4">
              <div className="relative aspect-video rounded-3xl overflow-hidden bg-black shadow-xl border border-slate-800 group">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtube_id}?autoplay=1&rel=0&modestbranding=1`}
                  title={activeVideo.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              {/* Video Title & Actions */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pt-1">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                      Unit {activeVideo.unit_number || 1} • {activeVideo.topic_name || activeVideo.topic}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                      (activeVideo.difficulty_level || 'Beginner').toLowerCase() === 'advanced'
                        ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200'
                        : (activeVideo.difficulty_level || 'Beginner').toLowerCase() === 'intermediate'
                        ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200'
                        : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200'
                    }`}>
                      {activeVideo.difficulty_level || 'Beginner'}
                    </span>
                    <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                      {activeVideo.language === 'telugu' ? '🌾 Telugu' : activeVideo.language === 'hindi' ? '🏛️ Hindi' : '🇬🇧 English'}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
                    {activeVideo.title}
                  </h3>

                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 pt-1">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {activeVideo.channel || activeVideo.channel_name}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock size={13} className="text-indigo-500" />
                      {activeVideo.duration}
                    </span>
                  </div>
                </div>

                {/* Actions: Mark Watched & Bookmark & YouTube Link */}
                <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
                  <button
                    onClick={() => toggleWatched(activeVideo.youtube_id)}
                    className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs ${
                      watchedVideoIds.includes(activeVideo.youtube_id)
                        ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                        : 'bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300'
                    }`}
                  >
                    {watchedVideoIds.includes(activeVideo.youtube_id) ? (
                      <>
                        <CheckCircle2 size={16} />
                        <span>Watched ✓</span>
                      </>
                    ) : (
                      <>
                        <Circle size={16} />
                        <span>Mark as Watched</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => toggleBookmark(activeVideo.youtube_id)}
                    className={`p-2.5 rounded-xl border transition cursor-pointer text-xs ${
                      bookmarkedVideoIds.includes(activeVideo.youtube_id)
                        ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 text-amber-700 dark:text-amber-300'
                        : 'bg-slate-50 dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                    }`}
                    title="Bookmark this video"
                  >
                    <Bookmark size={16} />
                  </button>

                  <a
                    href={`https://www.youtube.com/watch?v=${activeVideo.youtube_id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-red-600 hover:bg-red-50 transition"
                    title="Watch directly on YouTube"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>

              {/* Key Points / Concepts Covered */}
              {activeVideo.key_points && activeVideo.key_points.length > 0 && (
                <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 space-y-2 mt-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-900 dark:text-indigo-300 flex items-center gap-1.5">
                    <Sparkles size={14} className="text-indigo-600" />
                    Key Concepts Covered in this Lecture:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeVideo.key_points.map((pt, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-indigo-200/80 dark:border-indigo-800/80 shadow-2xs"
                      >
                        ✓ {pt}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right 4 Cols: Up Next / Related Lessons */}
            <div className="lg:col-span-4 bg-slate-50/70 dark:bg-slate-750 p-5 rounded-3xl border border-slate-200 dark:border-slate-700 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-700">
                <h4 className="text-xs uppercase font-bold tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                  <GraduationCap size={15} className="text-indigo-600" />
                  Related Lessons in this Subject
                </h4>
                <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                  {relatedVideos.length} more
                </span>
              </div>

              <div className="space-y-3">
                {relatedVideos.map((rv) => {
                  const isWatched = watchedVideoIds.includes(rv.youtube_id);
                  return (
                    <div
                      key={rv.id || rv.youtube_id}
                      onClick={() => handleSelectVideo(rv.youtube_id)}
                      className="group p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 hover:border-indigo-400 hover:shadow-md transition cursor-pointer flex gap-3"
                    >
                      {/* Thumbnail with duration */}
                      <div className="relative w-24 h-16 rounded-xl overflow-hidden bg-slate-900 shrink-0">
                        <img
                          src={`https://img.youtube.com/vi/${rv.youtube_id}/mqdefault.jpg`}
                          alt={rv.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                        />
                        <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded bg-black/80 text-[9px] font-mono text-white">
                          {rv.duration}
                        </span>
                        {isWatched && (
                          <span className="absolute top-1 left-1 bg-emerald-600 rounded-full p-0.5 text-white">
                            <Check size={10} />
                          </span>
                        )}
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 block line-clamp-1">
                          {rv.topic_name || rv.topic}
                        </span>
                        <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-2 leading-tight group-hover:text-indigo-600">
                          {rv.title}
                        </h5>
                        <span className="text-[10px] text-slate-400">
                          {rv.channel || rv.channel_name}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {relatedVideos.length === 0 && (
                  <p className="text-xs text-slate-400 py-6 text-center">
                    You are watching the only video for this topic.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── SEARCH & FILTER CONTROLS ── */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by lecture title, topic, or channel..."
              className="w-full text-xs sm:text-sm pl-10 pr-9 py-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Language Selector */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 self-start md:self-auto">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2">Lang:</span>
            {[
              { code: 'all', label: 'All' },
              { code: 'english', label: '🇬🇧 English' },
              { code: 'telugu', label: '🌾 Telugu' },
              { code: 'hindi', label: '🏛️ Hindi' },
            ].map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setSelectedLanguage(lang.code)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  selectedLanguage === lang.code
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        {/* Second Row: Unit Filters & Difficulty Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-700 text-xs">
          {/* Unit Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-slate-400 font-semibold mr-1">Unit:</span>
            <button
              onClick={() => setSelectedUnit('all')}
              className={`px-2.5 py-1 rounded-lg font-bold transition cursor-pointer ${
                selectedUnit === 'all'
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              All Units
            </button>
            {availableUnits.map((u) => (
              <button
                key={u}
                onClick={() => setSelectedUnit(u)}
                className={`px-2.5 py-1 rounded-lg font-bold transition cursor-pointer ${
                  selectedUnit === u
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                Unit {u}
              </button>
            ))}
          </div>

          {/* Difficulty Level Pills */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 font-semibold mr-1">Level:</span>
            {['all', 'beginner', 'intermediate', 'advanced'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedDifficulty(lvl)}
                className={`px-2.5 py-1 rounded-lg font-bold capitalize transition cursor-pointer ${
                  selectedDifficulty === lvl
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── VIDEO CARDS GRID ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400">
            Available Video Lectures ({filteredVideos.length})
          </h3>
          {searchQuery && (
            <span className="text-xs text-indigo-600 dark:text-indigo-400">
              Filtered by "{searchQuery}"
            </span>
          )}
        </div>

        {filteredVideos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((vid) => {
              const isPlaying = activeVideoId === vid.youtube_id;
              const isWatched = watchedVideoIds.includes(vid.youtube_id);
              return (
                <div
                  key={vid.id || vid.youtube_id}
                  onClick={() => handleSelectVideo(vid.youtube_id)}
                  className={`bg-white dark:bg-slate-800 rounded-3xl border transition-all duration-300 overflow-hidden group cursor-pointer flex flex-col justify-between ${
                    isPlaying
                      ? 'border-indigo-500 shadow-xl ring-2 ring-indigo-500/30 -translate-y-1'
                      : 'border-slate-200/90 dark:border-slate-700 hover:border-indigo-400 hover:shadow-xl hover:-translate-y-1'
                  }`}
                >
                  {/* Top Thumbnail Section */}
                  <div className="relative aspect-video bg-slate-900 overflow-hidden">
                    <img
                      src={`https://img.youtube.com/vi/${vid.youtube_id}/mqdefault.jpg`}
                      alt={vid.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />

                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 flex items-center justify-center transition-colors">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-600/90 group-hover:bg-indigo-600 text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition duration-200">
                        <Play size={22} className="ml-1 fill-white" />
                      </div>
                    </div>

                    {/* Duration Badge */}
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-lg bg-black/85 text-[10px] font-mono font-bold text-white shadow-sm">
                      {vid.duration}
                    </span>

                    {/* Difficulty Badge Top Left */}
                    <span className={`absolute top-2 left-2 px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-xs ${
                      (vid.difficulty_level || 'Beginner').toLowerCase() === 'advanced'
                        ? 'bg-rose-900/90 text-rose-200 border border-rose-700/60'
                        : (vid.difficulty_level || 'Beginner').toLowerCase() === 'intermediate'
                        ? 'bg-amber-900/90 text-amber-200 border border-amber-700/60'
                        : 'bg-emerald-900/90 text-emerald-200 border border-emerald-700/60'
                    }`}>
                      {vid.difficulty_level || 'Beginner'}
                    </span>

                    {/* Language Badge Top Right */}
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-black/70 backdrop-blur-md text-white border border-white/20">
                      {vid.language === 'telugu' ? '🌾 TE' : vid.language === 'hindi' ? '🏛️ HI' : '🇬🇧 EN'}
                    </span>
                  </div>

                  {/* Card Content Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                        <span>Unit {vid.unit_number || 1}</span>
                        <span className="text-slate-400 truncate max-w-[150px]">
                          {vid.topic_name || vid.topic}
                        </span>
                      </div>

                      <h4 className="font-extrabold text-slate-900 dark:text-white text-sm sm:text-base line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">
                        {vid.title}
                      </h4>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-500 dark:text-slate-400 truncate max-w-[140px]">
                        {vid.channel || vid.channel_name}
                      </span>

                      {isWatched ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 size={13} /> Completed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 group-hover:translate-x-0.5 transition-transform">
                          <span>Watch Now</span>
                          <Play size={10} className="fill-indigo-600" />
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-12 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-slate-700 text-indigo-600 mx-auto flex items-center justify-center">
              <Video size={24} />
            </div>
            <h4 className="font-bold text-slate-800 dark:text-slate-200 text-base">
              No videos matching your current filters
            </h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Try changing language, unit, or difficulty filters, or clear your search term to see all available educational videos.
            </p>
            <button
              onClick={() => {
                setSelectedLanguage('all');
                setSelectedDifficulty('all');
                setSelectedUnit('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 transition"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
