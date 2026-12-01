import React, { useState } from 'react';
import api from '../../../lib/api';
import { Sparkles, RefreshCw, CheckCircle2, Lightbulb } from 'lucide-react';

interface Step2SummaryProps {
  summary: string;
  targetRole: string;
  skills: string[];
  educationText?: string;
  onChange: (updated: string) => void;
}

export const Step2Summary: React.FC<Step2SummaryProps> = ({
  summary,
  targetRole,
  skills,
  educationText,
  onChange,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const resp = await api.post('/resumes/ai/generate-summary', {
        targetRole,
        educationText: educationText || '',
        skills: skills.slice(0, 6),
        experienceYears: 'Fresher',
        careerGoal: `Securing a high-impact role as a ${targetRole}`,
      });
      const generated = resp.data.summary;
      onChange(generated);
      if (resp.data.alternative) {
        setAiSuggestions([resp.data.alternative]);
      }
    } catch (err) {
      console.error('Failed to generate summary', err);
      // Local fallback
      const fallback = `Enthusiastic and detail-oriented ${targetRole} with a strong academic foundation in Computer Science. Proficient in ${skills.slice(0, 4).join(', ') || 'modern technologies'}, with hands-on experience building practical software solutions and solving algorithmic challenges. Committed to writing clean code and collaborating in high-velocity engineering environments.`;
      onChange(fallback);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-slate-900">Professional Summary</h3>
          <p className="text-xs text-slate-500">
            A concise 2–4 sentence hook highlighting your technical background, core skills, and career objective.
          </p>
        </div>

        <button
          type="button"
          disabled={isGenerating}
          onClick={handleGenerate}
          className="btn-primary text-xs py-2 px-3.5 shadow-sm shadow-indigo-600/20 flex items-center gap-1.5 self-start sm:self-auto"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Generating AI Summary...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>AI Generate Summary</span>
            </>
          )}
        </button>
      </div>

      {/* Textarea */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center text-xs">
          <label className="font-bold text-slate-700">Summary Text</label>
          <span className={`text-[11px] font-mono ${summary.length < 50 ? 'text-amber-600' : 'text-slate-400'}`}>
            {summary.length} characters (Recommended: 150 – 350)
          </span>
        </div>
        <textarea
          rows={5}
          value={summary}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g. Driven and detail-oriented Software Engineer with a solid background in Computer Science. Skilled in Python, React, and RESTful APIs, with hands-on experience developing practical web applications..."
          className="w-full text-xs p-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-slate-800 leading-relaxed"
        />
      </div>

      {/* Alternative suggestion if returned */}
      {aiSuggestions.length > 0 && (
        <div className="p-4 bg-indigo-50/60 rounded-2xl border border-indigo-100 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              <span>Alternative AI Suggestion:</span>
            </span>
            <button
              onClick={() => onChange(aiSuggestions[0])}
              className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800"
            >
              Use this version →
            </button>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed italic bg-white p-3 rounded-xl border border-indigo-100">
            "{aiSuggestions[0]}"
          </p>
        </div>
      )}

      {/* Pro tips */}
      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
        <div className="font-bold text-slate-800 flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>ATS Summary Pro-Tips:</span>
        </div>
        <ul className="list-disc list-inside space-y-0.5 pl-1 text-[11px] text-slate-500">
          <li>Include your exact target role (e.g. <strong>{targetRole}</strong>) in the first sentence.</li>
          <li>Mention 3-4 top technologies you are proficient with.</li>
          <li>Never fabricate unearned degrees, certifications, or false employment claims.</li>
        </ul>
      </div>
    </div>
  );
};
