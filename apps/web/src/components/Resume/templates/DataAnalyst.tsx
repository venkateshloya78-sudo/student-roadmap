import React from 'react';
import { ResumeData } from '../../../types/resume';

interface TemplateProps {
  data: ResumeData;
}

export const DataAnalyst: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, education, skills, projects, experience, certifications, achievements, customSections } = data;

  return (
    <div className="resume-page data-analyst-template bg-white text-slate-800 p-8 sm:p-12 font-sans text-[13px] leading-relaxed max-w-[210mm] mx-auto shadow-sm">
      {/* Header */}
      <header className="border-b-2 border-emerald-600 pb-4 mb-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            {personalInfo.targetTitle || 'Data Analyst & Insights Specialist'}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>· {personalInfo.phone}</span>}
          {personalInfo.city && <span>· {personalInfo.city}{personalInfo.state ? `, ${personalInfo.state}` : ''}</span>}
          {personalInfo.linkedin && <span>· {personalInfo.linkedin}</span>}
          {personalInfo.github && <span>· {personalInfo.github}</span>}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-4 bg-emerald-50/50 p-3 rounded-lg border border-emerald-100">
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-1 flex items-center gap-1.5">
            <span>📊 EXECUTIVE SUMMARY</span>
          </h2>
          <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Data & Analytical Core Competencies */}
      {(skills.languages.length > 0 || skills.frameworks.length > 0 || skills.databases.length > 0 || skills.tools.length > 0) && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2 pb-1 border-b border-emerald-200">
            DATA & ANALYTICAL TOOLKIT
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
            {skills.languages.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Languages & Querying: </strong>
                <span className="text-slate-700">{skills.languages.join(', ')}</span>
              </div>
            )}
            {skills.frameworks.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Data Libraries: </strong>
                <span className="text-slate-700">{skills.frameworks.join(', ')}</span>
              </div>
            )}
            {skills.databases.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Databases & Warehouses: </strong>
                <span className="text-slate-700">{skills.databases.join(', ')}</span>
              </div>
            )}
            {skills.tools.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">BI & Visualization Tools: </strong>
                <span className="text-slate-700">{skills.tools.join(', ')}</span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Analytics & Data Projects */}
      {projects.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2 pb-1 border-b border-emerald-200">
            KEY DATA & BUSINESS INTELLIGENCE PROJECTS
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="text-xs">
                <div className="flex flex-wrap items-baseline justify-between mb-0.5">
                  <span className="font-bold text-slate-900 text-sm">{proj.title}</span>
                  {proj.technologies.length > 0 && (
                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      {proj.technologies.join(', ')}
                    </span>
                  )}
                </div>
                {proj.description && <p className="text-slate-600 mb-1">{proj.description}</p>}
                {proj.bullets.length > 0 && (
                  <ul className="list-disc list-inside space-y-1 text-slate-700 pl-1">
                    {proj.bullets.map((b, i) => (
                      <li key={i} className="leading-snug">{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Professional Experience */}
      {experience.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2 pb-1 border-b border-emerald-200">
            PROFESSIONAL EXPERIENCE & INTERNSHIPS
          </h2>
          <div className="space-y-3">
            {experience.map((exp) => (
              <div key={exp.id} className="text-xs">
                <div className="flex justify-between items-baseline mb-0.5">
                  <span className="font-bold text-slate-900 text-sm">{exp.role}</span>
                  <span className="text-slate-500 text-[11px]">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <div className="flex justify-between items-center text-slate-600 mb-1 text-xs">
                  <span className="font-semibold text-slate-800">{exp.company}</span>
                  {exp.location && <span className="text-[11px] text-slate-500">{exp.location}</span>}
                </div>
                {exp.bullets.length > 0 && (
                  <ul className="list-disc list-inside space-y-1 text-slate-700 pl-1">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="leading-snug">{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2 pb-1 border-b border-emerald-200">
            EDUCATION
          </h2>
          <div className="space-y-2 text-xs">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start">
                <div>
                  <div className="font-bold text-slate-900">{edu.degree}</div>
                  <div className="text-slate-700">{edu.institution}{edu.location ? `, ${edu.location}` : ''}</div>
                  {edu.honors && <div className="text-emerald-700 text-[11px]">{edu.honors}</div>}
                </div>
                <div className="text-right shrink-0">
                  <div className="text-slate-600 text-[11px]">
                    {edu.startYear && `${edu.startYear} – `}{edu.endYear || 'Present'}
                  </div>
                  {edu.gpa && <div className="text-slate-900 font-bold text-xs">{edu.gpa}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications & Accreditations */}
      {(certifications.length > 0 || achievements.length > 0) && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2 pb-1 border-b border-emerald-200">
            CERTIFICATIONS & AWARDS
          </h2>
          <div className="space-y-1.5 text-xs text-slate-700">
            {certifications.map((c) => (
              <div key={c.id} className="flex justify-between items-baseline">
                <div>
                  <strong className="text-slate-900 font-semibold">{c.name}</strong>
                  {c.issuer && <span className="text-slate-600"> ({c.issuer})</span>}
                </div>
                {c.issueDate && <span className="text-slate-500 text-[11px]">{c.issueDate}</span>}
              </div>
            ))}
            {achievements.map((a) => (
              <div key={a.id} className="flex justify-between items-baseline">
                <div>
                  <strong className="text-slate-900 font-semibold">{a.title}</strong>
                  {a.description && <span className="text-slate-600"> — {a.description}</span>}
                </div>
                {a.date && <span className="text-slate-500 text-[11px]">{a.date}</span>}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
