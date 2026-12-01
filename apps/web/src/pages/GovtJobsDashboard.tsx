import { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AppShell from '../components/Layout/AppShell';
import { govtJobsApi } from '../api/govtJobs';
import { GovtJobSummary, GovtSector } from '../types/govtJob';
import {
  Landmark,
  Search,
  SlidersHorizontal,
  Bookmark,
  BookmarkCheck,
  Calendar,
  Clock,
  GraduationCap,
  Sparkles,
  Building2,
  ShieldCheck,
  Train,
  Briefcase,
  Flame,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Info,
  BadgeAlert,
  Compass,
  Check,
  Eye,
  BookOpen,
  Award,
  FileText,
  DollarSign,
  Layers,
  Video
} from 'lucide-react';

const SECTORS: Array<{ id: string; label: string; icon: any; color: string; badgeBg: string }> = [
  { id: 'all', label: 'All Sectors', icon: Landmark, color: 'text-indigo-600', badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  { id: 'central', label: 'Central Govt', icon: Building2, color: 'text-blue-600', badgeBg: 'bg-blue-50 text-blue-700 border-blue-200' },
  { id: 'banking', label: 'Banking & Finance', icon: Landmark, color: 'text-emerald-600', badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { id: 'railway', label: 'Railways (RRB)', icon: Train, color: 'text-amber-600', badgeBg: 'bg-amber-50 text-amber-700 border-amber-200' },
  { id: 'defence', label: 'Defence & Police', icon: ShieldCheck, color: 'text-rose-600', badgeBg: 'bg-rose-50 text-rose-700 border-rose-200' },
  { id: 'technical', label: 'Technical & PSUs', icon: Briefcase, color: 'text-purple-600', badgeBg: 'bg-purple-50 text-purple-700 border-purple-200' },
  { id: 'teaching', label: 'Teaching & Research', icon: GraduationCap, color: 'text-cyan-600', badgeBg: 'bg-cyan-50 text-cyan-700 border-cyan-200' },
  { id: 'state', label: 'State PSCs', icon: Building2, color: 'text-teal-600', badgeBg: 'bg-teal-50 text-teal-700 border-teal-200' },
];

const QUALIFICATIONS = [
  { id: 'all', label: 'All Qualifications' },
  { id: 'graduate', label: "Bachelor's / Graduate" },
  { id: 'engineering', label: 'B.Tech / Engineering' },
  { id: 'postgraduate', label: "Master's / Postgraduate" },
  { id: '12th', label: '12th Pass / Undergraduate' },
];

const QUICK_SUGGESTIONS = [
  'UPSC CSE',
  'SSC CGL',
  'IBPS PO',
  'ISRO Scientist',
  'RRB NTPC',
  'GATE PSU',
  'UGC NET',
  'Defence CDS',
];

export default function GovtJobsDashboard() {
  const navigate = useNavigate();

  // Filters state
  const [search, setSearch] = useState('');
  const [selectedSector, setSelectedSector] = useState('all');
  const [selectedQual, setSelectedQual] = useState('all');
  const [techFilter, setTechFilter] = useState<'all' | 'technical' | 'non_technical'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'upcoming'>('all');
  const [activeTab, setActiveTab] = useState<'all' | 'saved' | 'applied' | 'recent'>('all');
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);

  // Load saved & recent from localStorage
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('srm_saved_govt_jobs') || '[]');
      setSavedJobs(saved);
      const recent = JSON.parse(localStorage.getItem('srm_recent_govt_jobs') || '[]');
      setRecentlyViewed(recent);
    } catch {}
  }, []);

  // Fetch jobs
  const { data, isLoading } = useQuery({
    queryKey: ['govt-jobs', search, selectedSector, selectedQual, techFilter, statusFilter],
    queryFn: () =>
      govtJobsApi.getJobs({
        search: search || undefined,
        sector: selectedSector !== 'all' ? selectedSector : undefined,
        qualification: selectedQual !== 'all' ? selectedQual : undefined,
        is_technical: techFilter === 'technical' ? true : techFilter === 'non_technical' ? false : undefined,
        status: statusFilter !== 'all' ? statusFilter : undefined,
      }),
    staleTime: 60_000,
  });

  const jobsList = data?.items || [];

  // Filter based on active tab
  const displayedJobs = useMemo(() => {
    if (activeTab === 'saved') {
      return jobsList.filter((j: GovtJobSummary) => savedJobs.includes(j.id) || savedJobs.includes(j.slug));
    }
    if (activeTab === 'applied') {
      let appliedMap: any = {}
      try {
        const parsed = JSON.parse(localStorage.getItem('srm_applied_govt_jobs') || '{}')
        if (parsed && typeof parsed === 'object') appliedMap = parsed
      } catch {}
      return jobsList.filter((j: GovtJobSummary) => Boolean(appliedMap && (appliedMap[j.id] || appliedMap[j.slug]) || j.is_applied));
    }
    if (activeTab === 'recent') {
      return jobsList.filter((j: GovtJobSummary) => recentlyViewed.includes(j.slug) || recentlyViewed.includes(j.id));
    }
    return jobsList;
  }, [jobsList, activeTab, savedJobs, recentlyViewed]);

  const toggleSave = async (e: React.MouseEvent, job: GovtJobSummary) => {
    e.preventDefault();
    e.stopPropagation();
    const isCurrentlySaved = savedJobs.includes(job.id) || savedJobs.includes(job.slug);
    const nextSavedState = !isCurrentlySaved;

    let updated: string[];
    if (nextSavedState) {
      updated = [...savedJobs, job.slug, job.id];
    } else {
      updated = savedJobs.filter((id) => id !== job.id && id !== job.slug);
    }
    setSavedJobs(updated);
    await govtJobsApi.toggleSave(job.id, nextSavedState);
  };

  // Helper for deadline urgency
  const getDaysRemaining = (dateStr: string) => {
    try {
      const end = new Date(dateStr).getTime();
      const now = new Date().getTime();
      const diffDays = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
      return diffDays;
    } catch {
      return null;
    }
  };

  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Hero Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0c122c] via-[#111936] to-[#1c1836] text-white p-8 sm:p-10 shadow-2xl border border-indigo-900/50">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-indigo-500/20 via-purple-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-indigo-200 text-xs font-semibold mb-4 border border-white/10 backdrop-blur-md">
              <Landmark className="w-3.5 h-3.5 text-indigo-400" />
              <span>OFFICIAL GOVERNMENT CAREERS & EXAM HUB</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-4">
              Government Jobs & <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
                Exam Preparation Guidance
              </span>
            </h1>
            
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mb-6">
              Track verified central & state government recruitments, banking, railways, defence, and technical PSU notifications. Access comprehensive syllabi, day-by-day study planners, and practice exams.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/govt-jobs/classes"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 hover:brightness-110 transition-all"
              >
                <BookOpen className="w-4 h-4 text-amber-300" />
                <span>Video Classes & Study Notes</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/govt-jobs/recommendations"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 text-sm font-semibold border border-white/10 backdrop-blur-md transition-all"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Find Jobs Matching My Profile</span>
              </Link>
              
              <Link
                to="/govt-jobs/tracker"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 text-sm font-semibold border border-white/10 backdrop-blur-md transition-all"
              >
                <BookmarkCheck className="w-4 h-4 text-emerald-400" />
                <span>My Application Tracker</span>
              </Link>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-6 border-t border-white/10">
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold mb-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Active Openings</span>
              </div>
              <p className="text-2xl font-black text-white">{data?.active_count || '8+'}</p>
              <p className="text-[11px] text-slate-400">Verified notifications</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold mb-1">
                <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
                <span>Total Vacancies</span>
              </div>
              <p className="text-2xl font-black text-white">35,000+</p>
              <p className="text-[11px] text-slate-400">Officially announced</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold mb-1">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>Upcoming Exams</span>
              </div>
              <p className="text-2xl font-black text-white">Q2 / Q3 2025</p>
              <p className="text-[11px] text-slate-400">Prelims & Mains</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>Official Sources</span>
              </div>
              <p className="text-2xl font-black text-white">100% Verified</p>
              <p className="text-[11px] text-slate-400">Govt gazettes only</p>
            </div>
          </div>
        </div>

        {/* Verification Guarantee & Disclaimer Banner */}
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-200 text-xs sm:text-sm">
          <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <span className="font-bold">Official Sources & Verification Policy:</span> All recruitment dates, qualification criteria, and vacancy details are extracted from official Gazette notifications and agency portals (UPSC, SSC, IBPS, RRB, NTA). We never guarantee selection. Please verify all details with official notifications before applying.
          </div>
        </div>

        {/* Sector Quick Pills */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">Recruitment Sectors</h2>
            <span className="text-xs text-slate-400">Click to filter by sector</span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {SECTORS.map((s) => {
              const active = selectedSector === s.id;
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedSector(s.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                    active
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20 ring-2 ring-indigo-500 ring-offset-1'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-white' : s.color}`} />
                  <span>{s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search & Multifaceted Filter Bar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by job title, organization (e.g. UPSC, SSC, IBPS, RRB), qualification..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Qualification Filter */}
            <div className="flex items-center gap-2">
              <select
                value={selectedQual}
                onChange={(e) => setSelectedQual(e.target.value)}
                aria-label="Filter by Educational Qualification"
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium cursor-pointer"
              >
                {QUALIFICATIONS.map((q) => (
                  <option key={q.id} value={q.id}>
                    {q.label}
                  </option>
                ))}
              </select>

              {/* Technical / Non-technical */}
              <select
                value={techFilter}
                onChange={(e) => setTechFilter(e.target.value as any)}
                aria-label="Filter by Technical or Non-Technical role"
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium cursor-pointer"
              >
                <option value="all">Technical & Non-Technical</option>
                <option value="technical">Technical / Engineering Only</option>
                <option value="non_technical">Non-Technical / Generalist Only</option>
              </select>

              {/* Status */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                aria-label="Filter by Application Status"
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium cursor-pointer"
              >
                <option value="all">All Statuses</option>
                <option value="active">Active (Applications Open)</option>
                <option value="upcoming">Upcoming Opportunities</option>
              </select>
            </div>
          </div>

          {/* Quick Search Tag Suggestions */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <span className="text-xs text-slate-400 font-medium">Quick Searches:</span>
            {QUICK_SUGGESTIONS.map((tag) => (
              <button
                key={tag}
                onClick={() => setSearch(tag)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-slate-700 text-[11px] font-medium text-slate-600 dark:text-slate-300 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* View Tabs: All Jobs | Saved Jobs | Applications | Recent */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`pb-2 text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'all'
                  ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              All Notifications ({jobsList.length})
            </button>

            <button
              onClick={() => setActiveTab('saved')}
              className={`pb-2 text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'saved'
                  ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Saved Jobs</span>
              {savedJobs.length > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300">
                  {savedJobs.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('applied')}
              className={`pb-2 text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'applied'
                  ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Applied / In-Progress</span>
            </button>

            <button
              onClick={() => setActiveTab('recent')}
              className={`pb-2 text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'recent'
                  ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Recently Viewed</span>
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
            <span>Showing {displayedJobs.length} of {jobsList.length} verified jobs</span>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-72 rounded-2xl bg-slate-100 dark:bg-slate-800/50 animate-pulse border border-slate-200/60 dark:border-slate-800"
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && displayedJobs.length === 0 && (
          <div className="text-center py-16 px-4 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
            <Building2 className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              {activeTab === 'saved'
                ? 'No saved jobs yet'
                : activeTab === 'applied'
                ? 'No applied applications recorded'
                : 'No government jobs match your filters'}
            </h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
              {activeTab === 'saved'
                ? 'Click the bookmark icon on any job card to save it for quick reference.'
                : activeTab === 'applied'
                ? 'Track your submitted applications and reference numbers by marking jobs as applied.'
                : 'Try adjusting your search keywords, sector, or qualification filters.'}
            </p>
            <button
              onClick={() => {
                setSearch('');
                setSelectedSector('all');
                setSelectedQual('all');
                setTechFilter('all');
                setStatusFilter('all');
                setActiveTab('all');
              }}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Job Cards Grid */}
        {!isLoading && displayedJobs.length > 0 && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {displayedJobs.map((job: GovtJobSummary) => {
              const isSaved = savedJobs.includes(job.id) || savedJobs.includes(job.slug);
              const daysLeft = getDaysRemaining(job.application_end_date);
              const isEndingSoon = daysLeft !== null && daysLeft > 0 && daysLeft <= 10;
              const isClosed = job.status === 'expired' || (daysLeft !== null && daysLeft < 0);
              const isUpcoming = job.status === 'upcoming';

              return (
                <div
                  key={job.id}
                  className="group relative flex flex-col justify-between rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500/50 shadow-sm hover:shadow-xl transition-all duration-200 overflow-hidden"
                >
                  {/* Top Badges & Meta Row */}
                  <div className="p-6 pb-4 space-y-4">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {/* Sector Badge */}
                        <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                          {job.sector}
                        </span>

                        {/* Technical / Generalist */}
                        {job.is_technical ? (
                          <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                            Technical
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                            Generalist
                          </span>
                        )}

                        {/* Dynamic Application Status Badge */}
                        {isUpcoming ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                            <Clock className="w-3 h-3 text-amber-500" />
                            <span>Upcoming · Opens {job.application_start_date}</span>
                          </span>
                        ) : isClosed ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                            <span>Closed / Concluded</span>
                          </span>
                        ) : isEndingSoon ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900 animate-pulse">
                            <span className="w-2 h-2 rounded-full bg-rose-500" />
                            <span>Closing Soon · {daysLeft} Days Left</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span>Applications Open</span>
                          </span>
                        )}
                      </div>

                      {/* Bookmark / Save Action */}
                      <button
                        onClick={(e) => toggleSave(e, job)}
                        className={`p-2 rounded-xl border transition-all ${
                          isSaved
                            ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                            : 'bg-slate-50 dark:bg-slate-800/80 text-slate-400 hover:text-amber-500 border-slate-200 dark:border-slate-700 hover:bg-amber-50 dark:hover:bg-amber-950/30'
                        }`}
                        title={isSaved ? 'Remove from saved' : 'Save this job'}
                      >
                        {isSaved ? <BookmarkCheck className="w-4 h-4 fill-white" /> : <Bookmark className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Recruiting Department & Notification Publication Date */}
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs mb-1">
                        <p className="font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5 truncate">
                          <Building2 className="w-3.5 h-3.5 flex-shrink-0" />
                          <span className="truncate">{job.organization}</span>
                        </p>
                        {job.notification_date && (
                          <span className="text-[11px] text-slate-400 whitespace-nowrap flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-slate-400" />
                            <span>Published: <strong>{job.notification_date}</strong></span>
                          </span>
                        )}
                      </div>

                      {/* Job Title */}
                      <Link to={`/govt-jobs/${job.slug}`}>
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                          {job.title}
                        </h3>
                      </Link>

                      {job.notification_number && (
                        <p className="text-[11px] text-slate-400 font-mono mt-1">
                          Notification: {job.notification_number}
                        </p>
                      )}
                    </div>

                    {/* Key Attributes Overview Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs bg-slate-50 dark:bg-slate-800/50 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <div>
                        <span className="text-[11px] text-slate-400 block">Vacancies:</span>
                        <span className="font-bold text-slate-900 dark:text-white">
                          {job.vacancies ? job.vacancies.toLocaleString() + ' Posts' : job.vacancies_text}
                        </span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-400 block">Pay Scale:</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200 truncate block" title={job.pay_scale}>
                          {job.pay_scale.split('+')[0]}
                        </span>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <span className="text-[11px] text-slate-400 block">Age Limit:</span>
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          {job.min_age} - {job.max_age} Yrs
                        </span>
                      </div>
                    </div>

                    {/* Educational Qualification & Eligibility */}
                    <div className="space-y-1.5 text-xs">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300">
                        <GraduationCap className="w-3.5 h-3.5 text-indigo-500" />
                        <span>Qualification & Eligibility:</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/30 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/60">
                        {job.qualification}
                      </p>

                      {/* Eligible Degrees & Branches Chips */}
                      {(job.eligible_degrees?.length > 0 || job.eligible_branches?.length > 0) && (
                        <div className="flex flex-wrap items-center gap-1 pt-1">
                          <span className="text-[10px] text-slate-400 mr-1">Eligible:</span>
                          {(job.eligible_degrees || []).slice(0, 4).map((d) => (
                            <span
                              key={d}
                              className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[10px] font-semibold"
                            >
                              {d}
                            </span>
                          ))}
                          {(job.eligible_branches || []).slice(0, 2).map((b) => (
                            <span
                              key={b}
                              className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-[10px] font-semibold"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Age Limit & Category Relaxations */}
                    {job.age_relaxation_rules && Object.keys(job.age_relaxation_rules).length > 0 && (
                      <div className="flex items-center gap-2 flex-wrap text-xs pt-1">
                        <span className="text-slate-400 font-medium">Age Relaxations:</span>
                        {Object.entries(job.age_relaxation_rules).slice(0, 4).map(([grp, yrs]) => (
                          <span
                            key={grp}
                            className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-medium"
                          >
                            <strong>{grp}:</strong> +{yrs}y
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Application Dates Window */}
                    <div className="p-3 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                          <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                          <span>App Start Date: <strong>{job.application_start_date}</strong></span>
                        </div>
                        <div className="flex items-center gap-1 font-bold text-rose-600 dark:text-rose-400">
                          <Clock className="w-3.5 h-3.5" />
                          <span>App Last Date: <strong>{job.application_end_date}</strong></span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-indigo-100/60 dark:border-indigo-900/30">
                        <span>Exam Date: <strong>{job.exam_date}</strong></span>
                        {job.admit_card_date && <span>Admit Card: {job.admit_card_date}</span>}
                      </div>
                    </div>

                    {/* Application Fee */}
                    {job.application_fee && Object.keys(job.application_fee).length > 0 && (
                      <div className="flex items-center gap-2 flex-wrap text-xs">
                        <div className="flex items-center gap-1 text-slate-400 font-medium">
                          <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Application Fee:</span>
                        </div>
                        {Object.entries(job.application_fee).map(([grp, fee]) => (
                          <span
                            key={grp}
                            className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-[11px] font-medium border border-emerald-100 dark:border-emerald-900/40"
                          >
                            <span className="capitalize">{grp.replace(/_/g, ' ')}:</span> <strong>{fee}</strong>
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Official Selection Process */}
                    {job.selection_process && job.selection_process.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500" />
                          <span>Official Selection Process:</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {job.selection_process.map((stage, sIdx) => (
                            <span
                              key={sIdx}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-[11px] font-medium"
                            >
                              <span className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 flex items-center justify-center text-[10px] font-bold">
                                {sIdx + 1}
                              </span>
                              <span>{stage.split('(')[0].trim()}</span>
                              {sIdx < job.selection_process!.length - 1 && (
                                <span className="text-slate-400 ml-1">→</span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Official Recruitment Links (Direct PDF & Application Portal) */}
                    <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <div className="text-[11px] text-slate-500 leading-tight">
                        <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" />
                          <span>Official Government Links</span>
                        </span>
                        <span className="text-[10px] text-slate-400">{job.official_source_name}</span>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        {/* Official Notification PDF / Webpage */}
                        <a
                          href={job.official_notification_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 text-indigo-600 dark:text-indigo-400 text-xs font-bold hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors shadow-xs"
                          title="Open official recruitment notification document / gazette PDF"
                        >
                          <FileText className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                          <span>Official Notification PDF</span>
                          <ExternalLink className="w-3 h-3 text-slate-400" />
                        </a>

                        {/* Official Application Portal Link */}
                        <a
                          href={job.official_application_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors shadow-xs"
                          title="Apply directly on the official recruitment website"
                        >
                          <span>Apply on Official Portal</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom Guidance Actions */}
                  <div className="px-6 py-3.5 bg-slate-50/80 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-3 flex-wrap">
                      <Link
                        to={`/govt-jobs/classes?exam=${job.sector === 'railway' ? 'railway' : job.sector === 'banking' ? 'banking' : job.sector === 'upsc' ? 'upsc' : job.sector === 'telangana' ? 'telangana' : job.sector === 'ssc' ? 'ssc' : 'state'}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span>Video Classes & Notes</span>
                      </Link>

                      <Link
                        to={`/govt-jobs/${job.slug}/prep`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Exam Prep & Mocks</span>
                      </Link>
                    </div>

                    <Link
                      to={`/govt-jobs/${job.slug}`}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-all shadow-xs"
                    >
                      <span>Full Details & Eligibility</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </AppShell>
  );
}
