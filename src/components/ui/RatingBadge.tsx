import React from 'react';

interface RatingBadgeProps {
  value: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const getRatingColor = (value: number) => {
  if (value >= 90) return '#d4a017'; // gold
  if (value >= 80) return '#3fb950'; // green
  if (value >= 70) return '#388bfd'; // blue
  return '#8b949e'; // gray
};

export const RatingBadge: React.FC<RatingBadgeProps> = ({ value, size = 'md', className = '' }) => {
  const color = getRatingColor(value);
  
  const sizeClasses = {
    sm: 'w-6 h-6 text-[10px]',
    md: 'w-8 h-8 text-xs',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-2xl',
  };

  return (
    <div 
      id={`rating-badge-${value}`}
      className={`flex items-center justify-center rounded-full font-mono text-[#0d1117] font-medium leading-none ${sizeClasses[size]} ${className}`}
      style={{ backgroundColor: color }}
    >
      {value}
    </div>
  );
};
