import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AppShell from '../components/Layout/AppShell';
import api from '../lib/api';
import { govtJobsApi } from '../api/govtJobs';
import {
  GovtJobRecommendationRequest,
  GovtJobRecommendationsResponse,
} from '../types/govtJob';
import { BTECH_DEPARTMENT_NAMES } from '../data/btechDepartments';
import {
  Sparkles,
  ArrowRight,
  GraduationCap,
  Building2,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Info,
  ShieldAlert,
  ArrowLeft,
  ChevronRight,
  Calendar,
  Clock,
  Briefcase,
  Filter,
  Check,
  FileText,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

const QUALIFICATIONS_LIST = [
  'B.Tech / B.E (Engineering)',
  'B.Sc (Bachelor of Science)',
  'B.Com (Bachelor of Commerce)',
  'B.A (Bachelor of Arts)',
  'BBA / BMS',
  'BCA (Computer Applications)',
  'M.Tech / M.E',
  'M.Sc / MCA',
  'MBA / PGDM',
  '12th Pass (+2 Stage)',
  'Diploma in Engineering',
];

const BRANCHES_LIST = [
  ...BTECH_DEPARTMENT_NAMES,
  'Commerce / Accounting / Finance',
  'Arts / Humanities / Social Sciences',
  'Mathematics / Statistics',
  'Physics / Chemistry / Life Sciences',
  'General / Any Discipline',
];

const STATES_LIST = [
  'All India',
  'Andhra Pradesh',
  'Telangana',
  'Karnataka',
  'Tamil Nadu',
  'Maharashtra',
  'Uttar Pradesh',
  'Delhi (NCT)',
  'Rajasthan',
  'Madhya Pradesh',
  'West Bengal',
  'Bihar',
  'Kerala',
  'Gujarat',
  'Punjab',
  'Haryana',
  'Odisha',
];

const CATEGORIES_LIST = [
  'General / Unreserved (UR)',
  'OBC - Non Creamy Layer (OBC-NCL)',
  'Scheduled Caste (SC)',
  'Scheduled Tribe (ST)',
  'Economically Weaker Section (EWS)',
  'Persons with Benchmark Disabilities (PwD)',
  'Ex-Servicemen (ESM)',
];

export default function GovtJobRecommendations() {
  const navigate = useNavigate();

  // Load existing profile from /auth/me if logged in
  const { data: me } = useQuery({
    queryKey: ['me'],
    queryFn: () => api.get('/auth/me').then((r) => r.data),
    retry: false,
  });

  const profile = me?.profile;

  // Form State initialized with profile data where possible
  const [highestQual, setHighestQual] = useState(
    profile?.degree === 'btech'
      ? 'B.Tech / B.E (Engineering)'
      : profile?.degree === 'bsc'
      ? 'B.Sc (Bachelor of Science)'
      : profile?.degree === 'bcom'
      ? 'B.Com (Bachelor of Commerce)'
      : 'B.Tech / B.E (Engineering)'
  );
  const [branch, setBranch] = useState(profile?.branch || 'Computer Science & Engineering (CSE)');
  const [age, setAge] = useState<number>(22);
  const [state, setState] = useState(profile?.location_state || 'Telangana');
  const [category, setCategory] = useState('General / Unreserved (UR)');
  const [preferredSector, setPreferredSector] = useState('all');
  const [technicalPref, setTechnicalPref] = useState('both');
  const [prepTime, setPrepTime] = useState(3);

  // Recommendations state
  const [isLoadingRecs, setIsLoadingRecs] = useState(false);
  const [results, setResults] = useState<GovtJobRecommendationsResponse | null>(null);

  const handleRunRecommendation = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsLoadingRecs(true);
    try {
      const payload: GovtJobRecommendationRequest = {
        highest_qualification: highestQual,
        degree_and_branch: branch,
        age: Number(age) || 22,
        state: state,
        category: category,
        preferred_sector: preferredSector,
        technical_preference: technicalPref,
        daily_prep_time_hours: prepTime,
      };
      const res = await govtJobsApi.getRecommendations(payload);
      setResults(res);
    } catch (err) {
      console.error('Error generating recommendations:', err);
    } finally {
      setIsLoadingRecs(false);
    }
  };

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Back Link */}
        <Link
          to="/govt-jobs"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Government Jobs Dashboard</span>
        </Link>

        {/* Hero Section */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0c122c] via-[#141b3a] to-[#1e1a3b] text-white border border-indigo-900/50 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-indigo-300 text-xs font-semibold border border-white/10 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>AI ELIGIBILITY & RECOMMENDATION ENGINE</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-snug">
              Personalized Government Job Matches
            </h1>

            <p className="text-sm text-slate-300 leading-relaxed">
              Enter your educational qualification, age, stream, and sector preference. Our engine analyzes gazette criteria to identify matches, explains eligibility rules, and highlights requirements needing personal verification.
            </p>
          </div>
        </div>

        {/* Input Form */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
            <GraduationCap className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Your Background & Preferences</h2>
          </div>

          <form onSubmit={handleRunRecommendation} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-xs">
              
              {/* Highest Qualification */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Highest Qualification
                </label>
                <select
                  value={highestQual}
                  onChange={(e) => setHighestQual(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 font-medium focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                >
                  {QUALIFICATIONS_LIST.map((q) => (
                    <option key={q} value={q}>
                      {q}
                    </option>
                  ))}
                </select>
              </div>

              {/* Degree and Branch */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Degree & Branch / Discipline
                </label>
                <select
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 font-medium focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                >
                  {BRANCHES_LIST.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {/* Age */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Age in Completed Years
                </label>
                <input
                  type="number"
                  min={17}
                  max={60}
                  value={age}
                  onChange={(e) => setAge(parseInt(e.target.value) || 20)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 font-medium focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* State */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  State of Domicile / Residence
                </label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 font-medium focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                >
                  {STATES_LIST.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Optional Category */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Category (For Age & Fee Relaxations)
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 font-medium focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                >
                  {CATEGORIES_LIST.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Preferred Sector */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Preferred Sector
                </label>
                <select
                  value={preferredSector}
                  onChange={(e) => setPreferredSector(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 font-medium focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                >
                  <option value="all">All Government Sectors</option>
                  <option value="central">Central Government (UPSC / SSC)</option>
                  <option value="banking">Banking & Financial Institutions (IBPS / SBI)</option>
                  <option value="railway">Indian Railways (RRB)</option>
                  <option value="defence">Defence & Armed Forces (CDS / AFCAT)</option>
                  <option value="technical">Technical PSUs & Research (ISRO / GATE)</option>
                  <option value="teaching">Higher Education & Teaching (UGC NET)</option>
                  <option value="state">State Public Service Commission</option>
                </select>
              </div>

              {/* Technical / Non-Technical Preference */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Technical vs Non-Technical
                </label>
                <select
                  value={technicalPref}
                  onChange={(e) => setTechnicalPref(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 font-medium focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                >
                  <option value="both">Both (Show All Matches)</option>
                  <option value="technical">Technical & Engineering Roles Only</option>
                  <option value="non_technical">Generalist & Administrative Roles Only</option>
                </select>
              </div>

              {/* Daily Prep Hours */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Daily Study Time Available
                </label>
                <select
                  value={prepTime}
                  onChange={(e) => setPrepTime(parseInt(e.target.value) || 3)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 font-medium focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                >
                  <option value={2}>1 - 2 Hours / Day (Light Prep)</option>
                  <option value={3}>2 - 4 Hours / Day (Standard Track)</option>
                  <option value={5}>4 - 6 Hours / Day (Intensive Track)</option>
                  <option value={8}>6+ Hours / Day (Full-Time Aspirant)</option>
                </select>
              </div>

            </div>

            <div className="flex items-center justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="submit"
                disabled={isLoadingRecs}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-600/30 transition-all disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>{isLoadingRecs ? 'Analyzing Eligibility & Gazettes...' : 'Generate Recommendations'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Results Section */}
        {results && (
          <div className="space-y-6">
            
            {/* Header info */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  Matched Opportunities ({results.recommendations.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Ranked by educational qualification fit, age limits, and branch suitability
                </p>
              </div>

              <div className="text-xs text-slate-400 font-medium">
                Calculated for age {results.profile_summary.age} · {results.profile_summary.highest_qualification}
              </div>
            </div>

            {/* Prominent Disclaimer */}
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-200 text-xs">
              <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Important Statutory Disclaimer:</span> Recommendations are estimated based on self-reported inputs and published recruitment rules. They do not constitute legal advice, nor do they guarantee eligibility, exam admittance, or appointment. Candidates must verify all conditions with the official gazette notifications.
              </div>
            </div>

            {/* Recommendations List */}
            <div className="space-y-6">
              {results.recommendations.map((rec) => {
                const job = rec.job;

                return (
                  <div
                    key={job.id}
                    className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-300 dark:hover:border-indigo-800 transition-all space-y-5"
                  >
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                            {job.sector}
                          </span>
                          <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5" />
                            {job.organization}
                          </span>
                        </div>

                        <Link to={`/govt-jobs/${job.slug}`}>
                          <h3 className="text-lg font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                            {job.title}
                          </h3>
                        </Link>
                      </div>

                      {/* Match Score Badge */}
                      <div className="flex items-center gap-2 self-start sm:self-auto">
                        <div className="text-right">
                          <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{rec.recommendation_tier}</p>
                          <p className="text-[11px] text-slate-400">{rec.match_score}% Match Score</p>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white font-black text-sm flex items-center justify-center shadow-md shadow-indigo-600/30">
                          {rec.match_score}%
                        </div>
                      </div>
                    </div>

                    {/* Why this job is relevant */}
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Why this job is recommended for you:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {rec.relevance_reasons.map((reason, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                            <span>{reason}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Eligibility Checkpoints */}
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Eligibility Analysis & Relaxations:
                      </p>
                      <div className="space-y-2">
                        {rec.eligibility_checkpoints.map((chk, idx) => (
                          <div
                            key={idx}
                            className={`p-3 rounded-xl border text-xs flex items-start justify-between gap-3 ${
                              chk.status === 'met'
                                ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                                : chk.status === 'relaxed_eligible'
                                ? 'bg-blue-50/60 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-200'
                                : chk.status === 'ineligible'
                                ? 'bg-rose-50/60 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                                : 'bg-amber-50/60 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                            }`}
                          >
                            <div>
                              <p className="font-bold">{chk.aspect}: {chk.requirement}</p>
                              <p className="mt-0.5 opacity-90">{chk.detail}</p>
                            </div>
                            <span className="px-2 py-0.5 rounded-md font-bold text-[10px] uppercase tracking-wider bg-white/60 dark:bg-slate-900/60 border border-current">
                              {chk.status.replace(/_/g, ' ')}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Pending Verification Requirements */}
                    {rec.pending_verification_requirements.length > 0 && (
                      <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 space-y-1.5 text-xs text-amber-900 dark:text-amber-200">
                        <div className="flex items-center gap-1.5 font-bold">
                          <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                          <span>Actionable Checklist — Requirements Needing Your Personal Verification:</span>
                        </div>
                        <ul className="list-disc list-inside space-y-1 pl-1 text-[11px] opacity-90">
                          {rec.pending_verification_requirements.map((reqText, idx) => (
                            <li key={idx}>{reqText}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Important Dates Window */}
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-center justify-between flex-wrap gap-2 text-xs">
                      {job.notification_date && (
                        <div className="text-slate-500">
                          Published: <strong className="text-slate-700 dark:text-slate-300">{job.notification_date}</strong>
                        </div>
                      )}
                      <div className="text-slate-500">
                        App Start: <strong className="text-slate-700 dark:text-slate-300">{job.application_start_date}</strong>
                      </div>
                      <div className="font-semibold text-rose-600 dark:text-rose-400">
                        App Last Date: <strong>{job.application_end_date}</strong>
                      </div>
                      <div className="text-slate-500">
                        Exam: <strong className="text-indigo-600 dark:text-indigo-400">{job.exam_date}</strong>
                      </div>
                    </div>

                    {/* Official Recruitment Links */}
                    <div className="flex items-center justify-between flex-wrap gap-2 pt-1 text-xs">
                      <div className="flex items-center gap-2 flex-wrap">
                        <a
                          href={job.official_notification_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-indigo-300 text-indigo-600 dark:text-indigo-400 text-xs font-semibold hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors shadow-xs"
                        >
                          <FileText className="w-3.5 h-3.5 text-indigo-500" />
                          <span>Official Gazette (PDF)</span>
                          <ExternalLink className="w-3 h-3 text-slate-400" />
                        </a>

                        <a
                          href={job.official_application_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-xs"
                        >
                          <span>Apply on Official Portal</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                      <div className="flex items-center gap-2">
                        <Link
                          to={`/govt-jobs/${job.slug}/prep`}
                          className="px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold"
                        >
                          View Study Plan
                        </Link>

                        <Link
                          to={`/govt-jobs/${job.slug}`}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors"
                        >
                          <span>Inspect Full Details</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </AppShell>
  );
}
