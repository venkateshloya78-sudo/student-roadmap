import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../lib/api'
import AppShell from '../components/Layout/AppShell'
import {
  ArrowLeft,
  Play,
  Save,
  Send,
  UploadCloud,
  FileText,
  Clock,
  Award,
  CheckCircle2,
  XCircle,
  AlertCircle,
  HelpCircle,
  Code2,
  FileSpreadsheet,
  Check,
  RotateCcw,
  Sparkles,
  BookOpen,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  Cpu
} from 'lucide-react'

interface TestCase {
  input: string
  expected: string
  is_public?: boolean
  description?: string
}

interface RubricItem {
  criterion: string
  max_marks: number
  description?: string
}

interface QuestionItem {
  id?: string
  task?: string
  title?: string
  description?: string
  marks?: number
  expected_output?: string
}

interface AssignmentDetail {
  id: string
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
  starter_code?: string
  code_language?: string
  hints: string[]
  questions: QuestionItem[]
  test_cases: TestCase[]
  rubric: RubricItem[]
  user_submission_status?: string
  user_score?: number
  user_percentage?: number
  user_submission_id?: string
  is_overdue: boolean
}

interface TestResult {
  test_idx: number
  passed: boolean
  input: string
  expected: string
  actual: string
  execution_time_ms: number
  explanation?: string
}

interface CodeRunResult {
  success: boolean
  output?: string
  error?: string
  execution_time_ms: number
  test_results: TestResult[]
  passed_count: number
  total_tests: number
  summary: string
}

interface SubmissionResult {
  id: string
  status: string
  score?: number
  max_score?: number
  percentage?: number
  passed?: boolean
  feedback?: string
  mistakes_explanation?: string
  improvement_suggestions?: string
  recommended_topics?: string[]
  test_results?: TestResult[]
  criterion_scores?: Array<{ criterion: string; awarded_marks: number; max_marks: number; feedback: string }>
}

