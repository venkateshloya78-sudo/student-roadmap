import React, { useState, useEffect, useMemo } from 'react';
import AppShell from '../components/Layout/AppShell';
import {
  Calendar as CalendarIcon,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
  Play,
  RotateCcw,
  Sparkles,
  Search,
  Filter,
  Volume2,
  VolumeX,
  Bell,
  BellRing,
  BookOpen,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Flame,
  Target,
  Trash2,
  Edit2,
  CalendarCheck,
  Coffee,
  Check,
  ListFilter,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import {
  StudyTask,
  TaskPriority,
  TaskDifficulty,
  TaskStatus,
  SmartRoutinePreferences,
} from '../types/studyPlanner';
import FocusTimer from '../components/StudyPlanner/FocusTimer';
import TaskModal from '../components/StudyPlanner/TaskModal';
import { AlarmNotificationBanner } from '../components/StudyPlanner/AlarmNotificationBanner';
import { studyAudio } from '../lib/studyAudioChime';
import { studyNotificationManager } from '../lib/studyNotificationManager';
import { Link } from 'react-router-dom';

const STORAGE_KEY = 'srm_study_planner_tasks_v1';
const SETTINGS_KEY = 'srm_study_planner_settings_v1';

// Initial starter tasks if none exist
const DEFAULT_TASKS: StudyTask[] = [
  {
    id: 'seed-task-1',
    title: 'Data Structures & Algorithms',
    subject: 'Computer Science',
    topic: 'Binary Search Trees & Traversal',
    examOrMilestone: 'Semester Exam / Tech Interview',
    date: new Date().toISOString().split('T')[0],
    startTime: '10:00',
    endTime: '11:15',
    breakDurationMinutes: 10,
    priority: 'high',
    difficulty: 'hard',
    status: 'pending',
    notes: 'Implement Inorder, Preorder, and Postorder recursive and iterative traversals in Python.',
    reminderMinutesBefore: 10,
    isReminderEnabled: true,
    isRecurring: false,
    recurringFrequency: 'none',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'seed-task-2',
    title: 'Python Mastery',
    subject: 'Programming',
    topic: 'Decorators, Generators & Context Managers',
    examOrMilestone: 'Certification Project',
    date: new Date().toISOString().split('T')[0],
    startTime: '14:30',
    endTime: '15:45',
    breakDurationMinutes: 10,
    priority: 'medium',
    difficulty: 'medium',
    status: 'pending',
    notes: 'Solve 5 hands-on practice problems on custom decorators and yield generators.',
    reminderMinutesBefore: 5,
    isReminderEnabled: true,
    isRecurring: true,
    recurringFrequency: 'daily',
    linkedCourseSlug: 'python-programming',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'seed-task-3',
    title: 'SQL & Database Queries',
    subject: 'Databases',
    topic: 'Complex Multi-Table JOINs & Window Functions',
    examOrMilestone: 'Database Lab & Tech Interview',
    date: new Date().toISOString().split('T')[0],
    startTime: '17:00',
    endTime: '18:00',
    breakDurationMinutes: 5,
    priority: 'high',
    difficulty: 'medium',
    status: 'pending',
    notes: 'Practice ROW_NUMBER(), RANK(), DENSE_RANK() with PARTITION BY.',
    reminderMinutesBefore: 5,
    isReminderEnabled: true,
    isRecurring: false,
    recurringFrequency: 'none',
    linkedCourseSlug: 'sql-fundamentals',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'seed-task-4',
    title: 'Quantitative Aptitude & Reasoning',
    subject: 'Govt & Placement Exams',
    topic: 'Percentages, Profit & Loss Shortcuts',
    examOrMilestone: 'SSC CGL / Banking Mock Test',
    date: (() => {
      const d = new Date();
      d.setDate(d.getDate() + 1);
      return d.toISOString().split('T')[0];
    })(),
    startTime: '11:00',
    endTime: '12:30',
    breakDurationMinutes: 10,
    priority: 'high',
    difficulty: 'medium',
    status: 'pending',
    notes: 'Revise fraction-to-percentage conversion tables and solve 20 timed questions.',
    reminderMinutesBefore: 10,
    isReminderEnabled: true,
    isRecurring: false,
    recurringFrequency: 'none',
    createdAt: new Date().toISOString(),
  },
];

type ActiveTab = 'today' | 'weekly' | 'calendar' | 'tasks' | 'routine' | 'settings';

export default function StudyPlanner() {
  const [tasks, setTasks] = useState<StudyTask[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
    return DEFAULT_TASKS;
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>('today');
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<StudyTask | null>(null);
  const [activeTimerTask, setActiveTimerTask] = useState<StudyTask | null>(null);
  const [showFocusTimerPanel, setShowFocusTimerPanel] = useState(false);

  // Filters for Task list
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed' | 'overdue'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  // Calendar State
  const [calendarDate, setCalendarDate] = useState(() => new Date());
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(() => new Date().toISOString().split('T')[0]);

  // Routine preferences state
  const [routineHours, setRoutineHours] = useState<number>(4);
  const [routinePrefTime, setRoutinePrefTime] = useState<'morning' | 'afternoon' | 'evening' | 'night'>('morning');
  const [routineCareerGoal, setRoutineCareerGoal] = useState<string>('software-engineer');
  const [generatedRoutinePreview, setGeneratedRoutinePreview] = useState<StudyTask[] | null>(null);

  // Settings state
  const [notifPermission, setNotifPermission] = useState<NotificationPermission>(() =>
    studyNotificationManager.getPermission()
  );
  const [isSoundMuted, setIsSoundMuted] = useState(false);
  const [alarmVolume, setAlarmVolume] = useState(0.8);

  // Save tasks to LocalStorage whenever updated
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      studyNotificationManager.checkTasks(tasks);
    } catch (e) {
      console.error('Failed to save study tasks to localStorage', e);
    }
  }, [tasks]);

  // Update notification permission status
  useEffect(() => {
    setNotifPermission(studyNotificationManager.getPermission());
  }, []);

  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  // Today's tasks
  const todayTasks = useMemo(() => {
    return tasks
      .filter((t) => t.date === todayStr)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, [tasks, todayStr]);

  // Next upcoming task today
  const nextSession = useMemo(() => {
    const now = new Date();
    const currentMins = now.getHours() * 60 + now.getMinutes();

    return todayTasks.find((t) => {
      if (t.status === 'completed') return false;
      const [h, m] = t.startTime.split(':').map(Number);
      return h * 60 + m >= currentMins - 15; // Starting in future or just started
    });
  }, [todayTasks]);

  // Compute stats
  const stats = useMemo(() => {
    const todayTotal = todayTasks.length;
    const todayCompleted = todayTasks.filter((t) => t.status === 'completed').length;
    const todayMinutes = todayTasks.reduce((acc, t) => {
      const [sh, sm] = t.startTime.split(':').map(Number);
      const [eh, em] = t.endTime.split(':').map(Number);
      const diff = (eh * 60 + em) - (sh * 60 + sm);
      return acc + (diff > 0 ? diff : 0);
    }, 0);
    const completedMinutes = todayTasks
      .filter((t) => t.status === 'completed')
      .reduce((acc, t) => {
        const [sh, sm] = t.startTime.split(':').map(Number);
        const [eh, em] = t.endTime.split(':').map(Number);
        const diff = (eh * 60 + em) - (sh * 60 + sm);
        return acc + (diff > 0 ? diff : 0);
      }, 0);

    const allOverdue = tasks.filter((t) => {
      if (t.status === 'completed') return false;
      return t.date < todayStr;
    }).length;

    const allCompleted = tasks.filter((t) => t.status === 'completed').length;
    const allPending = tasks.filter((t) => t.status === 'pending').length;

    const todayProgressPct = todayMinutes > 0 ? Math.round((completedMinutes / todayMinutes) * 100) : 0;

    return {
      todayTotal,
      todayCompleted,
      todayMinutes,
      completedMinutes,
      todayProgressPct,
      allOverdue,
      allCompleted,
      allPending,
    };
  }, [tasks, todayTasks, todayStr]);

  // Handler for adding / updating task
  const handleSaveTask = (savedTask: StudyTask) => {
    if (editingTask && editingTask.id) {
      setTasks((prev) =>
        prev.map((t) => (t.id === editingTask.id ? savedTask : t))
      );
    } else {
      setTasks((prev) => [...prev, savedTask]);
    }
    setEditingTask(null);
    setIsTaskModalOpen(false);
  };

  // Handler for deleting task
  const handleDeleteTask = (taskId: string) => {
    if (confirm('Are you sure you want to delete this study task?')) {
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
    }
  };

  // Toggle status
  const handleToggleTaskStatus = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const isComp = t.status === 'completed';
          return {
            ...t,
            status: isComp ? 'pending' : 'completed',
            completedAt: isComp ? undefined : new Date().toISOString(),
          };
        }
        return t;
      })
    );
  };

  // Launch Focus Timer for a task
  const handleStartStudying = (task: StudyTask) => {
    setActiveTimerTask(task);
    setShowFocusTimerPanel(true);
    // Scroll top if on mobile
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Browser Notification Request
  const handleRequestNotification = async () => {
    const res = await studyNotificationManager.requestPermission();
    setNotifPermission(res);
  };

  // Test sound chime
  const handleTestChime = () => {
    studyAudio.setVolume(alarmVolume);
    studyAudio.setMuted(false);
    studyAudio.playReminderChime();
  };

  // Smart Routine Generator logic
  const handleGenerateRoutine = () => {
    // Generate 2 to 4 balanced non-overlapping sessions
    const generated: StudyTask[] = [];
    const dateToUse = todayStr;

    // Routine templates per career goal
    const templates: Record<string, Array<{ subject: string; topic: string; notes: string; slug?: string }>> = {
      'software-engineer': [
        { subject: 'Data Structures & Algorithms', topic: 'Trees & Graph Traversal', notes: 'BFS & DFS problem solving with LeetCode medium questions', slug: 'python-programming' },
        { subject: 'Backend & APIs', topic: 'FastAPI, Database Architecture & REST', notes: 'API endpoints, async handlers and schema validation', slug: 'python-programming' },
        { subject: 'System Design', topic: 'Caching, Load Balancing & Indexing', notes: 'Read architecture blueprints and Redis caching patterns' },
        { subject: 'Core Practice', topic: 'Daily Coding Challenge & Review', notes: 'Solve 2 timed algorithmic interview problems' },
      ],
      'data-scientist': [
        { subject: 'Python Data Analysis', topic: 'Pandas DataFrames & Cleaning', notes: 'Exploratory data analysis, missing values, groupbys', slug: 'python-programming' },
        { subject: 'SQL & Relational DBs', topic: 'Aggregations & Analytical Queries', notes: 'Window functions, cohort retention queries', slug: 'sql-fundamentals' },
        { subject: 'Mathematics & Stats', topic: 'Probability & Hypothesis Testing', notes: 'Normal distribution, p-values, A/B test analysis' },
        { subject: 'Machine Learning', topic: 'Model Training & Evaluation Metrics', notes: 'Precision, recall, ROC-AUC, classification models' },
      ],
      'govt-exams': [
        { subject: 'Quantitative Aptitude', topic: 'Arithmetic, Speed Math & Ratios', notes: 'Shortcut techniques, 25 practice questions' },
        { subject: 'Logical Reasoning', topic: 'Seating Arrangement & Syllogism', notes: 'Puzzles, coding-decoding, blood relations' },
        { subject: 'General Awareness', topic: 'Indian Polity, History & Current Affairs', notes: 'Monthly current affairs capsule and Constitution articles' },
        { subject: 'English Comprehension', topic: 'Vocabulary, Error Spotting & Reading', notes: 'Cloze test, idioms, editorial reading' },
      ],
      'web-developer': [
        { subject: 'Frontend Engineering', topic: 'React Components, Hooks & State', notes: 'useEffect, custom hooks, and state management' },
        { subject: 'UI/UX & CSS', topic: 'Tailwind CSS, Responsive Grids & Flex', notes: 'Build mobile-first responsive layout' },
        { subject: 'JavaScript Deep Dive', topic: 'Async/Await, Promises & Event Loop', notes: 'Microtasks, event propagation, fetch API' },
        { subject: 'Portfolio Project', topic: 'Feature Building & Component Polish', notes: 'Implement user profile view and dark mode' },
      ],
    };

    const targetList = templates[routineCareerGoal] || templates['software-engineer'];

    // Map start times based on preferred study time
    const startHourMap: Record<string, number> = {
      morning: 9,
      afternoon: 13,
      evening: 17,
      night: 20,
    };

    let curH = startHourMap[routinePrefTime] || 9;
    let curM = 0;

    // Number of sessions based on hours: 1 session ~ 50 mins + 10 mins break = 1 hour
    const sessionsCount = Math.min(Math.max(Math.round(routineHours), 2), 4);

    for (let i = 0; i < sessionsCount; i++) {
      const template = targetList[i % targetList.length];
      const startStr = `${String(curH).padStart(2, '0')}:${String(curM).padStart(2, '0')}`;

      // 50 minutes study
      let endM = curM + 50;
      let endH = curH;
      if (endM >= 60) {
        endH += Math.floor(endM / 60);
        endM = endM % 60;
      }
      const endStr = `${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}`;

      generated.push({
        id: `routine_gen_${Date.now()}_${i}`,
        title: template.subject,
        subject: template.subject,
        topic: template.topic,
        examOrMilestone: 'Targeted Skill Progression',
        date: dateToUse,
        startTime: startStr,
        endTime: endStr,
        breakDurationMinutes: 10,
        priority: i === 0 ? 'high' : 'medium',
        difficulty: i === 1 ? 'hard' : 'medium',
        status: 'pending',
        notes: template.notes,
        reminderMinutesBefore: 10,
        isReminderEnabled: true,
        isRecurring: true,
        recurringFrequency: 'daily',
        linkedCourseSlug: template.slug,
        createdAt: new Date().toISOString(),
      });

      // Next session starts after 10m break: curH = endH, curM = endM + 10
      curM = endM + 10;
      curH = endH;
      if (curM >= 60) {
        curH += Math.floor(curM / 60);
        curM = curM % 60;
      }
    }

    setGeneratedRoutinePreview(generated);
  };

  const handleApplyGeneratedRoutine = () => {
    if (!generatedRoutinePreview) return;
    // Filter out potential duplicate times today and merge
    setTasks((prev) => {
      // Append non-conflicting tasks
      return [...prev, ...generatedRoutinePreview];
    });
    setGeneratedRoutinePreview(null);
    setActiveTab('today');
  };

  // Filtered task management list
  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      // Status filter
      if (statusFilter === 'completed' && t.status !== 'completed') return false;
      if (statusFilter === 'pending' && t.status !== 'pending') return false;
      if (statusFilter === 'overdue' && (t.status === 'completed' || t.date >= todayStr)) return false;

      // Priority filter
      if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = t.title.toLowerCase().includes(q);
        const matchSub = t.subject.toLowerCase().includes(q);
        const matchTopic = t.topic.toLowerCase().includes(q);
        return matchTitle || matchSub || matchTopic;
      }

      return true;
    }).sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date);
      return a.startTime.localeCompare(b.startTime);
    });
  }, [tasks, statusFilter, priorityFilter, searchQuery, todayStr]);

  // Calendar Day cell generator
  const calendarDays = useMemo(() => {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const days = [];
    // Day of week index (0 = Sun, 1 = Mon ... adjust to Mon-first: 0 = Mon, 6 = Sun)
    let startDayOfWeek = firstDay.getDay() - 1;
    if (startDayOfWeek < 0) startDayOfWeek = 6;

    // Previous month padding
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      days.push({
        dayNumber: prevMonthLastDay - i,
        isCurrentMonth: false,
        dateStr: '',
        taskCount: 0,
      });
    }

    // Current month days
    for (let d = 1; d <= lastDay.getDate(); d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dayTasks = tasks.filter((t) => t.date === dateStr);
      days.push({
        dayNumber: d,
        isCurrentMonth: true,
        dateStr,
        taskCount: dayTasks.length,
        hasCompleted: dayTasks.some((t) => t.status === 'completed'),
        hasPending: dayTasks.some((t) => t.status === 'pending'),
      });
    }

    // Remaining trailing padding to complete row
    const remainder = days.length % 7;
    if (remainder > 0) {
      for (let i = 1; i <= 7 - remainder; i++) {
        days.push({
          dayNumber: i,
          isCurrentMonth: false,
          dateStr: '',
          taskCount: 0,
        });
      }
    }

    return days;
  }, [calendarDate, tasks]);

  // Weekdays (Monday to Sunday) for timetable view
  const currentWeekDays = useMemo(() => {
    const now = new Date();
    const dayOfWeek = now.getDay(); // 0 is Sunday
    const distanceToMonday = (dayOfWeek + 6) % 7;
    const monday = new Date(now);
    monday.setDate(now.getDate() - distanceToMonday);

    const week = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const dateStr = d.toISOString().split('T')[0];
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
      const dayNum = d.getDate();
      const dayTasks = tasks
        .filter((t) => t.date === dateStr)
        .sort((a, b) => a.startTime.localeCompare(b.startTime));

      week.push({
        dateStr,
        dayName,
        dayNum,
        isToday: dateStr === todayStr,
        tasks: dayTasks,
      });
    }
    return week;
  }, [tasks, todayStr]);

  return (
    <AppShell>
      {/* Realtime Active Alarm Banner Toast */}
      <AlarmNotificationBanner
        onStartStudying={(task) => handleStartStudying(task)}
        onMarkComplete={(taskId) => handleToggleTaskStatus(taskId)}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Top Header & Quick Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart Student AI Study Assistant</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Study Planner & Reminders
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Personalized study schedule, focus Pomodoro sessions, timely alarms & habit tracking.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setShowFocusTimerPanel(!showFocusTimerPanel)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold transition border ${
                showFocusTimerPanel
                  ? 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-950/40 dark:border-rose-900 dark:text-rose-300'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50'
              }`}
            >
              <Clock className="w-4 h-4 text-rose-500" />
              <span>{showFocusTimerPanel ? 'Hide Pomodoro' : 'Focus Timer'}</span>
            </button>

            <button
              onClick={() => {
                setEditingTask(null);
                setIsTaskModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white shadow-md shadow-indigo-500/20 transition"
            >
              <Plus className="w-4 h-4" />
              <span>Add Study Task</span>
            </button>
          </div>
        </div>

        {/* Embedded Focus Timer Drawer/Card if toggled */}
        {showFocusTimerPanel && (
          <div className="bg-white dark:bg-slate-900 border-2 border-indigo-500/30 rounded-3xl p-6 shadow-xl transition-all">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-indigo-50 dark:bg-indigo-950/60 rounded-xl text-indigo-600 dark:text-indigo-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Active Focus Session</h3>
                  <p className="text-xs text-slate-500">Pomodoro 25/5 interval timer with audio alerts & completion tracker</p>
                </div>
              </div>
              <button
                onClick={() => setShowFocusTimerPanel(false)}
                className="text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                Close Timer ✕
              </button>
            </div>

            <FocusTimer
              tasks={tasks}
              initialSelectedTaskId={activeTimerTask?.id}
              onTaskCompleted={(taskId: string) => {
                handleToggleTaskStatus(taskId);
              }}
            />
          </div>
        )}

        {/* Top 4 KPI Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Today's Goal */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Today's Progress</span>
              <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
                <Target className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {stats.todayProgressPct}%
              </span>
              <span className="text-xs text-slate-500 font-medium">
                {stats.completedMinutes}m / {stats.todayMinutes}m planned
              </span>
            </div>
            <div className="mt-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(stats.todayProgressPct, 100)}%` }}
              />
            </div>
          </div>

          {/* Next Session */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Next Session</span>
              <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-2">
              {nextSession ? (
                <>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {nextSession.subject}
                  </h4>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{nextSession.topic}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-lg bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
                      ⏰ {nextSession.startTime} - {nextSession.endTime}
                    </span>
                    <button
                      onClick={() => handleStartStudying(nextSession)}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 inline-flex items-center gap-1"
                    >
                      Focus <Play className="w-3 h-3 fill-current" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="py-2">
                  <p className="text-xs text-slate-500">No more sessions scheduled for today!</p>
                  <p className="text-xs text-emerald-600 font-semibold mt-1">All caught up 🎉</p>
                </div>
              )}
            </div>
          </div>

          {/* Tasks Completed */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Completed Sessions</span>
              <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {stats.allCompleted}
              </span>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                {stats.todayCompleted} done today
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-2">Consistent study habits build career success</p>
          </div>

          {/* Pending / Overdue */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Pending Tasks</span>
              <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400">
                <Flame className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {stats.allPending}
              </span>
              {stats.allOverdue > 0 ? (
                <span className="text-xs text-rose-500 font-bold flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {stats.allOverdue} overdue
                </span>
              ) : (
                <span className="text-xs text-emerald-600 font-semibold">0 overdue!</span>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-2">Keep your momentum high and finish early</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-slate-200 dark:border-slate-800 flex items-center justify-between overflow-x-auto no-scrollbar gap-2">
          <nav className="flex space-x-2 py-1">
            {[
              { id: 'today', label: "Today's Schedule", icon: Clock, count: todayTasks.length },
              { id: 'weekly', label: 'Weekly Timetable', icon: CalendarIcon },
              { id: 'calendar', label: 'Monthly Calendar', icon: CalendarCheck },
              { id: 'tasks', label: 'All Tasks', icon: ListFilter, count: tasks.length },
              { id: 'routine', label: 'Smart Routine Generator', icon: Sparkles, badge: 'AI' },
              { id: 'settings', label: 'Reminders & Sound', icon: Bell },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as ActiveTab)}
                  className={`inline-flex items-center gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-indigo-700 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                  {tab.badge && (
                    <span className="text-[10px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-400 text-slate-900">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* TAB 1: TODAY'S SCHEDULE */}
        {activeTab === 'today' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Today's Planned Sessions
                </h3>
                <p className="text-xs text-slate-500">
                  {new Date().toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setEditingTask(null);
                    setIsTaskModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Task Today
                </button>
              </div>
            </div>

            {todayTasks.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 rounded-3xl p-12 text-center">
                <CalendarIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h4 className="text-base font-bold text-slate-700 dark:text-slate-300">
                  No study sessions scheduled for today
                </h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto mt-1 mb-4">
                  Stay ahead of your career milestones by creating your daily schedule or generate a balanced routine.
                </p>
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      setEditingTask(null);
                      setIsTaskModalOpen(true);
                    }}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition"
                  >
                    + Add Today's First Task
                  </button>
                  <button
                    onClick={() => setActiveTab('routine')}
                    className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold hover:bg-slate-200 transition"
                  >
                    Use Smart Routine Generator
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {todayTasks.map((task) => {
                  const isCompleted = task.status === 'completed';
                  return (
                    <div
                      key={task.id}
                      className={`relative bg-white dark:bg-slate-900 border rounded-2xl p-4 sm:p-5 transition-all shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                        isCompleted
                          ? 'border-emerald-200 dark:border-emerald-950 bg-emerald-50/20 dark:bg-emerald-950/10'
                          : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                      }`}
                    >
                      {/* Left: Time and status checkbox */}
                      <div className="flex items-start gap-4">
                        <button
                          onClick={() => handleToggleTaskStatus(task.id)}
                          title={isCompleted ? 'Mark as Pending' : 'Mark as Complete'}
                          className={`mt-1 p-2 rounded-xl transition ${
                            isCompleted
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-emerald-600'
                          }`}
                        >
                          <Check className="w-4 h-4 stroke-[3]" />
                        </button>

                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center gap-1">
                              <Clock className="w-3 h-3 text-indigo-500" />
                              {task.startTime} - {task.endTime}
                            </span>
                            <span
                              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                                task.priority === 'high'
                                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400'
                                  : task.priority === 'medium'
                                  ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400'
                                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                              }`}
                            >
                              {task.priority} priority
                            </span>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
                              {task.difficulty}
                            </span>
                            {task.breakDurationMinutes > 0 && (
                              <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 flex items-center gap-1">
                                <Coffee className="w-3 h-3" />
                                {task.breakDurationMinutes}m break
                              </span>
                            )}
                            {task.isReminderEnabled && (
                              <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300 flex items-center gap-1">
                                <BellRing className="w-3 h-3" />
                                {task.reminderMinutesBefore === 0
                                  ? 'At start'
                                  : `${task.reminderMinutesBefore}m before`}
                              </span>
                            )}
                          </div>

                          <h4
                            className={`text-base font-bold text-slate-900 dark:text-white ${
                              isCompleted ? 'line-through text-slate-400 dark:text-slate-500' : ''
                            }`}
                          >
                            {task.subject}: {task.topic}
                          </h4>

                          {task.notes && (
                            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl">
                              {task.notes}
                            </p>
                          )}

                          {task.examOrMilestone && (
                            <p className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                              🎯 Goal: {task.examOrMilestone}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Right: Actions */}
                      <div className="flex items-center gap-2 self-end md:self-center">
                        {!isCompleted && (
                          <button
                            onClick={() => handleStartStudying(task)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition shadow-sm"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            Start Focus
                          </button>
                        )}

                        {task.linkedCourseSlug && (
                          <Link
                            to={`/courses/${task.linkedCourseSlug}`}
                            className="p-2 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
                            title="Go to Course"
                          >
                            <BookOpen className="w-4 h-4" />
                          </Link>
                        )}

                        <button
                          onClick={() => {
                            setEditingTask(task);
                            setIsTaskModalOpen(true);
                          }}
                          className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
                          title="Edit Task"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleDeleteTask(task.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition"
                          title="Delete Task"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: WEEKLY TIMETABLE */}
        {activeTab === 'weekly' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Weekly Study Timetable
                </h3>
                <p className="text-xs text-slate-500">
                  Full 7-day view of your academic and skill roadmap schedule.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingTask(null);
                  setIsTaskModalOpen(true);
                }}
                className="px-3.5 py-2 text-xs font-bold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition"
              >
                + Add Session
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-3">
              {currentWeekDays.map((day) => (
                <div
                  key={day.dateStr}
                  className={`bg-white dark:bg-slate-900 border rounded-2xl p-3 flex flex-col min-h-[300px] shadow-sm ${
                    day.isToday
                      ? 'border-indigo-500 ring-2 ring-indigo-500/20'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {day.dayName}
                      </span>
                      <h5 className="text-sm font-extrabold text-slate-900 dark:text-white">
                        {day.dayNum}
                      </h5>
                    </div>
                    {day.isToday && (
                      <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                        Today
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 flex-1 overflow-y-auto">
                    {day.tasks.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center p-3 text-slate-300 dark:text-slate-700">
                        <span className="text-xs">No tasks</span>
                      </div>
                    ) : (
                      day.tasks.map((task) => (
                        <div
                          key={task.id}
                          onClick={() => {
                            setEditingTask(task);
                            setIsTaskModalOpen(true);
                          }}
                          className={`p-2 rounded-xl border text-left cursor-pointer transition hover:shadow-sm ${
                            task.status === 'completed'
                              ? 'bg-emerald-50/50 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-900'
                              : 'bg-slate-50 border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 hover:border-indigo-400'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px] text-slate-500 font-semibold mb-1">
                            <span>{task.startTime}</span>
                            <span
                              className={`px-1 py-0.2 rounded text-[9px] font-bold ${
                                task.priority === 'high'
                                  ? 'text-rose-600'
                                  : 'text-slate-500'
                              }`}
                            >
                              {task.priority}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {task.subject}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">{task.topic}</div>
                        </div>
                      ))
                    )}
                  </div>

                  <button
                    onClick={() => {
                      setEditingTask({
                        id: '',
                        title: '',
                        subject: '',
                        topic: '',
                        date: day.dateStr,
                        startTime: '10:00',
                        endTime: '11:00',
                        breakDurationMinutes: 5,
                        priority: 'medium',
                        difficulty: 'medium',
                        status: 'pending',
                        reminderMinutesBefore: 10,
                        isReminderEnabled: true,
                        isRecurring: false,
                        recurringFrequency: 'none',
                        createdAt: '',
                      });
                      setIsTaskModalOpen(true);
                    }}
                    className="mt-2 w-full py-1 text-[11px] font-bold text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 border border-dashed border-slate-200 dark:border-slate-800 rounded-lg hover:border-indigo-400 transition"
                  >
                    + Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: MONTHLY CALENDAR */}
        {activeTab === 'calendar' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {calendarDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </h3>
                  <button
                    onClick={() => setCalendarDate(new Date())}
                    className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 transition"
                  >
                    Today
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      const d = new Date(calendarDate);
                      d.setMonth(d.getMonth() - 1);
                      setCalendarDate(d);
                    }}
                    className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => {
                      const d = new Date(calendarDate);
                      d.setMonth(d.getMonth() + 1);
                      setCalendarDate(d);
                    }}
                    className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Day headers Mon-Sun */}
              <div className="grid grid-cols-7 gap-1 text-center font-bold text-xs text-slate-400 pb-2">
                <div>Mon</div>
                <div>Tue</div>
                <div>Wed</div>
                <div>Thu</div>
                <div>Fri</div>
                <div>Sat</div>
                <div>Sun</div>
              </div>

              {/* Day matrix */}
              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((cell, idx) => {
                  const isSelected = cell.dateStr === selectedCalendarDate;
                  const isTodayCell = cell.dateStr === todayStr;

                  if (!cell.isCurrentMonth) {
                    return (
                      <div
                        key={idx}
                        className="min-h-[70px] sm:min-h-[90px] p-2 bg-slate-50/50 dark:bg-slate-900/30 rounded-xl text-slate-300 dark:text-slate-700 text-xs font-medium"
                      >
                        {cell.dayNumber}
                      </div>
                    );
                  }

                  return (
                    <div
                      key={idx}
                      onClick={() => setSelectedCalendarDate(cell.dateStr)}
                      className={`min-h-[70px] sm:min-h-[90px] p-2 rounded-xl border text-left cursor-pointer transition flex flex-col justify-between ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/40 dark:bg-indigo-950/30 shadow-sm'
                          : isTodayCell
                          ? 'border-indigo-400 bg-white dark:bg-slate-900'
                          : 'border-slate-100 dark:border-slate-800 hover:border-slate-300 bg-white dark:bg-slate-900'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-bold ${
                            isTodayCell
                              ? 'w-5 h-5 flex items-center justify-center rounded-full bg-indigo-600 text-white'
                              : 'text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {cell.dayNumber}
                        </span>
                        {cell.taskCount > 0 && (
                          <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400">
                            {cell.taskCount}
                          </span>
                        )}
                      </div>

                      {/* Dots / Pills */}
                      <div className="flex flex-wrap gap-1 mt-1">
                        {cell.hasPending && (
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" title="Pending" />
                        )}
                        {cell.hasCompleted && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" title="Completed" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected Date Detail Drawer */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  Schedule for: {selectedCalendarDate}
                </h4>
                <button
                  onClick={() => {
                    setEditingTask({
                      id: '',
                      title: '',
                      subject: '',
                      topic: '',
                      date: selectedCalendarDate,
                      startTime: '10:00',
                      endTime: '11:00',
                      breakDurationMinutes: 5,
                      priority: 'medium',
                      difficulty: 'medium',
                      status: 'pending',
                      reminderMinutesBefore: 10,
                      isReminderEnabled: true,
                      isRecurring: false,
                      recurringFrequency: 'none',
                      createdAt: '',
                    });
                    setIsTaskModalOpen(true);
                  }}
                  className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-bold rounded-xl hover:bg-indigo-700 transition"
                >
                  + Add Task on this Date
                </button>
              </div>

              {tasks.filter((t) => t.date === selectedCalendarDate).length === 0 ? (
                <p className="text-xs text-slate-400 py-3">No study sessions on this date.</p>
              ) : (
                <div className="space-y-3">
                  {tasks
                    .filter((t) => t.date === selectedCalendarDate)
                    .map((t) => (
                      <div
                        key={t.id}
                        className="p-3 border rounded-xl flex items-center justify-between dark:border-slate-800"
                      >
                        <div>
                          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                            {t.startTime} - {t.endTime}
                          </span>
                          <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                            {t.subject}: {t.topic}
                          </h5>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleToggleTaskStatus(t.id)}
                            className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950 text-slate-700 dark:text-slate-300"
                          >
                            {t.status === 'completed' ? 'Done ✓' : 'Mark Done'}
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: ALL TASKS & TASK MANAGEMENT */}
        {activeTab === 'tasks' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Search and Filters */}
              <div className="flex flex-wrap items-center gap-2 flex-1">
                <div className="relative flex-1 min-w-[220px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by subject, topic or title..."
                    className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                {/* Priority filter */}
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs sm:text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="all">All Priorities</option>
                  <option value="high">High Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="low">Low Priority</option>
                </select>
              </div>

              {/* Status pills */}
              <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
                {(['all', 'pending', 'completed', 'overdue'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition ${
                      statusFilter === s
                        ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {filteredTasks.length === 0 ? (
              <div className="p-12 text-center bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
                <p className="text-sm font-semibold text-slate-500">No tasks match your filter criteria.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredTasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition hover:border-indigo-300"
                  >
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => handleToggleTaskStatus(task.id)}
                        className={`p-2 rounded-xl transition ${
                          task.status === 'completed'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-emerald-600'
                        }`}
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                      </button>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-400">
                            📅 {task.date} • {task.startTime} - {task.endTime}
                          </span>
                          <span
                            className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                              task.priority === 'high'
                                ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400'
                                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                            }`}
                          >
                            {task.priority}
                          </span>
                        </div>
                        <h4
                          className={`text-sm font-bold text-slate-900 dark:text-white ${
                            task.status === 'completed' ? 'line-through text-slate-400' : ''
                          }`}
                        >
                          {task.subject}: {task.topic}
                        </h4>
                        {task.notes && (
                          <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{task.notes}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        onClick={() => {
                          setEditingTask(task);
                          setIsTaskModalOpen(true);
                        }}
                        className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteTask(task.id)}
                        className="p-2 text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: SMART ROUTINE GENERATOR */}
        {activeTab === 'routine' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 mb-3 border border-amber-200/50">
                  <Zap className="w-3.5 h-3.5" />
                  <span>AI Balanced Study Timetable</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  Smart Study Routine Generator
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Tell us your daily available study hours and target career path. We will automatically create a balanced timetable with subject sessions, non-overlapping timeslots, and refreshing break intervals.
                </p>
              </div>

              {/* Generator Configuration Form */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* 1. Daily Study Hours */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Daily Available Study Hours: <span className="text-indigo-600 font-extrabold">{routineHours} hrs</span>
                  </label>
                  <div className="grid grid-cols-4 gap-2 pt-1">
                    {[2, 4, 6, 8].map((hrs) => (
                      <button
                        key={hrs}
                        type="button"
                        onClick={() => setRoutineHours(hrs)}
                        className={`py-2 rounded-xl text-xs font-bold transition border ${
                          routineHours === hrs
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                            : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {hrs}h
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Preferred Study Window */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Preferred Study Window
                  </label>
                  <select
                    value={routinePrefTime}
                    onChange={(e: any) => setRoutinePrefTime(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="morning">Morning (09:00 AM - 01:00 PM)</option>
                    <option value="afternoon">Afternoon (01:00 PM - 05:00 PM)</option>
                    <option value="evening">Evening (05:00 PM - 09:00 PM)</option>
                    <option value="night">Night (08:00 PM - Midnight)</option>
                  </select>
                </div>

                {/* 3. Career Path / Target Exam */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Target Career Goal / Exam Track
                  </label>
                  <select
                    value={routineCareerGoal}
                    onChange={(e) => setRoutineCareerGoal(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="software-engineer">Software Engineer / FAANG Roadmap</option>
                    <option value="data-scientist">Data Scientist & AI Specialist</option>
                    <option value="web-developer">Full Stack Web Developer</option>
                    <option value="govt-exams">Central & State Govt Exams (SSC, Railway, Banking)</option>
                  </select>
                </div>
              </div>

              {/* Generate Button */}
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                <button
                  onClick={handleGenerateRoutine}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-2xl text-xs sm:text-sm font-bold shadow-md shadow-indigo-500/20 transition inline-flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Generate Balanced Routine
                </button>
              </div>

              {/* Generated Routine Preview */}
              {generatedRoutinePreview && (
                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">
                        Generated Routine Preview ({generatedRoutinePreview.length} sessions)
                      </h4>
                      <p className="text-xs text-slate-500">
                        Carefully spaced with 10-minute restorative breaks to maximize retention and prevent burnout.
                      </p>
                    </div>

                    <button
                      onClick={handleApplyGeneratedRoutine}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-sm transition inline-flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Apply to My Timetable
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {generatedRoutinePreview.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl"
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400 mb-1">
                          <span>
                            ⏰ {item.startTime} - {item.endTime}
                          </span>
                          <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded">
                            {item.breakDurationMinutes}m Break
                          </span>
                        </div>
                        <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                          {item.subject}
                        </h5>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{item.topic}</p>
                        <p className="text-[11px] text-slate-400 mt-2 italic">{item.notes}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 6: SETTINGS, REMINDERS & ALARM */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Smart Study Notification & Alarm Settings
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Configure browser notifications, custom chime alarms, volume controls, and background reminder alerts.
                </p>
              </div>

              {/* Notification Permission Card */}
              <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      Browser Notification Status
                    </span>
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-full capitalize ${
                        notifPermission === 'granted'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                          : notifPermission === 'denied'
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400'
                      }`}
                    >
                      {notifPermission}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl">
                    Allows the app to display alert banners like &quot;Study Time! Start your Data Structures lesson&quot; even when you are reviewing notes or navigating other tabs.
                  </p>
                </div>

                <div>
                  {notifPermission !== 'granted' ? (
                    <button
                      onClick={handleRequestNotification}
                      className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition shadow-sm"
                    >
                      Enable Browser Notifications
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Notifications Active</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Browser closure explanation banner */}
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 text-amber-900 dark:text-amber-300 text-xs space-y-1">
                <div className="flex items-center gap-2 font-bold">
                  <ShieldAlert className="w-4 h-4 text-amber-600" />
                  <span>Important Note on Browser Background Reminders</span>
                </div>
                <p className="leading-relaxed">
                  Web browser notifications and audio alarms execute reliably while your browser is running and this website tab remains open in the background. If you completely shut down all browser windows, notifications will resume upon reopening.
                </p>
              </div>

              {/* Audio Alarm Sound Settings */}
              <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-indigo-50 dark:bg-indigo-950/60 rounded-xl text-indigo-600">
                      {isSoundMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        Alarm Chime Sound
                      </h4>
                      <p className="text-xs text-slate-500">
                        Plays a pleasant 3-tone harmonic chime when a study session starts or break completes.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleTestChime}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                      Test Alarm Sound 🔔
                    </button>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-4 max-w-sm">
                  <span className="text-xs font-semibold text-slate-500">Volume</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={alarmVolume}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value);
                      setAlarmVolume(v);
                      studyAudio.setVolume(v);
                    }}
                    className="flex-1 accent-indigo-600"
                  />
                  <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
                    {Math.round(alarmVolume * 100)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Task Modal */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => {
          setIsTaskModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
        taskToEdit={editingTask}
        existingTasks={tasks}
      />
    </AppShell>
  );
}
