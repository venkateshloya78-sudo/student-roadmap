import React from 'react';
import { PersonalInfo } from '../../../types/resume';
import { User, Mail, Phone, MapPin, Globe, Linkedin, Github, Sparkles } from 'lucide-react';

interface Step1ContactProps {
  personalInfo: PersonalInfo;
  targetRole: string;
  onChange: (updated: PersonalInfo) => void;
  onPrefillFromProfile?: () => void;
}

export const Step1Contact: React.FC<Step1ContactProps> = ({
  personalInfo,
  targetRole,
  onChange,
  onPrefillFromProfile,
}) => {
  const handleChange = (field: keyof PersonalInfo, value: string) => {
    onChange({
      ...personalInfo,
      [field]: value,
    });
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Step Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-slate-900">Personal & Contact Details</h3>
          <p className="text-xs text-slate-500">
            Ensure your name and contact methods are accurate so hiring managers can reach you.
          </p>
        </div>
        {onPrefillFromProfile && (
          <button
            type="button"
            onClick={onPrefillFromProfile}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl transition-all border border-indigo-200 self-start sm:self-auto"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Prefill from Student Profile</span>
          </button>
        )}
      </div>

      {/* Grid Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <User className="w-3.5 h-3.5 text-slate-400" />
            <span>Full Name *</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Venkatesh Loya"
            value={personalInfo.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all font-medium"
          />
        </div>

        {/* Target Title */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700">
            Professional Title / Target Role *
          </label>
          <input
            type="text"
            placeholder="e.g. Software Engineer / Full Stack Developer"
            value={personalInfo.targetTitle || targetRole}
            onChange={(e) => handleChange('targetTitle', e.target.value)}
            className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all font-medium"
          />
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <Mail className="w-3.5 h-3.5 text-slate-400" />
            <span>Email Address *</span>
          </label>
          <input
            type="email"
            required
            placeholder="e.g. your.email@example.com"
            value={personalInfo.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all font-medium"
          />
        </div>

        {/* Phone */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <Phone className="w-3.5 h-3.5 text-slate-400" />
            <span>Phone Number *</span>
          </label>
          <input
            type="tel"
            placeholder="e.g. +91 98765 43210"
            value={personalInfo.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all font-medium"
          />
        </div>

        {/* City & State */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span>City & State / Region</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="City (e.g. Hyderabad)"
              value={personalInfo.city}
              onChange={(e) => handleChange('city', e.target.value)}
              className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all font-medium"
            />
            <input
              type="text"
              placeholder="State / Country"
              value={personalInfo.state}
              onChange={(e) => handleChange('state', e.target.value)}
              className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all font-medium"
            />
          </div>
        </div>

        {/* LinkedIn Profile */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <Linkedin className="w-3.5 h-3.5 text-blue-600" />
            <span>LinkedIn Profile URL</span>
          </label>
          <input
            type="text"
            placeholder="e.g. linkedin.com/in/username"
            value={personalInfo.linkedin}
            onChange={(e) => handleChange('linkedin', e.target.value)}
            className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all font-medium"
          />
        </div>

        {/* GitHub Profile */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <Github className="w-3.5 h-3.5 text-slate-800" />
            <span>GitHub Profile URL</span>
          </label>
          <input
            type="text"
            placeholder="e.g. github.com/username"
            value={personalInfo.github}
            onChange={(e) => handleChange('github', e.target.value)}
            className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all font-medium"
          />
        </div>

        {/* Portfolio / Website */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <Globe className="w-3.5 h-3.5 text-slate-600" />
            <span>Portfolio / Personal Website</span>
          </label>
          <input
            type="text"
            placeholder="e.g. myportfolio.dev"
            value={personalInfo.portfolio}
            onChange={(e) => handleChange('portfolio', e.target.value)}
            className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all font-medium"
          />
        </div>
      </div>
    </div>
  );
};
