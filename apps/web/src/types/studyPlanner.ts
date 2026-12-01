export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskDifficulty = 'easy' | 'medium' | 'hard';
export type TaskStatus = 'pending' | 'completed' | 'overdue' | 'in_progress';
export type ReminderOffsetMinutes = 0 | 5 | 10 | 15;
export type RecurringFrequency = 'none' | 'daily' | 'weekly';

export interface StudyTask {
  id: string;
  title: string;
  subject: string;
  topic: string;
  examOrMilestone?: string;
  assignmentTitle?: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm (24-hour format)
  endTime: string; // HH:mm (24-hour format)
  breakDurationMinutes: number; // e.g. 5, 10, 15
  priority: TaskPriority;
  difficulty: TaskDifficulty;
  status: TaskStatus;
  notes?: string;
  reminderMinutesBefore: ReminderOffsetMinutes;
  isReminderEnabled: boolean;
  isRecurring: boolean;
  recurringFrequency: RecurringFrequency;
  linkedCourseSlug?: string;
  completedAt?: string;
  createdAt: string;
}

export interface FocusTimerSession {
  taskId?: string;
  taskTitle?: string;
  durationMinutes: number;
  breakMinutes: number;
  mode: 'study' | 'break';
  secondsRemaining: number;
  isRunning: boolean;
}

export interface SmartRoutinePreferences {
  dailyAvailableHours: number; // e.g. 2, 4, 6, 8
  preferredStudyTime: 'morning' | 'afternoon' | 'evening' | 'night' | 'flexible';
  careerGoal: string;
  breakDurationMinutes: number;
  focusSessionDurationMinutes: number;
  enableBrowserNotifications: boolean;
  enableAlarmSound: boolean;
  alarmVolume: number; // 0.0 to 1.0
  autoPrioritizeUrgentDeadlines: boolean;
}

export interface DailyStudyProgress {
  date: string;
  totalPlannedMinutes: number;
  completedMinutes: number;
  tasksCount: number;
  completedCount: number;
}
