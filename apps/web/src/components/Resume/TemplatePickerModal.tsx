import React from 'react';
import { RESUME_TEMPLATES, TemplateMeta } from '../../types/resume';
import { X, Check, Sparkles, Layout } from 'lucide-react';

interface TemplatePickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTemplateId: string;
  onSelectTemplate: (templateId: string) => void;
}

export const TemplatePickerModal: React.FC<TemplatePickerModalProps> = ({
  isOpen,
  onClose,
  selectedTemplateId,
  onSelectTemplate,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl border border-slate-200 max-w-4xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 text-indigo-300 flex items-center justify-center border border-white/15">
              <Layout className="w-5 h-5 text-indigo-300" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Choose ATS-Optimized Resume Template</h3>
              <p className="text-xs text-indigo-200">
                Switch layouts instantly — all your information, skills, and projects are preserved
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Templates Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 flex-1">
          {RESUME_TEMPLATES.map((tmpl) => {
            const isSelected = tmpl.id === selectedTemplateId;
            return (
              <div
                key={tmpl.id}
                onClick={() => {
                  onSelectTemplate(tmpl.id);
                  onClose();
                }}
                className={`relative group rounded-2xl border-2 p-4 cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/40 shadow-md ring-2 ring-indigo-500/20'
                    : 'border-slate-200 hover:border-indigo-300 hover:shadow-sm bg-white'
                }`}
              >
                {/* Top Badge & Checkmark */}
                <div className="flex justify-between items-center mb-3">
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md text-white shadow-2xs"
                    style={{ backgroundColor: tmpl.accentColor }}
                  >
                    {tmpl.badge}
                  </span>
                  {isSelected ? (
                    <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-xs">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full border border-slate-300 group-hover:border-indigo-400 transition-colors" />
                  )}
                </div>

                {/* Template Mockup Graphic Preview */}
                <div className="w-full h-32 bg-slate-100 rounded-xl mb-3 p-2.5 flex flex-col gap-1.5 border border-slate-200/80 overflow-hidden">
                  <div
                    className="h-3 w-1/2 rounded"
                    style={{ backgroundColor: tmpl.accentColor }}
                  />
                  <div className="h-1.5 w-1/3 bg-slate-300 rounded" />
                  <div className="h-px bg-slate-200 my-0.5" />
                  <div className="h-2 w-3/4 bg-slate-300 rounded" />
                  <div className="h-2 w-full bg-slate-200 rounded" />
                  <div className="h-2 w-5/6 bg-slate-200 rounded" />
                  <div className="h-px bg-slate-200 my-0.5" />
                  <div className="grid grid-cols-3 gap-1">
                    <div className="h-3 bg-slate-200 rounded" />
                    <div className="h-3 bg-slate-200 rounded" />
                    <div className="h-3 bg-slate-200 rounded" />
                  </div>
                </div>

                {/* Title & Description */}
                <div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mb-1">
                    {tmpl.name}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-2">
                    {tmpl.description}
                  </p>
                  <div className="text-[11px] text-slate-600 font-medium">
                    <span className="text-slate-400">Best for: </span>
                    {tmpl.idealFor}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500">
          <span>All 7 templates strictly adhere to ATS single-column / clean hierarchy standards.</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors"
          >
            Apply Template
          </button>
        </div>
      </div>
    </div>
  );
};
