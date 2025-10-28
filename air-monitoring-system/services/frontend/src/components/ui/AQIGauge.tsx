import React from 'react';
import { getAqiInfo } from '../../lib/utils';

interface AQIGaugeProps {
  value: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const AQIGauge: React.FC<AQIGaugeProps> = ({ value, size = 'md', showLabel = true }) => {
  const aqiInfo = getAqiInfo(value);
  
  const sizeClasses = {
    sm: 'w-20 h-20',
    md: 'w-32 h-32',
    lg: 'w-48 h-48'
  };
  
  const textSizeClasses = {
    sm: 'text-xl',
    md: 'text-3xl',
    lg: 'text-5xl'
  };
  
  const labelSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`${sizeClasses[size]} ${aqiInfo.colorClass} rounded-full flex items-center justify-center shadow-lg`}
      >
        <div className="text-center">
          <div className={`${textSizeClasses[size]} font-bold text-white`}>
            {value}
          </div>
          {showLabel && size !== 'sm' && (
            <div className="text-white text-xs font-medium">AQI</div>
          )}
        </div>
      </div>
      {showLabel && (
        <div className="text-center">
          <div className={`${labelSizeClasses[size]} font-semibold ${aqiInfo.textColorClass}`}>
            {aqiInfo.category}
          </div>
        </div>
      )}
    </div>
  );
};

export default AQIGauge;
