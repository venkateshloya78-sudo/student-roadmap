import React, { useState, useEffect } from 'react';
import {
  X,
  Calendar,
  Clock,
  Sparkles,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Bell,
  RotateCw
} from 'lucide-react';
import {
  StudyTask,
  TaskPriority,
  TaskDifficulty,
  ReminderOffsetMinutes,
  RecurringFrequency,
} from '../../types/studyPlanner';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: StudyTask) => void;
  taskToEdit?: StudyTask | null;
  existingTasks: StudyTask[];
}

const COMMON_SUBJECTS = [
  'Data Structures & Algorithms',
  'Python Programming',
  'Web Development & React',
  'Database Management & SQL',
  'Quantitative Aptitude',
  'Reasoning & Mental Ability',
  'General Studies & History',
  'Indian Polity & Constitution',
  'General English',
  'Operating Systems & Networks',
  'Machine Learning & AI',
  'Career & Interview Prep',
];

export default function TaskModal({
  isOpen,
  onClose,
  onSave,
  taskToEdit,
  existingTasks,
}: TaskModalProps) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState(COMMON_SUBJECTS[0]);
  const [customSubject, setCustomSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [examOrMilestone, setExamOrMilestone] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [breakMins, setBreakMins] = useState(10);
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [difficulty, setDifficulty] = useState<TaskDifficulty>('medium');
  const [notes, setNotes] = useState('');
  const [reminderMinutes, setReminderMinutes] = useState<ReminderOffsetMinutes>(10);
  const [isReminderEnabled, setIsReminderEnabled] = useState(true);
  const [isRecurring, setIsRecurring] = useState(false);
  const [recurringFrequency, setRecurringFrequency] = useState<RecurringFrequency>('daily');
  const [conflictWarning, setConflictWarning] = useState<string | null>(null);

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      if (COMMON_SUBJECTS.includes(taskToEdit.subject)) {
        setSubject(taskToEdit.subject);
        setCustomSubject('');
      } else {
        setSubject('other');
        setCustomSubject(taskToEdit.subject);
      }
      setTopic(taskToEdit.topic);
      setExamOrMilestone(taskToEdit.examOrMilestone || '');
      setDate(taskToEdit.date);
      setStartTime(taskToEdit.startTime);
      setEndTime(taskToEdit.endTime);
      setBreakMins(taskToEdit.breakDurationMinutes || 10);
      setPriority(taskToEdit.priority);
      setDifficulty(taskToEdit.difficulty);
      setNotes(taskToEdit.notes || '');
      setReminderMinutes(taskToEdit.reminderMinutesBefore);
      setIsReminderEnabled(taskToEdit.isReminderEnabled);
      setIsRecurring(taskToEdit.isRecurring);
      setRecurringFrequency(taskToEdit.recurringFrequency);
    } else {
      // Defaults
      setTitle('');
      setTopic('');
      setExamOrMilestone('');
      setDate(new Date().toISOString().split('T')[0]);
      setStartTime('10:00');
      setEndTime('11:00');
      setBreakMins(10);
      setPriority('medium');
      setDifficulty('medium');
      setNotes('');
      setReminderMinutes(10);
      setIsReminderEnabled(true);
      setIsRecurring(false);
      setRecurringFrequency('daily');
    }
    setConflictWarning(null);
  }, [taskToEdit, isOpen]);

  // Check for time overlap with existing tasks on same date
  useEffect(() => {
    if (!startTime || !endTime || !date) return;
    const [sH, sM] = startTime.split(':').map(Number);
    const [eH, eM] = endTime.split(':').map(Number);
    const startTotal = sH * 60 + sM;
    const endTotal = eH * 60 + eM;

    if (endTotal <= startTotal) {
      setConflictWarning('End time must be later than start time.');
      return;
    }

    const overlap = existingTasks.find((t) => {
      if (taskToEdit && t.id === taskToEdit.id) return false;
      if (t.date !== date) return false;
      const [tsH, tsM] = t.startTime.split(':').map(Number);
      const [teH, teM] = t.endTime.split(':').map(Number);
      const tStart = tsH * 60 + tsM;
      const tEnd = teH * 60 + teM;

      // Overlap condition
      return startTotal < tEnd && endTotal > tStart;
    });

    if (overlap) {
      setConflictWarning(
        `Time overlaps with "${overlap.subject} (${overlap.startTime} - ${overlap.endTime})". You can still save or pick another slot.`
      );
    } else {
      setConflictWarning(null);
    }
  }, [startTime, endTime, date, existingTasks, taskToEdit]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const finalSubject = subject === 'other' ? customSubject.trim() || 'General Study' : subject;
    const finalTitle = title.trim() || `${finalSubject} — ${topic.trim() || 'Session'}`;

    const newTask: StudyTask = {
      id: taskToEdit ? taskToEdit.id : `task_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      title: finalTitle,
      subject: finalSubject,
      topic: topic.trim() || 'Core Practice',
      examOrMilestone: examOrMilestone.trim() || undefined,
      date,
      startTime,
      endTime,
      breakDurationMinutes: breakMins,
      priority,
      difficulty,
      status: taskToEdit ? taskToEdit.status : 'pending',
      notes: notes.trim() || undefined,
      reminderMinutesBefore: reminderMinutes,
      isReminderEnabled,
      isRecurring,
      recurringFrequency: isRecurring ? recurringFrequency : 'none',
      createdAt: taskToEdit ? taskToEdit.createdAt : new Date().toISOString(),
    };

    onSave(newTask);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-7 space-y-5 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              {taskToEdit ? 'Edit Study Session' : 'Plan New Study Session'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {conflictWarning && (
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-start gap-2 text-xs text-amber-800 dark:text-amber-200">
            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <span>{conflictWarning}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Subject & Custom Subject */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Subject
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              >
                {COMMON_SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
                <option value="other">+ Custom Subject...</option>
              </select>
            </div>

            {subject === 'other' ? (
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Custom Subject Name
                </label>
                <input
                  type="text"
                  value={customSubject}
                  onChange={(e) => setCustomSubject(e.target.value)}
                  placeholder="e.g. Constitutional Law"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
            ) : (
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Topic / Chapter
                </label>
                <input
                  type="text"
                  required
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Graph Algorithms / Articles 12-35"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
            )}
          </div>

          {subject === 'other' && (
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Topic / Chapter
              </label>
              <input
                type="text"
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Chapter 4 Practice"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>
          )}

          {/* Exam / Assignment Milestone */}
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Target Exam, Assignment or Deadline (Optional)
            </label>
            <input
              type="text"
              value={examOrMilestone}
              onChange={(e) => setExamOrMilestone(e.target.value)}
              placeholder="e.g. SSC CGL Tier-1 / Semester Project Due"
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          {/* Date, Start Time, End Time */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Study Date
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Start Time
              </label>
              <input
                type="time"
                required
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                End Time
              </label>
              <input
                type="time"
                required
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Priority, Difficulty & Break Duration */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              >
                <option value="high">🔥 High</option>
                <option value="medium">⚡ Medium</option>
                <option value="low">🌱 Low</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as TaskDifficulty)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Break After
              </label>
              <select
                value={breakMins}
                onChange={(e) => setBreakMins(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              >
                <option value={5}>5 mins</option>
                <option value={10}>10 mins</option>
                <option value={15}>15 mins</option>
                <option value={0}>No break</option>
              </select>
            </div>
          </div>

          {/* Reminder Alarm Settings */}
          <div className="p-3.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-bold text-indigo-950 dark:text-indigo-200">
                <Bell className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Smart Reminder Alarm</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isReminderEnabled}
                  onChange={(e) => setIsReminderEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>

            {isReminderEnabled && (
              <div className="flex items-center gap-2 pt-1">
                <span className="text-slate-500">Notify Me:</span>
                {[0, 5, 10, 15].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setReminderMinutes(mins as ReminderOffsetMinutes)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                      reminderMinutes === mins
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {mins === 0 ? 'At Start Time' : `${mins}m Before`}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Recurring Option */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <RotateCw className="w-3.5 h-3.5 text-purple-500" />
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Recurring Session
              </span>
            </div>
            <div className="flex items-center gap-2">
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isRecurring}
                  onChange={(e) => setIsRecurring(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600"></div>
              </label>

              {isRecurring && (
                <select
                  value={recurringFrequency}
                  onChange={(e) => setRecurringFrequency(e.target.value as RecurringFrequency)}
                  className="px-2 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-[11px]"
                >
                  <option value="daily">Every Day</option>
                  <option value="weekly">Every Week</option>
                </select>
              )}
            </div>
          </div>

          {/* Personal Notes */}
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Personal Study Notes & Goals (Optional)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Focus on solved examples 1 to 15, then attempt mock test."
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-md shadow-indigo-600/30"
            >
              {taskToEdit ? 'Save Changes' : 'Schedule Study Session'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
