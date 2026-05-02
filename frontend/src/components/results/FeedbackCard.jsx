const icons = {
  skills: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  experience: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  projects: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  summary: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
};

const colors = {
  skills: { gradient: 'from-blue-500/20 to-cyan-500/10', border: 'border-blue-500/20', icon: 'text-blue-400', dot: 'bg-blue-400' },
  experience: { gradient: 'from-purple-500/20 to-pink-500/10', border: 'border-purple-500/20', icon: 'text-purple-400', dot: 'bg-purple-400' },
  projects: { gradient: 'from-amber-500/20 to-orange-500/10', border: 'border-amber-500/20', icon: 'text-amber-400', dot: 'bg-amber-400' },
  summary: { gradient: 'from-brand-500/20 to-emerald-500/10', border: 'border-brand-500/20', icon: 'text-brand-400', dot: 'bg-brand-400' },
};

const FeedbackCard = ({ type, content }) => {
  const color = colors[type] || colors.summary;
  const icon = icons[type] || icons.summary;
  const title = type.charAt(0).toUpperCase() + type.slice(1);

  if (!content) return null;

  return (
    <div className={`relative overflow-hidden rounded-2xl border ${color.border} bg-gradient-to-br ${color.gradient} backdrop-blur-sm p-5`}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-3">
        <div className={`p-2 rounded-xl bg-black/20 ${color.icon}`}>
          {icon}
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-1.5 h-1.5 rounded-full ${color.dot}`} />
          <h3 className="font-display font-600 text-white/90 text-sm uppercase tracking-wider">{title}</h3>
        </div>
      </div>

      {/* Content */}
      <p className="font-body text-white/70 text-sm leading-relaxed">{content}</p>

      {/* Decorative element */}
      <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br ${color.gradient} opacity-30 blur-xl`} />
    </div>
  );
};

export default FeedbackCard;
