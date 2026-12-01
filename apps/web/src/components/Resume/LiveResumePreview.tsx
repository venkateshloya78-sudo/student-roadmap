import React, { useRef, useState } from 'react';
import { ResumeData, RESUME_TEMPLATES } from '../../types/resume';
import { TemplateRenderer } from './templates/TemplateRenderer';
import {
  Printer,
  Download,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Layout,
  CheckCircle2,
  FileText,
  Sparkles,
} from 'lucide-react';

interface LiveResumePreviewProps {
  resumeData: ResumeData;
  onOpenTemplatePicker: () => void;
  onSave?: () => void;
  isSaving?: boolean;
}

export const LiveResumePreview: React.FC<LiveResumePreviewProps> = ({
  resumeData,
  onOpenTemplatePicker,
  onSave,
  isSaving,
}) => {
  const previewRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<number>(0.9);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  const activeTemplateMeta =
    RESUME_TEMPLATES.find((t) => t.id === resumeData.templateId) || RESUME_TEMPLATES[0];

  const handleZoomIn = () => setZoom((z) => Math.min(z + 0.1, 1.3));
  const handleZoomOut = () => setZoom((z) => Math.max(z - 0.1, 0.6));
  const handleResetZoom = () => setZoom(0.9);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    if (!previewRef.current) return;
    setIsExporting(true);

    const safeName = (resumeData.personalInfo.fullName || 'Resume')
      .replace(/[^a-zA-Z0-9_-]/g, '_');
    const safeRole = (resumeData.targetRole || 'Software_Developer')
      .replace(/[^a-zA-Z0-9_-]/g, '_');
    const filename = `${safeName}_${safeRole}_Resume.pdf`;

    try {
      // Dynamic import of html2pdf.js
      const html2pdfModule = await import('html2pdf.js');
      const html2pdf = html2pdfModule.default || html2pdfModule;

      const opt = {
        margin: [8, 8, 8, 8] as [number, number, number, number],
        filename,
        image: { type: 'jpeg' as const, quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, letterRendering: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const },
      };

      await html2pdf().from(previewRef.current).set(opt).save();

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      console.warn('html2pdf failed, falling back to browser print PDF dialogue:', err);
      // Fallback: browser native high-dpi print dialog
      window.print();
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-100 rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
      {/* Control Toolbar */}
      <div className="bg-white px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
        {/* Left: Template Switcher Pill */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenTemplatePicker}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-xs font-bold rounded-xl transition-all border border-slate-200"
            title="Switch template"
          >
            <Layout className="w-3.5 h-3.5 text-indigo-600" />
            <span>Template: {activeTemplateMeta.name}</span>
          </button>
        </div>

        {/* Center: Zoom Controls */}
        <div className="hidden sm:flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-xl border border-slate-200">
          <button
            onClick={handleZoomOut}
            className="p-1 text-slate-500 hover:text-slate-800 transition-colors"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-bold text-slate-600 w-10 text-center font-mono">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={handleZoomIn}
            className="p-1 text-slate-500 hover:text-slate-800 transition-colors"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleResetZoom}
            className="p-1 text-slate-400 hover:text-slate-700 transition-colors ml-1"
            title="Reset Zoom"
          >
            <Maximize2 className="w-3 h-3" />
          </button>
        </div>

        {/* Right: Export & Save Actions */}
        <div className="flex items-center gap-2">
          {onSave && (
            <button
              onClick={onSave}
              disabled={isSaving}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-all border border-slate-200"
            >
              {isSaving ? 'Saving...' : 'Save Draft'}
            </button>
          )}

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition-all border border-slate-200 shadow-2xs"
            title="Direct print to PDF or physical printer"
          >
            <Printer className="w-3.5 h-3.5 text-slate-600" />
            <span className="hidden md:inline">Print</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            disabled={isExporting}
            className="btn-primary text-xs py-1.5 px-3.5 shadow-sm shadow-indigo-600/20 flex items-center gap-1.5"
            title="Download formatted PDF"
          >
            {isExporting ? (
              <span>Rendering PDF...</span>
            ) : downloadSuccess ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                <span>PDF Downloaded!</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Sheet Container with Zoom */}
      <div className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start print:p-0 print:overflow-visible">
        <div
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'top center',
            transition: 'transform 0.15s ease-out',
          }}
          className="print:transform-none"
        >
          {/* A4 Sheet Dimensions Container */}
          <div
            ref={previewRef}
            id="resume-printable-area"
            className="w-[210mm] min-h-[297mm] bg-white shadow-2xl rounded-sm border border-slate-300 print:shadow-none print:border-none print:w-full print:m-0"
          >
            <TemplateRenderer data={resumeData} />
          </div>
        </div>
      </div>
    </div>
  );
};
