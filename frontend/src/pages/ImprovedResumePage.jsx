import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Navbar from '../components/common/Navbar';
import Loader from '../components/common/Loader';
import api from '../utils/api';
import { downloadResumeAsPDF } from '../utils/pdfUtils';

const ImprovedResumePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const res = await api.get(`/analyze/${id}`);
        setAnalysis(res.data);
      } catch (err) {
        toast.error('Failed to load analysis');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchAnalysis();
  }, [id, navigate]);

  const handleDownload = async () => {
    if (!analysis?.improvedResume) return;
    setDownloading(true);
    try {
      const name = (analysis.fileName || 'resume').replace(/\.[^.]+$/, '');
      downloadResumeAsPDF(analysis.improvedResume, `${name}-improved`);
      toast.success('PDF downloaded!');
    } catch (err) {
      toast.error('Failed to generate PDF');
    } finally {
      setDownloading(false);
    }
  };

  const handleCopy = async () => {
    if (!analysis?.improvedResume) return;
    try {
      await navigator.clipboard.writeText(analysis.improvedResume);
      setCopied(true);
      toast.success('Copied to clipboard!');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error('Failed to copy');
    }
  };

  // Render resume text with basic formatting
  const renderResume = (text) => {
    if (!text) return null;
    const sectionHeaders = [
      'PROFESSIONAL SUMMARY', 'SUMMARY', 'OBJECTIVE',
      'SKILLS', 'TECHNICAL SKILLS', 'CORE COMPETENCIES',
      'EXPERIENCE', 'WORK EXPERIENCE', 'PROFESSIONAL EXPERIENCE',
      'EDUCATION', 'PROJECTS', 'CERTIFICATIONS', 'ACHIEVEMENTS', 'AWARDS',
    ];

    return text.split('\n').map((line, i) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={i} className="h-3" />;

      const isHeader = sectionHeaders.some(h =>
        trimmed.toUpperCase().startsWith(h) && trimmed.length < 60
      );
      const isDivider = /^[-=]{3,}$/.test(trimmed);
      const isBullet = trimmed.startsWith('•') || trimmed.startsWith('-') || trimmed.startsWith('*');

      if (isDivider) {
        return <hr key={i} className="border-brand-500/30 my-2" />;
      }
      if (isHeader) {
        return (
          <h3 key={i} className="font-display font-700 text-brand-400 text-base uppercase tracking-widest mt-6 mb-2 first:mt-0">
            {trimmed}
          </h3>
        );
      }
      if (isBullet) {
        return (
          <div key={i} className="flex items-start gap-2 text-white/75 font-body text-sm leading-relaxed pl-2">
            <span className="text-brand-500 mt-1.5 flex-shrink-0 text-xs">▸</span>
            <span>{trimmed.replace(/^[•\-*]\s*/, '')}</span>
          </div>
        );
      }
      return (
        <p key={i} className="text-white/80 font-body text-sm leading-relaxed">
          {trimmed}
        </p>
      );
    });
  };

  if (loading) return (
    <div className="min-h-screen">
      <Navbar />
      <div className="flex items-center justify-center min-h-screen">
        <Loader message="Loading improved resume..." />
      </div>
    </div>
  );

  if (!analysis) return null;

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 pt-28 pb-16">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Link
                to={`/results/${id}`}
                className="text-white/40 hover:text-white/70 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
              <span className="text-white/30 text-sm font-body">Back to Results</span>
            </div>
            <h1 className="font-display font-800 text-3xl md:text-4xl text-white mb-2">
              AI-Improved Resume
            </h1>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-brand-400 rounded-full animate-pulse" />
              <p className="text-white/40 font-body text-sm">
                Optimized with missing keywords and improved structure
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleCopy}
              className="btn-secondary text-sm py-2.5 px-5"
            >
              {copied ? (
                <>
                  <svg className="w-4 h-4 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy Text
                </>
              )}
            </button>
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="btn-primary text-sm py-2.5 px-5"
            >
              {downloading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download PDF
                </>
              )}
            </button>
          </div>
        </div>

        {/* Improvement stats banner */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'ATS Score', value: `${analysis.atsScore}/100`, icon: '🎯' },
            { label: 'Job Match', value: `${analysis.matchPercentage}%`, icon: '📊' },
            { label: 'Keywords Added', value: analysis.missingKeywords?.length || 0, icon: '🔑' },
            { label: 'Sections Enhanced', value: Object.values(analysis.feedback || {}).filter(Boolean).length, icon: '✨' },
          ].map((stat, i) => (
            <div key={i} className="glass p-4 text-center">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="font-display font-700 text-white/90 text-lg">{stat.value}</div>
              <div className="text-white/40 text-xs font-body">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Resume Content */}
        <div className="glass p-8 relative">
          {/* Watermark-style label */}
          <div className="absolute top-5 right-5 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20">
            <div className="w-1.5 h-1.5 bg-brand-400 rounded-full" />
            <span className="text-brand-400 text-xs font-mono">AI Enhanced</span>
          </div>

          {analysis.improvedResume ? (
            <div className="max-w-3xl space-y-1 pt-6">
              {renderResume(analysis.improvedResume)}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">📄</div>
              <p className="font-display font-600 text-white/60">No improved resume available</p>
              <p className="text-white/30 text-sm font-body mt-2">Please run the analysis again</p>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="btn-primary text-base px-10 py-4"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download Improved Resume as PDF
          </button>
          <Link to="/dashboard" className="btn-secondary text-base px-8 py-4">
            Analyze Another Resume
          </Link>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-white/20 text-xs font-body mt-8 max-w-xl mx-auto">
          💡 Review the AI-improved resume carefully before submitting. While AI enhances your resume with relevant keywords and structure, ensure all information accurately represents your experience.
        </p>
      </main>
    </div>
  );
};

export default ImprovedResumePage;
