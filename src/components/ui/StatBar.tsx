import React from 'react';
import { getRatingColor } from './RatingBadge';

interface StatBarProps {
  label: string;
  value: number;
  max?: number;
  className?: string;
}

export const StatBar: React.FC<StatBarProps> = ({ label, value, max = 100, className = '' }) => {
  const percentage = (value / max) * 100;
  const color = getRatingColor(value);

  return (
    <div id={`stat-bar-${label}`} className={`w-full ${className}`}>
      <div className="flex justify-between items-center mb-1">
        <span className="text-[10px] text-[#8b949e] font-medium uppercase tracking-tight">{label}</span>
        <span className="text-xs text-[#e6edf3] font-mono">{value}</span>
      </div>
      <div className="h-1.5 w-full bg-[#30363d] rounded-full overflow-hidden">
        <div 
          className="h-full transition-all duration-500 ease-out" 
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
};
