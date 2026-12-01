import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/api';
import AppShell from '../components/Layout/AppShell';
import { ResumeSummary, RESUME_TEMPLATES } from '../types/resume';
import { TemplatePickerModal } from '../components/Resume/TemplatePickerModal';
import {
  FileText,
  Plus,
  Sparkles,
  ShieldCheck,
  Layout,
  Copy,
  Trash2,
  Edit3,
  Calendar,
  ExternalLink,
  Download,
  AlertTriangle,
  ArrowRight,
  Target,
  FileCheck2,
} from 'lucide-react';

export default function ResumeDashboard() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [selectedTemplateId, setSelectedTemplateId] = useState('modern-minimal');
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [resumeToDelete, setResumeToDelete] = useState<ResumeSummary | null>(null);

  // Fetch saved resumes
  const { data: resumes = [], isLoading } = useQuery<ResumeSummary[]>({
    queryKey: ['resumes'],
    queryFn: () => api.get('/resumes/').then((r) => r.data),
    staleTime: 30_000,
  });

  // Duplicate mutation
  const duplicateMutation = useMutation({
    mutationFn: (id: string) => api.post(`/resumes/${id}/duplicate`).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/resumes/${id}`).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
      setResumeToDelete(null);
    },
  });

  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Modern Command Center Hero Greeting */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 text-white p-8 sm:p-10 shadow-xl border border-indigo-900/40">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 right-20 w-64 h-64 bg-purple-500/15 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-indigo-300 rounded-full text-xs font-semibold border border-white/10 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>INTELLIGENT ATS RESUME PLATFORM</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Smart AI Resume Builder
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Build ATS-friendly, role-tailored resumes backed by verified skills, action verbs, and quantifiable metrics. Guaranteed to pass modern Applicant Tracking Systems.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/resumes/new"
                className="btn-primary text-sm px-5 py-3 rounded-xl shadow-lg shadow-indigo-600/30 font-bold flex items-center gap-2"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>Create New Resume</span>
              </Link>
              <button
                onClick={() => setIsTemplateModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-sm border border-white/15 transition-all"
              >
                <Layout className="w-4 h-4 text-indigo-300" />
                <span>Browse 7 Templates</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: New Resume */}
          <div
            onClick={() => navigate('/resumes/new')}
            className="card p-5 group hover:border-indigo-300 cursor-pointer transition-all duration-300 space-y-2"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Plus className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
              Create New Resume
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Step-by-step guided builder with prefill from your student roadmap & academic profile.
            </p>
          </div>

          {/* Card 2: 7 Professional Templates */}
          <div
            onClick={() => setIsTemplateModalOpen(true)}
            className="card p-5 group hover:border-purple-300 cursor-pointer transition-all duration-300 space-y-2"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Layout className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
              7 Professional Templates
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Modern Minimal, Developer, Data Analyst, Fresher, Internship, and Simple One-Page.
            </p>
          </div>

          {/* Card 3: ATS Compatibility Engine */}
          <div className="card p-5 group hover:border-emerald-300 transition-all duration-300 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">
              ATS Compatibility Scanner
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Keyword density scoring, quantifiable metrics detection, and readability checks.
            </p>
          </div>

          {/* Card 4: AI Job Tailoring */}
          <div className="card p-5 group hover:border-amber-300 transition-all duration-300 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5 text-amber-500" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">
              AI Job-Specific Tailoring
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Paste job descriptions to extract required keywords and detect true skill gaps.
            </p>
          </div>
        </div>

        {/* Saved Resumes Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">My Saved Resumes</h2>
              <p className="text-xs text-slate-500">
                Manage, edit, duplicate, and download your customized resumes.
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-500">
              {resumes.length} saved resume{resumes.length !== 1 ? 's' : ''}
            </span>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-3xl border border-slate-200 p-6 h-56 animate-pulse space-y-4">
                  <div className="h-5 bg-slate-100 rounded w-2/3" />
                  <div className="h-4 bg-slate-100 rounded w-1/2" />
                  <div className="h-20 bg-slate-100 rounded" />
                </div>
              ))}
            </div>
          ) : resumes.length === 0 ? (
            /* Empty State */
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 shadow-xs p-8 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
                <FileText className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No resumes created yet</h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                Create your first professional, ATS-optimized resume. Our AI assistant will guide you through each section with prefilled data from your student profile.
              </p>
              <div className="flex justify-center gap-3 pt-2">
                <Link to="/resumes/new" className="btn-primary text-xs py-2.5 px-5 shadow-xs">
                  Create First Resume
                </Link>
              </div>
            </div>
          ) : (
            /* Resumes Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(Array.isArray(resumes) ? resumes : []).map((resume) => {
                const tmpl = (RESUME_TEMPLATES && RESUME_TEMPLATES.find((t) => t.id === resume?.template_id)) || RESUME_TEMPLATES?.[0] || { name: 'Standard', id: 'standard' };
                const score = resume?.ats_score;
                const scoreColor =
                  score && score >= 80
                    ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                    : score && score >= 60
                    ? 'text-amber-700 bg-amber-50 border-amber-200'
                    : 'text-indigo-700 bg-indigo-50 border-indigo-200';

                return (
                  <div
                    key={resume.id}
                    className="bg-white rounded-3xl border border-slate-200 hover:border-indigo-400 hover:shadow-xl transition-all duration-300 p-6 flex flex-col justify-between group relative"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                          {tmpl.name}
                        </span>

                        {score ? (
                          <div className={`text-xs font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 ${scoreColor}`}>
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>ATS: {score}/100</span>
                          </div>
                        ) : (
                          <div className="text-[10px] font-medium text-slate-400">
                            Unscanned
                          </div>
                        )}
                      </div>

                      {/* Title & Role */}
                      <h3 className="text-lg font-black text-slate-900 group-hover:text-indigo-600 transition-colors mb-1 truncate">
                        {resume.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 mb-3 flex items-center gap-1">
                        <Target className="w-3 h-3 text-indigo-500" />
                        <span>{resume.target_role}</span>
                      </p>

                      {/* Mockup strip */}
                      <div className="w-full h-20 bg-slate-50 rounded-xl mb-4 p-2.5 flex flex-col gap-1 border border-slate-100 overflow-hidden">
                        <div className="h-2 w-1/2 bg-slate-300 rounded" />
                        <div className="h-1.5 w-full bg-slate-200 rounded" />
                        <div className="h-1.5 w-4/5 bg-slate-200 rounded" />
                        <div className="h-1.5 w-3/4 bg-slate-200 rounded" />
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{resume?.updated_at ? new Date(resume.updated_at).toLocaleDateString() : 'Recently'}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => duplicateMutation.mutate(resume.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                          title="Duplicate resume"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setResumeToDelete(resume)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete resume"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <Link
                          to={`/resumes/${resume.id}`}
                          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all shadow-xs flex items-center gap-1"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>Edit</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Delete Confirmation Modal */}
        {resumeToDelete && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl border border-slate-200 max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center gap-3 text-rose-600">
                <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Delete Resume</h3>
                  <p className="text-xs text-slate-500">This action cannot be undone.</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Are you sure you want to permanently delete{' '}
                <strong className="text-slate-900">"{resumeToDelete.title}"</strong>?
              </p>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setResumeToDelete(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => deleteMutation.mutate(resumeToDelete.id)}
                  disabled={deleteMutation.isPending}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
                >
                  {deleteMutation.isPending ? 'Deleting...' : 'Yes, Delete Resume'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Template Picker Modal */}
        <TemplatePickerModal
          isOpen={isTemplateModalOpen}
          onClose={() => setIsTemplateModalOpen(false)}
          selectedTemplateId={selectedTemplateId}
          onSelectTemplate={(newTmpl) => {
            setSelectedTemplateId(newTmpl);
            navigate(`/resumes/new?template=${newTmpl}`);
          }}
        />
      </div>
    </AppShell>
  );
}
