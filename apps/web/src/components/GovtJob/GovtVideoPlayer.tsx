import React, { useState, useEffect } from 'react';
import {
  Play,
  Clock,
  Sparkles,
  Tv,
  CheckCircle2,
  ExternalLink,
  BookOpen,
  AlertCircle,
  RefreshCw,
  ChevronRight,
  RotateCcw,
  Volume2,
  Maximize2,
  Share2,
  Check,
  Video,
  ShieldCheck,
} from 'lucide-react';
import { GovtTopicLesson } from '../../data/govtExamPrepContent';

interface GovtVideoPlayerProps {
  lesson: GovtTopicLesson;
  onSwitchToNotes?: () => void;
  onSelectNextTopic?: () => void;
  hasNextTopic?: boolean;
}

export default function GovtVideoPlayer({
  lesson,
  onSwitchToNotes,
  onSelectNextTopic,
  hasNextTopic,
}: GovtVideoPlayerProps) {
  const [useAlternative, setUseAlternative] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true); // Default to live player
  const [startSeconds, setStartSeconds] = useState<number>(0);
  const [hasError, setHasError] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [keyCounter, setKeyCounter] = useState(0);

  // Reset state when lesson changes
  useEffect(() => {
    setUseAlternative(false);
    setIsPlaying(true);
    setStartSeconds(0);
    setHasError(false);
    setKeyCounter((prev) => prev + 1);
  }, [lesson.id]);

  // Determine active video ID and meta
  const primaryId = lesson.video.youtubeId;
  const alternativeId = lesson.video.alternativeYoutubeId;
  const currentYoutubeId = useAlternative && alternativeId ? alternativeId : primaryId;
  const currentTitle = useAlternative && lesson.video.alternativeTitle
    ? lesson.video.alternativeTitle
    : lesson.video.title;

  const langLabel =
    lesson.language === 'telugu'
      ? '🌾 తెలుగు (Telugu)'
      : lesson.language === 'english'
      ? '🇬🇧 English'
      : '🏛️ हिन्दी (Hindi)';

  const langBadgeClass =
    lesson.language === 'telugu'
      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
      : lesson.language === 'english'
      ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
      : 'bg-amber-500/20 text-amber-300 border-amber-500/30';

  // Build clean, compliant, mobile-friendly embed URL
  const embedUrl = `https://www.youtube.com/embed/${currentYoutubeId}?enablejsapi=1&rel=0&modestbranding=1&controls=1&fs=1&playsinline=1${
    startSeconds > 0 ? `&start=${startSeconds}&autoplay=1` : isPlaying ? '&autoplay=1' : ''
  }`;

  const watchUrl = `https://www.youtube.com/watch?v=${currentYoutubeId}${
    startSeconds > 0 ? `&t=${startSeconds}s` : ''
  }`;

  const handleSeek = (seconds: number) => {
    setStartSeconds(seconds);
    setIsPlaying(true);
    setKeyCounter((prev) => prev + 1);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(watchUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleToggleSource = () => {
    setUseAlternative((prev) => !prev);
    setStartSeconds(0);
    setHasError(false);
    setIsPlaying(true);
    setKeyCounter((prev) => prev + 1);
  };

  return (
    <div className="space-y-6">
      {/* ─── VIDEO SCREEN CONTAINER ─── */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-950 shadow-2xl border border-slate-800">
        
        {/* Source Switcher Header Pill */}
        <div className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 truncate">
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${langBadgeClass}`}>
              {langLabel}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="text-slate-400 font-medium truncate">
              {useAlternative ? 'Mirror:' : 'Lecture:'}
            </span>
            <span className="text-white font-bold truncate">
              {lesson.video.channel}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {alternativeId && (
              <button
                onClick={handleToggleSource}
                className="px-2.5 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600 text-indigo-300 hover:text-white font-semibold transition border border-indigo-500/30 flex items-center gap-1.5"
                title="Switch between Primary and Backup video classes"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{useAlternative ? 'Switch to Primary' : 'Alternative Source'}</span>
              </button>
            )}

            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-semibold transition border border-slate-700 flex items-center gap-1"
              title="Open video on YouTube"
            >
              <ExternalLink className="w-3 h-3" />
              <span>YouTube</span>
            </a>
          </div>
        </div>

        {/* Video Canvas / Player */}
        {!hasError ? (
          isPlaying ? (
            <div className="relative w-full aspect-video bg-black">
              <iframe
                key={`${currentYoutubeId}-${startSeconds}-${keyCounter}`}
                src={embedUrl}
                title={currentTitle}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                allowFullScreen
                onError={() => setHasError(true)}
              />
            </div>
          ) : (
            /* Splash / Poster state before playing */
            <div
              onClick={() => setIsPlaying(true)}
              className="relative w-full aspect-video bg-slate-900 cursor-pointer group flex items-center justify-center overflow-hidden"
            >
              <img
                src={`https://img.youtube.com/vi/${currentYoutubeId}/hqdefault.jpg`}
                alt={currentTitle}
                className="w-full h-full object-cover opacity-75 group-hover:opacity-90 group-hover:scale-105 transition-all duration-300"
                onError={(e) => {
                  // Fallback to solid background if image fails
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              {/* Big Centered Play Button */}
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-indigo-600 group-hover:bg-indigo-500 text-white flex items-center justify-center shadow-2xl shadow-indigo-600/50 group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-white ml-1" />
                </div>
                <div className="text-center px-4">
                  <h3 className="text-sm sm:text-base font-bold text-white shadow-xs line-clamp-1">
                    Click to Play Video Lesson
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {lesson.subject} • {lesson.video.duration}
                  </p>
                </div>
              </div>
            </div>
          )
        ) : (
          /* Error / Unavailable fallback state */
          <div className="aspect-video w-full flex flex-col items-center justify-center p-8 text-center bg-slate-900 text-white space-y-4">
            <AlertCircle className="w-12 h-12 text-amber-400" />
            <div className="space-y-1 max-w-md">
              <h4 className="text-lg font-bold">Video Embed Temporarily Restricted</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                If third-party video embedding is blocked on your browser or network, you can switch to the alternate mirror or open directly on YouTube.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {alternativeId && (
                <button
                  onClick={handleToggleSource}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Try Alternative Video</span>
                </button>
              )}

              <a
                href={watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Watch on YouTube</span>
              </a>

              <button
                onClick={() => {
                  setHasError(false);
                  setIsPlaying(true);
                  setKeyCounter((c) => c + 1);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>

              {onSwitchToNotes && (
                <button
                  onClick={onSwitchToNotes}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read Study Notes Instead</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Video Player Meta Bar */}
        <div className="p-4 sm:p-5 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap text-xs">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30 uppercase tracking-wider text-[10px]">
                {lesson.subject}
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-300 font-medium">{lesson.topic}</span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                <Clock className="w-3 h-3 text-amber-400" />
                <span>Duration: {lesson.video.duration}</span>
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
              {currentTitle}
            </h2>
          </div>

          <div className="flex items-center gap-2 flex-wrap shrink-0">
            {onSwitchToNotes && (
              <button
                onClick={onSwitchToNotes}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-md"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read Notes</span>
              </button>
            )}

            <button
              onClick={handleCopyLink}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700 transition-colors flex items-center gap-1.5"
              title="Copy video link"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Copied!' : 'Share'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ─── CHAPTER TIMESTAMPS & KEY CONCEPTS ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Chapters Jump Navigation */}
        {lesson.video.chapters && lesson.video.chapters.length > 0 && (
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Tv className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Topic Chapter Jump Points</span>
            </div>

            <div className="space-y-1.5">
              {lesson.video.chapters.map((ch, idx) => {
                const mins = Math.floor(ch.seconds / 60);
                const secs = ch.seconds % 60;
                const timeStr = `${mins}:${secs < 10 ? '0' : ''}${secs}`;

                return (
                  <button
                    key={idx}
                    onClick={() => handleSeek(ch.seconds)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-indigo-50 dark:hover:bg-slate-800 text-left text-xs transition-colors group border border-transparent hover:border-indigo-200 dark:hover:border-slate-700"
                  >
                    <div className="flex items-center gap-2 truncate">
                      <Play className="w-3 h-3 text-indigo-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="font-semibold text-slate-700 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 truncate">
                        {ch.title}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] font-bold text-slate-400 group-hover:text-indigo-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                      {timeStr}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Key Points & Exam Takeaways */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Key Takeaways & Formulas in this Class</span>
          </div>

          <div className="space-y-2 text-xs">
            {lesson.video.keyPoints.map((point, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Next Topic Bottom Callout */}
      {hasNextTopic && onSelectNextTopic && (
        <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 flex items-center justify-between gap-3 text-xs">
          <div className="space-y-0.5">
            <span className="text-indigo-600 dark:text-indigo-400 font-bold uppercase text-[10px] tracking-wider">
              Up Next in this Exam Series
            </span>
            <p className="text-slate-700 dark:text-slate-200 font-semibold">
              Ready for the next concept? Continue your structured preparation.
            </p>
          </div>
          <button
            onClick={onSelectNextTopic}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-all shadow-xs"
          >
            <span>Next Video Class</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
