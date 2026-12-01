import React from 'react';
import {
  BookOpen,
  Target,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Briefcase,
  Globe2,
  Clock,
  Layers,
  GraduationCap,
  ArrowRight,
  Lightbulb,
  Building2,
  AlertCircle
} from 'lucide-react';
import { SubjectCurriculumData } from '../../data/studyHubSubjectMetadata';

interface StudyHubSubjectIntroProps {
  metadata: SubjectCurriculumData;
  onExploreIndex: () => void;
  onStartLearning: () => void;
  onWatchVideos: () => void;
}

export const StudyHubSubjectIntro: React.FC<StudyHubSubjectIntroProps> = ({
  metadata,
  onExploreIndex,
  onStartLearning,
  onWatchVideos
}) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* ── TOP HERO BANNER: ABOUT THE SUBJECT ── */}
      <div className="rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white p-6 sm:p-10 border border-indigo-900/50 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-4xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 flex items-center gap-1.5">
              <Sparkles size={13} />
              Subject Introductory Guide
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-white/10 text-slate-300">
              {metadata.code}
            </span>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
              metadata.difficultyLevel === 'Advanced'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                : metadata.difficultyLevel === 'Intermediate'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
            }`}>
              {metadata.difficultyLevel} Level
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/10 text-slate-300 flex items-center gap-1">
              <Clock size={12} /> ~{metadata.recommendedStudyHours} Study Hours
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            About {metadata.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
            {metadata.about}
          </p>

          {/* Quick Jump Buttons */}
          <div className="pt-4 flex flex-wrap items-center gap-3">
            <button
              onClick={onStartLearning}
              className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-950/40 transition hover:scale-102 flex items-center gap-2 cursor-pointer"
            >
              <span>Start Unit 1 Notes</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={onExploreIndex}
              className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs sm:text-sm transition flex items-center gap-2 cursor-pointer"
            >
              <Layers size={16} />
              <span>View Full Syllabus Index</span>
            </button>

            <button
              onClick={onWatchVideos}
              className="px-4 py-3 rounded-2xl bg-red-600/80 hover:bg-red-600 text-white font-bold text-xs sm:text-sm transition flex items-center gap-2 cursor-pointer"
            >
              <span>Watch Video Classes 🎬</span>
            </button>
          </div>
        </div>

        {/* Ambient background decoration */}
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />
      </div>

      {/* ── 2. INTRODUCTION & IMPORTANCE ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Course Overview */}
        <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <BookOpen size={20} />
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              Introduction & Scope
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {metadata.introduction}
          </p>
        </div>

        {/* Why Learn This Subject */}
        <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <Target size={20} />
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              Why is this Subject Important?
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {metadata.importance}
          </p>
        </div>
      </div>

      {/* ── 3. LEARNING OBJECTIVES & PREREQUISITES ── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Objectives (7 cols) */}
        <div className="md:col-span-7 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 size={20} className="text-indigo-600" />
            Learning Objectives & Course Outcomes
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            By completing this subject, students will gain comprehensive proficiency in:
          </p>

          <div className="space-y-2.5 pt-1">
            {metadata.learningObjectives.map((obj, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-750 border border-slate-100 dark:border-slate-700">
                <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {obj}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Prerequisites & Quick Study Plan (5 cols) */}
        <div className="md:col-span-5 space-y-6">
          {/* Prerequisites */}
          <div className="p-6 rounded-3xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300 flex items-center gap-2">
              <ShieldCheck size={18} className="text-amber-600" />
              Recommended Prerequisites
            </h4>
            <p className="text-xs text-amber-800/80 dark:text-amber-300/80">
              Basic knowledge helpful before starting:
            </p>
            <ul className="space-y-2 pt-1">
              {metadata.prerequisites.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-amber-950 dark:text-amber-200">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Study Tips */}
          <div className="p-6 rounded-3xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/50 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-indigo-900 dark:text-indigo-300 flex items-center gap-2">
              <Lightbulb size={18} className="text-indigo-600" />
              Beginner Study Tips
            </h4>
            <ul className="space-y-2">
              {metadata.studyTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-indigo-950 dark:text-indigo-200">
                  <span className="text-indigo-600 font-bold">💡</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── 4. REAL-WORLD APPLICATIONS ── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-5">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <Globe2 size={20} />
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
              Real-World Industry Applications
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Where and how engineers use {metadata.title} in production systems today.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {metadata.realWorldApplications.map((app, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-750 border border-slate-200/80 dark:border-slate-700 space-y-2 hover:border-indigo-400 transition"
            >
              {app.industry && (
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded-md">
                  {app.industry}
                </span>
              )}
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                {app.title}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {app.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── 5. CAREER OPPORTUNITIES ── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-5">
        <div>
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <Briefcase size={20} />
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
              Career Roles & Opportunities
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            High-demand job roles requiring strong foundations in {metadata.title}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {metadata.careerOpportunities.map((career, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-750 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {career.role}
                </h4>
                {career.averageSalary && (
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/60 px-2.5 py-1 rounded-xl">
                    {career.averageSalary}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {career.description}
              </p>
              <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                <Building2 size={13} className="text-slate-400" />
                <span className="font-semibold text-slate-700 dark:text-slate-300">Top Employers:</span>
                <span>{career.topCompanies.join(', ')}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
