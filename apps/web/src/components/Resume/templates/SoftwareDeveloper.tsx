import React from 'react';
import { ResumeData } from '../../../types/resume';

interface TemplateProps {
  data: ResumeData;
}

export const SoftwareDeveloper: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, education, skills, projects, experience, certifications, achievements, customSections } = data;

  return (
    <div className="resume-page software-dev-template bg-white text-slate-800 p-8 sm:p-12 font-sans text-[13px] leading-relaxed max-w-[210mm] mx-auto shadow-sm">
      {/* Dev Header */}
      <header className="border-b-2 border-sky-600 pb-4 mb-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-2">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {personalInfo.fullName || 'Your Name'}
            </h1>
            <p className="text-sm font-bold text-sky-600 uppercase tracking-wider font-mono">
              &lt;{personalInfo.targetTitle || 'Software Engineer'} /&gt;
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            {personalInfo.github && (
              <span className="text-sky-700 font-semibold bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                github: {personalInfo.github.replace('https://github.com/', '')}
              </span>
            )}
            {personalInfo.linkedin && (
              <span className="text-slate-600">linkedin</span>
            )}
            {personalInfo.portfolio && (
              <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                portfolio: {personalInfo.portfolio}
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-x-3 text-xs text-slate-500">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>· {personalInfo.phone}</span>}
          {personalInfo.city && <span>· {personalInfo.city}{personalInfo.state ? `, ${personalInfo.state}` : ''}</span>}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-4">
          <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed border-l-2 border-sky-500 pl-3 italic">
            "{summary}"
          </p>
        </section>
      )}

      {/* Technical Skills Grid — Placed High for Devs */}
      {(skills.languages.length > 0 || skills.frameworks.length > 0 || skills.databases.length > 0 || skills.tools.length > 0) && (
        <section className="mb-4 bg-slate-50 p-3 rounded-lg border border-slate-200">
          <h2 className="text-xs font-bold uppercase tracking-wider text-sky-800 mb-2 font-mono flex items-center gap-1.5">
            <span>💻 TECHNICAL STACK</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
            {skills.languages.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Languages: </strong>
                <span className="text-slate-700">{skills.languages.join(', ')}</span>
              </div>
            )}
            {skills.frameworks.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Frameworks: </strong>
                <span className="text-slate-700">{skills.frameworks.join(', ')}</span>
              </div>
            )}
            {skills.databases.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">Databases & Cloud: </strong>
                <span className="text-slate-700">{skills.databases.join(', ')}</span>
              </div>
            )}
            {skills.tools.length > 0 && (
              <div>
                <strong className="text-slate-900 font-semibold">DevOps & Tools: </strong>
                <span className="text-slate-700">{skills.tools.join(', ')}</span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Featured Projects with Tech Tags */}
      {projects.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-sky-800 mb-2.5 pb-1 border-b border-sky-200 flex items-center justify-between">
            <span>🚀 SOFTWARE & OPEN SOURCE PROJECTS</span>
          </h2>
          <div className="space-y-3.5">
            {projects.map((proj) => (
              <div key={proj.id} className="text-xs">
                <div className="flex flex-wrap items-baseline justify-between gap-1 mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{proj.title}</span>
                    {proj.role && <span className="text-sky-700 font-medium text-[11px] bg-sky-50 px-1.5 py-0.2 rounded border border-sky-200">{proj.role}</span>}
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-mono">
                    {proj.githubUrl && <span className="text-sky-600 font-bold hover:underline">Code Repository</span>}
                    {proj.liveUrl && <span className="text-emerald-600 font-bold hover:underline">Live Application</span>}
                  </div>
                </div>
                {proj.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-1.5">
                    {proj.technologies.map((t, i) => (
                      <span key={i} className="text-[10px] font-mono bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded border border-slate-200">
                        {t}
                      </span>
                    ))}
                  </div>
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

      {/* Work Experience */}
      {experience.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-sky-800 mb-2 pb-1 border-b border-sky-200">
            💼 ENGINEERING EXPERIENCE
          </h2>
          <div className="space-y-3">
            {experience.map((exp) => (
              <div key={exp.id} className="text-xs">
                <div className="flex justify-between items-baseline mb-0.5">
                  <span className="font-bold text-slate-900 text-sm">{exp.role}</span>
                  <span className="text-slate-500 font-mono text-[11px]">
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
          <h2 className="text-xs font-bold uppercase tracking-wider text-sky-800 mb-2 pb-1 border-b border-sky-200">
            🎓 EDUCATION & ACADEMICS
          </h2>
          <div className="space-y-2 text-xs">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start">
                <div>
                  <div className="font-bold text-slate-900">{edu.degree}</div>
                  <div className="text-slate-700">{edu.institution}{edu.location ? `, ${edu.location}` : ''}</div>
                  {edu.honors && <div className="text-sky-700 text-[11px]">{edu.honors}</div>}
                </div>
                <div className="text-right shrink-0">
                  <div className="text-slate-600 font-mono text-[11px]">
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
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-sky-800 mb-2 pb-1 border-b border-sky-200">
            🏆 CERTIFICATIONS & HACKATHONS
          </h2>
          <div className="space-y-1.5 text-xs text-slate-700">
            {certifications.map((c) => (
              <div key={c.id} className="flex justify-between items-baseline">
                <div>
                  <strong className="text-slate-900 font-semibold">{c.name}</strong>
                  {c.issuer && <span className="text-slate-600"> ({c.issuer})</span>}
                </div>
                {c.issueDate && <span className="text-slate-500 font-mono text-[11px]">{c.issueDate}</span>}
              </div>
            ))}
            {achievements.map((a) => (
              <div key={a.id} className="flex justify-between items-baseline">
                <div>
                  <strong className="text-slate-900 font-semibold">{a.title}</strong>
                  {a.description && <span className="text-slate-600"> — {a.description}</span>}
                </div>
                {a.date && <span className="text-slate-500 font-mono text-[11px]">{a.date}</span>}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
