import React, { useEffect, useState } from 'react';
import { BellRing, Play, Clock, CheckCircle2, X, Volume2 } from 'lucide-react';
import { studyNotificationManager, TriggeredAlarmEvent } from '../../lib/studyNotificationManager';
import { studyAudio } from '../../lib/studyAudioChime';
import { StudyTask } from '../../types/studyPlanner';

interface AlarmBannerProps {
  onStartStudying?: (task: StudyTask) => void;
  onMarkComplete?: (taskId: string) => void;
}

export const AlarmNotificationBanner: React.FC<AlarmBannerProps> = ({
  onStartStudying,
  onMarkComplete,
}) => {
  const [activeAlerts, setActiveAlerts] = useState<TriggeredAlarmEvent[]>([]);

  useEffect(() => {
    const unsubscribe = studyNotificationManager.subscribe((event) => {
      setActiveAlerts((prev) => {
        // Prevent duplicate task banner
        if (prev.some((a) => a.task.id === event.task.id)) {
          return prev;
        }
        return [...prev, event];
      });
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleDismiss = (taskId: string) => {
    setActiveAlerts((prev) => prev.filter((a) => a.task.id !== taskId));
  };

  const handleSnooze = (task: StudyTask) => {
    studyNotificationManager.snoozeTask(task.id, 10);
    handleDismiss(task.id);
  };

  const handleStart = (task: StudyTask) => {
    if (onStartStudying) {
      onStartStudying(task);
    }
    handleDismiss(task.id);
  };

  const handleComplete = (taskId: string) => {
    if (onMarkComplete) {
      onMarkComplete(taskId);
    } else {
      // Direct local storage update fallback
      try {
        const raw = localStorage.getItem('srm_study_planner_tasks_v1');
        if (raw) {
          const list: StudyTask[] = JSON.parse(raw);
          const updated = list.map((t) =>
            t.id === taskId ? { ...t, status: 'completed' as const, completedAt: new Date().toISOString() } : t
          );
          localStorage.setItem('srm_study_planner_tasks_v1', JSON.stringify(updated));
        }
      } catch (e) {
        console.error('Failed to mark task complete', e);
      }
    }
    handleDismiss(taskId);
  };

  if (activeAlerts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-3 max-w-md w-full px-3 pointer-events-auto">
      {activeAlerts.map((alert) => (
        <div
          key={alert.task.id}
          className="bg-white dark:bg-slate-900 border-2 border-indigo-500 rounded-2xl shadow-2xl p-4 transition-all duration-300 animate-bounce-subtle"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl text-indigo-600 dark:text-indigo-400">
                <BellRing className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-xs font-bold tracking-wide uppercase text-indigo-600 dark:text-indigo-400">
                  Study Reminder ⏰
                </span>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                  {alert.task.subject}
                </h4>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => studyAudio.playReminderChime()}
                title="Replay Chime"
                className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDismiss(alert.task.id)}
                title="Dismiss"
                className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="mt-2.5 text-xs text-slate-600 dark:text-slate-300">
            <p className="font-medium text-slate-800 dark:text-slate-200">{alert.message}</p>
            <div className="flex items-center gap-2 mt-1.5 text-slate-500 dark:text-slate-400">
              <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-[11px] font-semibold">
                Topic: {alert.task.topic}
              </span>
              <span>•</span>
              <span className="text-[11px]">
                {alert.task.startTime} - {alert.task.endTime}
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
            <button
              onClick={() => handleStart(alert.task)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-xs font-bold transition shadow-sm"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Start Studying
            </button>

            <button
              onClick={() => handleSnooze(alert.task)}
              className="inline-flex items-center justify-center gap-1 px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold transition"
            >
              <Clock className="w-3.5 h-3.5" />
              Snooze (10m)
            </button>

            <button
              onClick={() => handleComplete(alert.task.id)}
              className="inline-flex items-center justify-center gap-1 px-3 py-2 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-400 rounded-xl text-xs font-semibold transition border border-emerald-200 dark:border-emerald-800/40"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Done
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
