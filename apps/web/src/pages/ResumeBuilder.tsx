import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/api';
import AppShell from '../components/Layout/AppShell';
import { ResumeData, TARGET_ROLE_OPTIONS } from '../types/resume';
import { createBlankResume, SAMPLE_RESUME_DATA } from '../data/defaultResumeData';

// Steps
import { StepIndicator, STEPS } from '../components/Resume/StepIndicator';
import { Step1Contact } from '../components/Resume/steps/Step1Contact';
import { Step2Summary } from '../components/Resume/steps/Step2Summary';
import { Step3Education } from '../components/Resume/steps/Step3Education';
import { Step4Skills } from '../components/Resume/steps/Step4Skills';
import { Step5Projects } from '../components/Resume/steps/Step5Projects';
import { Step6Experience } from '../components/Resume/steps/Step6Experience';
import { Step7Certifications } from '../components/Resume/steps/Step7Certifications';
import { Step8Additional } from '../components/Resume/steps/Step8Additional';

// Preview & Modals
import { LiveResumePreview } from '../components/Resume/LiveResumePreview';
import { TemplatePickerModal } from '../components/Resume/TemplatePickerModal';
import { AIJobTailorModal } from '../components/Resume/AIJobTailorModal';
import { ATSCompatibilityCard } from '../components/Resume/ATSCompatibilityCard';

import {
  ArrowLeft,
  Save,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Layout,
  Eye,
  Edit3,
  ChevronLeft,
  ChevronRight,
  Download,
  AlertCircle,
} from 'lucide-react';

