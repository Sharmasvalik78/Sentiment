import React from 'react';

interface SentimentGaugeProps {
  score: number; // -100 to 100
}

const SentimentGauge: React.FC<SentimentGaugeProps> = ({ score }) => {
  // Normalize score to 0-100% for position
  const position = ((score + 100) / 200) * 100;

  // Determine color based on score
  const getColor = (val: number) => {
    if (val < -30) return 'text-red-400';
    if (val > 30) return 'text-emerald-400';
    return 'text-slate-400';
  };

  const getLabel = (val: number) => {
    if (val < -30) return 'Negative';
    if (val > 30) return 'Positive';
    return 'Neutral';
  };

  return (
    <div className="w-full flex flex-col gap-2">
      <div className="flex justify-between text-sm font-medium">
        <span className="text-red-400">Negative</span>
        <span className="text-slate-400">Neutral</span>
        <span className="text-emerald-400">Positive</span>
      </div>
      
      <div className="relative h-4 bg-slate-700 rounded-full overflow-hidden shadow-inner">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-slate-500 to-emerald-500 opacity-20"></div>
        
        {/* Center Marker */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-500 opacity-50"></div>
        
        {/* Indicator */}
        <div 
          className="absolute top-0 bottom-0 w-2 h-4 bg-white rounded-full shadow-lg transform -translate-x-1/2 transition-all duration-1000 ease-out border border-slate-900"
          style={{ left: `${position}%` }}
        ></div>
      </div>
      
      <div className="flex justify-center mt-1 items-center gap-2">
        <span className={`text-2xl font-bold ${getColor(score)}`}>
          {score > 0 ? '+' : ''}{score}
        </span>
        <span className="text-slate-500 text-sm uppercase tracking-wider font-semibold">
          {getLabel(score)}
        </span>
      </div>
    </div>
  );
};

export default SentimentGauge;
