import React, { useState } from 'react';
import {
  Layers,
  BookOpen,
  Video,
  HelpCircle,
  Clock,
  Sparkles,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  Star,
  ExternalLink,
  Flame,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { SubjectCurriculumData, UnitIndexItem } from '../../data/studyHubSubjectMetadata';

interface StudyHubSubjectIndexProps {
  metadata: SubjectCurriculumData;
  completedUnits: string[];
  onSelectUnitNotes: (unitNumber: number) => void;
  onSelectUnitVideos: (unitNumber?: number) => void;
  onSelectUnitQA: () => void;
  onSelectTopicSpectrum?: (unitNumber: number, topicTitle?: string) => void;
  driveUrl?: string;
}

export const StudyHubSubjectIndex: React.FC<StudyHubSubjectIndexProps> = ({
  metadata,
  completedUnits,
  onSelectUnitNotes,
  onSelectUnitVideos,
  onSelectUnitQA,
  onSelectTopicSpectrum,
  driveUrl
}) => {
  // Track open/collapsed units
  const [expandedUnits, setExpandedUnits] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: false,
    4: false,
    5: false
  });

  // Track completed subtopic checks saved locally
  const storageKey = `srm_subtopic_progress_${metadata.code}`;
  const [completedSubtopics, setCompletedSubtopics] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        return new Set(JSON.parse(saved));
      }
    } catch {}
    return new Set<string>();
  });

  const toggleUnit = (unitNumber: number) => {
    setExpandedUnits(prev => ({
      ...prev,
      [unitNumber]: !prev[unitNumber]
    }));
  };

  const toggleSubtopic = (key: string) => {
    setCompletedSubtopics(prev => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      try {
        localStorage.setItem(storageKey, JSON.stringify(Array.from(next)));
      } catch {}
      return next;
    });
  };

  const expandAll = () => {
    const all: Record<number, boolean> = {};
    metadata.unitsIndex.forEach(u => {
      all[u.unitNumber] = true;
    });
    setExpandedUnits(all);
  };

  const collapseAll = () => {
    const all: Record<number, boolean> = {};
    metadata.unitsIndex.forEach(u => {
      all[u.unitNumber] = false;
    });
    setExpandedUnits(all);
  };

  // Calculate total subtopics
  const totalSubtopics = metadata.unitsIndex.reduce(
    (acc, u) => acc + u.chapters.reduce((cAcc, c) => cAcc + c.subtopics.length, 0),
    0
  );
  const completedCount = completedSubtopics.size;
  const progressPct = totalSubtopics > 0 ? Math.round((completedCount / totalSubtopics) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* ── TOP HEADER ROADMAP SUMMARY ── */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 border border-slate-800 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 flex items-center gap-1.5">
                <Layers size={13} />
                Syllabus Table of Contents & Roadmap
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-white/10 text-slate-300">
                {metadata.code}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {metadata.unitsIndex.length} Units Structure
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {metadata.title} — Complete Index
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Step-by-step topic hierarchy structured according to the official university syllabus. High-yield exam topics are highlighted to maximize your semester score.
            </p>
          </div>

          {/* Quick Stats & Expand Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-black/40 border border-white/10 rounded-2xl p-4 shrink-0">
            <div>
              <div className="text-xs text-slate-400">Roadmap Progress</div>
              <div className="text-xl font-black text-emerald-400">
                {progressPct}% <span className="text-xs font-normal text-slate-400">({completedCount}/{totalSubtopics} topics)</span>
              </div>
              <div className="w-36 bg-slate-800 rounded-full h-1.5 mt-1.5 overflow-hidden">
                <div
                  className="bg-emerald-500 h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1 sm:pt-0 border-t sm:border-t-0 sm:border-l border-white/10 sm:pl-4">
              <button
                type="button"
                onClick={expandAll}
                className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 transition cursor-pointer"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 transition cursor-pointer"
              >
                Collapse
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── UNITS LIST ROADMAP ── */}
      <div className="space-y-4">
        {metadata.unitsIndex.map((unit) => {
          const isExpanded = !!expandedUnits[unit.unitNumber];
          const unitSubtopics = unit.chapters.flatMap(c => c.subtopics);
          const unitCompletedCount = unitSubtopics.filter(st => completedSubtopics.has(`${unit.unitNumber}-${st}`)).length;
          const isUnitFullyFinished = unitSubtopics.length > 0 && unitCompletedCount === unitSubtopics.length;

          return (
            <div
              key={unit.unitNumber}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isUnitFullyFinished
                  ? 'bg-slate-900/90 border-emerald-500/40 shadow-sm'
                  : 'bg-slate-900 border-slate-800 shadow-md hover:border-slate-700'
              }`}
            >
              {/* Unit Card Header */}
              <div
                onClick={() => toggleUnit(unit.unitNumber)}
                className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer select-none bg-slate-900/50 hover:bg-white/5 transition"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl font-bold flex items-center justify-center shrink-0 text-sm ${
                    isUnitFullyFinished
                      ? 'bg-emerald-500 text-slate-950 font-black'
                      : 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30'
                  }`}>
                    {isUnitFullyFinished ? <CheckCircle2 size={20} /> : `U${unit.unitNumber}`}
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                        {unit.unitTitle}
                      </h3>
                      {unit.importanceLevel === 'Critical' ? (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1">
                          <Flame size={12} className="text-rose-400" /> Critical High-Score
                        </span>
                      ) : unit.importanceLevel === 'High' ? (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          High Weightage
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
                          Standard Weightage
                        </span>
                      )}

                      <span className="px-2 py-0.5 rounded-md text-[11px] text-slate-400 bg-slate-800/80 flex items-center gap-1">
                        <Clock size={11} /> ~{unit.estimatedHours} hrs
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">
                      {unit.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                  <div className="text-right hidden sm:block">
                    <div className="text-xs font-semibold text-slate-300">
                      {unitCompletedCount}/{unitSubtopics.length} Done
                    </div>
                    <div className="text-[10px] text-slate-500">
                      {unit.chapters.length} Chapters
                    </div>
                  </div>

                  <div className="p-1.5 rounded-lg bg-white/5 text-slate-400 hover:text-white transition">
                    {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </div>
              </div>

              {/* Collapsible Unit Body */}
              {isExpanded && (
                <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-800/80 space-y-5 bg-black/20">
                  {/* Action Shortcuts Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-950/60 border border-white/5">
                    <div className="text-xs font-medium text-slate-300 flex items-center gap-2">
                      <Sparkles size={13} className="text-indigo-400" />
                      <span>Ready to study this unit? Jump directly to:</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {onSelectTopicSpectrum && (
                        <button
                          type="button"
                          onClick={() => onSelectTopicSpectrum(unit.unitNumber, unit.chapters[0]?.chapterTitle)}
                          className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-sm cursor-pointer"
                        >
                          <Sparkles size={13} className="text-amber-300" />
                          <span>10-Pill Spectrum</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onSelectUnitNotes(unit.unitNumber)}
                        className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-sm cursor-pointer"
                      >
                        <BookOpen size={13} />
                        <span>Read Unit {unit.unitNumber} Notes</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectUnitVideos(unit.unitNumber)}
                        className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-sm cursor-pointer"
                      >
                        <Video size={13} />
                        <span>Watch Unit Videos</span>
                      </button>

                      <button
                        type="button"
                        onClick={onSelectUnitQA}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <HelpCircle size={13} />
                        <span>Practice Q&A</span>
                      </button>

                      {driveUrl && (
                        <a
                          href={driveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center gap-1.5 transition"
                        >
                          <ExternalLink size={12} />
                          <span>Drive Notes</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Chapters & Subtopics Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {unit.chapters.map((chapter, cIdx) => (
                      <div
                        key={cIdx}
                        className="rounded-xl p-4 bg-slate-900/90 border border-slate-800 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
                          <button
                            type="button"
                            onClick={() => onSelectTopicSpectrum && onSelectTopicSpectrum(unit.unitNumber, chapter.chapterTitle)}
                            className="text-xs font-bold uppercase tracking-wider text-slate-200 hover:text-indigo-400 flex items-center gap-2 text-left cursor-pointer transition"
                            title="Open 10-Pill Learning Spectrum for this topic"
                          >
                            <span className="w-2 h-2 rounded-full bg-indigo-500" />
                            <span>{chapter.chapterTitle}</span>
                            <Sparkles size={11} className="text-amber-400 opacity-80" />
                          </button>

                          {chapter.isHighYield && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1 shrink-0">
                              <Star size={10} className="fill-amber-400 text-amber-400" />
                              Exam High-Yield
                            </span>
                          )}
                        </div>

                        {/* Subtopics Checklist */}
                        <div className="space-y-1.5">
                          {chapter.subtopics.map((subtopic, sIdx) => {
                            const subtopicKey = `${unit.unitNumber}-${subtopic}`;
                            const isDone = completedSubtopics.has(subtopicKey);

                            return (
                              <div
                                key={sIdx}
                                onClick={() => toggleSubtopic(subtopicKey)}
                                className={`flex items-start gap-2.5 p-2 rounded-lg text-xs cursor-pointer transition select-none ${
                                  isDone
                                    ? 'bg-emerald-950/40 text-emerald-300 line-through opacity-85'
                                    : 'hover:bg-white/5 text-slate-300'
                                }`}
                              >
                                <button
                                  type="button"
                                  className={`mt-0.5 shrink-0 rounded transition ${
                                    isDone ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'
                                  }`}
                                >
                                  {isDone ? (
                                    <CheckCircle2 size={15} className="text-emerald-400" />
                                  ) : (
                                    <Circle size={15} />
                                  )}
                                </button>
                                <span className="leading-snug">{subtopic}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
