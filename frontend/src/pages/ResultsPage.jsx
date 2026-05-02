import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import Navbar from '../components/common/Navbar';
import ScoreCard from '../components/results/ScoreCard';
import FeedbackCard from '../components/results/FeedbackCard';
import KeywordList from '../components/results/KeywordList';
import Loader from '../components/common/Loader';
import api from '../utils/api';

const ResultsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const res = await api.get(`/analyze/${id}`);
        setAnalysis(res.data);
      } catch (err) {
        toast.error(err.response?.data?.error || 'Failed to load results');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchAnalysis();
  }, [id, navigate]);

  if (loading) return (
    <div className="min-h-screen">
      <Navbar />
      <div className="flex items-center justify-center min-h-screen">
        <Loader message="Loading your results..." />
      </div>
    </div>
  );

  if (!analysis) return null;

  const { atsScore, matchPercentage, missingKeywords, feedback, reasoning, fileName, createdAt } = analysis;

  const getOverallRating = () => {
    const avg = (atsScore + matchPercentage) / 2;
    if (avg >= 75) return { label: 'Strong Match', color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' };
    if (avg >= 55) return { label: 'Good Potential', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' };
    return { label: 'Needs Improvement', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' };
  };

  const rating = getOverallRating();

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 pt-28 pb-16">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Link to="/dashboard" className="text-white/40 hover:text-white/70 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
              <span className="text-white/30 text-sm font-body">Analysis Results</span>
            </div>
            <h1 className="font-display font-800 text-3xl md:text-4xl text-white">
              Your Resume Analysis
            </h1>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-white/30 font-mono text-xs">
                {fileName || 'resume'} · {new Date(createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
              <span className={`score-badge border ${rating.bg} ${rating.color}`}>
                {rating.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/history" className="btn-secondary text-sm py-2.5 px-5">
              View History
            </Link>
            <Link to={`/improved/${id}`} className="btn-primary text-sm py-2.5 px-5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Improve Resume
            </Link>
          </div>
        </div>

        {/* Scores Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
          <ScoreCard
            score={atsScore}
            label="ATS Score"
            description="How well your resume passes through Applicant Tracking Systems"
            size="lg"
          />
          <ScoreCard
            score={matchPercentage}
            label="Job Match"
            description="How closely your skills and experience match the job requirements"
            size="lg"
          />
        </div>

        {/* AI Reasoning */}
        {reasoning && (
          <div className="glass p-5 mb-8 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <p className="font-display font-600 text-white/80 text-sm mb-1">AI Reasoning</p>
              <p className="text-white/50 font-body text-sm leading-relaxed">{reasoning}</p>
            </div>
          </div>
        )}

        {/* Section Feedback */}
        <div className="mb-8">
          <h2 className="font-display font-700 text-xl text-white/90 mb-5">Section-wise Feedback</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(feedback || {}).map(([type, content]) =>
              content ? <FeedbackCard key={type} type={type} content={content} /> : null
            )}
          </div>
        </div>

        {/* Missing Keywords */}
        <div className="mb-10">
          <h2 className="font-display font-700 text-xl text-white/90 mb-5">Keyword Analysis</h2>
          <KeywordList keywords={missingKeywords || []} />
        </div>

        {/* CTA */}
        <div className="relative overflow-hidden rounded-2xl border border-brand-500/20 bg-gradient-to-br from-brand-500/10 to-transparent p-8 text-center">
          <h2 className="font-display font-700 text-2xl text-white mb-2">
            Ready to optimize your resume?
          </h2>
          <p className="text-white/40 font-body mb-6">
            Let AI rewrite your resume with all the missing keywords and improvements incorporated
          </p>
          <Link to={`/improved/${id}`} className="btn-primary text-base px-10 py-4">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            View AI-Improved Resume
          </Link>
        </div>
      </main>
    </div>
  );
};

export default ResultsPage;
