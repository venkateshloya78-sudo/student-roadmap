import { useNavigate, Link, useLocation } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import api from '../../lib/api'
import { clearToken, isLoggedIn } from '../../lib/auth'
import { useEffect, useState } from 'react'
import { FloatingAssistantWidget } from '../Assistant/FloatingAssistantWidget'
import ErrorBoundary from '../Common/ErrorBoundary'
import { useLanguage } from '../../i18n/LanguageContext'
import LanguageSelector from '../Common/LanguageSelector'
import Logo from '../Common/Logo'
import {
  LayoutDashboard,
  Compass,
  Map,
  GraduationCap,
  Sparkles,
  User,
  LogOut,
  ChevronRight,
  Flame,
  Search,
  Bell,
  FileText,
  Landmark,
  CheckSquare,
  CalendarClock,
  Library,
  MoreHorizontal,
  X,
  Menu
} from 'lucide-react'

export default function AppShell({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { t } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { label: t('nav.dashboard', 'Dashboard'), href: '/dashboard', icon: LayoutDashboard },
    { label: t('nav.careers', 'Careers'), href: '/careers', icon: Compass },
    { label: t('nav.govtJobs', 'Govt Jobs & Exams'), href: '/govt-jobs', icon: Landmark, badge: 'HOT' },
    { label: t('nav.roadmap', 'My Roadmap'), href: '/roadmaps', icon: Map },
    { label: t('nav.courses', 'Courses'), href: '/courses', icon: GraduationCap },
    { label: t('nav.studyHub', 'Study Hub'), href: '/study-hub', icon: Library, badge: 'ALL-IN-ONE' },
    { label: t('nav.studyPlanner', 'Study Planner'), href: '/study-planner', icon: CalendarClock, badge: 'SMART' },
    { label: t('nav.assignments', 'Assignments & Practice'), href: '/assignments', icon: CheckSquare, badge: 'PRACTICE' },
    { label: t('nav.resume', 'AI Resume'), href: '/resumes', icon: FileText, badge: 'NEW' },
    { label: t('nav.assistant', 'AI Assistant'), href: '/assistant', icon: Sparkles, badge: 'AI' },
    { label: t('nav.profile', 'Profile'), href: '/profile', icon: User },
  ]

  // Top 4 primary tabs for mobile bottom navigation + 1 menu drawer trigger
  const mobilePrimaryNav = [
    { label: 'Home', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Roadmap', href: '/roadmaps', icon: Map },
    { label: 'Courses', href: '/courses', icon: GraduationCap },
    { label: 'Study Hub', href: '/study-hub', icon: Library },
  ]

  useEffect(() => {
    if (!isLoggedIn()) navigate('/login')
  }, [])

  const { data: me } = useQuery({
    queryKey: ['me'],
    queryFn: () => api.get('/auth/me').then(r => r.data),
    retry: false,
  })

  const handleLogout = () => {
    clearToken()
    navigate('/login')
  }

  const isRouteActive = (href: string) => {
    if (href === '/dashboard') {
      return location.pathname === '/dashboard'
    }
    return location.pathname.startsWith(href)
  }

  const userInitial = me?.user?.email?.[0]?.toUpperCase() || 'S'
  const userDisplayName = me?.user?.email?.split('@')[0] || 'Student'

  const isDashboard = location.pathname === '/dashboard'

  return (
    <div className={`min-h-screen ${isDashboard ? 'bg-[#070914] text-slate-100' : 'bg-slate-50 text-slate-900'} flex selection:bg-indigo-500 selection:text-white`}>
      {/* Sleek Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-[#0a0e20] backdrop-blur-xl border-r border-indigo-950/60 fixed inset-y-0 left-0 z-30 shadow-2xl">
        {/* Brand Header */}
        <div className="h-18 px-5 border-b border-indigo-950/60 flex items-center justify-between">
          <Logo href="/dashboard" size="md" variant="dark" showTagline={true} />
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Platform Menu
          </div>
          {navItems.map(item => {
            const active = isRouteActive(item.href)
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  active
                    ? 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 text-white font-bold shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-gradient-to-b from-cyan-400 to-indigo-400 rounded-r-full shadow-xs shadow-cyan-400" />
                )}
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
                    active
                      ? 'bg-white/20 text-white shadow-xs'
                      : 'text-slate-400 group-hover:text-white group-hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="flex-1 truncate">{item.label}</span>
                {item.badge && (
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-xs">
                    {item.badge}
                  </span>
                )}
                {active && (
                  <ChevronRight className="w-3.5 h-3.5 text-white/70 ml-auto" />
                )}
              </Link>
            )
          })}

          {/* Quick Streak / Pro Card in Sidebar */}
          <div className="pt-4 px-2">
            <div className="p-3.5 rounded-xl bg-gradient-to-br from-indigo-950/60 via-purple-950/40 to-[#0c1024] border border-indigo-500/20 text-xs">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-amber-400/20 text-amber-300">
                  <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                </span>
                <span className="font-bold text-white text-xs">Learning Momentum</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-snug">
                Study daily to unlock interview blueprints and industry certifications.
              </p>
            </div>
          </div>
        </nav>

        {/* Language Selector in Sidebar */}
        <div className="px-4 py-2 border-t border-indigo-950/60">
          <LanguageSelector variant="sidebar" />
        </div>

        {/* User Footer Profile */}
        <div className="p-3 border-t border-indigo-950/60 bg-[#070914]/80">
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors duration-150 border border-transparent hover:border-indigo-500/20">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-xs font-bold shadow-md shadow-indigo-600/30">
                {userInitial}
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-[#0a0e20]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate capitalize">{userDisplayName}</p>
              <p className="text-[10px] text-slate-400 capitalize">{me?.user?.role || 'Student Scholar'}</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
              title={t('nav.signOut', 'Sign out')}
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Topbar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 bg-[#0a0e20]/95 backdrop-blur-xl border-b border-indigo-950/60 h-14 flex items-center px-3.5 gap-2 shadow-lg text-white">
        <Logo href="/dashboard" size="xs" variant="dark" showTagline={false} />
        <div className="flex-1" />
        <LanguageSelector variant="compact" />
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-slate-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
          title="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5 text-indigo-400" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Slide-Up Full Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-sm animate-fadeIn" onClick={() => setMobileMenuOpen(false)}>
          <div 
            className="absolute bottom-16 left-0 right-0 max-h-[75vh] bg-[#0c1024] border-t border-indigo-500/30 rounded-t-3xl p-5 overflow-y-auto space-y-3 shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
                  {userInitial}
                </div>
                <div>
                  <p className="text-sm font-bold text-white capitalize">{userDisplayName}</p>
                  <p className="text-xs text-slate-400">{me?.user?.email || 'Student'}</p>
                </div>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-white/5">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Grid of All Features */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              {navItems.map(item => {
                const active = isRouteActive(item.href)
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-2.5 p-3 rounded-xl text-xs font-semibold transition-all ${
                      active
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold shadow-md shadow-indigo-600/30'
                        : 'bg-white/5 text-slate-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                )
              })}
            </div>

            {/* Logout button */}
            <button
              onClick={handleLogout}
              className="w-full mt-2 py-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>{t('nav.signOut', 'Sign out of StudentRoadmap')}</span>
            </button>
          </div>
        </div>
      )}

      {/* Sleek 5-Tab Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#0a0e20]/95 backdrop-blur-xl border-t border-indigo-950/60 flex items-center justify-around py-1.5 px-1 shadow-2xl safe-bottom">
        {mobilePrimaryNav.map(item => {
          const active = isRouteActive(item.href)
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              to={item.href}
              className={`flex-1 flex flex-col items-center py-1 px-1 text-xs gap-1 transition-all ${
                active ? 'text-indigo-400 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <div className={`p-1.5 rounded-xl transition-all ${active ? 'bg-indigo-600/20 text-indigo-400 shadow-sm' : ''}`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="truncate text-[10px] tracking-tight">{item.label}</span>
            </Link>
          )
        })}

        {/* 5th Button: More / Menu trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`flex-1 flex flex-col items-center py-1 px-1 text-xs gap-1 transition-all ${
            mobileMenuOpen ? 'text-indigo-400 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          <div className={`p-1.5 rounded-xl transition-all ${mobileMenuOpen ? 'bg-indigo-600/20 text-indigo-400' : ''}`}>
            <MoreHorizontal className="w-4 h-4" />
          </div>
          <span className="truncate text-[10px] tracking-tight">More</span>
        </button>
      </div>

      {/* Main Content Area */}
      <main className={`flex-1 md:ml-64 pt-16 md:pt-0 pb-20 md:pb-8 min-h-screen ${isDashboard ? 'bg-[#070914]' : ''}`}>
        {children}
      </main>

      {/* Floating Gemini AI Assistant (Isolated safely to prevent page crashes) */}
      <ErrorBoundary fallback={null}>
        <FloatingAssistantWidget />
      </ErrorBoundary>
    </div>
  )
}
