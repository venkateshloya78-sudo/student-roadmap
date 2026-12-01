import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Sparkles,
  ArrowRight,
  GraduationCap,
  CheckCircle2,
  TrendingUp,
  Compass,
  BookOpen,
  Layers,
  Award,
  Zap,
  BarChart3,
  Brain,
  Clock,
  Target,
  ChevronRight,
  ShieldCheck,
  Code2,
  FileText,
  Flame,
  LayoutDashboard,
  CheckSquare,
  Settings,
  Bell,
  Globe,
  Moon,
  Briefcase,
  Star,
  Users,
  Menu,
  X
} from 'lucide-react'
import { isLoggedIn } from '../lib/auth'

const careers = [
  {
    title: 'AI/ML Engineer',
    slug: 'ai-ml-engineer',
    skills: ['Python', 'PyTorch', 'Linear Algebra', 'MLOps'],
    salary: '₹14 - 32 LPA',
    color: 'from-rose-500 via-pink-600 to-purple-600',
    badge: 'High Demand',
  },
  {
    title: 'Software Developer',
    slug: 'software-developer',
    skills: ['Data Structures', 'TypeScript', 'System Design', 'SQL'],
    salary: '₹10 - 24 LPA',
    color: 'from-indigo-500 via-purple-600 to-blue-600',
    badge: 'Popular',
  },
  {
    title: 'Cloud & DevOps Engineer',
    slug: 'cloud-engineer',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
    salary: '₹12 - 28 LPA',
    color: 'from-amber-500 via-orange-600 to-rose-600',
    badge: 'Fast Growing',
  },
  {
    title: 'Data Analyst',
    slug: 'data-analyst',
    skills: ['SQL', 'Python', 'Power BI', 'Statistics'],
    salary: '₹8 - 18 LPA',
    color: 'from-blue-500 via-cyan-600 to-teal-500',
    badge: 'Beginner Friendly',
  },
  {
    title: 'Cybersecurity Analyst',
    slug: 'cybersecurity-analyst',
    skills: ['Network Security', 'Linux', 'Ethical Hacking', 'SIEM'],
    salary: '₹11 - 25 LPA',
    color: 'from-emerald-500 via-teal-600 to-cyan-600',
    badge: 'Critical Need',
  },
  {
    title: 'UI/UX Designer',
    slug: 'ui-ux-designer',
    skills: ['Figma', 'User Research', 'Design Systems', 'Prototyping'],
    salary: '₹8 - 20 LPA',
    color: 'from-fuchsia-500 via-pink-600 to-rose-500',
    badge: 'Creative',
  },
]

