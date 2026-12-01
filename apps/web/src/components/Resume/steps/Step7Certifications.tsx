import React from 'react';
import { CertificationItem, AchievementItem } from '../../../types/resume';
import { Award, Plus, Trash2, ShieldCheck, Trophy } from 'lucide-react';

interface Step7CertificationsProps {
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  onChangeCerts: (updated: CertificationItem[]) => void;
  onChangeAchievements: (updated: AchievementItem[]) => void;
}

export const Step7Certifications: React.FC<Step7CertificationsProps> = ({
  certifications,
  achievements,
  onChangeCerts,
  onChangeAchievements,
}) => {
  // Certification handlers
  const handleAddCert = () => {
    const newCert: CertificationItem = {
      id: `cert-${Date.now()}`,
      name: '',
      issuer: '',
      issueDate: '2024',
      expiryDate: '',
      credentialId: '',
      url: '',
    };
    onChangeCerts([...certifications, newCert]);
  };

  const handleUpdateCert = (id: string, field: keyof CertificationItem, val: string) => {
    onChangeCerts(
      certifications.map((c) => (c.id === id ? { ...c, [field]: val } : c))
    );
  };

  const handleRemoveCert = (id: string) => {
    onChangeCerts(certifications.filter((c) => c.id !== id));
  };

  // Achievement handlers
  const handleAddAch = () => {
    const newAch: AchievementItem = {
      id: `ach-${Date.now()}`,
      title: '',
      issuer: '',
      date: '2024',
      description: '',
    };
    onChangeAchievements([...achievements, newAch]);
  };

  const handleUpdateAch = (id: string, field: keyof AchievementItem, val: string) => {
    onChangeAchievements(
      achievements.map((a) => (a.id === id ? { ...a, [field]: val } : a))
    );
  };

  const handleRemoveAch = (id: string) => {
    onChangeAchievements(achievements.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Certifications Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              <span>Certifications & Verified Credentials</span>
            </h3>
            <p className="text-xs text-slate-500">
              Add recognized certifications from AWS, Coursera, DeepLearning.AI, Google, HackerRank, etc.
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddCert}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl transition-all border border-indigo-200 self-start sm:self-auto"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Certification</span>
          </button>
        </div>

        {certifications.length === 0 ? (
          <div className="text-center py-6 bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-4">
            <p className="text-xs text-slate-500 mb-2">No certifications added yet.</p>
            <button
              type="button"
              onClick={handleAddCert}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
            >
              + Add a course or certificate
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {certifications.map((c) => (
              <div
                key={c.id}
                className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center gap-3 text-xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 flex-1 w-full">
                  <input
                    type="text"
                    placeholder="Certificate Name (e.g. AWS Cloud Practitioner)"
                    value={c.name}
                    onChange={(e) => handleUpdateCert(c.id, 'name', e.target.value)}
                    className="p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                  <input
                    type="text"
                    placeholder="Issuer (e.g. Amazon Web Services / Coursera)"
                    value={c.issuer}
                    onChange={(e) => handleUpdateCert(c.id, 'issuer', e.target.value)}
                    className="p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                  <input
                    type="text"
                    placeholder="Date (e.g. Aug 2024)"
                    value={c.issueDate}
                    onChange={(e) => handleUpdateCert(c.id, 'issueDate', e.target.value)}
                    className="p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveCert(c.id)}
                  className="text-slate-400 hover:text-rose-600 p-1 self-end sm:self-center"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Achievements & Hackathons Section */}
      <div className="space-y-4 pt-4 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>Hackathons, Honors & Achievements</span>
            </h3>
            <p className="text-xs text-slate-500">
              Highlight hackathon wins, top competitive programming ratings, coding contests, or merit scholarships.
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddAch}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold rounded-xl transition-all border border-amber-200 self-start sm:self-auto"
          >
            <Plus className="w-3.5 h-3.5 text-amber-600" />
            <span>Add Achievement</span>
          </button>
        </div>

        {achievements.length === 0 ? (
          <div className="text-center py-6 bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-4">
            <p className="text-xs text-slate-500 mb-2">No achievements or honors listed.</p>
            <button
              type="button"
              onClick={handleAddAch}
              className="text-xs font-bold text-amber-700 hover:text-amber-800"
            >
              + Add a hackathon, award or honor
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {achievements.map((a) => (
              <div
                key={a.id}
                className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs"
              >
                <div className="flex justify-between items-center pb-1">
                  <span className="font-bold text-slate-800">Honor / Competition</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveAch(a.id)}
                    className="text-slate-400 hover:text-rose-600 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Award / Contest Title (e.g. 1st Place - Smart India Hackathon)"
                    value={a.title}
                    onChange={(e) => handleUpdateAch(a.id, 'title', e.target.value)}
                    className="p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                  />
                  <input
                    type="text"
                    placeholder="Organization / Year (e.g. Ministry of Education, 2024)"
                    value={a.date}
                    onChange={(e) => handleUpdateAch(a.id, 'date', e.target.value)}
                    className="p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                  />
                  <input
                    type="text"
                    placeholder="Brief impact detail (e.g. Built automated grievance routing model in 36 hours)"
                    value={a.description}
                    onChange={(e) => handleUpdateAch(a.id, 'description', e.target.value)}
                    className="p-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium sm:col-span-2"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
