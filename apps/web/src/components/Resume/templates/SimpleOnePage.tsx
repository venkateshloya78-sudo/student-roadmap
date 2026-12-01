import React from 'react';
import { ResumeData } from '../../../types/resume';

interface TemplateProps {
  data: ResumeData;
}

export const SimpleOnePage: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, education, skills, projects, experience, certifications, achievements } = data;

  const contactItems = [
    personalInfo.phone,
    personalInfo.email,
    personalInfo.city && personalInfo.state ? `${personalInfo.city}, ${personalInfo.state}` : personalInfo.city,
    personalInfo.linkedin,
    personalInfo.github,
    personalInfo.portfolio,
  ].filter(Boolean);

  return (
    <div className="resume-page simple-one-page bg-white text-slate-800 p-6 sm:p-8 font-sans text-xs leading-normal max-w-[210mm] mx-auto shadow-sm">
      {/* Ultra Compact Header */}
      <header className="border-b border-slate-400 pb-2 mb-2 text-center">
        <h1 className="text-2xl font-bold uppercase tracking-wide text-slate-900 mb-0.5">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {personalInfo.targetTitle && (
          <p className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1">
            {personalInfo.targetTitle}
          </p>
        )}
        <div className="flex flex-wrap justify-center items-center gap-x-2 text-[11px] text-slate-600">
          {contactItems.map((item, idx) => (
            <React.Fragment key={idx}>
              <span>{item}</span>
              {idx < contactItems.length - 1 && <span className="text-slate-400">|</span>}
            </React.Fragment>
          ))}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-2.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-1 text-slate-900">
            Professional Summary
          </h2>
          <p className="text-[11px] text-slate-700 leading-snug text-justify">{summary}</p>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-2.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-1 text-slate-900">
            Education
          </h2>
          <div className="space-y-1">
            {education.map((edu) => (
              <div key={edu.id} className="text-[11px] flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-slate-900">{edu.degree}</span> — {edu.institution}
                  {edu.gpa && <span className="font-semibold text-slate-800"> (GPA: {edu.gpa})</span>}
                </div>
                <div className="text-slate-600 shrink-0 text-[10px]">
                  {edu.startYear && `${edu.startYear} – `}{edu.endYear || 'Present'}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Technical Skills */}
      {(skills.languages.length > 0 || skills.frameworks.length > 0 || skills.databases.length > 0 || skills.tools.length > 0) && (
        <section className="mb-2.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-1 text-slate-900">
            Technical Skills
          </h2>
          <div className="text-[11px] space-y-0.5 text-slate-700">
            {skills.languages.length > 0 && (
              <div>
                <strong className="text-slate-900">Languages: </strong>
                <span>{skills.languages.join(', ')}</span>
              </div>
            )}
            {skills.frameworks.length > 0 && (
              <div>
                <strong className="text-slate-900">Frameworks: </strong>
                <span>{skills.frameworks.join(', ')}</span>
              </div>
            )}
            {skills.databases.length > 0 && (
              <div>
                <strong className="text-slate-900">Databases & Tools: </strong>
                <span>{[...skills.databases, ...skills.tools].join(', ')}</span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-2.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-1 text-slate-900">
            Experience & Internships
          </h2>
          <div className="space-y-2">
            {experience.map((exp) => (
              <div key={exp.id} className="text-[11px]">
                <div className="flex justify-between items-baseline font-bold text-slate-900">
                  <span>{exp.role} — <span className="font-normal text-slate-700">{exp.company}</span></span>
                  <span className="text-slate-500 font-normal text-[10px]">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                {exp.bullets.length > 0 && (
                  <ul className="list-disc list-inside space-y-0.5 text-slate-700 pl-1 mt-0.5">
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

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-2.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-1 text-slate-900">
            Key Projects
          </h2>
          <div className="space-y-2">
            {projects.map((proj) => (
              <div key={proj.id} className="text-[11px]">
                <div className="flex justify-between items-baseline font-bold text-slate-900">
                  <span>
                    {proj.title}
                    {proj.technologies.length > 0 && (
                      <span className="font-normal text-slate-500 text-[10px]"> ({proj.technologies.join(', ')})</span>
                    )}
                  </span>
                  <div className="text-[10px] text-indigo-700 font-medium">
                    {proj.githubUrl && <span>Repo</span>}
                  </div>
                </div>
                {proj.bullets.length > 0 && (
                  <ul className="list-disc list-inside space-y-0.5 text-slate-700 pl-1 mt-0.5">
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

      {/* Certifications & Achievements */}
      {(certifications.length > 0 || achievements.length > 0) && (
        <section className="mb-2.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-1 text-slate-900">
            Certifications & Honors
          </h2>
          <ul className="list-disc list-inside space-y-0.5 text-[11px] text-slate-700 pl-1">
            {certifications.map((c) => (
              <li key={c.id}>
                <strong className="text-slate-900">{c.name}</strong> ({c.issuer || 'Online'})
              </li>
            ))}
            {achievements.map((a) => (
              <li key={a.id}>
                <strong className="text-slate-900">{a.title}</strong> — {a.description}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};
