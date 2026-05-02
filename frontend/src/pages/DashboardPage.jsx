import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Navbar from '../components/common/Navbar';
import FileUpload from '../components/dashboard/FileUpload';
import Loader from '../components/common/Loader';
import api from '../utils/api';

const ANALYZE_STEPS = [
  'Parsing your resume...',
  'Reading job description...',
  'Calculating ATS score...',
  'Identifying keyword gaps...',
  'Generating AI improvements...',
];

const DashboardPage = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [fileName, setFileName] = useState('');
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  // Cycle through loading steps for UX
  const startStepCycle = () => {
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % ANALYZE_STEPS.length;
      setStepIndex(idx);
    }, 3500);
    return interval;
  };

  const handleFileSelect = async (selectedFile) => {
    if (!selectedFile) {
      setFile(null);
      setResumeText('');
      setFileName('');
      return;
    }

    setFile(selectedFile);
    setUploading(true);
    setResumeText('');

    try {
      const formData = new FormData();
      formData.append('resume', selectedFile);

      const res = await api.post('/resume/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setResumeText(res.data.resumeText);
      setFileName(res.data.fileName);
      toast.success(`Resume parsed! ${res.data.wordCount} words extracted.`);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to parse resume');
      setFile(null);
      setResumeText('');
    } finally {
      setUploading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!resumeText) {
      toast.error('Please upload your resume first');
      return;
    }
    if (!jobDescription.trim()) {
      toast.error('Please paste the job description');
      return;
    }
    if (jobDescription.trim().length < 50) {
      toast.error('Job description seems too short. Please add more details.');
      return;
    }

    setAnalyzing(true);
    setStepIndex(0);
    const interval = startStepCycle();

    try {
      const res = await api.post('/analyze', {
        resumeText,
        jobDescription: jobDescription.trim(),
        fileName,
      });

      clearInterval(interval);
      toast.success('Analysis complete!');
      navigate(`/results/${res.data.analysisId}`);
    } catch (err) {
      clearInterval(interval);
      const msg = err.response?.data?.error || 'Analysis failed. Please try again.';
      toast.error(msg);
    } finally {
      setAnalyzing(false);
    }
  };

  const wordCount = jobDescription.trim().split(/\s+/).filter(Boolean).length;
  const isReady = resumeText && jobDescription.trim().length >= 50;

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 pt-28 pb-16">
        {/* Header */}
        <div className="mb-10">
          <h1 className="font-display font-800 text-3xl md:text-4xl text-white mb-3">
            Analyze your resume
          </h1>
          <p className="text-white/40 font-body text-lg">
            Upload your resume and paste the job description to get your AI-powered analysis
          </p>
        </div>

        {analyzing ? (
          <div className="glass p-16">
            <Loader
              message={ANALYZE_STEPS[stepIndex]}
              subMessage="Claude AI is carefully analyzing your resume..."
            />
            <div className="mt-8 max-w-sm mx-auto">
              <div className="flex justify-between text-xs text-white/30 font-mono mb-2">
                <span>Analyzing</span>
                <span>~20-30 seconds</span>
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-brand-500 to-emerald-400 rounded-full shimmer" style={{ width: '60%' }} />
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Resume Upload */}
            <div className="glass p-6 flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center">
                  <span className="text-brand-400 font-display font-700 text-sm">1</span>
                </div>
                <div>
                  <h2 className="font-display font-700 text-white/90">Upload Resume</h2>
                  <p className="text-white/40 text-xs font-body">PDF or Word document</p>
                </div>
              </div>

              <FileUpload onFileSelect={handleFileSelect} />

              {uploading && (
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-brand-500/5 border border-brand-500/15">
                  <div className="w-4 h-4 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin flex-shrink-0" />
                  <span className="text-brand-400 text-sm font-body">Parsing resume text...</span>
                </div>
              )}

              {resumeText && !uploading && (
                <div className="px-4 py-3 rounded-xl bg-brand-500/5 border border-brand-500/15">
                  <div className="flex items-center gap-2 mb-1">
                    <svg className="w-4 h-4 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-brand-400 text-sm font-display font-600">Resume parsed successfully</span>
                  </div>
                  <p className="text-white/30 text-xs font-mono pl-6">{resumeText.split(/\s+/).length} words extracted</p>
                </div>
              )}
            </div>

            {/* Right: Job Description */}
            <div className="glass p-6 flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center">
                  <span className="text-brand-400 font-display font-700 text-sm">2</span>
                </div>
                <div>
                  <h2 className="font-display font-700 text-white/90">Job Description</h2>
                  <p className="text-white/40 text-xs font-body">Paste the full job posting</p>
                </div>
              </div>

              <div className="flex-1 flex flex-col">
                <textarea
                  className="input-field flex-1 resize-none min-h-[280px]"
                  placeholder="Paste the full job description here...

Example:
We are looking for a Senior Software Engineer with 5+ years of experience in React, Node.js, and cloud technologies (AWS/GCP). The ideal candidate should have experience with TypeScript, GraphQL, microservices architecture, and CI/CD pipelines..."
                  value={jobDescription}
                  onChange={e => setJobDescription(e.target.value)}
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-white/25 text-xs font-mono">{wordCount} words</span>
                  {jobDescription.length > 0 && jobDescription.trim().length < 50 && (
                    <span className="text-amber-400/70 text-xs font-body">Add more details for better analysis</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Analyze Button */}
        {!analyzing && (
          <div className="mt-8 flex flex-col items-center gap-4">
            <button
              onClick={handleAnalyze}
              disabled={!isReady || uploading}
              className="btn-primary text-base px-12 py-4 disabled:opacity-40"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Analyze with AI
            </button>

            {!isReady && (
              <p className="text-white/25 text-sm font-body text-center">
                {!resumeText ? '📎 Upload your resume first' : '📝 Add a job description (min. 50 chars)'}
              </p>
            )}
          </div>
        )}

        {/* Tips */}
        {!analyzing && (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: '📄', tip: 'Use the full job description for the most accurate analysis' },
              { icon: '⏱️', tip: 'Analysis takes 20–30 seconds using Claude AI' },
              { icon: '💾', tip: 'Results are saved to your history automatically' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white/2 border border-white/5">
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <p className="text-white/35 text-xs font-body leading-relaxed">{item.tip}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
