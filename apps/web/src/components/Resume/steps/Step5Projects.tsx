import React, { useState } from 'react';
import api from '../../../lib/api';
import { ProjectItem } from '../../../types/resume';
import {
  FolderGit2,
  Plus,
  Trash2,
  Sparkles,
  ExternalLink,
  Github,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';

interface Step5ProjectsProps {
  projects: ProjectItem[];
  targetRole: string;
  onChange: (updated: ProjectItem[]) => void;
}

export const Step5Projects: React.FC<Step5ProjectsProps> = ({ projects, targetRole, onChange }) => {
  const [enhancingIndex, setEnhancingIndex] = useState<string | null>(null);

  const handleAddProject = () => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: 'New Project',
      description: '',
      technologies: [],
      role: 'Full Stack Developer',
      liveUrl: '',
      githubUrl: '',
      bullets: ['Engineered a core service resulting in improved execution performance and reliability.'],
    };
    onChange([...projects, newProj]);
  };

  const handleUpdate = (id: string, field: keyof ProjectItem, val: any) => {
    onChange(
      projects.map((p) => (p.id === id ? { ...p, [field]: val } : p))
    );
  };

  const handleRemove = (id: string) => {
    onChange(projects.filter((p) => p.id !== id));
  };

  const handleAddBullet = (projId: string) => {
    onChange(
      projects.map((p) => {
        if (p.id === projId) {
          return {
            ...p,
            bullets: [...p.bullets, ''],
          };
        }
        return p;
      })
    );
  };

  const handleUpdateBullet = (projId: string, bIndex: number, text: string) => {
    onChange(
      projects.map((p) => {
        if (p.id === projId) {
          const nextBullets = [...p.bullets];
          nextBullets[bIndex] = text;
          return { ...p, bullets: nextBullets };
        }
        return p;
      })
    );
  };

  const handleRemoveBullet = (projId: string, bIndex: number) => {
    onChange(
      projects.map((p) => {
        if (p.id === projId) {
          return {
            ...p,
            bullets: p.bullets.filter((_, i) => i !== bIndex),
          };
        }
        return p;
      })
    );
  };

  const handleEnhanceBullet = async (projId: string, bIndex: number, currentText: string) => {
    if (!currentText.trim()) return;
    const key = `${projId}-${bIndex}`;
    setEnhancingIndex(key);
    try {
      const resp = await api.post('/resumes/ai/enhance-bullet', {
        bullet: currentText,
        targetRole,
      });
      handleUpdateBullet(projId, bIndex, resp.data.enhanced);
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
          <h3 className="text-base font-bold text-slate-900">Key Projects</h3>
          <p className="text-xs text-slate-500">
            Showcase your best hands-on software, academic, or open-source projects with technologies used and quantifiable results.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddProject}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl transition-all border border-indigo-200 self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Project</span>
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-6">
          <FolderGit2 className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-xs font-bold text-slate-700 mb-1">No projects added yet</p>
          <p className="text-xs text-slate-400 mb-3">Add at least 1 or 2 projects to demonstrate practical skills.</p>
          <button
            type="button"
            onClick={handleAddProject}
            className="btn-primary text-xs py-1.5 px-3"
          >
            Add Project
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {projects.map((proj, pIdx) => (
            <div
              key={proj.id}
              className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-4 relative"
            >
              {/* Project Header */}
              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                <span className="text-xs font-bold text-indigo-900">
                  Project #{pIdx + 1}: {proj.title || 'Untitled'}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemove(proj.id)}
                  className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                  title="Remove project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Main Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {/* Title */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Project Title *</label>
                  <input
                    type="text"
                    placeholder="e.g. Smart Career Guidance Platform"
                    value={proj.title}
                    onChange={(e) => handleUpdate(proj.id, 'title', e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                {/* Role */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Your Role</label>
                  <input
                    type="text"
                    placeholder="e.g. Lead Full Stack Developer / Contributor"
                    value={proj.role}
                    onChange={(e) => handleUpdate(proj.id, 'role', e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                {/* Technologies */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="font-semibold text-slate-700">
                    Technologies Used (comma separated)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. React 18, TypeScript, FastAPI, PostgreSQL, Docker"
                    value={proj.technologies.join(', ')}
                    onChange={(e) =>
                      handleUpdate(
                        proj.id,
                        'technologies',
                        e.target.value.split(',').map((t) => t.trim()).filter(Boolean)
                      )
                    }
                    className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                {/* Links */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">GitHub Repository Link</label>
                  <input
                    type="text"
                    placeholder="e.g. github.com/username/project"
                    value={proj.githubUrl}
                    onChange={(e) => handleUpdate(proj.id, 'githubUrl', e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Live Demo URL</label>
                  <input
                    type="text"
                    placeholder="e.g. https://myproject.dev"
                    value={proj.liveUrl}
                    onChange={(e) => handleUpdate(proj.id, 'liveUrl', e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>
              </div>

              {/* Bullet Points with AI Enhancement */}
              <div className="space-y-2 pt-2 border-t border-slate-200">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-800">
                    Bullet Points (Action Verb + What You Built + Impact)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAddBullet(proj.id)}
                    className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add Bullet</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {proj.bullets.map((bullet, bIdx) => {
                    const isEnhancing = enhancingIndex === `${proj.id}-${bIdx}`;
                    return (
                      <div key={bIdx} className="flex items-start gap-2">
                        <textarea
                          rows={2}
                          value={bullet}
                          onChange={(e) => handleUpdateBullet(proj.id, bIdx, e.target.value)}
                          placeholder="e.g. Architected responsive frontend with React 18 and TanStack Query, cutting client render latency by 35%."
                          className="flex-1 text-xs p-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 leading-relaxed"
                        />
                        <div className="flex flex-col gap-1 shrink-0">
                          <button
                            type="button"
                            disabled={isEnhancing || !bullet.trim()}
                            onClick={() => handleEnhanceBullet(proj.id, bIdx, bullet)}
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
                            onClick={() => handleRemoveBullet(proj.id, bIdx)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors self-center"
                            title="Remove bullet"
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