export default function AssignmentWorkspace() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  // Form states
  const [codeSolution, setCodeSolution] = useState<string>('')
  const [contentText, setContentText] = useState<string>('')
  const [activeTab, setActiveTab] = useState<'editor' | 'written' | 'upload'>('editor')
  const [openHints, setOpenHints] = useState<boolean>(false)
  const [selectedHintIdx, setSelectedHintIdx] = useState<number | null>(null)

  // Execution & feedback states
  const [runResult, setRunResult] = useState<CodeRunResult | null>(null)
  const [isRunningCode, setIsRunningCode] = useState<boolean>(false)
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null)
  const [draftSavedToast, setDraftSavedToast] = useState<string | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState<boolean>(false)
  const [uploadedFilesList, setUploadedFilesList] = useState<Array<{ filename: string; file_url: string; file_size: number }>>([])

  // Fetch Assignment Details
  const { data: assignment, isLoading, error } = useQuery<AssignmentDetail>({
    queryKey: ['assignment', id],
    queryFn: async () => {
      const res = await api.get(`/assignments/${id}`)
      return res.data
    },
    enabled: Boolean(id),
  })

  // Initialize starter code when assignment loads
  useEffect(() => {
    if (assignment) {
      if (!codeSolution && assignment.starter_code) {
        setCodeSolution(assignment.starter_code)
      }
      if (assignment.assignment_type === 'written' || assignment.assignment_type === 'project') {
        setActiveTab('written')
      }
    }
  }, [assignment])

  // Fetch past submissions if any
  const { data: pastSubmissions } = useQuery<SubmissionResult[]>({
    queryKey: ['assignment-submissions', id],
    queryFn: async () => {
      const res = await api.get(`/assignments/${id}/submissions`)
      return res.data
    },
    enabled: Boolean(id),
  })

  useEffect(() => {
    if (pastSubmissions && pastSubmissions.length > 0 && !submissionResult) {
      const latest = pastSubmissions[0]
      if (latest.status === 'graded' || latest.status === 'submitted') {
        setSubmissionResult(latest)
      }
    }
  }, [pastSubmissions])

  // Run Test Cases Mutation
  const handleRunCode = async () => {
    if (!id || !codeSolution.trim()) return
    setIsRunningCode(true)
    setRunResult(null)
    try {
      const res = await api.post(`/assignments/${id}/run-code`, {
        code: codeSolution,
        language: assignment?.code_language || 'python',
      })
      setRunResult(res.data)
    } catch (err: any) {
      setRunResult({
        success: false,
        error: err.response?.data?.detail || err.message || 'Execution error occurred',
        execution_time_ms: 0,
        test_results: [],
        passed_count: 0,
        total_tests: 0,
        summary: 'Error executing code in sandbox.',
      })
    } finally {
      setIsRunningCode(false)
    }
  }

  // Save Draft Mutation
  const handleSaveDraft = async () => {
    if (!id) return
    try {
      await api.post(`/assignments/${id}/draft`, {
        code_solution: codeSolution,
        content_text: contentText,
        code_language: assignment?.code_language || 'python',
      })
      setDraftSavedToast('Draft saved successfully!')
      setTimeout(() => setDraftSavedToast(null), 3000)
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Failed to save draft.')
    }
  }

  // Handle File Upload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !id) return
    if (file.size > 15 * 1024 * 1024) {
      alert('File size exceeds 15MB limit.')
      return
    }
    setIsUploading(true)
    setSelectedFile(file)
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await api.post(`/assignments/${id}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      setUploadedFilesList(prev => [...prev, res.data])
      setDraftSavedToast(`Uploaded "${file.name}"!`)
      setTimeout(() => setDraftSavedToast(null), 3000)
    } catch (err: any) {
      alert(err.response?.data?.detail || 'File upload failed')
    } finally {
      setIsUploading(false)
    }
  }

  // Final Submit Mutation
  const submitMutation = useMutation({
    mutationFn: async () => {
      const res = await api.post(`/assignments/${id}/submit`, {
        code_solution: codeSolution,
        content_text: contentText,
        code_language: assignment?.code_language || 'python',
      })
      return res.data
    },
    onSuccess: (data) => {
      setSubmissionResult(data)
      queryClient.invalidateQueries({ queryKey: ['assignment', id] })
      queryClient.invalidateQueries({ queryKey: ['assignments'] })
      queryClient.invalidateQueries({ queryKey: ['assignment-stats'] })
    },
    onError: (err: any) => {
      alert(err.response?.data?.detail || 'Submission evaluation failed.')
    },
  })

  if (isLoading) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
          <div className="w-12 h-12 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin" />
          <p className="text-slate-400 text-sm">Loading Assignment Workspace & Sandbox...</p>
        </div>
      </AppShell>
    )
  }

  if (error || !assignment) {
    return (
      <AppShell>
        <div className="max-w-xl mx-auto my-16 p-8 rounded-2xl bg-white/5 border border-white/10 text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-rose-400 mx-auto" />
          <h2 className="text-xl font-bold text-white">Assignment Not Found</h2>
          <p className="text-slate-400 text-sm">The requested assignment could not be loaded or may not be published yet.</p>
          <Link
            to="/assignments"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Assignments</span>
          </Link>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="space-y-6 max-w-7xl mx-auto pb-16">
        {/* TOP BAR / NAVIGATION */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Link
              to="/assignments"
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-all flex items-center justify-center"
              title="Return to Assignments"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 mb-0.5">
                <span>{assignment.course_title}</span>
                <span>•</span>
                <span className="capitalize">{assignment.category}</span>
              </div>
              <h1 className="text-lg sm:text-2xl font-black text-white tracking-tight">{assignment.title}</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {draftSavedToast && (
              <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg flex items-center gap-1.5 animate-fadeIn">
                <Check className="w-3.5 h-3.5" />
                <span>{draftSavedToast}</span>
              </span>
            )}

            <button
              onClick={handleSaveDraft}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 text-xs font-semibold flex items-center gap-2 transition-all"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Draft</span>
            </button>

            <button
              onClick={() => submitMutation.mutate()}
              disabled={submitMutation.isPending}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-2 transition-all disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitMutation.isPending ? 'Evaluating...' : 'Submit & Grade'}</span>
            </button>
          </div>
        </div>

        {/* 2-COLUMN WORKSPACE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT COLUMN: Instructions, Tasks, Test Cases, Rubric, Hints (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            {/* Metadata Card */}
            <div className="p-5 rounded-2xl bg-[#0e142e]/90 border border-indigo-500/25 shadow-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border ${
                  assignment.difficulty === 'beginner'
                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                    : assignment.difficulty === 'intermediate'
                    ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                    : 'bg-rose-500/15 text-rose-400 border-rose-500/30'
                }`}>
                  {assignment.difficulty} Level
                </span>

                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <span className="flex items-center gap-1 font-semibold text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{assignment.estimated_minutes} mins</span>
                  </span>
                  <span className="flex items-center gap-1 font-bold text-amber-300">
                    <Award className="w-3.5 h-3.5" />
                    <span>{assignment.max_marks} marks</span>
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Overview</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{assignment.description}</p>
              </div>

              {assignment.learning_objectives?.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Learning Objectives</span>
                  </h4>
                  <ul className="space-y-1.5">
                    {assignment.learning_objectives.map((obj, i) => (
                      <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Step-by-Step Instructions & Detailed Tasks */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4">
              <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-indigo-400" />
                <span>Instructions & Tasks</span>
              </h3>
              
              <div className="text-xs sm:text-sm text-slate-300 whitespace-pre-line leading-relaxed bg-[#0b0f24] p-4 rounded-xl border border-white/10">
                {assignment.instructions}
              </div>

              {/* Specific Question Breakdown */}
              {assignment.questions && assignment.questions.length > 0 && (
                <div className="space-y-3 mt-4">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Required Exercises</h4>
                  {assignment.questions.map((q, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">Exercise {idx + 1}: {q.title || q.task}</span>
                        {q.marks && <span className="text-[11px] font-semibold text-amber-300">+{q.marks} pts</span>}
                      </div>
                      {q.description && <p className="text-xs text-slate-300">{q.description}</p>}
                      {q.expected_output && (
                        <div className="text-[11px] font-mono bg-black/40 p-2 rounded border border-white/5 text-emerald-300">
                          Expected: {q.expected_output}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Test Cases Accordion / Reference */}
            {assignment.test_cases && assignment.test_cases.length > 0 && (
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <h3 className="text-xs font-bold text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Public Test Cases & Verification</span>
                </h3>
                <div className="space-y-2">
                  {assignment.test_cases.map((tc, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-[#0b0f24] border border-white/10 text-xs font-mono space-y-1">
                      <div className="text-[11px] font-bold text-slate-400">Test Case #{idx + 1} {tc.description && `(${tc.description})`}</div>
                      <div className="text-slate-300"><span className="text-indigo-400 font-bold">Input:</span> {tc.input || 'None'}</div>
                      <div className="text-slate-300"><span className="text-emerald-400 font-bold">Expected Output:</span> {tc.expected}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Hints Section */}
            {assignment.hints && assignment.hints.length > 0 && (
              <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-3">
                <button
                  onClick={() => setOpenHints(!openHints)}
                  className="w-full flex items-center justify-between text-xs font-bold text-amber-300 uppercase tracking-wider"
                >
                  <span className="flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-amber-400" />
                    <span>Need Help? Hints ({assignment.hints.length})</span>
                  </span>
                  {openHints ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>

                {openHints && (
                  <div className="space-y-2 pt-2 animate-fadeIn">
                    {assignment.hints.map((hint, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-[#0b0f24]/80 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed">
                        <span className="font-bold text-amber-400">Hint {idx + 1}:</span> {hint}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Evaluation Rubric */}
            {assignment.rubric && assignment.rubric.length > 0 && (
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Evaluation Rubric</span>
                </h3>
                <div className="space-y-2">
                  {assignment.rubric.map((r, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-white/5 border border-white/5">
                      <span className="text-slate-300">{r.criterion}</span>
                      <span className="font-bold text-amber-300">{r.max_marks} marks</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Interactive Code Editor / Written Text / Sandbox Results (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            {/* Editor Container */}
            <div className="rounded-2xl bg-[#0e142e] border border-indigo-500/30 shadow-2xl overflow-hidden flex flex-col">
              {/* Tab Header */}
              <div className="flex flex-wrap items-center justify-between px-4 py-3 bg-[#0a0e23] border-b border-white/10 gap-2">
                <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10">
                  <button
                    onClick={() => setActiveTab('editor')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      activeTab === 'editor'
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Code Editor</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('written')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      activeTab === 'written'
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Written & Project Notes</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('upload')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      activeTab === 'upload'
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <UploadCloud className="w-3.5 h-3.5" />
                    <span>Upload Files</span>
                  </button>
                </div>

                {activeTab === 'editor' && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        if (assignment.starter_code && confirm('Reset to starter code?')) {
                          setCodeSolution(assignment.starter_code)
                        }
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-xs flex items-center gap-1 transition-all"
                      title="Reset code to original starter template"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>

                    <button
                      onClick={handleRunCode}
                      disabled={isRunningCode}
                      className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-sky-500/25 flex items-center gap-1.5 transition-all disabled:opacity-50"
                    >
                      <Play className={`w-3.5 h-3.5 fill-current ${isRunningCode ? 'animate-spin' : ''}`} />
                      <span>{isRunningCode ? 'Testing...' : 'Run Test Cases'}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Body depending on activeTab */}
              <div className="p-4 bg-[#070b1a]">
                {activeTab === 'editor' ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pb-1 border-b border-white/5">
                      <span>Language: <strong className="text-indigo-400 uppercase">{assignment.code_language || 'python'}</strong></span>
                      <span>Safe Subprocess Sandbox • Max 2000ms</span>
                    </div>
                    <textarea
                      value={codeSolution}
                      onChange={(e) => setCodeSolution(e.target.value)}
                      rows={16}
                      placeholder="// Type or paste your code solution here..."
                      className="w-full font-mono text-xs sm:text-sm bg-transparent text-emerald-300 focus:outline-none resize-y selection:bg-indigo-500/30 leading-relaxed"
                      spellCheck={false}
                    />
                  </div>
                ) : activeTab === 'written' ? (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-400">
                      Write your descriptive responses, query explanations, project architecture notes, or formulas below:
                    </p>
                    <textarea
                      value={contentText}
                      onChange={(e) => setContentText(e.target.value)}
                      rows={16}
                      placeholder="Enter your detailed answer, methodology, conclusions, or steps taken..."
                      className="w-full p-4 rounded-xl bg-[#0b0f24] border border-white/10 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-indigo-500 resize-y leading-relaxed"
                    />
                  </div>
                ) : (
                  <div className="space-y-4 py-4">
                    <div className="border-2 border-dashed border-white/15 hover:border-indigo-500/50 rounded-2xl p-8 text-center transition-all bg-white/5">
                      <UploadCloud className="w-10 h-10 text-indigo-400 mx-auto mb-2" />
                      <h4 className="text-sm font-bold text-white mb-1">Upload Project Deliverables</h4>
                      <p className="text-xs text-slate-400 mb-4 max-w-sm mx-auto">
                        Supports PDF, DOCX, CSV, XLSX, ZIP, PY, SQL files up to 15MB.
                      </p>
                      
                      <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs cursor-pointer shadow-lg shadow-indigo-600/30 transition-all">
                        <span>{isUploading ? 'Uploading...' : 'Choose File to Upload'}</span>
                        <input
                          type="file"
                          onChange={handleFileUpload}
                          className="hidden"
                          accept=".pdf,.docx,.txt,.csv,.xlsx,.zip,.py,.sql"
                        />
                      </label>
                    </div>

                    {uploadedFilesList.length > 0 && (
                      <div className="space-y-2">
                        <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Uploaded Documents</h5>
                        {uploadedFilesList.map((f, i) => (
                          <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 text-xs">
                            <span className="text-slate-200 font-medium flex items-center gap-2">
                              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                              <span>{f.filename}</span>
                            </span>
                            <span className="text-slate-400">{(f.file_size / 1024).toFixed(1)} KB</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* LIVE TEST EXECUTION CONSOLE */}
            {runResult && (
              <div className="p-5 rounded-2xl bg-[#0b0f24] border border-white/10 shadow-xl space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-sky-400" />
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Sandbox Test Results</h4>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-slate-400">{runResult.execution_time_ms.toFixed(0)}ms</span>
                    <span className={`font-bold px-2 py-0.5 rounded-full ${
                      runResult.passed_count === runResult.total_tests && runResult.total_tests > 0
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {runResult.passed_count}/{runResult.total_tests} Tests Passed
                    </span>
                  </div>
                </div>

                {runResult.error && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-mono whitespace-pre-wrap">
                    {runResult.error}
                  </div>
                )}

                {runResult.output && (
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold text-slate-400 uppercase">Standard Output:</div>
                    <pre className="p-3 rounded-xl bg-black/60 border border-white/5 text-emerald-400 text-xs font-mono whitespace-pre-wrap">
                      {runResult.output}
                    </pre>
                  </div>
                )}

                {runResult.test_results?.length > 0 && (
                  <div className="space-y-2 pt-2">
                    {runResult.test_results.map((tr) => (
                      <div
                        key={tr.test_idx}
                        className={`p-3 rounded-xl border text-xs font-mono space-y-1 ${
                          tr.passed
                            ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-300'
                            : 'bg-rose-500/5 border-rose-500/20 text-rose-300'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold">
                          <span className="flex items-center gap-1.5">
                            {tr.passed ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <XCircle className="w-4 h-4 text-rose-400" />
                            )}
                            <span>Test Case #{tr.test_idx + 1} {tr.passed ? 'PASSED' : 'FAILED'}</span>
                          </span>
                          <span className="text-[11px] text-slate-400">{tr.execution_time_ms.toFixed(0)}ms</span>
                        </div>
                        <div className="text-slate-300 text-[11px]">Input: {tr.input || '(none)'}</div>
                        <div className="text-slate-300 text-[11px]">Expected: {tr.expected}</div>
                        <div className="text-slate-300 text-[11px]">Actual: {tr.actual}</div>
                        {tr.explanation && <div className="text-amber-300/90 text-[11px] pt-1">{tr.explanation}</div>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* FINAL GRADED EVALUATION CARD */}
            {submissionResult && (
              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0e142e] to-[#141b3d] border border-emerald-500/30 shadow-2xl space-y-5 animate-fadeIn">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">Graded Evaluation Report</h3>
                      <p className="text-xs text-slate-300">Automated Rubric & Test Case Analysis</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                      {submissionResult.score} / {submissionResult.max_score} ({submissionResult.percentage}%)
                    </div>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full uppercase ${
                      submissionResult.passed
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-rose-500/20 text-rose-400'
                    }`}>
                      {submissionResult.passed ? 'PASSED' : 'NEEDS REVISION'}
                    </span>
                  </div>
                </div>

                {/* Feedback & Mistake Explanation */}
                {submissionResult.mistakes_explanation && (
                  <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1">
                    <div className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4" />
                      <span>Explanation of Mistakes</span>
                    </div>
                    <p className="text-xs text-rose-200/90 leading-relaxed whitespace-pre-line">
                      {submissionResult.mistakes_explanation}
                    </p>
                  </div>
                )}

                {/* Suggestions for Improvement */}
                {submissionResult.improvement_suggestions && (
                  <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 space-y-1">
                    <div className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-indigo-400" />
                      <span>Suggestions for Improvement</span>
                    </div>
                    <p className="text-xs text-indigo-200/90 leading-relaxed whitespace-pre-line">
                      {submissionResult.improvement_suggestions}
                    </p>
                  </div>
                )}

                {/* Recommended Topics to Revise */}
                {submissionResult.recommended_topics && submissionResult.recommended_topics.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4" />
                      <span>Recommended Topics to Revise</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {submissionResult.recommended_topics.map((t, idx) => (
                        <span key={idx} className="px-3 py-1 rounded-lg bg-amber-500/15 border border-amber-500/25 text-amber-300 text-xs font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