export default function Landing() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'roadmap' | 'courses'>('dashboard')
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#070913] text-slate-100 selection:bg-indigo-500 selection:text-white font-sans overflow-x-hidden">
      
      {/* ───────────────────────────────────────────────────────────────────────── */}
      {/* 1. TOP NAVBAR (Smart Career Guidance)                                     */}
      {/* ───────────────────────────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#070913]/90 border-b border-indigo-950/60 shadow-lg">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 flex items-center justify-center text-white font-black text-base sm:text-lg shadow-md shadow-indigo-500/30 group-hover:scale-105 transition-transform shrink-0">
              S
            </div>
            <span className="text-sm sm:text-lg md:text-xl font-black tracking-tight text-white group-hover:text-indigo-200 transition-colors truncate">
              Smart Career <span className="text-indigo-400">Guidance</span>
            </span>
          </Link>

          {/* Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-300">
            <Link to="/" className="text-white relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-indigo-500 after:rounded-full">
              Home
            </Link>
            <Link to="/roadmaps" className="hover:text-indigo-300 transition-colors">
              Roadmap
            </Link>
            <Link to="/courses" className="hover:text-indigo-300 transition-colors">
              Courses
            </Link>
            <Link to="/skills/python" className="hover:text-indigo-300 transition-colors">
              Skills
            </Link>
            <Link to="/resumes" className="hover:text-indigo-300 transition-colors flex items-center gap-1.5">
              <span>Resume Builder</span>
              <span className="text-[10px] font-bold px-1.5 py-0.2 bg-purple-500/30 text-purple-300 border border-purple-400/40 rounded-full">
                ATS
              </span>
            </Link>
            <Link to={isLoggedIn() ? "/dashboard" : "/login"} className="hover:text-indigo-300 transition-colors">
              Dashboard
            </Link>
          </div>

          {/* Right Action Utilities */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-1.5 sm:p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              title="Toggle theme"
            >
              <Moon className="w-4 h-4" />
            </button>

            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-300 bg-white/5 border border-white/10 hover:border-white/20 transition-all cursor-pointer">
              <Globe className="w-3.5 h-3.5 text-indigo-400" />
              <span>EN</span>
              <span className="text-[10px] text-slate-500">⌵</span>
            </div>

            {isLoggedIn() ? (
              <Link
                to="/dashboard"
                className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-600/30 transition-all flex items-center gap-1.5"
              >
                <span>Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5 hidden sm:inline" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-all"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-600/30 transition-all"
                >
                  Sign Up
                </Link>
              </>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 sm:p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-indigo-400" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-indigo-950/80 bg-[#090d1f]/95 backdrop-blur-2xl px-4 py-3 space-y-1.5 shadow-2xl">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-white bg-indigo-600/20 text-indigo-300"
            >
              <LayoutDashboard className="w-4 h-4 text-indigo-400" />
              <span>Home</span>
            </Link>
            <Link
              to="/roadmaps"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5"
            >
              <Compass className="w-4 h-4 text-indigo-400" />
              <span>Career Roadmaps</span>
            </Link>
            <Link
              to="/courses"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5"
            >
              <BookOpen className="w-4 h-4 text-indigo-400" />
              <span>Courses & Learning</span>
            </Link>
            <Link
              to="/skills/python"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Skills Matrix</span>
            </Link>
            <Link
              to="/resumes"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-purple-400" />
                <span>AI Resume Builder</span>
              </div>
              <span className="text-[10px] font-bold px-1.5 py-0.5 bg-purple-500/30 text-purple-300 border border-purple-400/40 rounded-full">ATS</span>
            </Link>
            <Link
              to="/govt-jobs"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5"
            >
              <Briefcase className="w-4 h-4 text-emerald-400" />
              <span>Government Exams & Jobs</span>
            </Link>
            <Link
              to={isLoggedIn() ? "/dashboard" : "/login"}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5"
            >
              <LayoutDashboard className="w-4 h-4 text-cyan-400" />
              <span>Student Dashboard</span>
            </Link>
          </div>
        )}
      </nav>

      {/* ───────────────────────────────────────────────────────────────────────── */}
      {/* 2. HERO SECTION + EMBEDDED DASHBOARD SHOWCASE (As per reference image)   */}
      {/* ───────────────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-6 sm:pt-10 pb-16 sm:pb-20 px-3.5 sm:px-6 lg:px-8">
        {/* Ambient Nebula Glows */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-10 right-10 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* ── LEFT COLUMN: Hero Headline & Action ────────────────────────── */}
            <div className="lg:col-span-5 text-left space-y-4 sm:space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-[11px] sm:text-xs font-semibold backdrop-blur-md shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Smart Career Guidance</span>
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-black tracking-tight text-white leading-[1.12]">
                Build Your Career <br />
                with a <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Smarter</span> <br />
                Roadmap.
              </h1>

              {/* Subtitle */}
              <p className="text-slate-300 text-sm sm:text-lg leading-relaxed font-normal max-w-xl">
                Get a personalized roadmap, the right skills, top courses, and AI insights to achieve your dream career.
              </p>

              {/* Primary Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                <Link
                  to={isLoggedIn() ? "/dashboard" : "/register"}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all duration-200"
                >
                  <LayoutDashboard className="w-4 h-4 shrink-0" />
                  <span>Explore My Dashboard</span>
                  <ArrowRight className="w-4 h-4 ml-0.5 shrink-0" />
                </Link>

                <Link
                  to="/resumes"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white font-semibold text-sm border border-white/15 backdrop-blur-md transition-all duration-200"
                >
                  <FileText className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Build My Resume</span>
                </Link>
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full border-2 border-[#070913] bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-[10px] font-bold text-white shadow-xs">
                    JD
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-[#070913] bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-[10px] font-bold text-white shadow-xs">
                    AK
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-[#070913] bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-[10px] font-bold text-white shadow-xs">
                    SM
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-[#070913] bg-gradient-to-tr from-pink-500 to-rose-500 flex items-center justify-center text-[10px] font-bold text-white shadow-xs">
                    VR
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-0.5 text-amber-400 text-xs">
                    {'★★★★★'}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5 font-medium">
                    Trusted by <span className="text-slate-200 font-bold">10,000+</span> learners worldwide
                  </p>
                </div>
              </div>
            </div>

            {/* ── RIGHT COLUMN: Embedded Live Dashboard Preview (Exact Design) ── */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl bg-[#0c1024]/90 backdrop-blur-2xl border border-indigo-500/25 shadow-2xl p-4 sm:p-5 text-white overflow-hidden">
                
                {/* Subtle Glow Header */}
                <div className="flex gap-4">
                  
                  {/* Mini Sidebar */}
                  <div className="hidden sm:flex flex-col w-40 shrink-0 border-r border-white/10 pr-3 space-y-1 text-xs">
                    <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white mb-3 shadow-md">
                      A
                    </div>
                    
                    <div className="space-y-1 text-[11px] font-medium text-slate-400">
                      <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-indigo-600 text-white font-bold shadow-xs">
                        <LayoutDashboard className="w-3.5 h-3.5" />
                        <span>Dashboard</span>
                      </div>
                      <Link to="/roadmaps" className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-white/5 hover:text-slate-200 transition-colors">
                        <Compass className="w-3.5 h-3.5" />
                        <span>Roadmap</span>
                      </Link>
                      <Link to="/courses" className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-white/5 hover:text-slate-200 transition-colors">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Courses</span>
                      </Link>
                      <Link to="/skills/python" className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-white/5 hover:text-slate-200 transition-colors">
                        <Zap className="w-3.5 h-3.5" />
                        <span>Skills</span>
                      </Link>
                      <Link to="/roadmaps" className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-white/5 hover:text-slate-200 transition-colors">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>Projects</span>
                      </Link>
                      <Link to="/resumes" className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-white/5 hover:text-slate-200 transition-colors">
                        <FileText className="w-3.5 h-3.5 text-purple-400" />
                        <span>Resume Builder</span>
                      </Link>
                      <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-white/5 hover:text-slate-200 transition-colors">
                        <CheckSquare className="w-3.5 h-3.5" />
                        <span>Assessments</span>
                      </div>
                      <Link to="/dashboard" className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-white/5 hover:text-slate-200 transition-colors">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>Progress</span>
                      </Link>
                      <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-white/5 hover:text-slate-200 transition-colors">
                        <Settings className="w-3.5 h-3.5" />
                        <span>Settings</span>
                      </div>
                    </div>

                    <div className="pt-4 mt-auto">
                      <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-900/60 to-purple-900/60 border border-indigo-400/25 text-[10px]">
                        <div className="flex items-center gap-1 text-amber-300 font-bold mb-0.5">
                          <span>👑</span> Upgrade to Pro
                        </div>
                        <p className="text-[9px] text-slate-300">Unlock premium roadmap features →</p>
                      </div>
                    </div>
                  </div>

                  {/* Main Dashboard Panel */}
                  <div className="flex-1 min-w-0 space-y-4">
                    
                    {/* Top Greeting Bar */}
                    <div className="flex items-center justify-between pb-2 border-b border-white/10">
                      <div>
                        <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-1.5">
                          <span>Welcome to your Dashboard!</span>
                          <span>👋</span>
                        </h3>
                        <p className="text-xs text-slate-400">Here's your personalized career overview.</p>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <div className="relative p-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300">
                          <Bell className="w-4 h-4" />
                          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-indigo-500" />
                        </div>
                        <div className="relative">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center font-bold text-xs text-white">
                            🎓
                          </div>
                          <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-[#0c1024]" />
                        </div>
                      </div>
                    </div>

                    {/* 4 Stat Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      
                      {/* 1. Career Match */}
                      <div className="p-2.5 rounded-xl bg-white/5 border border-emerald-500/20 backdrop-blur-md flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[10px] text-slate-400">
                          <span>Career Match</span>
                          <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px]">
                            🎯
                          </div>
                        </div>
                        <div className="text-lg font-black text-white mt-1">92%</div>
                        <div className="text-[10px] font-medium text-emerald-400">Excellent Match</div>
                        {/* Mini Sparkline */}
                        <svg className="w-full h-4 mt-1 text-emerald-500/60" viewBox="0 0 50 15" fill="none">
                          <path d="M0 12 L10 10 L20 13 L30 7 L40 9 L50 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>

                      {/* 2. Skills Progress */}
                      <div className="p-2.5 rounded-xl bg-white/5 border border-sky-500/20 backdrop-blur-md flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[10px] text-slate-400">
                          <span>Skills Progress</span>
                          <div className="w-4 h-4 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center text-[10px]">
                            📊
                          </div>
                        </div>
                        <div className="text-lg font-black text-white mt-1">76%</div>
                        <div className="text-[10px] font-medium text-sky-400">Keep Learning</div>
                        {/* Mini Sparkline */}
                        <svg className="w-full h-4 mt-1 text-sky-500/60" viewBox="0 0 50 15" fill="none">
                          <path d="M0 14 L12 11 L22 8 L32 10 L42 5 L50 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>

                      {/* 3. Completed Courses */}
                      <div className="p-2.5 rounded-xl bg-white/5 border border-purple-500/20 backdrop-blur-md flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[10px] text-slate-400">
                          <span>Completed Courses</span>
                          <div className="w-4 h-4 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-[10px]">
                            📖
                          </div>
                        </div>
                        <div className="text-lg font-black text-white mt-1">12</div>
                        <div className="text-[10px] font-medium text-purple-400">Keep it up!</div>
                        {/* Mini Sparkline */}
                        <svg className="w-full h-4 mt-1 text-purple-500/60" viewBox="0 0 50 15" fill="none">
                          <path d="M0 13 L15 13 L25 10 L35 7 L50 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>

                      {/* 4. Current Streak */}
                      <div className="p-2.5 rounded-xl bg-white/5 border border-amber-500/20 backdrop-blur-md flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[10px] text-slate-400">
                          <span>Current Streak</span>
                          <div className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-[10px]">
                            🔥
                          </div>
                        </div>
                        <div className="text-lg font-black text-white mt-1">15</div>
                        <div className="text-[10px] font-medium text-amber-400">Days</div>
                        {/* Mini Sparkline */}
                        <svg className="w-full h-4 mt-1 text-amber-500/60" viewBox="0 0 50 15" fill="none">
                          <path d="M0 14 L10 12 L20 10 L30 11 L40 6 L50 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>

                    {/* Middle Section (2 Columns) */}
                    <div className="grid sm:grid-cols-2 gap-3">
                      
                      {/* Left: Your Roadmap Progress */}
                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between">
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                            Your Roadmap Progress
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white">Full Stack Developer</span>
                            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                              In Progress
                            </span>
                          </div>
                          <div className="mt-2.5">
                            <div className="flex items-center justify-between text-[10px] mb-1">
                              <span className="text-slate-400">Overall Completion</span>
                              <span className="font-bold text-indigo-300">68%</span>
                            </div>
                            <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full w-[68%]" />
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between">
                          <span className="text-[10px] text-slate-400 truncate mr-2">
                            Next: Build React Projects
                          </span>
                          <Link
                            to="/roadmaps"
                            className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[10px] shrink-0 transition-colors"
                          >
                            View Roadmap
                          </Link>
                        </div>
                      </div>

                      {/* Right: Upcoming Tasks */}
                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                            Upcoming Tasks
                          </span>
                          <Link to="/dashboard" className="text-[10px] font-medium text-indigo-400 hover:text-indigo-300">
                            View All
                          </Link>
                        </div>

                        <div className="space-y-2 text-[11px]">
                          <div className="flex items-center justify-between text-slate-300">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full border border-slate-400" />
                              <span className="truncate">Learn React Basics</span>
                            </div>
                            <span className="text-[10px] text-slate-500 shrink-0">May 20</span>
                          </div>

                          <div className="flex items-center justify-between text-slate-300">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full border border-slate-400" />
                              <span className="truncate">JavaScript ES6+</span>
                            </div>
                            <span className="text-[10px] text-slate-500 shrink-0">May 22</span>
                          </div>

                          <div className="flex items-center justify-between text-slate-300">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full border border-slate-400" />
                              <span className="truncate">Build 2 Mini Projects</span>
                            </div>
                            <span className="text-[10px] text-slate-500 shrink-0">May 25</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom: Recommended For You */}
                    <div className="pt-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          Recommended for You
                        </span>
                        <Link to="/courses" className="text-[10px] font-medium text-indigo-400 hover:text-indigo-300">
                          View All (43)
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        
                        {/* Course 1 */}
                        <Link to="/courses/web-development" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group">
                          <div className="text-xl mb-1 group-hover:scale-110 transition-transform">⚛️</div>
                          <div className="text-[10px] font-bold text-white truncate">React – Complete Guide</div>
                          <div className="flex items-center justify-between text-[9px] text-slate-400 mt-0.5">
                            <span>Udemy</span>
                            <span className="text-amber-400 font-bold">★ 4.6</span>
                          </div>
                        </Link>

                        {/* Course 2 */}
                        <Link to="/courses/api-development" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group">
                          <div className="text-xl mb-1 group-hover:scale-110 transition-transform">🟢</div>
                          <div className="text-[10px] font-bold text-white truncate">Node.js Masterclass</div>
                          <div className="flex items-center justify-between text-[9px] text-slate-400 mt-0.5">
                            <span>Coursera</span>
                            <span className="text-amber-400 font-bold">★ 4.7</span>
                          </div>
                        </Link>

                        {/* Course 3 */}
                        <Link to="/courses/sql-fundamentals" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group">
                          <div className="text-xl mb-1 group-hover:scale-110 transition-transform">🍃</div>
                          <div className="text-[10px] font-bold text-white truncate">MongoDB Complete</div>
                          <div className="flex items-center justify-between text-[9px] text-slate-400 mt-0.5">
                            <span>Udemy</span>
                            <span className="text-amber-400 font-bold">★ 4.5</span>
                          </div>
                        </Link>

                        {/* Course 4 */}
                        <Link to="/courses/software-engineering" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group">
                          <div className="text-xl mb-1 group-hover:scale-110 transition-transform">🏗️</div>
                          <div className="text-[10px] font-bold text-white truncate">System Design Basics</div>
                          <div className="flex items-center justify-between text-[9px] text-slate-400 mt-0.5">
                            <span>Educative</span>
                            <span className="text-amber-400 font-bold">★ 4.6</span>
                          </div>
                        </Link>

                      </div>
                    </div>

                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────────── */}
      {/* 3. FOUR GLOWING FEATURE CARDS (From Reference Image)                     */}
      {/* ───────────────────────────────────────────────────────────────────────── */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-indigo-950/60 bg-[#090d1c]">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            
            {/* 1. Personalized Career Roadmaps */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#10142b] to-[#0c0f20] border border-purple-500/25 hover:border-purple-500/60 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-purple-950/80 border border-purple-500/40 flex items-center justify-center text-purple-300 text-2xl mb-4 group-hover:scale-110 transition-transform">
                  🧬
                </div>
                <h3 className="font-bold text-white text-base mb-2 group-hover:text-purple-300 transition-colors">
                  Personalized Career Roadmaps
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Get a step-by-step roadmap tailored to your dream role and background.
                </p>
              </div>
              <Link
                to="/roadmaps"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-400 group-hover:text-purple-300 group-hover:translate-x-1 transition-all"
              >
                <span>Explore Roadmaps</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 2. Skill Gap Analysis */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#10142b] to-[#0c0f20] border border-sky-500/25 hover:border-sky-500/60 hover:shadow-xl hover:shadow-sky-500/10 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-sky-950/80 border border-sky-500/40 flex items-center justify-center text-sky-300 text-2xl mb-4 group-hover:scale-110 transition-transform">
                  📊
                </div>
                <h3 className="font-bold text-white text-base mb-2 group-hover:text-sky-300 transition-colors">
                  Skill Gap Analysis
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Identify your skill gaps and get AI recommendations to bridge them effectively.
                </p>
              </div>
              <Link
                to="/skills/python"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 group-hover:text-sky-300 group-hover:translate-x-1 transition-all"
              >
                <span>Analyze Skills</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 3. Structured Learning Courses */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#10142b] to-[#0c0f20] border border-emerald-500/25 hover:border-emerald-500/60 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-300 text-2xl mb-4 group-hover:scale-110 transition-transform">
                  🎓
                </div>
                <h3 className="font-bold text-white text-base mb-2 group-hover:text-emerald-300 transition-colors">
                  Structured Learning Courses
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Curated courses and resources to help you learn and grow faster.
                </p>
              </div>
              <Link
                to="/courses"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 group-hover:text-emerald-300 group-hover:translate-x-1 transition-all"
              >
                <span>Browse Courses</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 4. Smart AI Resume Builder */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#10142b] to-[#0c0f20] border border-amber-500/25 hover:border-amber-500/60 hover:shadow-xl hover:shadow-amber-500/10 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-950/80 border border-amber-500/40 flex items-center justify-center text-amber-300 text-2xl mb-4 group-hover:scale-110 transition-transform">
                  📄
                </div>
                <h3 className="font-bold text-white text-base mb-2 group-hover:text-amber-300 transition-colors">
                  Smart AI Resume Builder
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Create professional, ATS-friendly resumes in just a few clicks with AI.
                </p>
              </div>
              <Link
                to="/resumes"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 group-hover:text-amber-300 group-hover:translate-x-1 transition-all"
              >
                <span>Build Resume</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────────── */}
      {/* 4. FOUR STATS BANNER (From Reference Image)                              */}
      {/* ───────────────────────────────────────────────────────────────────────── */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-y border-white/5 bg-[#060813]">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 text-2xl group-hover:scale-110 transition-transform">
              👤
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-white">10,000+</div>
              <div className="text-xs text-slate-400 font-medium">Active Learners</div>
            </div>
          </div>

          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-2xl group-hover:scale-110 transition-transform">
              📖
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-white">25,000+</div>
              <div className="text-xs text-slate-400 font-medium">Roadmaps Generated</div>
            </div>
          </div>

          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-2xl group-hover:scale-110 transition-transform">
              🎓
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-white">2,000+</div>
              <div className="text-xs text-slate-400 font-medium">Courses Available</div>
            </div>
          </div>

          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 text-2xl group-hover:scale-110 transition-transform">
              🏆
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-white">95%</div>
              <div className="text-xs text-slate-400 font-medium">User Satisfaction Rate</div>
            </div>
          </div>

        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────────── */}
      {/* 5. 12 HIGH-IMPACT CAREER BLUEPRINTS                                      */}
      {/* ───────────────────────────────────────────────────────────────────────── */}
      <section id="careers" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#090d1c]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
            <div>
              <span className="px-3 py-1 rounded-full bg-purple-500/15 text-purple-300 text-xs font-bold uppercase tracking-wider border border-purple-500/30">
                12 High-Impact Pathways
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 mb-2">
                Curated Career Blueprints
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Explore in-demand roles mapped with salary expectations and essential competencies.
              </p>
            </div>
            <Link
              to="/careers"
              className="mt-4 sm:mt-0 inline-flex items-center text-sm font-semibold text-indigo-400 hover:text-indigo-300 group"
            >
              <span>View all 12 paths</span>
              <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {careers.map(c => (
              <Link
                key={c.slug}
                to={`/careers/${c.slug}`}
                className="p-6 rounded-2xl bg-[#0e1329] border border-white/10 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-white font-black text-lg shadow-md group-hover:scale-105 transition-all duration-300`}>
                      {c.title[0]}
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/5 text-slate-300 border border-white/10">
                      {c.badge}
                    </span>
                  </div>

                  <h3 className="font-bold text-white text-lg mb-1 group-hover:text-indigo-300 transition-colors">
                    {c.title}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-400 mb-4">
                    Est. {c.salary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {c.skills.map(s => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/5 text-slate-300 group-hover:bg-indigo-500/20 group-hover:text-indigo-200 transition-colors"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-indigo-400 group-hover:text-indigo-300">
                  <span>Explore Curriculum & Roadmap</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────────── */}
      {/* 6. CALL TO ACTION                                                        */}
      {/* ───────────────────────────────────────────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#070913]">
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-20 -z-10" />
          <div className="rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 p-10 sm:p-14 text-center text-white shadow-2xl relative overflow-hidden border border-indigo-500/30">
            <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-indigo-200 text-xs font-semibold uppercase tracking-wider mb-6 border border-white/15">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              100% Free For All Students
            </span>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4 leading-tight">
              Ready to take control of your career?
            </h2>
            <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto mb-8 font-light leading-relaxed">
              Join thousands of students who traded guesswork for structured, prerequisite-grounded learning roadmaps.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to={isLoggedIn() ? "/dashboard" : "/register"}
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:from-indigo-500 hover:to-purple-500 shadow-xl transition-all duration-200 hover:-translate-y-0.5"
              >
                Create your free roadmap →
              </Link>
              <Link
                to="/resumes"
                className="w-full sm:w-auto px-6 py-3.5 bg-white/10 text-white font-medium rounded-xl hover:bg-white/20 transition-all border border-white/20"
              >
                Build ATS Resume Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────────── */}
      {/* 7. CLEAN MODERN FOOTER                                                   */}
      {/* ───────────────────────────────────────────────────────────────────────── */}
      <footer className="py-12 border-t border-white/10 bg-[#060813]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-black text-sm">
                S
              </div>
              <span className="text-sm font-bold text-white">Smart Career Guidance & Personalized Roadmap</span>
            </div>

            <div className="flex items-center gap-6 text-xs text-slate-400 font-medium">
              <Link to="/courses" className="hover:text-indigo-400 transition-colors">Courses</Link>
              <Link to="/roadmaps" className="hover:text-indigo-400 transition-colors">Roadmaps</Link>
              <Link to="/careers" className="hover:text-indigo-400 transition-colors">Careers</Link>
              <Link to="/resumes" className="hover:text-indigo-400 transition-colors">Resume Builder</Link>
              <Link to="/login" className="hover:text-indigo-400 transition-colors">Sign in</Link>
            </div>

            <div className="text-xs text-slate-500">
              © 2026 Smart Career Guidance & Personalized Roadmap. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}
