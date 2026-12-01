import React from 'react';
import { ResumeData } from '../../../types/resume';

interface TemplateProps {
  data: ResumeData;
}

export const ModernMinimal: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, education, skills, projects, experience, certifications, achievements, customSections } = data;

  const contactItems = [
    personalInfo.phone,
    personalInfo.email,
    personalInfo.city && personalInfo.state ? `${personalInfo.city}, ${personalInfo.state}` : personalInfo.city,
    personalInfo.linkedin,
    personalInfo.github,
    personalInfo.portfolio,
  ].filter(Boolean);

  return (
    <div className="resume-page modern-minimal bg-white text-slate-800 p-8 sm:p-12 font-sans text-[13px] leading-relaxed max-w-[210mm] mx-auto shadow-sm">
      {/* Header */}
      <header className="border-b-2 border-indigo-600 pb-5 mb-5">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase mb-1">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {personalInfo.targetTitle && (
          <p className="text-sm font-bold text-indigo-600 uppercase tracking-wider mb-2">
            {personalInfo.targetTitle}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 font-medium">
          {contactItems.map((item, idx) => (
            <React.Fragment key={idx}>
              <span>{item}</span>
              {idx < contactItems.length - 1 && <span className="text-slate-300">·</span>}
            </React.Fragment>
          ))}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-1.5 flex items-center gap-2">
            <span>Professional Summary</span>
            <span className="flex-1 h-px bg-slate-200"></span>
          </h2>
          <p className="text-slate-700 text-xs sm:text-[13px] text-justify leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Skills */}
      {(skills.languages.length > 0 || skills.frameworks.length > 0 || skills.databases.length > 0 || skills.tools.length > 0 || skills.softSkills.length > 0) && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-2 flex items-center gap-2">
            <span>Technical Skills</span>
            <span className="flex-1 h-px bg-slate-200"></span>
          </h2>
          <div className="space-y-1.5 text-xs text-slate-700">
            {skills.languages.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Languages: </strong>
                <span>{skills.languages.join(', ')}</span>
              </div>
            )}
            {skills.frameworks.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Frameworks & Libraries: </strong>
                <span>{skills.frameworks.join(', ')}</span>
              </div>
            )}
            {skills.databases.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Databases & Cloud: </strong>
                <span>{skills.databases.join(', ')}</span>
              </div>
            )}
            {skills.tools.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Developer Tools: </strong>
                <span>{skills.tools.join(', ')}</span>
              </div>
            )}
            {skills.softSkills.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Core Competencies: </strong>
                <span>{skills.softSkills.join(', ')}</span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-2 flex items-center gap-2">
            <span>Key Projects</span>
            <span className="flex-1 h-px bg-slate-200"></span>
          </h2>
          <div className="space-y-3.5">
            {projects.map((proj) => (
              <div key={proj.id} className="text-xs">
                <div className="flex flex-wrap items-baseline justify-between gap-1 mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{proj.title}</span>
                    {proj.role && <span className="text-slate-500 text-xs italic">({proj.role})</span>}
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    {proj.githubUrl && <span className="text-indigo-600 font-medium">GitHub</span>}
                    {proj.liveUrl && <span className="text-emerald-600 font-medium">Live Demo</span>}
                  </div>
                </div>
                {proj.technologies.length > 0 && (
                  <p className="text-[11px] text-indigo-600 font-semibold mb-1">
                    Tech: {proj.technologies.join(' · ')}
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

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-2 flex items-center gap-2">
            <span>Experience & Internships</span>
            <span className="flex-1 h-px bg-slate-200"></span>
          </h2>
          <div className="space-y-3">
            {experience.map((exp) => (
              <div key={exp.id} className="text-xs">
                <div className="flex justify-between items-baseline mb-0.5">
                  <span className="font-bold text-slate-900 text-sm">{exp.role}</span>
                  <span className="text-slate-500 text-[11px] font-medium">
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
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-2 flex items-center gap-2">
            <span>Education</span>
            <span className="flex-1 h-px bg-slate-200"></span>
          </h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="text-xs flex justify-between items-start">
                <div>
                  <div className="font-bold text-slate-900">{edu.degree}</div>
                  <div className="text-slate-700">{edu.institution}{edu.location ? `, ${edu.location}` : ''}</div>
                  {edu.branch && <div className="text-slate-500 text-[11px]">{edu.branch}</div>}
                  {edu.honors && <div className="text-indigo-600 text-[11px] italic">{edu.honors}</div>}
                </div>
                <div className="text-right shrink-0">
                  <div className="text-slate-600 font-medium text-[11px]">
                    {edu.startYear && `${edu.startYear} – `}{edu.endYear || 'Present'}
                  </div>
                  {edu.gpa && <div className="text-slate-900 font-bold text-xs">{edu.gpa}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications & Achievements */}
      {(certifications.length > 0 || achievements.length > 0) && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-2 flex items-center gap-2">
            <span>Certifications & Achievements</span>
            <span className="flex-1 h-px bg-slate-200"></span>
          </h2>
          <div className="space-y-2 text-xs">
            {certifications.map((c) => (
              <div key={c.id} className="flex justify-between items-baseline">
                <div>
                  <strong className="text-slate-900 font-semibold">{c.name}</strong>
                  {c.issuer && <span className="text-slate-600"> — {c.issuer}</span>}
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

      {/* Custom Sections */}
      {customSections.map((sec) => (
        <section key={sec.id} className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-2 flex items-center gap-2">
            <span>{sec.heading}</span>
            <span className="flex-1 h-px bg-slate-200"></span>
          </h2>
          <ul className="list-disc list-inside space-y-1 text-xs text-slate-700 pl-1">
            {sec.items.map((it, i) => (
              <li key={i}>{it}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
};
