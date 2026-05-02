const KeywordList = ({ keywords = [] }) => {
  if (!keywords.length) {
    return (
      <div className="glass p-6 text-center">
        <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center mx-auto mb-3">
          <svg className="w-6 h-6 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="font-display font-600 text-white/80">No Missing Keywords!</p>
        <p className="text-white/40 text-sm font-body mt-1">Your resume covers all the key terms.</p>
      </div>
    );
  }

  return (
    <div className="glass p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2 rounded-xl bg-red-500/10">
          <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
        </div>
        <div>
          <h3 className="font-display font-700 text-white/90">Missing Keywords</h3>
          <p className="text-white/40 text-xs font-body">{keywords.length} keyword{keywords.length !== 1 ? 's' : ''} to add</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {keywords.map((kw, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 text-sm font-mono hover:bg-red-500/15 transition-colors cursor-default"
          >
            <svg className="w-3 h-3 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            {kw}
          </span>
        ))}
      </div>

      <p className="mt-4 text-white/30 text-xs font-body italic">
        💡 Add these keywords naturally to your resume to improve ATS scoring
      </p>
    </div>
  );
};

export default KeywordList;
