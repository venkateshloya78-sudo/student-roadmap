import React from 'react';
import { ResumeData } from '../../../types/resume';

interface TemplateProps {
  data: ResumeData;
}

export const CSFresher: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, education, skills, projects, experience, certifications, achievements, customSections } = data;

  return (
    <div className="resume-page cs-fresher-template bg-white text-slate-800 p-8 sm:p-12 font-sans text-[13px] leading-relaxed max-w-[210mm] mx-auto shadow-sm">
      {/* Header */}
      <header className="border-b-2 border-purple-600 pb-4 mb-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
            {personalInfo.targetTitle || 'Computer Science Undergraduate'}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>· {personalInfo.phone}</span>}
          {personalInfo.city && <span>· {personalInfo.city}{personalInfo.state ? `, ${personalInfo.state}` : ''}</span>}
          {personalInfo.github && <span>· GitHub: {personalInfo.github}</span>}
          {personalInfo.linkedin && <span>· LinkedIn: {personalInfo.linkedin}</span>}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-purple-800 mb-1 flex items-center gap-2">
            <span>Career Objective</span>
            <span className="flex-1 h-px bg-purple-100"></span>
          </h2>
          <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed text-justify">{summary}</p>
        </section>
      )}

      {/* Education — Priority for Freshers */}
      {education.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-purple-800 mb-2 flex items-center gap-2">
            <span>Academic Background</span>
            <span className="flex-1 h-px bg-purple-100"></span>
          </h2>
          <div className="space-y-2.5">
            {education.map((edu) => (
              <div key={edu.id} className="text-xs bg-purple-50/40 p-2.5 rounded-lg border border-purple-100 flex justify-between items-start">
                <div>
                  <div className="font-bold text-slate-900 text-sm">{edu.degree}</div>
                  <div className="text-slate-700 font-medium">{edu.institution}{edu.location ? `, ${edu.location}` : ''}</div>
                  {edu.branch && <div className="text-slate-500 text-[11px]">{edu.branch}</div>}
                  {edu.honors && <div className="text-purple-700 font-semibold text-[11px] mt-0.5">{edu.honors}</div>}
                </div>
                <div className="text-right shrink-0">
                  <div className="text-slate-600 font-medium text-[11px]">
                    {edu.startYear && `${edu.startYear} – `}{edu.endYear || 'Present'}
                  </div>
                  {edu.gpa && <div className="text-purple-900 font-black text-xs bg-purple-100 px-2 py-0.5 rounded mt-1">{edu.gpa}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Technical Skills */}
      {(skills.languages.length > 0 || skills.frameworks.length > 0 || skills.databases.length > 0 || skills.tools.length > 0 || skills.softSkills.length > 0) && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-purple-800 mb-2 flex items-center gap-2">
            <span>Technical Skills & Coursework</span>
            <span className="flex-1 h-px bg-purple-100"></span>
          </h2>
          <div className="space-y-1.5 text-xs text-slate-700">
            {skills.languages.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Programming Languages: </strong>
                <span>{skills.languages.join(', ')}</span>
              </div>
            )}
            {skills.frameworks.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Frameworks & Web Tech: </strong>
                <span>{skills.frameworks.join(', ')}</span>
              </div>
            )}
            {skills.databases.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Databases & Core Subjects: </strong>
                <span>{skills.databases.join(', ')}</span>
              </div>
            )}
            {skills.tools.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Tools & Version Control: </strong>
                <span>{skills.tools.join(', ')}</span>
              </div>
            )}
            {skills.softSkills.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Interpersonal & Soft Skills: </strong>
                <span>{skills.softSkills.join(', ')}</span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Academic & Personal Projects */}
      {projects.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-purple-800 mb-2 flex items-center gap-2">
            <span>Academic & Portfolio Projects</span>
            <span className="flex-1 h-px bg-purple-100"></span>
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="text-xs">
                <div className="flex flex-wrap items-baseline justify-between mb-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{proj.title}</span>
                    {proj.role && <span className="text-slate-500 text-[11px] italic">({proj.role})</span>}
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-purple-700 font-semibold">
                    {proj.githubUrl && <span>GitHub Repo</span>}
                    {proj.liveUrl && <span>Live Link</span>}
                  </div>
                </div>
                {proj.technologies.length > 0 && (
                  <p className="text-[11px] text-purple-700 font-semibold mb-1">
                    Technologies: {proj.technologies.join(', ')}
                  </p>
                )}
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

      {/* Experience / Internships (if any) */}
      {experience.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-purple-800 mb-2 flex items-center gap-2">
            <span>Internships & Traineeships</span>
            <span className="flex-1 h-px bg-purple-100"></span>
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
                <div className="text-slate-600 font-medium mb-1">{exp.company}</div>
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

      {/* Hackathons, Competitions & Certifications */}
      {(achievements.length > 0 || certifications.length > 0) && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-purple-800 mb-2 flex items-center gap-2">
            <span>Hackathons, Honors & Certifications</span>
            <span className="flex-1 h-px bg-purple-100"></span>
          </h2>
          <div className="space-y-1.5 text-xs text-slate-700">
            {achievements.map((a) => (
              <div key={a.id} className="flex justify-between items-baseline">
                <div>
                  <strong className="text-slate-900 font-semibold">🏆 {a.title}</strong>
                  {a.description && <span className="text-slate-600"> — {a.description}</span>}
                </div>
                {a.date && <span className="text-slate-500 text-[11px]">{a.date}</span>}
              </div>
            ))}
            {certifications.map((c) => (
              <div key={c.id} className="flex justify-between items-baseline">
                <div>
                  <strong className="text-slate-900 font-semibold">📜 {c.name}</strong>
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
