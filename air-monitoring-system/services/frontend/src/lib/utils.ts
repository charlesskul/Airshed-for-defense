import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface AQIInfo {
  category: string;
  description: string;
  colorClass: string;
  textColorClass: string;
  bgColorClass: string;
}

export function getAqiInfo(aqi: number): AQIInfo {
  if (aqi <= 50) {
    return {
      category: 'Good',
      description: 'Air quality is satisfactory',
      colorClass: 'bg-green-500',
      textColorClass: 'text-green-700',
      bgColorClass: 'bg-green-100'
    };
  } else if (aqi <= 100) {
    return {
      category: 'Moderate',
      description: 'Air quality is acceptable',
      colorClass: 'bg-yellow-400',
      textColorClass: 'text-yellow-700',
      bgColorClass: 'bg-yellow-100'
    };
  } else if (aqi <= 150) {
    return {
      category: 'Unhealthy for Sensitive Groups',
      description: 'Sensitive groups may experience health effects',
      colorClass: 'bg-orange-500',
      textColorClass: 'text-orange-700',
      bgColorClass: 'bg-orange-100'
    };
  } else if (aqi <= 200) {
    return {
      category: 'Unhealthy',
      description: 'Everyone may begin to experience health effects',
      colorClass: 'bg-red-600',
      textColorClass: 'text-red-700',
      bgColorClass: 'bg-red-100'
    };
  } else if (aqi <= 300) {
    return {
      category: 'Very Unhealthy',
      description: 'Health alert: everyone may experience serious effects',
      colorClass: 'bg-purple-600',
      textColorClass: 'text-purple-700',
      bgColorClass: 'bg-purple-100'
    };
  } else {
    return {
      category: 'Hazardous',
      description: 'Health warning of emergency conditions',
      colorClass: 'bg-rose-800',
      textColorClass: 'text-rose-700',
      bgColorClass: 'bg-rose-100'
    };
  }
}
