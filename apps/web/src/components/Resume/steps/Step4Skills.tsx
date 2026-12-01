import React, { useState, useEffect } from 'react';
import api from '../../../lib/api';
import { SkillCategory } from '../../../types/resume';
import { Wrench, Plus, X, Sparkles, Check, Lightbulb } from 'lucide-react';

interface Step4SkillsProps {
  skills: SkillCategory;
  targetRole: string;
  onChange: (updated: SkillCategory) => void;
}

export const Step4Skills: React.FC<Step4SkillsProps> = ({ skills, targetRole, onChange }) => {
  const [inputs, setInputs] = useState<Record<keyof SkillCategory, string>>({
    languages: '',
    frameworks: '',
    databases: '',
    tools: '',
    softSkills: '',
  });

  const [aiSuggestions, setAiSuggestions] = useState<any>(null);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  const fetchSuggestions = async () => {
    setLoadingSuggestions(true);
    try {
      const allCurrent = [
        ...skills.languages,
        ...skills.frameworks,
        ...skills.databases,
        ...skills.tools,
        ...skills.softSkills,
      ];
      const resp = await api.post('/resumes/ai/suggest-skills', {
        targetRole,
        currentSkills: allCurrent,
      });
      setAiSuggestions(resp.data);
    } catch (err) {
      console.error('Failed to fetch skill suggestions', err);
    } finally {
      setLoadingSuggestions(false);
    }
  };

  useEffect(() => {
    fetchSuggestions();
  }, [targetRole]);

  const handleAddSkill = (category: keyof SkillCategory, skillName: string) => {
    const trimmed = skillName.trim();
    if (!trimmed) return;
    if (skills[category].some((s) => s.toLowerCase() === trimmed.toLowerCase())) return;

    onChange({
      ...skills,
      [category]: [...skills[category], trimmed],
    });
    setInputs((prev) => ({ ...prev, [category]: '' }));
  };

  const handleKeyDown = (
    category: keyof SkillCategory,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddSkill(category, inputs[category]);
    }
  };

  const handleRemoveSkill = (category: keyof SkillCategory, skillToRemove: string) => {
    onChange({
      ...skills,
      [category]: skills[category].filter((s) => s !== skillToRemove),
    });
  };

  const renderCategoryField = (
    category: keyof SkillCategory,
    label: string,
    placeholder: string,
    recommendedList: string[] = []
  ) => {
    return (
      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
        <div className="flex justify-between items-center text-xs">
          <label className="font-bold text-slate-800">{label}</label>
          <span className="text-[11px] text-slate-400">
            {skills[category].length} added · Type and press Enter
          </span>
        </div>

        {/* Existing skill tags */}
        <div className="flex flex-wrap gap-1.5 min-h-[32px] p-2 bg-white rounded-xl border border-slate-200">
          {skills[category].map((s) => (
            <span
              key={s}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-lg border border-indigo-100 shadow-2xs"
            >
              <span>{s}</span>
              <button
                type="button"
                onClick={() => handleRemoveSkill(category, s)}
                className="hover:text-rose-600 transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          <input
            type="text"
            placeholder={skills[category].length === 0 ? placeholder : 'Add more...'}
            value={inputs[category]}
            onChange={(e) => setInputs((prev) => ({ ...prev, [category]: e.target.value }))}
            onKeyDown={(e) => handleKeyDown(category, e)}
            className="flex-1 min-w-[120px] text-xs p-1 focus:outline-none bg-transparent"
          />
        </div>

        {/* Recommended suggestions */}
        {recommendedList.length > 0 && (
          <div className="pt-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Click to add recommended:
            </span>
            <div className="flex flex-wrap gap-1">
              {recommendedList.slice(0, 6).map((rec) => (
                <button
                  key={rec}
                  type="button"
                  onClick={() => handleAddSkill(category, rec)}
                  className="px-2 py-0.5 bg-slate-200/60 hover:bg-indigo-100 hover:text-indigo-800 text-slate-600 rounded text-[11px] font-medium transition-colors flex items-center gap-1"
                >
                  <Plus className="w-2.5 h-2.5 text-indigo-500" />
                  <span>{rec}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-slate-900">Technical & Professional Skills</h3>
          <p className="text-xs text-slate-500">
            Categorize your skills clearly so ATS scanners and hiring managers can match your tech stack.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchSuggestions}
          disabled={loadingSuggestions}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl transition-all border border-indigo-200 self-start sm:self-auto"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>{loadingSuggestions ? 'Refreshing Skills...' : 'Refresh AI Skills'}</span>
        </button>
      </div>

      {/* High priority missing banner */}
      {aiSuggestions?.highPriorityMissing?.length > 0 && (
        <div className="p-3.5 bg-indigo-50/70 border border-indigo-200 rounded-2xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
            <span className="text-xs font-bold text-indigo-900">
              In-demand for {targetRole}:
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {aiSuggestions.highPriorityMissing.map((kw: string) => (
              <button
                key={kw}
                type="button"
                onClick={() => {
                  // Put in languages or tools
                  handleAddSkill('languages', kw);
                }}
                className="px-2 py-0.5 bg-white text-indigo-700 hover:bg-indigo-600 hover:text-white rounded-md text-[11px] font-bold border border-indigo-200 shadow-2xs transition-all"
              >
                + {kw}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Categorized Fields */}
      <div className="space-y-4">
        {renderCategoryField(
          'languages',
          'Programming Languages',
          'e.g. Python, JavaScript, TypeScript, C++, SQL',
          aiSuggestions?.recommendedLanguages
        )}
        {renderCategoryField(
          'frameworks',
          'Frameworks & Libraries',
          'e.g. React, Node.js, FastAPI, Next.js, Django, Tailwind CSS',
          aiSuggestions?.recommendedFrameworks
        )}
        {renderCategoryField(
          'databases',
          'Databases & Cloud Infrastructure',
          'e.g. PostgreSQL, MongoDB, Redis, AWS, SQLite, Docker',
          aiSuggestions?.recommendedDatabases
        )}
        {renderCategoryField(
          'tools',
          'Developer Tools & Workflow',
          'e.g. Git, GitHub, Linux/Bash, Postman, VS Code, CI/CD',
          aiSuggestions?.recommendedTools
        )}
        {renderCategoryField(
          'softSkills',
          'Core Soft Skills & Methodology',
          'e.g. Problem Solving, Agile/Scrum, Team Collaboration, Technical Writing',
          aiSuggestions?.recommendedSoftSkills
        )}
      </div>
    </div>
  );
};