export default function ResumeBuilder() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const isEditMode = Boolean(id && id !== 'new');

  // Resume state
  const [resumeData, setResumeData] = useState<ResumeData>(() => createBlankResume());
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');

  // Modals state
  const [isTemplatePickerOpen, setIsTemplatePickerOpen] = useState(false);
  const [isJDTailorOpen, setIsJDTailorOpen] = useState(false);
  const [showATSCard, setShowATSCard] = useState(false);
  const [isCheckingATS, setIsCheckingATS] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState(false);

  // Fetch current user for profile prefill
  const { data: me } = useQuery({
    queryKey: ['me'],
    queryFn: () => api.get('/auth/me').then((r) => r.data),
    retry: false,
  });

  // Fetch existing resume if edit mode
  const { data: fetchedResume, isLoading: isFetching } = useQuery({
    queryKey: ['resume', id],
    queryFn: () => api.get(`/resumes/${id}`).then((r) => r.data),
    enabled: isEditMode,
  });

  useEffect(() => {
    if (fetchedResume) {
      setResumeData({
        id: fetchedResume.id,
        title: fetchedResume.title,
        targetRole: fetchedResume.target_role,
        templateId: fetchedResume.template_id,
        personalInfo: fetchedResume.personal_info || createBlankResume().personalInfo,
        summary: fetchedResume.summary || '',
        education: fetchedResume.education || [],
        skills: fetchedResume.skills || { languages: [], frameworks: [], databases: [], tools: [], softSkills: [] },
        projects: fetchedResume.projects || [],
        experience: fetchedResume.experience || [],
        certifications: fetchedResume.certifications || [],
        achievements: fetchedResume.achievements || [],
        customSections: fetchedResume.custom_sections || [],
        atsScore: fetchedResume.ats_score,
        atsAnalysis: fetchedResume.ats_analysis,
      });
    } else if (!isEditMode && me?.profile) {
      // If new, prefill initial data from student profile
      prefillFromProfile();
    }
  }, [fetchedResume, me]);

  const prefillFromProfile = () => {
    const profile = me?.profile;
    const userEmail = me?.user?.email;

    setResumeData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        fullName: prev.personalInfo.fullName || userEmail?.split('@')[0] || '',
        email: prev.personalInfo.email || userEmail || '',
        city: prev.personalInfo.city || profile?.college || '',
        targetTitle: prev.personalInfo.targetTitle || prev.targetRole,
      },
      education: (Array.isArray(prev.education) && prev.education.length > 0)
        ? prev.education
        : [
            {
              id: 'edu-profile-1',
              degree: profile?.degree ? `${profile.degree} in ${profile.branch || 'Engineering'}` : 'Bachelor of Technology',
              branch: profile?.branch || 'Computer Science & Engineering',
              institution: profile?.college || '',
              location: '',
              startYear: '2022',
              endYear: profile?.graduation_year ? String(profile.graduation_year) : '2026',
              gpa: '',
              honors: '',
            },
          ],
    }));
  };

  // Save / Update mutation
  const saveMutation = useMutation({
    mutationFn: async (dataToSave: ResumeData) => {
      const payload = {
        title: dataToSave.title || 'My Resume',
        targetRole: dataToSave.targetRole || 'Software Developer',
        templateId: dataToSave.templateId || 'modern-minimal',
        personalInfo: dataToSave.personalInfo,
        summary: dataToSave.summary,
        education: dataToSave.education,
        skills: dataToSave.skills,
        projects: dataToSave.projects,
        experience: dataToSave.experience,
        certifications: dataToSave.certifications,
        achievements: dataToSave.achievements,
        customSections: dataToSave.customSections,
      };

      if (isEditMode) {
        return api.put(`/resumes/${id}`, payload).then((r) => r.data);
      } else {
        return api.post('/resumes/', payload).then((r) => r.data);
      }
    },
    onSuccess: (saved) => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
      setResumeData((prev) => ({
        ...prev,
        id: saved.id,
        atsScore: saved.ats_score,
        atsAnalysis: saved.ats_analysis,
      }));
      setSaveSuccessMsg(true);
      setTimeout(() => setSaveSuccessMsg(false), 3000);
      if (!isEditMode && saved.id) {
        navigate(`/resumes/${saved.id}`, { replace: true });
      }
    },
    onError: (err) => {
      console.error('Save failed', err);
    },
  });

  const handleManualATSCheck = async () => {
    setIsCheckingATS(true);
    setShowATSCard(true);
    try {
      const resp = await api.post('/resumes/ats-check', {
        targetRole: resumeData.targetRole,
        personalInfo: resumeData.personalInfo,
        summary: resumeData.summary,
        education: resumeData.education,
        skills: resumeData.skills,
        projects: resumeData.projects,
        experience: resumeData.experience,
        certifications: resumeData.certifications,
        achievements: resumeData.achievements,
      });
      setResumeData((prev) => ({
        ...prev,
        atsScore: resp.data.overall_score,
        atsAnalysis: resp.data,
      }));
    } catch (err) {
      console.error('ATS check failed', err);
    } finally {
      setIsCheckingATS(false);
    }
  };

  const handleNextStep = () => {
    if (currentStep < 8) setCurrentStep((s) => s + 1);
  };
  const handlePrevStep = () => {
    if (currentStep > 1) setCurrentStep((s) => s - 1);
  };

  // Helper to add skill from ATS card / JD tailor
  const handleAddDirectSkill = (skill: string) => {
    const isLang = /python|javascript|typescript|c\+\+|java|c#|sql|bash|html/i.test(skill);
    const category = isLang ? 'languages' : 'tools';
    setResumeData((prev) => {
      if (prev.skills[category].includes(skill)) return prev;
      return {
        ...prev,
        skills: {
          ...prev.skills,
          [category]: [...prev.skills[category], skill],
        },
      };
    });
  };

  return (
    <AppShell>
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Top Breadcrumb & Control Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Left: Back & Title input */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Link
              to="/resumes"
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
              title="Back to Resumes Dashboard"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="flex-1 min-w-0">
              <input
                type="text"
                value={resumeData.title}
                onChange={(e) => setResumeData({ ...resumeData, title: e.target.value })}
                placeholder="Resume Title (e.g. Software Developer Resume)"
                className="text-base sm:text-lg font-black text-slate-900 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-indigo-500 focus:outline-none w-full truncate transition-colors"
              />
              <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                <span>Targeting:</span>
                <select
                  value={resumeData.targetRole}
                  onChange={(e) => {
                    const newRole = e.target.value;
                    setResumeData({
                      ...resumeData,
                      targetRole: newRole,
                      personalInfo: {
                        ...resumeData.personalInfo,
                        targetTitle: newRole,
                      },
                    });
                  }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-2 py-0.5 rounded-lg border border-slate-200 cursor-pointer text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  {TARGET_ROLE_OPTIONS.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* ATS Score Button */}
            <button
              onClick={handleManualATSCheck}
              disabled={isCheckingATS}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border ${
                resumeData.atsScore && resumeData.atsScore >= 80
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                  : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              <span>
                {isCheckingATS
                  ? 'Analyzing...'
                  : resumeData.atsScore
                  ? `ATS Score: ${resumeData.atsScore}/100`
                  : 'Scan ATS Score'}
              </span>
            </button>

            {/* Template Switcher */}
            <button
              onClick={() => setIsTemplatePickerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all border border-slate-200"
            >
              <Layout className="w-3.5 h-3.5 text-slate-500" />
              <span>Templates</span>
            </button>

            {/* Save Button */}
            <button
              onClick={() => saveMutation.mutate(resumeData)}
              disabled={saveMutation.isPending}
              className="btn-primary text-xs py-2 px-4 shadow-sm shadow-indigo-600/20 flex items-center gap-1.5"
            >
              {saveMutation.isPending ? (
                <span>Saving...</span>
              ) : saveSuccessMsg ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Saved!</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Draft</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile View Mode Tabs (Edit vs Preview) */}
        <div className="flex lg:hidden bg-slate-100 p-1 rounded-2xl border border-slate-200">
          <button
            onClick={() => setMobileTab('edit')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              mobileTab === 'edit'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit Form</span>
          </button>
          <button
            onClick={() => setMobileTab('preview')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              mobileTab === 'preview'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Live A4 Preview</span>
          </button>
        </div>

        {/* Main Work Area: Split Screen (Left: Form, Right: Live Preview) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Form Editor (7 cols) */}
          <div
            className={`lg:col-span-6 xl:col-span-5 space-y-4 ${
              mobileTab === 'preview' ? 'hidden lg:block' : 'block'
            }`}
          >
            {/* Step Navigation Bar */}
            <StepIndicator
              currentStep={currentStep}
              onSelectStep={(s) => setCurrentStep(s)}
              completedSteps={[
                resumeData.personalInfo.fullName ? 1 : 0,
                resumeData.summary ? 2 : 0,
                resumeData.education.length > 0 ? 3 : 0,
                (resumeData.skills.languages.length > 0 || resumeData.skills.tools.length > 0) ? 4 : 0,
                resumeData.projects.length > 0 ? 5 : 0,
                resumeData.experience.length > 0 ? 6 : 0,
                resumeData.certifications.length > 0 ? 7 : 0,
                resumeData.customSections.length > 0 ? 8 : 0,
              ].filter(Boolean)}
            />

            {/* ATS Score Card Accordion if toggled */}
            {showATSCard && (
              <ATSCompatibilityCard
                analysis={resumeData.atsAnalysis}
                isLoading={isCheckingATS}
                onAddSkill={handleAddDirectSkill}
                onOpenJDTailor={() => setIsJDTailorOpen(true)}
              />
            )}

            {/* Form Step Body Box */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-xs">
              {currentStep === 1 && (
                <Step1Contact
                  personalInfo={resumeData.personalInfo}
                  targetRole={resumeData.targetRole}
                  onChange={(updated) =>
                    setResumeData({ ...resumeData, personalInfo: updated })
                  }
                  onPrefillFromProfile={prefillFromProfile}
                />
              )}

              {currentStep === 2 && (
                <Step2Summary
                  summary={resumeData.summary}
                  targetRole={resumeData.targetRole}
                  skills={[
                    ...resumeData.skills.languages,
                    ...resumeData.skills.frameworks,
                    ...resumeData.skills.tools,
                  ]}
                  educationText={resumeData.education[0]?.degree}
                  onChange={(updated) =>
                    setResumeData({ ...resumeData, summary: updated })
                  }
                />
              )}

              {currentStep === 3 && (
                <Step3Education
                  education={resumeData.education}
                  onChange={(updated) =>
                    setResumeData({ ...resumeData, education: updated })
                  }
                />
              )}

              {currentStep === 4 && (
                <Step4Skills
                  skills={resumeData.skills}
                  targetRole={resumeData.targetRole}
                  onChange={(updated) =>
                    setResumeData({ ...resumeData, skills: updated })
                  }
                />
              )}

              {currentStep === 5 && (
                <Step5Projects
                  projects={resumeData.projects}
                  targetRole={resumeData.targetRole}
                  onChange={(updated) =>
                    setResumeData({ ...resumeData, projects: updated })
                  }
                />
              )}

              {currentStep === 6 && (
                <Step6Experience
                  experience={resumeData.experience}
                  targetRole={resumeData.targetRole}
                  onChange={(updated) =>
                    setResumeData({ ...resumeData, experience: updated })
                  }
                />
              )}

              {currentStep === 7 && (
                <Step7Certifications
                  certifications={resumeData.certifications}
                  achievements={resumeData.achievements}
                  onChangeCerts={(updated) =>
                    setResumeData({ ...resumeData, certifications: updated })
                  }
                  onChangeAchievements={(updated) =>
                    setResumeData({ ...resumeData, achievements: updated })
                  }
                />
              )}

              {currentStep === 8 && (
                <Step8Additional
                  customSections={resumeData.customSections}
                  onChange={(updated) =>
                    setResumeData({ ...resumeData, customSections: updated })
                  }
                />
              )}

              {/* Bottom Form Navigation Controls */}
              <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  disabled={currentStep === 1}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors disabled:opacity-40 flex items-center gap-1"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>

                <span className="text-xs text-slate-400 font-medium">
                  Step {currentStep} of {STEPS.length}
                </span>

                {currentStep < 8 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="btn-primary text-xs py-2 px-5 shadow-xs flex items-center gap-1"
                  >
                    <span>Next: {STEPS[currentStep]?.title}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => saveMutation.mutate(resumeData)}
                    className="btn-primary text-xs py-2 px-5 shadow-xs flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Finish & Save</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Live A4 Resume Preview (5 cols on xl, sticky) */}
          <div
            className={`lg:col-span-6 xl:col-span-7 lg:sticky lg:top-6 ${
              mobileTab === 'edit' ? 'hidden lg:block' : 'block'
            }`}
          >
            <div className="h-[88vh]">
              <LiveResumePreview
                resumeData={resumeData}
                onOpenTemplatePicker={() => setIsTemplatePickerOpen(true)}
                onSave={() => saveMutation.mutate(resumeData)}
                isSaving={saveMutation.isPending}
              />
            </div>
          </div>
        </div>

        {/* Template Picker Modal */}
        <TemplatePickerModal
          isOpen={isTemplatePickerOpen}
          onClose={() => setIsTemplatePickerOpen(false)}
          selectedTemplateId={resumeData.templateId}
          onSelectTemplate={(newTmpl) =>
            setResumeData({ ...resumeData, templateId: newTmpl })
          }
        />

        {/* AI Job Tailor Modal */}
        <AIJobTailorModal
          isOpen={isJDTailorOpen}
          onClose={() => setIsJDTailorOpen(false)}
          resumeData={resumeData}
          onApplySummary={(newSummary) =>
            setResumeData({ ...resumeData, summary: newSummary })
          }
          onAddSkill={handleAddDirectSkill}
        />
      </div>
    </AppShell>
  );
}
