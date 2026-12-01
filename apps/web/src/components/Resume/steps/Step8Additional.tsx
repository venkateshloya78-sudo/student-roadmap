import React from 'react';
import { CustomSectionItem } from '../../../types/resume';
import { Plus, Trash2, MoreHorizontal, Globe2 } from 'lucide-react';

interface Step8AdditionalProps {
  customSections: CustomSectionItem[];
  onChange: (updated: CustomSectionItem[]) => void;
}

export const Step8Additional: React.FC<Step8AdditionalProps> = ({ customSections, onChange }) => {
  const handleAddSection = () => {
    const newSec: CustomSectionItem = {
      id: `cust-${Date.now()}`,
      heading: 'Languages & Extracurriculars',
      items: ['English (Fluent), Hindi (Conversational), Telugu (Native)'],
    };
    onChange([...customSections, newSec]);
  };

  const handleUpdateHeading = (id: string, heading: string) => {
    onChange(
      customSections.map((s) => (s.id === id ? { ...s, heading } : s))
    );
  };

  const handleAddItem = (secId: string) => {
    onChange(
      customSections.map((s) => {
        if (s.id === secId) {
          return { ...s, items: [...s.items, ''] };
        }
        return s;
      })
    );
  };

  const handleUpdateItem = (secId: string, itemIdx: number, val: string) => {
    onChange(
      customSections.map((s) => {
        if (s.id === secId) {
          const nextItems = [...s.items];
          nextItems[itemIdx] = val;
          return { ...s, items: nextItems };
        }
        return s;
      })
    );
  };

  const handleRemoveItem = (secId: string, itemIdx: number) => {
    onChange(
      customSections.map((s) => {
        if (s.id === secId) {
          return { ...s, items: s.items.filter((_, i) => i !== itemIdx) };
        }
        return s;
      })
    );
  };

  const handleRemoveSection = (id: string) => {
    onChange(customSections.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-slate-900">Additional Information & Custom Sections</h3>
          <p className="text-xs text-slate-500">
            Include spoken languages, volunteering activities, research publications, or student club leadership.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddSection}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl transition-all border border-indigo-200 self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Custom Section</span>
        </button>
      </div>

      {customSections.length === 0 ? (
        <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-6">
          <MoreHorizontal className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-xs font-bold text-slate-700 mb-1">No additional sections created</p>
          <p className="text-xs text-slate-400 mb-3">
            Add custom sections like "Languages Spoken", "Volunteering", or "Publications".
          </p>
          <button
            type="button"
            onClick={handleAddSection}
            className="btn-primary text-xs py-1.5 px-3"
          >
            Add Custom Section
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {customSections.map((sec) => (
            <div
              key={sec.id}
              className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3"
            >
              <div className="flex justify-between items-center gap-3">
                <input
                  type="text"
                  placeholder="Section Heading (e.g. Languages Spoken, Volunteering)"
                  value={sec.heading}
                  onChange={(e) => handleUpdateHeading(sec.id, e.target.value)}
                  className="font-bold text-xs p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 flex-1"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveSection(sec.id)}
                  className="text-slate-400 hover:text-rose-600 p-1"
                  title="Remove section"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Items */}
              <div className="space-y-2">
                {sec.items.map((item, iIdx) => (
                  <div key={iIdx} className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="e.g. English (Fluent), Telugu (Native), Hindi (Conversational)"
                      value={item}
                      onChange={(e) => handleUpdateItem(sec.id, iIdx, e.target.value)}
                      className="flex-1 text-xs p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(sec.id, iIdx)}
                      className="text-slate-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => handleAddItem(sec.id)}
                  className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 pt-1"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Line Item</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
