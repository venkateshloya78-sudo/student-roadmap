import React from 'react';
import {
  User,
  FileText,
  GraduationCap,
  Wrench,
  FolderGit2,
  Briefcase,
  Award,
  MoreHorizontal,
  CheckCircle2,
} from 'lucide-react';

export const STEPS = [
  { id: 1, title: 'Contact', icon: User },
  { id: 2, title: 'Summary', icon: FileText },
  { id: 3, title: 'Education', icon: GraduationCap },
  { id: 4, title: 'Skills', icon: Wrench },
  { id: 5, title: 'Projects', icon: FolderGit2 },
  { id: 6, title: 'Experience', icon: Briefcase },
  { id: 7, title: 'Honors', icon: Award },
  { id: 8, title: 'Extra', icon: MoreHorizontal },
];

interface StepIndicatorProps {
  currentStep: number;
  onSelectStep: (stepId: number) => void;
  completedSteps?: number[];
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  currentStep,
  onSelectStep,
  completedSteps = [],
}) => {
  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 p-2 shadow-2xs">
      <div className="flex items-center justify-between gap-1 overflow-x-auto pb-1 scrollbar-none">
        {STEPS.map((step) => {
          const Icon = step.icon;
          const isActive = currentStep === step.id;
          const isCompleted = completedSteps.includes(step.id);

          return (
            <button
              key={step.id}
              onClick={() => onSelectStep(step.id)}
              className={`flex-1 min-w-[70px] py-2 px-1.5 rounded-xl text-center transition-all flex flex-col items-center gap-1 group relative ${
                isActive
                  ? 'bg-indigo-600 text-white font-bold shadow-xs'
                  : isCompleted
                  ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <div className="relative">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : isCompleted ? 'text-emerald-600' : 'text-slate-400 group-hover:text-slate-700'}`} />
                {isCompleted && !isActive && (
                  <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 absolute -top-1 -right-1 bg-white rounded-full" />
                )}
              </div>
              <span className="text-[11px] truncate w-full">
                {step.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
