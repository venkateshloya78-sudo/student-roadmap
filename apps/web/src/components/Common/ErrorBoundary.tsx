import React, { Component, ErrorInfo, ReactNode } from 'react'
import { AlertTriangle, RefreshCw, Home, ShieldCheck, Copy, Check, Wrench } from 'lucide-react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
  errorInfo: ErrorInfo | null
  showDetails: boolean
  copied: boolean
  isRecurring: boolean
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
    showDetails: false,
    copied: false,
    isRecurring: false,
  }

  public static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught render error:', error, errorInfo)
    this.setState({ errorInfo })

    try {
      const count = parseInt(sessionStorage.getItem('srm_crash_count') || '0', 10) + 1
      sessionStorage.setItem('srm_crash_count', String(count))
      if (count >= 2) {
        this.setState({ isRecurring: true })
      }
    } catch {}
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null })
    window.location.reload()
  }

  private handleAutoRepair = () => {
    try {
      // Clear corrupt sessions, cached state, and stale tokens that cause repeated render crashes
      sessionStorage.clear();
      localStorage.removeItem('access_token');
      for (const key of Object.keys(localStorage)) {
        if (
          key.startsWith('srm_') ||
          key.startsWith('vite-') ||
          key.startsWith('studyhub_') ||
          key.startsWith('sr_')
        ) {
          localStorage.removeItem(key);
        }
      }
      if ('caches' in window) {
        caches.keys().then((keys) => {
          keys.forEach((k) => caches.delete(k));
        }).catch(() => {});
      }
    } catch {}
    window.location.href = '/';
  }

  private handleCopyError = () => {
    try {
      const summary = `Error: ${this.state.error?.name || 'Error'}: ${this.state.error?.message || 'Unknown'}\nLocation: ${window.location.href}\nStack:\n${this.state.error?.stack || ''}\nComponentStack:\n${this.state.errorInfo?.componentStack || ''}`
      navigator.clipboard.writeText(summary)
      this.setState({ copied: true })
      setTimeout(() => this.setState({ copied: false }), 2500)
    } catch {}
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4 selection:bg-indigo-500 selection:text-white">
          <div className="max-w-lg w-full bg-slate-900 border border-white/10 rounded-3xl p-6 sm:p-8 text-center shadow-2xl space-y-5">
            {/* Warning Icon Badge */}
            <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shadow-lg shadow-amber-500/10">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight mb-2">
                Application Recovered from Error
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md mx-auto">
                An unexpected issue was caught by the safety system. Your browser state can be automatically repaired below to resume smoothly.
              </p>
            </div>

            {/* Recurring Error Detection Notice */}
            {this.state.isRecurring && (
              <div className="p-3 bg-indigo-950/70 border border-indigo-500/40 rounded-2xl text-left flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-bold text-indigo-200">Self-Healing Mode Activated</p>
                  <p className="text-indigo-300/80 text-[11px] mt-0.5">
                    Repeated crashes detected. Clicking <strong>Auto-Repair & Clean Launch</strong> will purge stale cached data and restore normal operation immediately.
                  </p>
                </div>
              </div>
            )}

            {/* Error Message Details Box */}
            {this.state.error && (
              <div className="text-left bg-black/40 border border-rose-500/30 rounded-2xl p-4 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-rose-400 break-words pr-2">
                    {this.state.error.name}: {this.state.error.message}
                  </p>
                  <button
                    type="button"
                    onClick={this.handleCopyError}
                    className="inline-flex items-center gap-1 text-[11px] px-2 py-1 bg-white/5 hover:bg-white/10 rounded-lg text-slate-300 shrink-0 transition"
                  >
                    {this.state.copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{this.state.copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => this.setState({ showDetails: !this.state.showDetails })}
                    className="text-[11px] text-indigo-400 hover:underline cursor-pointer"
                  >
                    {this.state.showDetails ? 'Hide technical trace ▲' : 'Show technical trace ▼'}
                  </button>

                  {this.state.showDetails && (
                    <pre className="mt-2 text-[10px] text-slate-400 overflow-x-auto max-h-36 p-2.5 bg-black/70 rounded-xl border border-white/5 font-mono whitespace-pre-wrap leading-tight">
                      {this.state.error.stack}
                      {this.state.errorInfo?.componentStack}
                    </pre>
                  )}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
              <button
                type="button"
                onClick={this.handleAutoRepair}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-600/30 cursor-pointer"
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>Auto-Repair & Clean Launch</span>
              </button>

              <button
                type="button"
                onClick={this.handleReset}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reload Page</span>
              </button>

              <a
                href="/"
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all border border-white/10"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Homepage</span>
              </a>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export function SectionErrorBoundary({ children, title = 'This section' }: { children: ReactNode; title?: string }) {
  return (
    <ErrorBoundary
      fallback={
        <div className="rounded-2xl p-6 bg-slate-900 border border-slate-800 text-center space-y-3 my-4">
          <div className="w-10 h-10 mx-auto rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <p className="text-sm font-semibold text-slate-200">{title} encountered a display issue</p>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            You can continue using the rest of the application without interruption.
          </p>
          <div className="flex items-center justify-center gap-2 pt-2">
            <button
              onClick={() => window.location.reload()}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
            >
              Reload
            </button>
          </div>
        </div>
      }
    >
      {children}
    </ErrorBoundary>
  )
}
