const Loader = ({ message = 'Processing...', subMessage = '' }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-12">
      {/* Animated rings */}
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 border-2 border-brand-500/20 rounded-full" />
        <div className="absolute inset-0 border-2 border-transparent border-t-brand-500 rounded-full animate-spin" />
        <div className="absolute inset-2 border-2 border-transparent border-t-emerald-400/60 rounded-full animate-spin" style={{ animationDuration: '1.5s', animationDirection: 'reverse' }} />
        <div className="absolute inset-4 border-2 border-transparent border-t-teal-400/40 rounded-full animate-spin" style={{ animationDuration: '2s' }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
      </div>

      <div className="text-center">
        <p className="font-display font-600 text-white/90 text-lg">{message}</p>
        {subMessage && (
          <p className="text-white/40 font-body text-sm mt-1">{subMessage}</p>
        )}
      </div>

      {/* Progress dots */}
      <div className="flex gap-1.5">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
};

export default Loader;
