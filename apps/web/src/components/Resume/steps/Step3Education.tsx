import React from 'react';
import { EducationItem } from '../../../types/resume';
import { Plus, Trash2, GraduationCap, Building2, MapPin, Calendar, Award } from 'lucide-react';
import { BTECH_DEPARTMENT_NAMES } from '../../../data/btechDepartments';

interface Step3EducationProps {
  education: EducationItem[];
  onChange: (updated: EducationItem[]) => void;
}

export const Step3Education: React.FC<Step3EducationProps> = ({ education, onChange }) => {
  const handleAdd = () => {
    const newItem: EducationItem = {
      id: `edu-${Date.now()}`,
      degree: 'B.Tech in Computer Science',
      branch: 'Computer Science & Engineering',
      institution: '',
      location: '',
      startYear: '2022',
      endYear: '2026',
      gpa: '',
      honors: '',
    };
    onChange([...education, newItem]);
  };

  const handleUpdate = (id: string, field: keyof EducationItem, val: string) => {
    onChange(
      education.map((item) => (item.id === id ? { ...item, [field]: val } : item))
    );
  };

  const handleRemove = (id: string) => {
    onChange(education.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-slate-900">Education & Academic History</h3>
          <p className="text-xs text-slate-500">
            List your degree, university/college, GPA, and relevant academic distinctions.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl transition-all border border-indigo-200 self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Education</span>
        </button>
      </div>

      {/* Education Cards */}
      {education.length === 0 ? (
        <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-6">
          <GraduationCap className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-xs font-bold text-slate-700 mb-1">No education entries added</p>
          <p className="text-xs text-slate-400 mb-3">Add your current undergraduate degree or schooling.</p>
          <button
            type="button"
            onClick={handleAdd}
            className="btn-primary text-xs py-1.5 px-3"
          >
            Add Education
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {education.map((item, idx) => (
            <div
              key={item.id}
              className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 relative group"
            >
              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                <span className="text-xs font-bold text-indigo-900">
                  Degree / Program #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemove(item.id)}
                  className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                  title="Remove education"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {/* Degree */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Degree / Qualification *</label>
                  <input
                    type="text"
                    placeholder="e.g. Bachelor of Technology (B.Tech)"
                    value={item.degree}
                    onChange={(e) => handleUpdate(item.id, 'degree', e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                {/* Branch / Major */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Branch / Major</label>
                  <input
                    type="text"
                    list="resume-btech-branches"
                    placeholder="e.g. Computer Science, AI & ML, Mechanical, Civil"
                    value={item.branch}
                    onChange={(e) => handleUpdate(item.id, 'branch', e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                  <datalist id="resume-btech-branches">
                    {BTECH_DEPARTMENT_NAMES.map((name) => (
                      <option key={name} value={name} />
                    ))}
                  </datalist>
                </div>

                {/* Institution */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">College / University *</label>
                  <input
                    type="text"
                    placeholder="e.g. Jawaharlal Nehru Technological University"
                    value={item.institution}
                    onChange={(e) => handleUpdate(item.id, 'institution', e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                {/* Location */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Location</label>
                  <input
                    type="text"
                    placeholder="e.g. Hyderabad, India"
                    value={item.location}
                    onChange={(e) => handleUpdate(item.id, 'location', e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                {/* Dates */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Start & End / Graduation Year</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Start (2022)"
                      value={item.startYear}
                      onChange={(e) => handleUpdate(item.id, 'startYear', e.target.value)}
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                    />
                    <input
                      type="text"
                      placeholder="End (2026)"
                      value={item.endYear}
                      onChange={(e) => handleUpdate(item.id, 'endYear', e.target.value)}
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                    />
                  </div>
                </div>

                {/* GPA & Honors */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">CGPA / Percentage & Honors</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="e.g. 8.6 / 10 CGPA"
                      value={item.gpa}
                      onChange={(e) => handleUpdate(item.id, 'gpa', e.target.value)}
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                    />
                    <input
                      type="text"
                      placeholder="Honors (e.g. Dean Merit)"
                      value={item.honors}
                      onChange={(e) => handleUpdate(item.id, 'honors', e.target.value)}
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
