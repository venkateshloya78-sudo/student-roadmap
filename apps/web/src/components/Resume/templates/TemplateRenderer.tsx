import React from 'react';
import { ResumeData } from '../../../types/resume';
import { ModernMinimal } from './ModernMinimal';
import { ClassicProfessional } from './ClassicProfessional';
import { SoftwareDeveloper } from './SoftwareDeveloper';
import { DataAnalyst } from './DataAnalyst';
import { CSFresher } from './CSFresher';
import { InternshipApplication } from './InternshipApplication';
import { SimpleOnePage } from './SimpleOnePage';

interface TemplateRendererProps {
  data: ResumeData;
  templateId?: string;
}

export const TemplateRenderer: React.FC<TemplateRendererProps> = ({ data, templateId }) => {
  const activeTemplate = templateId || data.templateId || 'modern-minimal';

  switch (activeTemplate) {
    case 'classic-professional':
      return <ClassicProfessional data={data} />;
    case 'software-developer':
      return <SoftwareDeveloper data={data} />;
    case 'data-analyst':
      return <DataAnalyst data={data} />;
    case 'cs-fresher':
      return <CSFresher data={data} />;
    case 'internship-app':
      return <InternshipApplication data={data} />;
    case 'simple-one-page':
      return <SimpleOnePage data={data} />;
    case 'modern-minimal':
    default:
      return <ModernMinimal data={data} />;
  }
};
