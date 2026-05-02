import { jsPDF } from 'jspdf';

/**
 * Generate and download a PDF from resume text
 */
export const downloadResumeAsPDF = (resumeText, fileName = 'improved-resume') => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const maxWidth = pageWidth - margin * 2;
  let y = margin;

  // Helper to add text with word wrap and pagination
  const addText = (text, fontSize, fontStyle = 'normal', color = [30, 30, 30]) => {
    doc.setFontSize(fontSize);
    doc.setFont('helvetica', fontStyle);
    doc.setTextColor(...color);

    const lines = doc.splitTextToSize(text, maxWidth);
    lines.forEach(line => {
      if (y > pageHeight - margin) {
        doc.addPage();
        y = margin;
      }
      doc.text(line, margin, y);
      y += fontSize * 0.45;
    });
  };

  // Parse sections from resume text
  const lines = resumeText.split('\n');
  const sectionHeaders = [
    'PROFESSIONAL SUMMARY', 'SUMMARY', 'OBJECTIVE',
    'SKILLS', 'TECHNICAL SKILLS', 'CORE COMPETENCIES',
    'EXPERIENCE', 'WORK EXPERIENCE', 'PROFESSIONAL EXPERIENCE',
    'EDUCATION', 'PROJECTS', 'CERTIFICATIONS', 'ACHIEVEMENTS', 'AWARDS'
  ];

  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed) {
      y += 3; // small gap for blank lines
      return;
    }

    const isHeader = sectionHeaders.some(h =>
      trimmed.toUpperCase().startsWith(h) && trimmed.length < 60
    );
    const isSectionDivider = /^[-=]{3,}$/.test(trimmed);

    if (isSectionDivider) {
      // Draw a line
      if (y > pageHeight - margin) { doc.addPage(); y = margin; }
      doc.setDrawColor(34, 197, 94);
      doc.setLineWidth(0.5);
      doc.line(margin, y, pageWidth - margin, y);
      y += 4;
    } else if (isHeader) {
      y += 2;
      addText(trimmed, 12, 'bold', [22, 163, 74]);
      y += 1;
    } else if (trimmed.startsWith('•') || trimmed.startsWith('-') || trimmed.startsWith('*')) {
      addText(trimmed, 10, 'normal', [50, 50, 50]);
    } else {
      addText(trimmed, 10, 'normal', [40, 40, 40]);
    }
  });

  doc.save(`${fileName}.pdf`);
};
