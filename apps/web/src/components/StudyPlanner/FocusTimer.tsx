import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Coffee,
  Brain,
  Volume2,
  VolumeX,
  Sparkles,
  CheckCircle2,
  Sliders,
  Maximize2
} from 'lucide-react';
import { studyAudio } from '../../lib/studyAudioChime';
import { StudyTask } from '../../types/studyPlanner';

interface FocusTimerProps {
  tasks: StudyTask[];
  onTaskCompleted?: (taskId: string) => void;
  onFocusMinutesRecorded?: (minutes: number) => void;
  initialSelectedTaskId?: string;
}

export default function FocusTimer({
  tasks,
  onTaskCompleted,
  onFocusMinutesRecorded,
  initialSelectedTaskId,
}: FocusTimerProps) {
  // Mode: 'study' | 'break'
  const [mode, setMode] = useState<'study' | 'break'>('study');
  const [studyDurationMins, setStudyDurationMins] = useState<number>(25);
  const [breakDurationMins, setBreakDurationMins] = useState<number>(5);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string>(initialSelectedTaskId || '');
  const [showCustomModal, setShowCustomModal] = useState<boolean>(false);
  const [customStudy, setCustomStudy] = useState<number>(25);
  const [customBreak, setCustomBreak] = useState<number>(5);
  const [soundMuted, setSoundMuted] = useState<boolean>(studyAudio.getIsMuted());

  const timerRef = useRef<any>(null);

  const totalCurrentSeconds = (mode === 'study' ? studyDurationMins : breakDurationMins) * 60;
  const progressPct = totalCurrentSeconds > 0
    ? Math.max(0, Math.min(100, ((totalCurrentSeconds - secondsRemaining) / totalCurrentSeconds) * 100))
    : 0;

  // Sync initialSelectedTaskId if provided
  useEffect(() => {
    if (initialSelectedTaskId) {
      setSelectedTaskId(initialSelectedTaskId);
    }
  }, [initialSelectedTaskId]);

  // Main countdown ticker
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            handleSessionCompleted();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, mode, studyDurationMins, breakDurationMins, selectedTaskId]);

  const handleSessionCompleted = () => {
    setIsRunning(false);
    studyAudio.playCompletionChime();

    if (mode === 'study') {
      if (onFocusMinutesRecorded) {
        onFocusMinutesRecorded(studyDurationMins);
      }
      if (selectedTaskId && onTaskCompleted) {
        // Optionally mark linked task complete
      }

      // Browser notification
      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
        new Notification('Focus Session Complete! 🎉', {
          body: `Great job! You finished a ${studyDurationMins}-minute focus session. Take a ${breakDurationMins}-minute break now.`,
          icon: '/careerpath-logo.svg',
        });
      }

      // Switch to break mode
      setMode('break');
      setSecondsRemaining(breakDurationMins * 60);
    } else {
      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
        new Notification('Break Finished! ⚡', {
          body: 'Break time is over. Ready to start your next study focus sprint?',
          icon: '/careerpath-logo.svg',
        });
      }
      setMode('study');
      setSecondsRemaining(studyDurationMins * 60);
    }
  };

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    const targetMins = mode === 'study' ? studyDurationMins : breakDurationMins;
    setSecondsRemaining(targetMins * 60);
  };

  const setPreset = (study: number, brk: number) => {
    setIsRunning(false);
    setStudyDurationMins(study);
    setBreakDurationMins(brk);
    setMode('study');
    setSecondsRemaining(study * 60);
  };

  const handleApplyCustom = () => {
    const s = Math.max(1, Math.min(120, Number(customStudy) || 25));
    const b = Math.max(1, Math.min(60, Number(customBreak) || 5));
    setStudyDurationMins(s);
    setBreakDurationMins(b);
    setMode('study');
    setSecondsRemaining(s * 60);
    setIsRunning(false);
    setShowCustomModal(false);
  };

  const toggleSound = () => {
    const next = studyAudio.toggleMute();
    setSoundMuted(next);
  };

  // Time format
  const mins = Math.floor(secondsRemaining / 60);
  const secs = secondsRemaining % 60;
  const timeFormatted = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  const pendingTasks = tasks.filter((t) => t.status !== 'completed');
  const linkedTask = tasks.find((t) => t.id === selectedTaskId);

  return (
    <div className="relative rounded-3xl bg-gradient-to-br from-[#0c122c] via-[#121938] to-[#1c183a] text-white p-6 sm:p-8 border border-indigo-900/50 shadow-2xl overflow-hidden">
      {/* Background ambient blurs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-6">
        
        {/* Top Header & Preset Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">
              <Brain className="w-3.5 h-3.5 text-indigo-400" />
              <span>SMART POMODORO FOCUS TIMER</span>
            </div>
            <h3 className="text-xl font-black text-white tracking-tight">
              {mode === 'study' ? 'Deep Study Session' : 'Restorative Break'}
            </h3>
          </div>

          {/* Sound & Custom Duration Options */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleSound}
              className={`p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                soundMuted
                  ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                  : 'bg-white/10 hover:bg-white/15 border-white/15 text-slate-200'
              }`}
              title={soundMuted ? 'Unmute timer chimes' : 'Mute timer chimes'}
            >
              {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setShowCustomModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-slate-200 text-xs font-semibold transition-colors"
            >
              <Sliders className="w-3.5 h-3.5 text-indigo-300" />
              <span>Customize</span>
            </button>
          </div>
        </div>

        {/* Preset Duration Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setPreset(25, 5)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              studyDurationMins === 25 && breakDurationMins === 5
                ? 'bg-indigo-600 text-white ring-2 ring-indigo-400'
                : 'bg-white/10 hover:bg-white/15 text-slate-300 border border-white/10'
            }`}
          >
            25m / 5m (Standard)
          </button>
          <button
            onClick={() => setPreset(50, 10)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              studyDurationMins === 50 && breakDurationMins === 10
                ? 'bg-indigo-600 text-white ring-2 ring-indigo-400'
                : 'bg-white/10 hover:bg-white/15 text-slate-300 border border-white/10'
            }`}
          >
            50m / 10m (Deep Work)
          </button>
          <button
            onClick={() => setPreset(15, 3)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              studyDurationMins === 15 && breakDurationMins === 3
                ? 'bg-indigo-600 text-white ring-2 ring-indigo-400'
                : 'bg-white/10 hover:bg-white/15 text-slate-300 border border-white/10'
            }`}
          >
            15m / 3m (Quick Sprint)
          </button>
        </div>

        {/* Circular Countdown Display & Clock */}
        <div className="flex flex-col items-center justify-center py-4 space-y-4">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
            {/* SVG Ring */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="50%"
                cy="50%"
                r="44%"
                className="stroke-white/10 fill-none"
                strokeWidth="10"
              />
              <circle
                cx="50%"
                cy="50%"
                r="44%"
                className={`fill-none transition-all duration-1000 ease-linear ${
                  mode === 'study' ? 'stroke-indigo-500' : 'stroke-emerald-400'
                }`}
                strokeWidth="10"
                strokeDasharray="276"
                strokeDashoffset={276 - (276 * progressPct) / 100}
                strokeLinecap="round"
              />
            </svg>

            {/* Center Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                {mode === 'study' ? 'Focus Interval' : 'Rest & Refresh'}
              </span>
              <div className="text-5xl sm:text-6xl font-black font-mono tracking-tight text-white">
                {timeFormatted}
              </div>
              <span className="text-xs text-slate-400">
                {mode === 'study' ? `${studyDurationMins} Minutes Goal` : `${breakDurationMins} Minutes Break`}
              </span>
            </div>
          </div>

          {/* Action Buttons: Play/Pause/Reset */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleStartPause}
              className={`inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl font-black text-sm transition-all shadow-xl ${
                isRunning
                  ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                  : 'bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:brightness-110 text-white'
              }`}
            >
              {isRunning ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
              <span>{isRunning ? 'Pause Timer' : 'Start Focus Timer'}</span>
            </button>

            <button
              onClick={handleReset}
              className="p-3.5 rounded-2xl bg-white/10 hover:bg-white/15 text-slate-300 hover:text-white border border-white/10 transition-colors"
              title="Reset Timer"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Task Linker Dropdown */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-indigo-300">Link to a Study Task:</span>
            {linkedTask && linkedTask.status !== 'completed' && onTaskCompleted && (
              <button
                onClick={() => onTaskCompleted(linkedTask.id)}
                className="text-[11px] text-emerald-400 hover:underline font-bold flex items-center gap-1"
              >
                <CheckCircle2 className="w-3 h-3" />
                <span>Mark Task Finished</span>
              </button>
            )}
          </div>

          <select
            value={selectedTaskId}
            onChange={(e) => setSelectedTaskId(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          >
            <option value="">-- No specific task (Free focus study) --</option>
            {pendingTasks.map((t) => (
              <option key={t.id} value={t.id}>
                {t.subject} — {t.topic} ({t.startTime} - {t.endTime})
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Customize Durations Modal */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-slate-900 border border-slate-700 p-6 shadow-2xl space-y-4 text-white">
            <h4 className="text-base font-bold">Customize Pomodoro Intervals</h4>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Study Focus Duration (Minutes):
                </label>
                <input
                  type="number"
                  min="5"
                  max="120"
                  value={customStudy}
                  onChange={(e) => setCustomStudy(parseInt(e.target.value) || 25)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Break Duration (Minutes):
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={customBreak}
                  onChange={(e) => setCustomBreak(parseInt(e.target.value) || 5)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => setShowCustomModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleApplyCustom}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md"
              >
                Save Durations
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
