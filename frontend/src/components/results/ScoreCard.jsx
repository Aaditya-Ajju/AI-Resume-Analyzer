import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const getScoreColor = (score) => {
  if (score >= 80) return { color: '#22c55e', label: 'Excellent', bg: 'bg-green-500/10', border: 'border-green-500/20', text: 'text-green-400' };
  if (score >= 60) return { color: '#f59e0b', label: 'Good', bg: 'bg-amber-500/10', border: 'border-amber-500/20', text: 'text-amber-400' };
  if (score >= 40) return { color: '#f97316', label: 'Fair', bg: 'bg-orange-500/10', border: 'border-orange-500/20', text: 'text-orange-400' };
  return { color: '#ef4444', label: 'Needs Work', bg: 'bg-red-500/10', border: 'border-red-500/20', text: 'text-red-400' };
};

const ScoreCard = ({ score, label, description, size = 'md' }) => {
  const { color, label: qualityLabel, bg, border, text } = getScoreColor(score);
  const dimension = size === 'lg' ? 'w-36 h-36' : 'w-24 h-24';
  const fontSize = size === 'lg' ? 'text-3xl' : 'text-xl';

  return (
    <div className="glass p-6 flex flex-col items-center gap-4 text-center">
      {/* Circular progress */}
      <div className={dimension}>
        <CircularProgressbar
          value={score}
          text={`${score}`}
          styles={buildStyles({
            textSize: '24px',
            textColor: '#fff',
            pathColor: color,
            trailColor: 'rgba(255,255,255,0.05)',
            pathTransitionDuration: 1.2,
          })}
        />
      </div>

      {/* Label */}
      <div>
        <p className="font-display font-700 text-white/90 text-base mb-1">{label}</p>
        {description && (
          <p className="text-white/40 font-body text-xs leading-relaxed">{description}</p>
        )}
      </div>

      {/* Quality badge */}
      <div className={`score-badge ${bg} border ${border} ${text}`}>
        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
        {qualityLabel}
      </div>
    </div>
  );
};

export default ScoreCard;
