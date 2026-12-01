import React, { useState } from 'react';
import api from '../../../lib/api';
import { ExperienceItem } from '../../../types/resume';
import {
  Briefcase,
  Plus,
  Trash2,
  Sparkles,
  Calendar,
  Building2,
  RefreshCw,
} from 'lucide-react';

interface Step6ExperienceProps {
  experience: ExperienceItem[];
  targetRole: string;
  onChange: (updated: ExperienceItem[]) => void;
}

export const Step6Experience: React.FC<Step6ExperienceProps> = ({ experience, targetRole, onChange }) => {
  const [enhancingIndex, setEnhancingIndex] = useState<string | null>(null);

  const handleAdd = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      company: '',
      role: 'Software Engineering Intern',
      location: '',
      startDate: 'Jun 2025',
      endDate: 'Aug 2025',
      current: false,
      bullets: ['Collaborated with team to develop and test core RESTful API endpoints.'],
    };
    onChange([...experience, newItem]);
  };

  const handleUpdate = (id: string, field: keyof ExperienceItem, val: any) => {
    onChange(
      experience.map((item) => (item.id === id ? { ...item, [field]: val } : item))
    );
  };

  const handleRemove = (id: string) => {
    onChange(experience.filter((item) => item.id !== id));
  };

  const handleAddBullet = (expId: string) => {
    onChange(
      experience.map((exp) => {
        if (exp.id === expId) {
          return { ...exp, bullets: [...exp.bullets, ''] };
        }
        return exp;
      })
    );
  };

  const handleUpdateBullet = (expId: string, bIndex: number, text: string) => {
    onChange(
      experience.map((exp) => {
        if (exp.id === expId) {
          const nextBullets = [...exp.bullets];
          nextBullets[bIndex] = text;
          return { ...exp, bullets: nextBullets };
        }
        return exp;
      })
    );
  };

  const handleRemoveBullet = (expId: string, bIndex: number) => {
    onChange(
      experience.map((exp) => {
        if (exp.id === expId) {
          return { ...exp, bullets: exp.bullets.filter((_, i) => i !== bIndex) };
        }
        return exp;
      })
    );
  };

  const handleEnhanceBullet = async (expId: string, bIndex: number, currentText: string) => {
    if (!currentText.trim()) return;
    const key = `${expId}-${bIndex}`;
    setEnhancingIndex(key);
    try {
      const resp = await api.post('/resumes/ai/enhance-bullet', {
        bullet: currentText,
        targetRole,
      });
      handleUpdateBullet(expId, bIndex, resp.data.enhanced);
    } catch (err) {
      console.error('Enhance bullet failed', err);
    } finally {
      setEnhancingIndex(null);
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-slate-900">Internships & Professional Experience</h3>
          <p className="text-xs text-slate-500">
            Detail your summer internships, traineeships, freelance work, or co-ops. (Optional for freshers).
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl transition-all border border-indigo-200 self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Experience</span>
        </button>
      </div>

      {experience.length === 0 ? (
        <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-6">
          <Briefcase className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-xs font-bold text-slate-700 mb-1">No prior work experience listed</p>
          <p className="text-xs text-slate-400 mb-3">
            If you are a fresher with no corporate experience, you can skip this section or add collegiate club leadership.
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className="btn-primary text-xs py-1.5 px-3"
          >
            Add Experience / Internship
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {experience.map((exp, expIdx) => (
            <div
              key={exp.id}
              className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-4 relative"
            >
              {/* Header */}
              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                <span className="text-xs font-bold text-indigo-900">
                  Role #{expIdx + 1}: {exp.role} {exp.company && `at ${exp.company}`}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemove(exp.id)}
                  className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                  title="Remove experience"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Company / Organization *</label>
                  <input
                    type="text"
                    placeholder="e.g. Google, TechNova, Campus Lab"
                    value={exp.company}
                    onChange={(e) => handleUpdate(exp.id, 'company', e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Job Role / Title *</label>
                  <input
                    type="text"
                    placeholder="e.g. Software Engineering Intern"
                    value={exp.role}
                    onChange={(e) => handleUpdate(exp.id, 'role', e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Location</label>
                  <input
                    type="text"
                    placeholder="e.g. Bengaluru, India (Remote / Onsite)"
                    value={exp.location}
                    onChange={(e) => handleUpdate(exp.id, 'location', e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Duration (Start – End)</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Start (May 2025)"
                      value={exp.startDate}
                      onChange={(e) => handleUpdate(exp.id, 'startDate', e.target.value)}
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                    />
                    <input
                      type="text"
                      placeholder={exp.current ? 'Present' : 'End (Jul 2025)'}
                      disabled={exp.current}
                      value={exp.current ? 'Present' : exp.endDate}
                      onChange={(e) => handleUpdate(exp.id, 'endDate', e.target.value)}
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium disabled:bg-slate-100"
                    />
                  </div>
                  <label className="flex items-center gap-1.5 text-[11px] text-slate-600 mt-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={exp.current}
                      onChange={(e) => handleUpdate(exp.id, 'current', e.target.checked)}
                      className="rounded text-indigo-600 focus:ring-indigo-500"
                    />
                    <span>I currently work here</span>
                  </label>
                </div>
              </div>

              {/* Responsibilities & Bullets */}
              <div className="space-y-2 pt-2 border-t border-slate-200">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-800">
                    Key Achievements & Responsibilities
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAddBullet(exp.id)}
                    className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add Achievement</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {exp.bullets.map((b, bIdx) => {
                    const isEnhancing = enhancingIndex === `${exp.id}-${bIdx}`;
                    return (
                      <div key={bIdx} className="flex items-start gap-2">
                        <textarea
                          rows={2}
                          value={b}
                          onChange={(e) => handleUpdateBullet(exp.id, bIdx, e.target.value)}
                          placeholder="e.g. Collaborated with a team of 4 engineers to build and deploy 6 customer-facing microservices."
                          className="flex-1 text-xs p-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 leading-relaxed"
                        />
                        <div className="flex flex-col gap-1 shrink-0">
                          <button
                            type="button"
                            disabled={isEnhancing || !b.trim()}
                            onClick={() => handleEnhanceBullet(exp.id, bIdx, b)}
                            className="p-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl border border-indigo-200 transition-all flex items-center gap-1 text-[11px] font-bold"
                            title="Rewrite with strong action verb & metric"
                          >
                            {isEnhancing ? (
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <>
                                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                                <span className="hidden sm:inline">AI Enhance</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveBullet(exp.id, bIdx)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors self-center"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
