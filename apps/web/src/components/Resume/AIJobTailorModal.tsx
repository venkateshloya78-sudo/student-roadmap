import React, { useState } from 'react';
import api from '../../lib/api';
import { ResumeData } from '../../types/resume';
import {
  X,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  FileText,
  ArrowRight,
  Copy,
  Check,
  Target,
} from 'lucide-react';

interface AIJobTailorModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeData: ResumeData;
  onApplySummary: (newSummary: string) => void;
  onAddSkill: (skill: string) => void;
}

export const AIJobTailorModal: React.FC<AIJobTailorModalProps> = ({
  isOpen,
  onClose,
  resumeData,
  onApplySummary,
  onAddSkill,
}) => {
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  if (!isOpen) return null;

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) return;
    setIsAnalyzing(true);
    try {
      // Gather all current skills
      const allCurrentSkills = [
        ...resumeData.skills.languages,
        ...resumeData.skills.frameworks,
        ...resumeData.skills.databases,
        ...resumeData.skills.tools,
        ...resumeData.skills.softSkills,
      ];

      const resp = await api.post('/resumes/ai/tailor-job', {
        jobDescription,
        targetRole: resumeData.targetRole,
        currentSkills: allCurrentSkills,
        projects: resumeData.projects,
        experience: resumeData.experience,
      });
      setResult(resp.data);
    } catch (err) {
      console.error('Job tailoring failed', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopySummary = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl border border-slate-200 max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 text-white flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center border border-indigo-400/30">
              <Sparkles className="w-5 h-5 text-indigo-300" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">AI Job-Specific Resume Customization</h3>
              <p className="text-xs text-indigo-200">
                Paste a target job description to analyze genuine tech matches and identify skill gaps
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1">
          {/* Input Section */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 flex justify-between items-center">
              <span>Paste Job Description (JD)</span>
              <span className="text-slate-400 font-normal text-[11px]">
                Target Role: <strong className="text-indigo-600">{resumeData.targetRole}</strong>
              </span>
            </label>
            <textarea
              rows={4}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the required skills, requirements, or qualifications from LinkedIn, Indeed, or career portals..."
              className="w-full text-xs p-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-slate-800"
            />
            <div className="flex justify-between items-center pt-1">
              <span className="text-[11px] text-slate-500">
                Ethical AI Guarantee: Grounded strictly in your verified background — never invents false claims.
              </span>
              <button
                disabled={isAnalyzing || !jobDescription.trim()}
                onClick={handleAnalyze}
                className="btn-primary text-xs py-2 px-4 shadow-sm"
              >
                {isAnalyzing ? (
                  <span>Analyzing Match...</span>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 mr-1" />
                    <span>Scan & Tailor</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Results Display */}
          {result && (
            <div className="space-y-4 pt-4 border-t border-slate-100 animate-fadeIn">
              {/* Score & Match Highlights */}
              <div className="p-4 bg-indigo-50/60 rounded-2xl border border-indigo-100 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-indigo-900 mb-0.5">Technology Alignment</div>
                  <p className="text-xs text-indigo-700">
                    Your existing background covers {result.matchedKeywords.length} core competencies requested by this employer.
                  </p>
                </div>
                <div className="text-2xl font-black text-indigo-600 px-3 py-1 bg-white rounded-xl shadow-xs border border-indigo-200">
                  {result.matchPercentage}%
                </div>
              </div>

              {/* Matched vs Missing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {/* Matched */}
                <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100">
                  <div className="font-bold text-emerald-800 mb-1.5 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified Matching Skills ({result.matchedKeywords.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {result.matchedKeywords.map((kw: string, i: number) => (
                      <span key={i} className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded text-[11px] font-medium">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Missing / Skill Gaps */}
                <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-100">
                  <div className="font-bold text-amber-800 mb-1.5 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                    <span>Target Skill Gaps ({result.missingCriticalKeywords.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {result.missingCriticalKeywords.map((kw: string, i: number) => (
                      <button
                        key={i}
                        onClick={() => onAddSkill(kw)}
                        className="px-2 py-0.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded text-[11px] font-medium transition-colors flex items-center gap-1"
                        title="Click to add if you know this skill"
                      >
                        <span>+ {kw}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tailored Professional Summary Suggestion */}
              {result.tailoredSummarySuggestion && (
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-800 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Suggested Tailored Summary for This Job</span>
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopySummary(result.tailoredSummarySuggestion)}
                        className="text-slate-500 hover:text-slate-700 text-[11px] font-medium flex items-center gap-1"
                      >
                        {copiedSummary ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedSummary ? 'Copied' : 'Copy'}</span>
                      </button>
                      <button
                        onClick={() => {
                          onApplySummary(result.tailoredSummarySuggestion);
                          onClose();
                        }}
                        className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] rounded-lg transition-all"
                      >
                        Apply to Resume
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed italic bg-white p-3 rounded-xl border border-slate-200">
                    "{result.tailoredSummarySuggestion}"
                  </p>
                </div>
              )}

              {/* Recommendations */}
              {result.recommendations && result.recommendations.length > 0 && (
                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="font-bold text-slate-800">Recruiter Insights:</div>
                  <ul className="list-disc list-inside space-y-1 pl-1">
                    {result.recommendations.map((rec: string, i: number) => (
                      <li key={i}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
