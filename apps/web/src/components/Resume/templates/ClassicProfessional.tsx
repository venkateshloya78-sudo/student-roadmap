import React from 'react';
import { ResumeData } from '../../../types/resume';

interface TemplateProps {
  data: ResumeData;
}

export const ClassicProfessional: React.FC<TemplateProps> = ({ data }) => {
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
    <div className="resume-page classic-professional bg-white text-gray-900 p-8 sm:p-12 font-serif text-[13px] leading-relaxed max-w-[210mm] mx-auto shadow-sm">
      {/* Centered Classic Header */}
      <header className="text-center border-b border-gray-900 pb-4 mb-4">
        <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-widest text-gray-950 mb-1">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {personalInfo.targetTitle && (
          <p className="text-xs uppercase tracking-wider text-gray-700 italic mb-2">
            {personalInfo.targetTitle}
          </p>
        )}
        <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1 text-xs text-gray-700 font-sans">
          {contactItems.map((item, idx) => (
            <React.Fragment key={idx}>
              <span>{item}</span>
              {idx < contactItems.length - 1 && <span className="text-gray-400">|</span>}
            </React.Fragment>
          ))}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-400 pb-0.5 mb-1.5 text-gray-950 font-sans">
            Professional Summary
          </h2>
          <p className="text-gray-800 text-xs sm:text-[13px] leading-relaxed text-justify">{summary}</p>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-400 pb-0.5 mb-2 text-gray-950 font-sans">
            Education
          </h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="text-xs flex justify-between items-start">
                <div>
                  <span className="font-bold text-gray-950">{edu.institution}</span>
                  {edu.location && <span className="text-gray-600">, {edu.location}</span>}
                  <div className="italic text-gray-800">{edu.degree}{edu.branch ? ` in ${edu.branch}` : ''}</div>
                  {edu.honors && <div className="text-gray-600 text-[11px]">{edu.honors}</div>}
                </div>
                <div className="text-right shrink-0 font-sans">
                  <div className="text-gray-700 font-medium text-[11px]">
                    {edu.startYear && `${edu.startYear} – `}{edu.endYear || 'Present'}
                  </div>
                  {edu.gpa && <div className="font-semibold text-gray-900 text-xs">GPA: {edu.gpa}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {(skills.languages.length > 0 || skills.frameworks.length > 0 || skills.databases.length > 0 || skills.tools.length > 0 || skills.softSkills.length > 0) && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-400 pb-0.5 mb-1.5 text-gray-950 font-sans">
            Technical & Professional Skills
          </h2>
          <div className="text-xs space-y-1 text-gray-800">
            {skills.languages.length > 0 && (
              <div>
                <span className="font-bold text-gray-950">Programming Languages: </span>
                <span>{skills.languages.join(', ')}</span>
              </div>
            )}
            {skills.frameworks.length > 0 && (
              <div>
                <span className="font-bold text-gray-950">Frameworks & Technologies: </span>
                <span>{skills.frameworks.join(', ')}</span>
              </div>
            )}
            {skills.databases.length > 0 && (
              <div>
                <span className="font-bold text-gray-950">Databases & Cloud: </span>
                <span>{skills.databases.join(', ')}</span>
              </div>
            )}
            {skills.tools.length > 0 && (
              <div>
                <span className="font-bold text-gray-950">Tools & Platforms: </span>
                <span>{skills.tools.join(', ')}</span>
              </div>
            )}
            {skills.softSkills.length > 0 && (
              <div>
                <span className="font-bold text-gray-950">Core Competencies: </span>
                <span>{skills.softSkills.join(', ')}</span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-400 pb-0.5 mb-2 text-gray-950 font-sans">
            Professional Experience
          </h2>
          <div className="space-y-3">
            {experience.map((exp) => (
              <div key={exp.id} className="text-xs">
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="font-bold text-gray-950">{exp.company}</span>
                    {exp.location && <span className="text-gray-600 font-normal">, {exp.location}</span>}
                  </div>
                  <span className="text-gray-700 font-sans text-[11px]">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <div className="italic text-gray-800 mb-1">{exp.role}</div>
                {exp.bullets.length > 0 && (
                  <ul className="list-disc list-outside ml-4 space-y-1 text-gray-800">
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
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-400 pb-0.5 mb-2 text-gray-950 font-sans">
            Technical & Engineering Projects
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="text-xs">
                <div className="flex justify-between items-baseline mb-0.5">
                  <div className="font-bold text-gray-950">
                    {proj.title}
                    {proj.role && <span className="font-normal italic text-gray-700"> | {proj.role}</span>}
                  </div>
                  <div className="text-[11px] font-sans text-gray-600">
                    {proj.technologies.length > 0 && <span>{proj.technologies.join(', ')}</span>}
                  </div>
                </div>
                {proj.description && <p className="text-gray-700 mb-1 italic">{proj.description}</p>}
                {proj.bullets.length > 0 && (
                  <ul className="list-disc list-outside ml-4 space-y-1 text-gray-800">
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

      {/* Certifications & Honors */}
      {(certifications.length > 0 || achievements.length > 0) && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-400 pb-0.5 mb-1.5 text-gray-950 font-sans">
            Certifications & Honors
          </h2>
          <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-gray-800">
            {certifications.map((c) => (
              <li key={c.id}>
                <span className="font-bold text-gray-950">{c.name}</span>
                {c.issuer && <span> — {c.issuer}</span>}
                {c.issueDate && <span className="font-sans text-[11px] text-gray-600"> ({c.issueDate})</span>}
              </li>
            ))}
            {achievements.map((a) => (
              <li key={a.id}>
                <span className="font-bold text-gray-950">{a.title}</span>
                {a.description && <span> — {a.description}</span>}
                {a.date && <span className="font-sans text-[11px] text-gray-600"> ({a.date})</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Custom Sections */}
      {customSections.map((sec) => (
        <section key={sec.id} className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-400 pb-0.5 mb-1.5 text-gray-950 font-sans">
            {sec.heading}
          </h2>
          <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-gray-800">
            {sec.items.map((it, i) => (
              <li key={i}>{it}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
};
