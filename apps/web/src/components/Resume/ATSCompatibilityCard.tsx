import React, { useState } from 'react';
import { ATSAnalysis } from '../../types/resume';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Sparkles,
  TrendingUp,
  FileCheck,
  Plus,
  HelpCircle,
  ExternalLink,
} from 'lucide-react';

interface ATSCompatibilityCardProps {
  analysis?: ATSAnalysis | null;
  isLoading?: boolean;
  onAddSkill?: (skill: string) => void;
  onOpenJDTailor?: () => void;
}

export const ATSCompatibilityCard: React.FC<ATSCompatibilityCardProps> = ({
  analysis,
  isLoading,
  onAddSkill,
  onOpenJDTailor,
}) => {
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm animate-pulse space-y-4">
        <div className="h-6 bg-slate-100 rounded w-1/3"></div>
        <div className="h-20 bg-slate-100 rounded-xl"></div>
        <div className="h-4 bg-slate-100 rounded w-2/3"></div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm text-center">
        <ShieldCheck className="w-10 h-10 text-indigo-500 mx-auto mb-2 opacity-60" />
        <h3 className="text-sm font-bold text-slate-800 mb-1">ATS Scanner Ready</h3>
        <p className="text-xs text-slate-500 mb-4 max-w-sm mx-auto">
          Calculate your real-time Applicant Tracking System compatibility score based on keyword density, metrics, and completeness.
        </p>
      </div>
    );
  }

  const score = analysis.overall_score;
  const scoreColor =
    score >= 80 ? 'text-emerald-600' : score >= 60 ? 'text-amber-600' : 'text-rose-600';
  const scoreBg =
    score >= 80 ? 'bg-emerald-50 border-emerald-200' : score >= 60 ? 'bg-amber-50 border-amber-200' : 'bg-rose-50 border-rose-200';
  const scoreBadge =
    score >= 80 ? 'Strong ATS Match' : score >= 60 ? 'Moderate ATS Match' : 'Needs Optimization';

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6">
      {/* Header & Main Score Gauge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <h3 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
              ATS Compatibility Score
            </h3>
            <button
              onClick={() => setShowDisclaimer(!showDisclaimer)}
              className="text-slate-400 hover:text-slate-600 transition-colors"
              title="About this score"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-500">
            Targeting: <strong className="text-slate-700">{analysis.target_role}</strong>
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className={`px-4 py-2.5 rounded-2xl border ${scoreBg} flex items-center gap-3`}>
            <div className={`text-3xl font-black ${scoreColor}`}>
              {score}
              <span className="text-xs font-semibold text-slate-400">/100</span>
            </div>
            <div>
              <div className={`text-xs font-bold ${scoreColor}`}>{scoreBadge}</div>
              <div className="text-[10px] text-slate-500 font-medium">Industry Standard Benchmark</div>
            </div>
          </div>

          {onOpenJDTailor && (
            <button
              onClick={onOpenJDTailor}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl transition-all border border-indigo-200"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Tailor to Job Description</span>
            </button>
          )}
        </div>
      </div>

      {showDisclaimer && (
        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600 leading-relaxed">
          <strong>Transparency Notice:</strong> {analysis.disclaimer}
        </div>
      )}

      {/* 4 Category Breakdown Progress Bars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {analysis.category_breakdown.map((cat, i) => {
          const pct = Math.round((cat.score / cat.max_score) * 100);
          return (
            <div key={i} className="p-3 bg-slate-50/70 rounded-xl border border-slate-100 space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-800">{cat.category}</span>
                <span className="font-extrabold text-slate-700 text-[11px]">
                  {cat.score} / {cat.max_score}
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    pct >= 80 ? 'bg-emerald-500' : pct >= 60 ? 'bg-amber-500' : 'bg-rose-500'
                  }`}
                  style={{ width: `${Math.max(pct, 5)}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500 leading-snug">{cat.feedback}</p>
            </div>
          );
        })}
      </div>

      {/* Keywords Match & Missing Keywords */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        {/* Matched Keywords */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Matched Role Keywords ({analysis.matched_keywords.length})</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {analysis.matched_keywords.length > 0 ? (
              analysis.matched_keywords.map((kw, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md text-[11px] font-medium"
                >
                  ✓ {kw}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">No direct keyword matches yet.</span>
            )}
          </div>
        </div>

        {/* Missing Keywords */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
            <span>Recommended Missing Keywords ({analysis.missing_keywords.length})</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {analysis.missing_keywords.length > 0 ? (
              analysis.missing_keywords.map((kw, idx) => (
                <button
                  key={idx}
                  onClick={() => onAddSkill && onAddSkill(kw)}
                  className="group px-2 py-0.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-md text-[11px] font-medium transition-colors flex items-center gap-1"
                  title={`Click to add ${kw} to your skills`}
                >
                  <span>{kw}</span>
                  <Plus className="w-3 h-3 text-rose-500 group-hover:scale-125 transition-transform" />
                </button>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">Great job! All core keywords are present.</span>
            )}
          </div>
        </div>
      </div>

      {/* Actionable Suggestions */}
      {analysis.actionable_suggestions.length > 0 && (
        <div className="pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 mb-2">
            <Lightbulb className="w-4 h-4 text-amber-500" />
            <span>AI Actionable Optimization Recommendations</span>
          </div>
          <ul className="space-y-1.5 text-xs text-slate-600">
            {analysis.actionable_suggestions.map((sug, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-amber-50/50 p-2 rounded-lg border border-amber-100/60">
                <span className="text-amber-500 font-bold text-xs mt-0.5">💡</span>
                <span className="leading-snug">{sug}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
