import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AppShell from '../components/Layout/AppShell';
import { govtJobsApi } from '../api/govtJobs';
import {
  Building2,
  Landmark,
  Calendar,
  Clock,
  GraduationCap,
  Sparkles,
  ShieldCheck,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  DollarSign,
  FileText,
  HelpCircle,
  Share2,
  Info,
  Check,
  X,
  FileCheck2,
  ChevronRight,
  TrendingUp,
  Video,
} from 'lucide-react';

export default function GovtJobDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  // Local state for actions
  const [isSaved, setIsSaved] = useState(false);
  const [isApplied, setIsApplied] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [refNumber, setRefNumber] = useState('');
  const [appliedDate, setAppliedDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);

  // Load and record recently viewed
  useEffect(() => {
    if (!slug) return;
    try {
      const recent = JSON.parse(localStorage.getItem('srm_recent_govt_jobs') || '[]');
      if (!recent.includes(slug)) {
        recent.unshift(slug);
        if (recent.length > 10) recent.pop();
        localStorage.setItem('srm_recent_govt_jobs', JSON.stringify(recent));
      }

      // Check saved
      const saved = JSON.parse(localStorage.getItem('srm_saved_govt_jobs') || '[]');
      setIsSaved(saved.includes(slug));

      // Check applied
      const appliedMap = JSON.parse(localStorage.getItem('srm_applied_govt_jobs') || '{}');
      if (appliedMap[slug]) {
        setIsApplied(true);
        setRefNumber(appliedMap[slug].ref_no || '');
        setAppliedDate(appliedMap[slug].applied_date || '');
        setNotes(appliedMap[slug].notes || '');
      }
    } catch {}
  }, [slug]);

  // Fetch job details
  const { data: job, isLoading, error } = useQuery({
    queryKey: ['govt-job-detail', slug],
    queryFn: () => (slug ? govtJobsApi.getJobDetail(slug) : Promise.reject('No slug')),
    enabled: Boolean(slug),
  });

  const getDaysRemaining = (dateStr?: string) => {
    if (!dateStr) return null;
    try {
      const end = new Date(dateStr).getTime();
      const now = new Date().getTime();
      const diffDays = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
      return diffDays;
    } catch {
      return null;
    }
  };

  const daysLeft = getDaysRemaining(job?.application_end_date);
  const isEndingSoon = daysLeft !== null && daysLeft > 0 && daysLeft <= 10;
  const isClosed = job?.status === 'expired' || (daysLeft !== null && daysLeft < 0);
  const isUpcoming = job?.status === 'upcoming';

  const toggleSave = async () => {
    if (!job) return;
    const next = !isSaved;
    setIsSaved(next);
    await govtJobsApi.toggleSave(job.id, next);
  };

  const handleSaveApplication = async () => {
    if (!job) return;
    await govtJobsApi.updateApplyStatus(job.id, {
      is_applied: true,
      applied_date: appliedDate,
      application_reference_number: refNumber,
      personal_notes: notes,
    });
    setIsApplied(true);
    setShowApplyModal(false);
  };

  const handleRemoveApplication = async () => {
    if (!job) return;
    await govtJobsApi.updateApplyStatus(job.id, {
      is_applied: false,
    });
    setIsApplied(false);
    setShowApplyModal(false);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <AppShell>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-6">
          <div className="h-8 w-48 bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse" />
          <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-3xl animate-pulse" />
          <div className="h-96 bg-slate-200 dark:bg-slate-800 rounded-3xl animate-pulse" />
        </div>
      </AppShell>
    );
  }

  if (error || !job) {
    return (
      <AppShell>
        <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
          <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Notification Not Found</h2>
          <p className="text-sm text-slate-500">
            The requested government job notification could not be found or may have expired.
          </p>
          <Link
            to="/govt-jobs"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Government Jobs Dashboard</span>
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            to="/govt-jobs"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Government Jobs</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 text-xs font-medium flex items-center gap-1.5 transition-all"
              title="Share job link"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">{copySuccess ? 'Copied Link!' : 'Share'}</span>
            </button>

            <button
              onClick={toggleSave}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
                isSaved
                  ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400'
              }`}
            >
              {isSaved ? <BookmarkCheck className="w-4 h-4 fill-white" /> : <Bookmark className="w-4 h-4" />}
              <span>{isSaved ? 'Saved in My Jobs' : 'Save Job'}</span>
            </button>
          </div>
        </div>

        {/* Header Hero Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0c122c] via-[#141b3a] to-[#1e1a3b] text-white border border-indigo-900/50 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {job.sector.toUpperCase()} SECTOR
              </span>

              {job.is_technical ? (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  TECHNICAL / ENGINEERING POST
                </span>
              ) : (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-500/20 text-slate-300 border border-slate-500/30">
                  ADMINISTRATIVE / GENERAL CADRE
                </span>
              )}

              {/* Dynamic Status Badge */}
              {isUpcoming ? (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>UPCOMING · OPENS {job.application_start_date}</span>
                </span>
              ) : isClosed ? (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-500/20 text-slate-300 border border-slate-500/30">
                  APPLICATIONS CLOSED
                </span>
              ) : isEndingSoon ? (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1.5 animate-pulse">
                  <Clock className="w-3.5 h-3.5 text-rose-400" />
                  <span>CLOSING SOON · {daysLeft} DAYS LEFT</span>
                </span>
              ) : (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>APPLICATIONS OPEN (ACTIVE)</span>
                </span>
              )}

              <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>OFFICIAL GAZETTE VERIFIED</span>
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <p className="text-sm font-semibold text-indigo-300 flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  <span>{job.organization}</span>
                </p>
                {job.notification_date && (
                  <span className="text-xs text-slate-300 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Notification Published: <strong>{job.notification_date}</strong></span>
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-snug">
                {job.title}
              </h1>
              {job.notification_number && (
                <p className="text-xs text-slate-400 font-mono">
                  Official Gazette Notice: {job.notification_number}
                </p>
              )}
            </div>

            {/* Quick Summary Pill Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-4 border-t border-white/10 text-xs">
              <div>
                <p className="text-slate-400">Total Vacancies</p>
                <p className="text-base font-bold text-white mt-0.5">
                  {job.vacancies ? job.vacancies.toLocaleString() + ' Posts' : 'Notified in Gazette'}
                </p>
              </div>

              <div>
                <p className="text-slate-400">Age Limit</p>
                <p className="text-base font-bold text-white mt-0.5">
                  {job.min_age} - {job.max_age} Years
                </p>
              </div>

              <div>
                <p className="text-slate-400">App Start Date</p>
                <p className="text-base font-bold text-emerald-300 mt-0.5">{job.application_start_date}</p>
              </div>

              <div>
                <p className="text-slate-400">App Last Date</p>
                <p className="text-base font-bold text-amber-300 mt-0.5">{job.application_end_date}</p>
              </div>

              <div>
                <p className="text-slate-400">Exam Date</p>
                <p className="text-base font-bold text-white mt-0.5">{job.exam_date}</p>
              </div>

              <div>
                <p className="text-slate-400">Pay Scale</p>
                <p className="text-xs font-bold text-slate-200 mt-1 truncate" title={job.pay_scale}>
                  {job.pay_scale.split('+')[0]}
                </p>
              </div>
            </div>

            {/* CTA Buttons in Header */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={`/govt-jobs/${job.slug}/prep`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:brightness-110 text-white font-bold text-sm shadow-md transition-all"
              >
                <BookOpen className="w-4 h-4" />
                <span>Start Exam Preparation (Syllabus & Mocks)</span>
                <ChevronRight className="w-4 h-4" />
              </Link>

              <Link
                to={`/govt-jobs/classes?exam=${job.sector === 'railway' ? 'railway' : job.sector === 'banking' ? 'banking' : job.sector === 'upsc' ? 'upsc' : job.sector === 'telangana' ? 'telangana' : job.sector === 'ssc' ? 'ssc' : 'state'}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 text-white font-bold text-sm border border-purple-500/40 backdrop-blur-md transition-all shadow-md"
              >
                <Video className="w-4 h-4 text-purple-300" />
                <span>Video Classes & Notes</span>
              </Link>

              <button
                onClick={() => setShowApplyModal(true)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border backdrop-blur-md transition-all ${
                  isApplied
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30'
                    : 'bg-white/10 hover:bg-white/15 text-slate-100 border-white/15'
                }`}
              >
                <FileCheck2 className="w-4 h-4 text-emerald-400" />
                <span>{isApplied ? 'Application Recorded (Click to Edit)' : 'Mark as Applied & Track'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Official Links Banner */}
        <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-900 dark:text-indigo-200 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Authentic Recruitment Documents</span>
            </h4>
            <p className="text-xs text-indigo-700 dark:text-indigo-300">
              Source: <span className="font-semibold">{job.official_source_name}</span> · Last Verified:{' '}
              <span className="font-semibold">{job.last_verified_date}</span>
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <a
              href={job.official_notification_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-bold hover:bg-indigo-100 dark:hover:bg-slate-800 transition-colors shadow-xs"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Official Notification PDF</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>

            <a
              href={job.official_application_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors shadow-xs"
            >
              <span>Apply on Official Portal</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Detailed Sections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Left Column (2 Cols) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* 1. Educational Qualification & Degree */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                <GraduationCap className="w-4 h-4" />
                <h3>Educational Qualification Criteria</h3>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                {job.qualification}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <p className="text-slate-400 font-medium mb-1">Eligible Degrees:</p>
                  <div className="flex flex-wrap gap-1">
                    {job.eligible_degrees.map((d) => (
                      <span
                        key={d}
                        className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold text-[11px]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <p className="text-slate-400 font-medium mb-1">Eligible Branches / Streams:</p>
                  <div className="flex flex-wrap gap-1">
                    {job.eligible_branches.map((b) => (
                      <span
                        key={b}
                        className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-semibold text-[11px]"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {job.eligibility_notes && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200">
                  <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>{job.eligibility_notes}</span>
                </div>
              )}
            </div>

            {/* 2. Selection Process Stages */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <h3>Official Selection Process</h3>
              </div>

              <div className="space-y-3">
                {job.selection_process.map((stage, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
                  >
                    <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{stage}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Examination Pattern */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                  <Clock className="w-4 h-4" />
                  <h3>Examination Pattern & Marking Scheme</h3>
                </div>
                <Link
                  to={`/govt-jobs/${job.slug}/prep`}
                  className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                >
                  <span>Practice Questions & Mocks</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-3">
                {Object.entries(job.exam_pattern).map(([k, v]) => (
                  <div
                    key={k}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-xs sm:text-sm"
                  >
                    <p className="font-bold text-indigo-700 dark:text-indigo-300 capitalize mb-1">
                      {k.replace(/_/g, ' ')}:
                    </p>
                    {typeof v === 'string' ? (
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{v}</p>
                    ) : (
                      <div className="space-y-1.5 mt-2">
                        {Object.entries(v).map(([subK, subV]) => (
                          <div key={subK} className="text-slate-600 dark:text-slate-300">
                            <span className="font-semibold text-slate-800 dark:text-slate-200">
                              {subK.replace(/_/g, ' ')}:
                            </span>{' '}
                            {String(subV)}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Complete Syllabus Snapshot */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                  <BookOpen className="w-4 h-4" />
                  <h3>Syllabus Overview</h3>
                </div>

                <Link
                  to={`/govt-jobs/${job.slug}/prep`}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  View 30/60/90-Day Study Plan →
                </Link>
              </div>

              <div className="space-y-4">
                {Object.entries(job.syllabus).map(([subject, topics]) => (
                  <div key={subject} className="space-y-2">
                    <p className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                      {subject}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {topics.map((top, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <Check className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
                          <span className="truncate">{top}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column / Sidebar Info (1 Col) */}
          <div className="space-y-6">
            
            {/* Pay Scale & Salary */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <DollarSign className="w-4 h-4" />
                <span>Pay Scale & In-Hand Compensation</span>
              </div>
              <p className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                {job.pay_scale}
              </p>
              <p className="text-[11px] text-slate-400">
                Official 7th Central Pay Commission (CPC) / Banking Bipartite settlement scale.
              </p>
            </div>

            {/* Important Dates Timeline Card */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider">
                <Calendar className="w-4 h-4" />
                <span>Important Dates Timeline</span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500">Official Notification:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{job.notification_date}</span>
                </div>

                <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500">Application Open Date:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{job.application_start_date}</span>
                </div>

                <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-rose-600 dark:text-rose-400 font-medium">Application Close Date:</span>
                  <span className="font-bold text-rose-600 dark:text-rose-400">{job.application_end_date}</span>
                </div>

                {job.admit_card_date && (
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-slate-500">Admit Card Release:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{job.admit_card_date}</span>
                  </div>
                )}

                <div className="flex items-center justify-between pt-1">
                  <span className="text-slate-500 font-medium">Examination Date:</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">{job.exam_date}</span>
                </div>
              </div>
            </div>

            {/* Age Limits & Relaxation Table */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider">
                <Clock className="w-4 h-4" />
                <span>Age Limit & Category Relaxations</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 text-xs">
                <span className="text-slate-400">Standard Unreserved Age:</span>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {job.min_age} to {job.max_age} Years
                </p>
              </div>

              <div className="space-y-1.5 text-xs">
                <p className="font-semibold text-slate-600 dark:text-slate-300">Relaxation by Category:</p>
                {Object.entries(job.age_relaxation_rules).map(([cat, yrs]) => (
                  <div key={cat} className="flex items-center justify-between text-slate-500 py-1 border-b border-slate-100 dark:border-slate-800/60">
                    <span>{cat.replace(/_/g, ' ')}:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">+{yrs} Years</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Application Fee */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider">
                <FileText className="w-4 h-4" />
                <span>Application Fee Details</span>
              </div>

              <div className="space-y-2 text-xs">
                {Object.entries(job.application_fee).map(([group, fee]) => (
                  <div key={group} className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-slate-500 capitalize">{group.replace(/_/g, ' / ')}:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{fee}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Exam Prep Banner Widget */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-950 to-purple-950 text-white border border-indigo-800 shadow-md space-y-3">
              <div className="flex items-center gap-2 text-amber-300 font-bold text-xs">
                <Sparkles className="w-4 h-4" />
                <span>STUDY PLAN & MOCK SIMULATOR</span>
              </div>
              <p className="text-xs text-slate-300 leading-snug">
                Personalized 30, 60, and 90-day schedules, authentic question sets, and real exam pattern mock tests.
              </p>
              <Link
                to={`/govt-jobs/${job.slug}/prep`}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white text-indigo-950 font-bold text-xs hover:bg-slate-100 transition-colors shadow-sm"
              >
                <span>Launch Exam Prep Hub</span>
                <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
              </Link>
            </div>

          </div>
        </div>

        {/* Legal Disclaimer Footer */}
        <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/40 text-[11px] text-slate-500 leading-relaxed border border-slate-200 dark:border-slate-800">
          <p className="font-bold text-slate-700 dark:text-slate-400 mb-1">Statutory Disclaimer & Fair Notice:</p>
          Smart Career Guidance & Personalized Roadmap is an independent career guidance platform and is not affiliated with, endorsed by, or an official representative of the Union Public Service Commission (UPSC), Staff Selection Commission (SSC), IBPS, Indian Railways (RRB), or any State Government. All logos, examination names, and notification excerpts are property of their respective statutory bodies. Candidates must read the official Gazette notification on the official portal before submitting any application.
        </div>

      </div>

      {/* Track Application Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">Track Your Application</h3>
              </div>
              <button
                onClick={() => setShowApplyModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Record your confirmed application reference number securely to track exam dates, admit card alerts, and progress.
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Application Submission Date
                </label>
                <input
                  type="date"
                  value={appliedDate}
                  onChange={(e) => setAppliedDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Application / Registration Ref Number (Optional)
                </label>
                <input
                  type="text"
                  value={refNumber}
                  onChange={(e) => setRefNumber(e.target.value)}
                  placeholder="e.g. UPSC2025091248"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Personal Study Notes / Reminders
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Center selected: New Delhi. Need to prepare current affairs up to May."
                  rows={2}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              {isApplied && (
                <button
                  onClick={handleRemoveApplication}
                  className="px-3 py-2 text-xs font-semibold text-rose-600 hover:text-rose-700"
                >
                  Remove Application
                </button>
              )}
              <div className="flex-1" />
              <button
                onClick={() => setShowApplyModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveApplication}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm"
              >
                Save to Tracker
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
