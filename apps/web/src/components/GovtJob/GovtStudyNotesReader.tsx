import React, { useState } from 'react';
import {
  Download,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Sparkles,
  Lightbulb,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Copy,
  Check,
  Video,
  FileText,
  Printer
} from 'lucide-react';
import { GovtTopicLesson } from '../../data/govtExamPrepContent';
import { generateAndDownloadLessonPDF } from '../../lib/pdfGenerator';
import { ContentBlock } from '../../types/course';

interface GovtStudyNotesReaderProps {
  lesson: GovtTopicLesson;
  onSwitchToVideo?: () => void;
  onPrevTopic?: () => void;
  onNextTopic?: () => void;
  hasPrevTopic?: boolean;
  hasNextTopic?: boolean;
  prevTopicTitle?: string;
  nextTopicTitle?: string;
}

export default function GovtStudyNotesReader({
  lesson,
  onSwitchToVideo,
  onPrevTopic,
  onNextTopic,
  hasPrevTopic,
  hasNextTopic,
  prevTopicTitle,
  nextTopicTitle,
}: GovtStudyNotesReaderProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Trigger browser vector PDF download directly without opening source code
  const handleDownloadPDF = () => {
    setIsDownloading(true);
    try {
      generateAndDownloadLessonPDF({
        courseTitle: `${lesson.examCategoryLabel} Preparation`,
        lessonTitle: lesson.title,
        lessonNumber: 1,
        moduleTitle: `${lesson.subject} — ${lesson.topic}`,
        estimatedMinutes: lesson.estimatedMinutes,
        blocks: lesson.notes,
      });
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to generate study notes PDF:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* ─── TOP HEADER TOOLBAR ─── */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap text-xs">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold border border-indigo-200 dark:border-indigo-800 uppercase tracking-wider text-[10px]">
                {lesson.subject}
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-600 dark:text-slate-300 font-semibold">{lesson.topic}</span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                <Clock className="w-3.5 h-3.5 text-indigo-500" />
                <span>{lesson.estimatedMinutes} mins read</span>
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
              {lesson.title}
            </h1>
          </div>

          {/* Action Buttons: Watch Video & Download PDF */}
          <div className="flex items-center gap-2 flex-wrap">
            {onSwitchToVideo && (
              <button
                onClick={onSwitchToVideo}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors"
                title="Watch the accompanying video class"
              >
                <Video className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Watch Video Class</span>
              </button>
            )}

            <button
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all ${
                downloadSuccess
                  ? 'bg-emerald-600 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
              title="Download clean printable PDF notes directly to your computer"
            >
              {downloadSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Notes Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>{isDownloading ? 'Generating PDF...' : 'Download Notes as PDF'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Quick Nav Indicators */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500">
          <span>Curated for {lesson.examCategoryLabel}</span>
          <span>Difficulty: <strong className="text-slate-800 dark:text-slate-200">{lesson.difficulty}</strong></span>
        </div>
      </div>

      {/* ─── NOTES BODY CONTENT RENDERER ─── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        {lesson.notes.map((block, idx) => (
          <NotesBlockRenderer key={idx} block={block} />
        ))}
      </div>

      {/* ─── PREVIOUS / NEXT TOPIC NAVIGATION BAR ─── */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        {hasPrevTopic && onPrevTopic ? (
          <button
            onClick={onPrevTopic}
            className="w-full sm:w-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-indigo-500" />
            <div className="text-left">
              <span className="block text-[10px] text-slate-400 font-normal">Previous Topic</span>
              <span className="truncate max-w-[200px] block">{prevTopicTitle || 'Previous'}</span>
            </div>
          </button>
        ) : (
          <div className="hidden sm:block" />
        )}

        <button
          onClick={handleDownloadPDF}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Save Printable PDF</span>
        </button>

        {hasNextTopic && onNextTopic ? (
          <button
            onClick={onNextTopic}
            className="w-full sm:w-auto inline-flex items-center justify-end gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors"
          >
            <div className="text-right">
              <span className="block text-[10px] text-indigo-200 font-normal">Next Topic</span>
              <span className="truncate max-w-[200px] block">{nextTopicTitle || 'Next Topic'}</span>
            </div>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <div className="hidden sm:block" />
        )}
      </div>
    </div>
  );
}

/**
 * Individual Content Block Renderer for Notes
 */
function NotesBlockRenderer({ block }: { block: ContentBlock }) {
  const [showAnswer, setShowAnswer] = useState(false);
  const [copied, setCopied] = useState(false);

  const rawContent = block.content;
  const contentStr = Array.isArray(rawContent)
    ? rawContent.join('\n')
    : String(rawContent || '');

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  switch (block.type) {
    case 'heading':
      return (
        <div className="pt-4 pb-1 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <span className="w-2 h-5 rounded-full bg-indigo-600" />
            <span>{contentStr}</span>
          </h2>
        </div>
      );

    case 'text':
      return (
        <div className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 font-normal whitespace-pre-line">
          {contentStr}
        </div>
      );

    case 'list': {
      const items = Array.isArray(rawContent)
        ? rawContent
        : typeof rawContent === 'string'
        ? rawContent.split('\n').filter(Boolean)
        : [];

      return (
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-3">
          {block.title && (
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>{block.title}</span>
            </h4>
          )}
          <ul className="space-y-2 text-xs sm:text-sm">
            {items.map((it, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                <span className="leading-relaxed">{String(it)}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    }

    case 'tip':
      return (
        <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/60 space-y-1.5 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
          <div className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-300">
            <Lightbulb className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{block.title || 'Formula / Speed Shortcut'}</span>
          </div>
          <div className="leading-relaxed pl-6 whitespace-pre-line opacity-95">
            {contentStr}
          </div>
        </div>
      );

    case 'warning':
      return (
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60 space-y-1.5 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
          <div className="flex items-center gap-2 font-bold text-amber-800 dark:text-amber-300">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>{block.title || 'Common Exam Trap / Pitfall to Avoid'}</span>
          </div>
          <div className="leading-relaxed pl-6 whitespace-pre-line opacity-95">
            {contentStr}
          </div>
        </div>
      );

    case 'example':
      return (
        <div className="p-5 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800/60 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-indigo-900 dark:text-indigo-200">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>{block.title || 'Solved Exam Example'}</span>
            </div>
            <button
              onClick={() => handleCopy(contentStr)}
              className="text-[11px] text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <div className="text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200 font-mono bg-white dark:bg-slate-900/80 p-3.5 rounded-xl border border-indigo-100 dark:border-indigo-900/40 whitespace-pre-line">
            {contentStr}
          </div>
        </div>
      );

    case 'practice':
      return (
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
            <HelpCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>{block.title || 'Self-Test Practice Question'}</span>
          </div>

          <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium">
            {contentStr.split('\n\nAnswer:')[0]}
          </div>

          {contentStr.includes('Answer:') && (
            <div className="pt-2">
              <button
                onClick={() => setShowAnswer(!showAnswer)}
                className="px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold hover:bg-indigo-100 transition-colors"
              >
                {showAnswer ? 'Hide Solution' : 'Show Answer & Explanation'}
              </button>

              {showAnswer && (
                <div className="mt-2.5 p-3 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900/40 text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line animate-fadeIn">
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 block mb-1">
                    Answer & Explanation:
                  </span>
                  {'Answer:' + contentStr.split('Answer:')[1]}
                </div>
              )}
            </div>
          )}
        </div>
      );

    default:
      return (
        <div className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line">
          {contentStr}
        </div>
      );
  }
}
