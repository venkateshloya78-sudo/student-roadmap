import React from 'react';
import { ResumeData } from '../../../types/resume';

interface TemplateProps {
  data: ResumeData;
}

export const InternshipApplication: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, education, skills, projects, experience, certifications, achievements } = data;

  return (
    <div className="resume-page internship-template bg-white text-slate-800 p-8 sm:p-12 font-sans text-[13px] leading-relaxed max-w-[210mm] mx-auto shadow-sm">
      {/* Header */}
      <header className="border-b-2 border-orange-600 pb-4 mb-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <span className="text-xs font-bold text-orange-700 bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-200">
            {personalInfo.targetTitle || 'Internship Candidate'}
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

      {/* Objective */}
      {summary && (
        <section className="mb-4 bg-orange-50/40 p-3 rounded-lg border border-orange-100">
          <h2 className="text-xs font-bold uppercase tracking-wider text-orange-800 mb-1">
            TARGET INTERNSHIP OBJECTIVE
          </h2>
          <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-orange-800 mb-2 pb-1 border-b border-orange-200">
            EDUCATION & ENROLLMENT
          </h2>
          <div className="space-y-2 text-xs">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start">
                <div>
                  <div className="font-bold text-slate-900">{edu.degree}</div>
                  <div className="text-slate-700">{edu.institution}{edu.location ? `, ${edu.location}` : ''}</div>
                  {edu.branch && <div className="text-slate-500 text-[11px]">{edu.branch}</div>}
                  {edu.honors && <div className="text-orange-700 text-[11px] font-medium">{edu.honors}</div>}
                </div>
                <div className="text-right shrink-0">
                  <div className="text-slate-600 text-[11px]">
                    Expected: {edu.endYear || '2026'}
                  </div>
                  {edu.gpa && <div className="text-slate-900 font-bold text-xs">{edu.gpa}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Core Competencies */}
      {(skills.languages.length > 0 || skills.frameworks.length > 0 || skills.databases.length > 0 || skills.tools.length > 0) && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-orange-800 mb-2 pb-1 border-b border-orange-200">
            TECHNICAL & PROFESSIONAL SKILLS
          </h2>
          <div className="space-y-1 text-xs text-slate-700">
            {skills.languages.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Languages: </strong>
                <span>{skills.languages.join(', ')}</span>
              </div>
            )}
            {skills.frameworks.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Frameworks: </strong>
                <span>{skills.frameworks.join(', ')}</span>
              </div>
            )}
            {skills.tools.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Software & Tools: </strong>
                <span>{skills.tools.join(', ')}</span>
              </div>
            )}
            {skills.softSkills.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Soft Skills: </strong>
                <span>{skills.softSkills.join(', ')}</span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-orange-800 mb-2 pb-1 border-b border-orange-200">
            HANDS-ON PROJECTS
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="text-xs">
                <div className="flex justify-between items-baseline mb-0.5">
                  <span className="font-bold text-slate-900 text-sm">{proj.title}</span>
                  {proj.technologies.length > 0 && (
                    <span className="text-[11px] font-semibold text-orange-700">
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

      {/* Prior Experience or Club Leadership */}
      {experience.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-orange-800 mb-2 pb-1 border-b border-orange-200">
            CAMPUS LEADERSHIP & PRIOR EXPERIENCE
          </h2>
          <div className="space-y-2.5">
            {experience.map((exp) => (
              <div key={exp.id} className="text-xs">
                <div className="flex justify-between items-baseline mb-0.5">
                  <span className="font-bold text-slate-900 text-sm">{exp.role}</span>
                  <span className="text-slate-500 text-[11px]">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <div className="text-slate-600 mb-1">{exp.company}</div>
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

      {/* Certifications & Awards */}
      {(certifications.length > 0 || achievements.length > 0) && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-orange-800 mb-2 pb-1 border-b border-orange-200">
            AWARDS & CERTIFICATES
          </h2>
          <div className="space-y-1 text-xs text-slate-700">
            {achievements.map((a) => (
              <div key={a.id} className="flex justify-between items-baseline">
                <div>
                  <strong className="text-slate-900 font-semibold">{a.title}</strong>
                  {a.description && <span className="text-slate-600"> — {a.description}</span>}
                </div>
                {a.date && <span className="text-slate-500 text-[11px]">{a.date}</span>}
              </div>
            ))}
            {certifications.map((c) => (
              <div key={c.id} className="flex justify-between items-baseline">
                <div>
                  <strong className="text-slate-900 font-semibold">{c.name}</strong>
                  {c.issuer && <span className="text-slate-600"> ({c.issuer})</span>}
                </div>
                {c.issueDate && <span className="text-slate-500 text-[11px]">{c.issueDate}</span>}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
