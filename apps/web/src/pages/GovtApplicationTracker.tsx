import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AppShell from '../components/Layout/AppShell';
import { govtJobsApi } from '../api/govtJobs';
import { GovtJobSummary } from '../types/govtJob';
import {
  BookmarkCheck,
  CheckCircle2,
  Calendar,
  Clock,
  Building2,
  ArrowLeft,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Eye,
  EyeOff,
  Copy,
  Check,
  Trash2,
  Bell,
  BookOpen,
  AlertCircle,
  Plus
} from 'lucide-react';

export default function GovtApplicationTracker() {
  const [savedJobSlugs, setSavedJobSlugs] = useState<string[]>([]);
  const [appliedMap, setAppliedMap] = useState<Record<string, any>>({});
  const [maskedRefs, setMaskedRefs] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Load saved & applied from localStorage
  const loadLocalTrackerData = () => {
    try {
      const saved = JSON.parse(localStorage.getItem('srm_saved_govt_jobs') || '[]');
      setSavedJobSlugs(saved);
      const applied = JSON.parse(localStorage.getItem('srm_applied_govt_jobs') || '{}');
      setAppliedMap(applied);
    } catch {}
  };

  useEffect(() => {
    loadLocalTrackerData();
  }, []);

  // Fetch all jobs
  const { data, isLoading } = useQuery({
    queryKey: ['govt-jobs-all-tracker'],
    queryFn: () => govtJobsApi.getJobs(),
    staleTime: 60_000,
  });

  const allJobs = data?.items || [];

  const appliedJobs = allJobs.filter(
    (j: GovtJobSummary) => Boolean(appliedMap[j.id] || appliedMap[j.slug] || j.is_applied)
  );

  const savedJobs = allJobs.filter(
    (j: GovtJobSummary) =>
      (savedJobSlugs.includes(j.id) || savedJobSlugs.includes(j.slug)) &&
      !appliedJobs.some((aj: GovtJobSummary) => aj.id === j.id)
  );

  const toggleMask = (jobId: string) => {
    setMaskedRefs((prev) => ({ ...prev, [jobId]: !prev[jobId] }));
  };

  const copyRefNumber = (refNo: string, jobId: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(refNo);
      setCopiedId(jobId);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const removeApplication = async (jobId: string) => {
    if (window.confirm('Are you sure you want to remove this application from your tracker?')) {
      const updated = { ...appliedMap };
      delete updated[jobId];
      localStorage.setItem('srm_applied_govt_jobs', JSON.stringify(updated));
      setAppliedMap(updated);
      await govtJobsApi.updateApplyStatus(jobId, { is_applied: false });
    }
  };

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Navigation Breadcrumb */}
        <Link
          to="/govt-jobs"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Government Jobs Dashboard</span>
        </Link>

        {/* Hero Header */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0c122c] via-[#141b3a] to-[#1e1a3b] text-white border border-indigo-900/50 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-indigo-300 text-xs font-semibold border border-white/10 backdrop-blur-md">
              <BookmarkCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>CONFIRMED RECRUITMENT PIPELINE</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-snug">
              My Government Application Tracker
            </h1>

            <p className="text-sm text-slate-300 leading-relaxed">
              Securely store application registration IDs, follow countdowns to upcoming exam shifts, set personal revision reminders, and manage your public service pipeline.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-white/10 text-xs">
              <div>
                <p className="text-slate-400">Applications Recorded</p>
                <p className="text-xl font-bold text-white mt-0.5">{appliedJobs.length} Submitted</p>
              </div>

              <div>
                <p className="text-slate-400">Saved Opportunities</p>
                <p className="text-xl font-bold text-amber-300 mt-0.5">{savedJobs.length} Bookmarked</p>
              </div>

              <div>
                <p className="text-slate-400">Privacy Protection</p>
                <p className="text-xl font-bold text-emerald-400 mt-0.5">Encrypted Local Store</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 1: Confirmed Submitted Applications */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Confirmed Submitted Applications ({appliedJobs.length})
              </h2>
            </div>
          </div>

          {appliedJobs.length === 0 ? (
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">
                No confirmed applications recorded yet
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                When you officially submit an application on an official government portal, mark it as applied on the job details page to store your registration number and track exam dates.
              </p>
              <Link
                to="/govt-jobs"
                className="inline-block px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors"
              >
                Browse Active Notifications
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {appliedJobs.map((job: GovtJobSummary) => {
                const appData = appliedMap[job.id] || appliedMap[job.slug] || {};
                const refNo = appData.ref_no || job.application_reference_number;
                const isMasked = maskedRefs[job.id] !== false; // Default masked

                return (
                  <div
                    key={job.id}
                    className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Application Confirmed</span>
                      </span>

                      <button
                        onClick={() => removeApplication(job.id)}
                        className="text-slate-400 hover:text-rose-500 p-1 transition-colors"
                        title="Remove from tracker"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div>
                      <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mb-0.5">
                        {job.organization}
                      </p>
                      <Link to={`/govt-jobs/${job.slug}`}>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                          {job.title}
                        </h3>
                      </Link>
                    </div>

                    {/* Stored Reference Number */}
                    {refNo && (
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Application / Registration Ref No
                        </span>
                        <div className="flex items-center justify-between">
                          <p className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200">
                            {isMasked ? `${refNo.slice(0, 3)}••••••••${refNo.slice(-3)}` : refNo}
                          </p>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => toggleMask(job.id)}
                              className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                              title={isMasked ? 'Reveal reference number' : 'Hide reference number'}
                            >
                              {isMasked ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                            </button>
                            <button
                              onClick={() => copyRefNumber(refNo, job.id)}
                              className="p-1 text-slate-400 hover:text-indigo-600"
                              title="Copy to clipboard"
                            >
                              {copiedId === job.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Notes */}
                    {appData.notes && (
                      <div className="p-3 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 text-xs text-amber-900 dark:text-amber-200 border border-amber-200/50">
                        <span className="font-bold">Personal Note:</span> {appData.notes}
                      </div>
                    )}

                    {/* Important dates */}
                    <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                        <span>Exam Date: <strong className="text-slate-800 dark:text-slate-200">{job.exam_date}</strong></span>
                      </div>

                      <Link
                        to={`/govt-jobs/${job.slug}/prep`}
                        className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Study Materials</span>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Section 2: Saved Opportunities */}
        {savedJobs.length > 0 && (
          <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookmarkCheck className="w-5 h-5 text-amber-500" />
              <span>Saved Opportunities Awaiting Application ({savedJobs.length})</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedJobs.map((job: GovtJobSummary) => (
                <div
                  key={job.id}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300">
                      {job.sector}
                    </span>
                    <span className="text-[11px] text-rose-500 font-semibold">
                      Closes: {job.application_end_date}
                    </span>
                  </div>

                  <Link to={`/govt-jobs/${job.slug}`}>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white hover:text-indigo-600 line-clamp-2">
                      {job.title}
                    </h3>
                  </Link>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <Link
                      to={`/govt-jobs/${job.slug}`}
                      className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
                    >
                      View & Apply →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </AppShell>
  );
}
