import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import Navbar from '../components/common/Navbar';
import Loader from '../components/common/Loader';
import api from '../utils/api';

const getScoreColor = (score) => {
  if (score >= 80) return 'text-green-400';
  if (score >= 60) return 'text-amber-400';
  if (score >= 40) return 'text-orange-400';
  return 'text-red-400';
};

const getScoreBg = (score) => {
  if (score >= 80) return 'bg-green-500/10 border-green-500/20';
  if (score >= 60) return 'bg-amber-500/10 border-amber-500/20';
  if (score >= 40) return 'bg-orange-500/10 border-orange-500/20';
  return 'bg-red-500/10 border-red-500/20';
};

const HistoryPage = () => {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [page, setPage] = useState(1);
  const [deletingId, setDeletingId] = useState(null);

  const fetchHistory = useCallback(async (pageNum = 1) => {
    try {
      setLoading(true);
      const res = await api.get(`/history?page=${pageNum}&limit=10`);
      setAnalyses(res.data.analyses);
      setPagination(res.data.pagination);
    } catch (err) {
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHistory(page);
  }, [page, fetchHistory]);

  const handleDelete = async (analysisId) => {
    if (!window.confirm('Delete this analysis? This cannot be undone.')) return;
    setDeletingId(analysisId);
    try {
      await api.delete(`/history/${analysisId}`);
      toast.success('Analysis deleted');
      // Refresh current page
      fetchHistory(page);
    } catch (err) {
      toast.error('Failed to delete analysis');
    } finally {
      setDeletingId(null);
    }
  };

  const truncateJD = (text, maxLength = 120) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 pt-28 pb-16">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="font-display font-800 text-3xl md:text-4xl text-white mb-2">
              Analysis History
            </h1>
            <p className="text-white/40 font-body">
              {pagination.total
                ? `${pagination.total} analysis${pagination.total !== 1 ? 'es' : ''} saved`
                : 'Your past resume analyses'}
            </p>
          </div>
          <Link to="/dashboard" className="btn-primary text-sm py-2.5 px-5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Analysis
          </Link>
        </div>

        {/* Content */}
        {loading ? (
          <div className="glass p-16">
            <Loader message="Loading your history..." />
          </div>
        ) : analyses.length === 0 ? (
          /* Empty state */
          <div className="glass p-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-5">
              <svg className="w-8 h-8 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h2 className="font-display font-700 text-xl text-white/70 mb-3">No analyses yet</h2>
            <p className="text-white/40 font-body text-sm mb-8 max-w-sm mx-auto">
              Upload your resume and a job description to get your first AI-powered analysis
            </p>
            <Link to="/dashboard" className="btn-primary">
              Analyze My First Resume
            </Link>
          </div>
        ) : (
          <>
            {/* Analysis cards */}
            <div className="space-y-4">
              {analyses.map((analysis) => (
                <div
                  key={analysis._id}
                  className="glass p-6 hover:border-white/15 transition-all duration-200 group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                    {/* Scores */}
                    <div className="flex items-center gap-4 flex-shrink-0">
                      {/* ATS Score Circle */}
                      <div className="text-center">
                        <div className={`relative w-14 h-14 rounded-full border-2 ${getScoreBg(analysis.atsScore)} flex items-center justify-center`}>
                          <span className={`font-display font-700 text-lg ${getScoreColor(analysis.atsScore)}`}>
                            {analysis.atsScore}
                          </span>
                        </div>
                        <p className="text-white/30 text-xs font-mono mt-1">ATS</p>
                      </div>
                      {/* Match % */}
                      <div className="text-center">
                        <div className={`relative w-14 h-14 rounded-full border-2 ${getScoreBg(analysis.matchPercentage)} flex items-center justify-center`}>
                          <span className={`font-display font-700 text-sm ${getScoreColor(analysis.matchPercentage)}`}>
                            {analysis.matchPercentage}%
                          </span>
                        </div>
                        <p className="text-white/30 text-xs font-mono mt-1">Match</p>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-white/5">
                          <svg className="w-3 h-3 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="text-white/50 text-xs font-mono truncate max-w-[150px]">
                            {analysis.fileName || 'resume'}
                          </span>
                        </div>
                        <span className="text-white/20 text-xs font-mono">
                          {formatDate(analysis.createdAt)}
                        </span>
                      </div>

                      <p className="text-white/50 font-body text-sm leading-relaxed line-clamp-2">
                        {truncateJD(analysis.jobDescription)}
                      </p>

                      {/* Missing keywords preview */}
                      {analysis.missingKeywords?.length > 0 && (
                        <div className="flex items-center gap-2 mt-3 flex-wrap">
                          <span className="text-white/25 text-xs font-body">Missing:</span>
                          {analysis.missingKeywords.slice(0, 4).map((kw, i) => (
                            <span key={i} className="px-2 py-0.5 rounded bg-red-500/10 border border-red-500/15 text-red-400/70 text-xs font-mono">
                              {kw}
                            </span>
                          ))}
                          {analysis.missingKeywords.length > 4 && (
                            <span className="text-white/20 text-xs font-mono">
                              +{analysis.missingKeywords.length - 4} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Link
                        to={`/results/${analysis._id}`}
                        className="btn-secondary text-xs py-2 px-4"
                      >
                        View Results
                      </Link>
                      <Link
                        to={`/improved/${analysis._id}`}
                        className="btn-primary text-xs py-2 px-4"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        Resume
                      </Link>
                      <button
                        onClick={() => handleDelete(analysis._id)}
                        disabled={deletingId === analysis._id}
                        className="p-2 rounded-lg text-white/20 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                        title="Delete analysis"
                      >
                        {deletingId === analysis._id ? (
                          <div className="w-4 h-4 border-2 border-red-400/30 border-t-red-400 rounded-full animate-spin" />
                        ) : (
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex items-center justify-center gap-3 mt-8">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="btn-secondary text-sm py-2 px-4 disabled:opacity-40"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(p => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-9 h-9 rounded-lg text-sm font-display font-600 transition-all ${
                        p === page
                          ? 'bg-brand-500/20 border border-brand-500/40 text-brand-400'
                          : 'text-white/40 hover:text-white/70 hover:bg-white/5'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setPage(p => Math.min(pagination.pages, p + 1))}
                  disabled={page === pagination.pages}
                  className="btn-secondary text-sm py-2 px-4 disabled:opacity-40"
                >
                  Next
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default HistoryPage;
