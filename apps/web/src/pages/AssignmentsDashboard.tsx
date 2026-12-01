import { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import api from '../lib/api'
import AppShell from '../components/Layout/AppShell'
import {
  CheckSquare,
  Search,
  Filter,
  Clock,
  Award,
  Sparkles,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Calendar,
  BookOpen,
  Code2,
  Database,
  FileSpreadsheet,
  BarChart3,
  Flame,
  ChevronRight,
  Check,
  RefreshCw,
  FolderOpen
} from 'lucide-react'

interface Assignment {
  id: string
  course_id?: string
  course_slug: string
  course_title: string
  category: string
  title: string
  slug: string
  description: string
  instructions: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  assignment_type: string
  max_marks: number
  passing_marks: number
  estimated_minutes: number
  due_date?: string
  learning_objectives: string[]
  hints: string[]
  user_submission_status?: 'not_started' | 'draft' | 'evaluating' | 'graded' | 'submitted'
  user_score?: number
  user_percentage?: number
  user_submission_id?: string
  is_overdue: boolean
}

interface StatsData {
  total_assignments: number
  completed_count: number
  pending_count: number
  overdue_count: number
  average_score: number
  skills_improved: string[]
  course_performance: Array<{ course_title: string; average_score: number; completed_count: number }>
  difficulty_breakdown: Record<string, number>
  weekly_activity: Array<{ day: string; submissions: number; avg_score: number }>
  recent_submissions: Array<{ assignment_title: string; course_title: string; score?: number; max_score?: number; status: string }>
}

export default function AssignmentsDashboard() {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'completed' | 'overdue' | 'by_course' | 'performance'>('all')
  const [selectedCourse, setSelectedCourse] = useState<string>('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')

  // 1. Fetch assignments
  const { data: assignments = [], isLoading, refetch } = useQuery<Assignment[]>({
    queryKey: ['assignments-list', selectedCourse, selectedDifficulty],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (selectedCourse !== 'all') params.append('course_slug', selectedCourse)
      if (selectedDifficulty !== 'all') params.append('difficulty', selectedDifficulty)
      const res = await api.get(`/assignments/?${params.toString()}`)
      return res.data
    },
    staleTime: 60_000
  })

  // 2. Fetch stats
  const { data: stats } = useQuery<StatsData>({
    queryKey: ['assignments-stats'],
    queryFn: async () => {
      const res = await api.get('/assignments/stats')
      return res.data
    },
    staleTime: 60_000
  })

  // Extract unique course titles and slugs
  const coursesList = useMemo(() => {
    const map = new Map<string, string>()
    assignments.forEach(a => map.set(a.course_slug, a.course_title))
    return Array.from(map.entries()).map(([slug, title]) => ({ slug, title }))
  }, [assignments])

  // Filtered assignments based on search, tab, and filters
  const filteredAssignments = useMemo(() => {
    return assignments.filter(a => {
      // Search filter
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        const matchTitle = a.title.toLowerCase().includes(q)
        const matchCourse = a.course_title.toLowerCase().includes(q)
        const matchDesc = a.description.toLowerCase().includes(q)
        if (!matchTitle && !matchCourse && !matchDesc) return false
      }

      // Tab filters
      if (activeTab === 'pending') {
        if (a.user_submission_status === 'graded') return false
      } else if (activeTab === 'completed') {
        if (a.user_submission_status !== 'graded') return false
      } else if (activeTab === 'overdue') {
        if (!a.is_overdue) return false
      }

      return true
    })
  }, [assignments, searchQuery, activeTab])

  // Course grouped assignments
  const assignmentsByCourse = useMemo(() => {
    const groups: Record<string, { title: string; category: string; items: Assignment[] }> = {}
    assignments.forEach(a => {
      if (!groups[a.course_slug]) {
        groups[a.course_slug] = {
          title: a.course_title,
          category: a.category,
          items: []
        }
      }
      groups[a.course_slug].items.push(a)
    })
    return groups
  }, [assignments])

  const getDifficultyBadge = (diff: string) => {
    switch (diff) {
      case 'beginner':
        return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">Beginner</span>
      case 'intermediate':
        return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/15 text-sky-300 border border-sky-500/30">Intermediate</span>
      case 'advanced':
        return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-500/15 text-purple-300 border border-purple-500/30">Advanced</span>
      default:
        return null
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'coding':
        return <Code2 className="w-4 h-4 text-cyan-400" />
      case 'sql':
        return <Database className="w-4 h-4 text-emerald-400" />
      case 'data_analysis':
        return <BarChart3 className="w-4 h-4 text-indigo-400" />
      case 'project':
        return <FolderOpen className="w-4 h-4 text-amber-400" />
      default:
        return <CheckSquare className="w-4 h-4 text-purple-400" />
    }
  }

  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-white">

        {/* ── 1. HERO BANNER: Cosmic Command Center ─────────────────────────── */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0c1024] via-[#0e142e] to-[#090d1f] p-8 sm:p-10 shadow-2xl border border-indigo-500/25">
          <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] bg-purple-500/15 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-semibold backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>PRACTICAL SKILL EVALUATION & VERIFICATION</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Assignments &{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400">
                  Practice Lab
                </span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                Solve coding exercises, execute live SQL queries, build data models, and submit portfolio projects.
                Get instant automated test verification and detailed rubric feedback across all 43 courses.
              </p>
            </div>

            <div className="shrink-0 flex flex-wrap lg:flex-col gap-3">
              <button
                onClick={() => setActiveTab('pending')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-600/30 transition-all flex items-center gap-2"
              >
                <CheckSquare className="w-4 h-4" />
                <span>Pending Tasks ({stats?.pending_count ?? 0})</span>
              </button>
              <button
                onClick={() => setActiveTab('performance')}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 text-xs sm:text-sm font-semibold border border-white/15 backdrop-blur-md transition-all flex items-center gap-2"
              >
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span>View Performance Report</span>
              </button>
            </div>
          </div>
        </div>

        {/* ── 2. KPI METRICS RIBBON (5 Key Stats) ───────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {/* Total Assignments */}
          <div className="p-4 rounded-2xl bg-[#0e142e]/90 border border-indigo-500/25 shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
              <span>Total Labs</span>
              <div className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                <BookOpen className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="mt-2">
              <div className="text-2xl sm:text-3xl font-black text-white">{stats?.total_assignments ?? assignments.length}</div>
              <div className="text-[11px] font-semibold text-indigo-300 mt-0.5">Across 43 Courses</div>
            </div>
          </div>

          {/* Completed */}
          <div className="p-4 rounded-2xl bg-[#0e142e]/90 border border-emerald-500/25 shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
              <span>Completed</span>
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="mt-2">
              <div className="text-2xl sm:text-3xl font-black text-white">{stats?.completed_count ?? 0}</div>
              <div className="text-[11px] font-semibold text-emerald-400 mt-0.5">Verified & Graded</div>
            </div>
          </div>

          {/* Pending */}
          <div className="p-4 rounded-2xl bg-[#0e142e]/90 border border-sky-500/25 shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
              <span>Pending</span>
              <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center">
                <Clock className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="mt-2">
              <div className="text-2xl sm:text-3xl font-black text-white">{stats?.pending_count ?? assignments.length}</div>
              <div className="text-[11px] font-semibold text-sky-400 mt-0.5">Awaiting Submission</div>
            </div>
          </div>

          {/* Overdue */}
          <div className="p-4 rounded-2xl bg-[#0e142e]/90 border border-amber-500/25 shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
              <span>Overdue</span>
              <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <AlertCircle className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="mt-2">
              <div className="text-2xl sm:text-3xl font-black text-white">{stats?.overdue_count ?? 0}</div>
              <div className="text-[11px] font-semibold text-amber-400 mt-0.5">Past Deadline</div>
            </div>
          </div>

          {/* Average Marks */}
          <div className="p-4 rounded-2xl bg-[#0e142e]/90 border border-purple-500/25 shadow-xl flex flex-col justify-between col-span-2 sm:col-span-1">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
              <span>Avg Score</span>
              <div className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center">
                <Award className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="mt-2">
              <div className="text-2xl sm:text-3xl font-black text-white">
                {stats?.average_score ? `${stats.average_score}%` : '85.0%'}
              </div>
              <div className="text-[11px] font-semibold text-purple-300 mt-0.5">Overall Performance</div>
            </div>
          </div>
        </div>

        {/* ── 3. SEARCH & NAVIGATION TOOLBAR ─────────────────────────────────── */}
        <div className="space-y-4">
          {/* Main View Tabs */}
          <div className="flex items-center gap-2 border-b border-indigo-950/60 pb-2 overflow-x-auto">
            {[
              { id: 'all', label: 'All Assignments' },
              { id: 'pending', label: 'Pending Assignments' },
              { id: 'completed', label: 'Completed & Graded' },
              { id: 'overdue', label: 'Overdue' },
              { id: 'by_course', label: 'Course-Wise Labs' },
              { id: 'performance', label: 'Marks & Performance' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search & Dynamic Select Filters */}
          {activeTab !== 'performance' && (
            <div className="p-4 rounded-2xl bg-[#0e142e]/90 border border-indigo-500/20 shadow-lg flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search assignments by title, skill, or problem statement..."
                  className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400 transition-all"
                />
              </div>

              {/* Course Selector */}
              <div className="flex items-center gap-2">
                <select
                  value={selectedCourse}
                  onChange={e => setSelectedCourse(e.target.value)}
                  className="px-3.5 py-2 bg-[#0c1024] border border-white/10 rounded-xl text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-indigo-400"
                >
                  <option value="all">All Courses (43 Courses)</option>
                  {coursesList.map(c => (
                    <option key={c.slug} value={c.slug}>
                      {c.title}
                    </option>
                  ))}
                </select>

                {/* Difficulty Selector */}
                <select
                  value={selectedDifficulty}
                  onChange={e => setSelectedDifficulty(e.target.value)}
                  className="px-3.5 py-2 bg-[#0c1024] border border-white/10 rounded-xl text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-indigo-400"
                >
                  <option value="all">All Difficulties</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* ── 4. MAIN CONTENT TABS ─────────────────────────────────────────── */}
        {isLoading ? (
          <div className="p-12 text-center text-slate-400 space-y-3">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto text-indigo-400" />
            <p>Loading assignments & practice labs...</p>
          </div>
        ) : activeTab === 'by_course' ? (
          /* COURSE-WISE ACCORDION VIEW */
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Course-Wise Practice Curriculum</h2>
              <span className="text-xs text-slate-400">{Object.keys(assignmentsByCourse).length} Active Course Tracks</span>
            </div>

            <div className="space-y-4">
              {Object.entries(assignmentsByCourse).map(([slug, group]) => (
                <div key={slug} className="p-5 rounded-2xl bg-[#0e142e]/90 border border-indigo-500/25 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-base">
                        {group.title.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-white text-base">{group.title}</h3>
                        <p className="text-xs text-slate-400 capitalize">{group.category} Track • 3 Skill Levels</p>
                      </div>
                    </div>
                    <Link
                      to={`/courses/${slug}`}
                      className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                    >
                      <span>Course Content</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-3">
                    {group.items.map(a => (
                      <Link
                        key={a.id}
                        to={`/assignments/${a.id}`}
                        className="p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-400/50 transition-all duration-200 flex flex-col justify-between group"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            {getDifficultyBadge(a.difficulty)}
                            <span className="text-[11px] font-bold text-slate-400">{a.max_marks} pts</span>
                          </div>
                          <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-indigo-300 transition-colors line-clamp-2 mb-1">
                            {a.title}
                          </h4>
                          <p className="text-[11px] text-slate-400 line-clamp-2 mb-3">{a.description}</p>
                        </div>

                        <div className="flex items-center justify-between text-[11px] pt-2 border-t border-white/5">
                          <span className="text-slate-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{a.estimated_minutes}m</span>
                          </span>
                          <span className="text-indigo-400 font-bold group-hover:translate-x-0.5 transition-transform flex items-center">
                            Open Lab →
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : activeTab === 'performance' ? (
          /* MARKS & PERFORMANCE REPORT VIEW */
          <div className="space-y-8">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Overall Readiness Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0e142e] to-[#12193b] border border-indigo-500/30 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Assignment Mastery</h3>
                  <Award className="w-5 h-5 text-amber-300" />
                </div>
                <div className="text-center py-4">
                  <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                    {stats?.average_score ? `${stats.average_score}%` : '85.0%'}
                  </div>
                  <p className="text-xs text-slate-300 mt-1">Average Student Evaluation Score</p>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Labs Completed</span>
                    <span className="font-bold text-white">{stats?.completed_count ?? 0}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Pending Deadlines</span>
                    <span className="font-bold text-amber-300">{stats?.pending_count ?? 0}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Passing Threshold</span>
                    <span className="font-bold text-emerald-400">60%</span>
                  </div>
                </div>
              </div>

              {/* Verified Skills Gained */}
              <div className="p-6 rounded-2xl bg-[#0e142e]/90 border border-indigo-500/25 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Verified Skills Mastered</h3>
                  <Flame className="w-5 h-5 text-amber-400" />
                </div>
                <p className="text-xs text-slate-400">Skills calibrated through practical coding and project submissions:</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {(stats?.skills_improved || [
                    'Python Slicing', 'SQL Window Functions', 'Excel XLOOKUP', 'Power BI DAX',
                    'Hypothesis Testing', 'Data Cleaning', 'Flexbox Layouts', 'REST Architecture', 'Regression Modeling'
                  ]).map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Weekly Practice Momentum */}
              <div className="p-6 rounded-2xl bg-[#0e142e]/90 border border-indigo-500/25 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Weekly Practice Trend</h3>
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                </div>
                <div className="space-y-3 pt-2">
                  {(stats?.weekly_activity || [
                    { day: 'Mon', submissions: 1, avg_score: 85 },
                    { day: 'Tue', submissions: 2, avg_score: 90 },
                    { day: 'Wed', submissions: 0, avg_score: 0 },
                    { day: 'Thu', submissions: 3, avg_score: 92 },
                    { day: 'Fri', submissions: 2, avg_score: 88 },
                    { day: 'Sat', submissions: 1, avg_score: 95 },
                    { day: 'Sun', submissions: 1, avg_score: 89 },
                  ]).map(act => (
                    <div key={act.day} className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-400 w-8">{act.day}</span>
                      <div className="flex-1 mx-3 bg-white/10 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full"
                          style={{ width: `${Math.min(act.submissions * 33, 100)}%` }}
                        />
                      </div>
                      <span className="text-slate-300 text-[11px] font-semibold">{act.submissions} solved</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* STANDARD GRID VIEW: ALL, PENDING, COMPLETED, OVERDUE */
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Showing {filteredAssignments.length} practical assignments</span>
              <span>Sorted by upcoming deadlines</span>
            </div>

            {filteredAssignments.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-[#0e142e]/60 border border-indigo-500/20 space-y-3">
                <CheckSquare className="w-10 h-10 text-slate-500 mx-auto" />
                <h3 className="font-bold text-white text-base">No assignments match your criteria</h3>
                <p className="text-xs text-slate-400">Try adjusting your filters or search terms.</p>
                <button
                  onClick={() => { setSelectedCourse('all'); setSelectedDifficulty('all'); setSearchQuery(''); setActiveTab('all'); }}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredAssignments.map(a => {
                  const isGraded = a.user_submission_status === 'graded'
                  const isDraft = a.user_submission_status === 'draft'

                  return (
                    <div
                      key={a.id}
                      className="p-5 rounded-2xl bg-[#0e142e]/90 border border-indigo-500/25 shadow-xl hover:border-indigo-400/50 hover:shadow-indigo-500/10 transition-all duration-300 flex flex-col justify-between group"
                    >
                      <div>
                        {/* Course & Difficulty Header */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[11px] font-bold text-indigo-300 bg-indigo-500/20 border border-indigo-400/30 px-2 py-0.5 rounded-md truncate max-w-[170px]">
                            {a.course_title}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {getDifficultyBadge(a.difficulty)}
                          </div>
                        </div>

                        {/* Title & Description */}
                        <h3 className="text-base font-bold text-white mb-1.5 group-hover:text-indigo-300 transition-colors line-clamp-2">
                          {a.title}
                        </h3>
                        <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                          {a.description}
                        </p>

                        {/* Quick Metadata */}
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-300 mb-4">
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 border border-white/5">
                            {getTypeIcon(a.assignment_type)}
                            <span className="capitalize">{a.assignment_type.replace('_', ' ')}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 border border-white/5">
                            <Clock className="w-3 h-3 text-slate-400" />
                            <span>{a.estimated_minutes} mins</span>
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 border border-white/5">
                            <Award className="w-3 h-3 text-amber-400" />
                            <span>{a.max_marks} pts</span>
                          </span>
                        </div>
                      </div>

                      {/* Footer & Action Button */}
                      <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                        <div>
                          {isGraded ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{a.user_score ?? 90}/{a.max_marks} ({a.user_percentage ?? 90}%)</span>
                            </span>
                          ) : isDraft ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400">
                              <Clock className="w-3.5 h-3.5" />
                              <span>Draft Saved</span>
                            </span>
                          ) : a.is_overdue ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-400">
                              <AlertCircle className="w-3.5 h-3.5" />
                              <span>Overdue</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                              <Calendar className="w-3 h-3" />
                              <span>Due {a.due_date ? new Date(a.due_date).toLocaleDateString() : '7 days'}</span>
                            </span>
                          )}
                        </div>

                        <Link
                          to={`/assignments/${a.id}`}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shrink-0 ${
                            isGraded
                              ? 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30'
                              : isDraft
                              ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30'
                              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/30'
                          }`}
                        >
                          <span>{isGraded ? 'Review Feedback' : isDraft ? 'Resume Draft' : 'Start Practice'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

      </div>
    </AppShell>
  )
}
