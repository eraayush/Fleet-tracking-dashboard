
import React from 'react';

interface ProgressBarProps {
  value: number;
  colorClass: string;
}

const ProgressBar = ({ value, colorClass } : ProgressBarProps) => {
  return (
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div
        className={`${colorClass} h-2 rounded-full`}
        style={{ width: `${value}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
