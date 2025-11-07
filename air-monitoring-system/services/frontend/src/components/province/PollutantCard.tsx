import { Card } from '../ui/Card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface PollutantCardProps {
  name: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  description: string;
}

export default function PollutantCard({ name, value, unit, trend, description }: PollutantCardProps) {
  const getTrendIcon = () => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4 text-red-500" />;
    if (trend === 'down') return <TrendingDown className="w-4 h-4 text-green-500" />;
    return <Minus className="w-4 h-4 text-slate-400" />;
  };

  const getTrendColor = () => {
    if (trend === 'up') return 'text-red-600';
    if (trend === 'down') return 'text-green-600';
    return 'text-slate-600';
  };

  return (
    <Card>
      <div className="flex items-start justify-between">
        <div>
          <h4 className="text-lg font-semibold text-slate-800">{name}</h4>
          <p className="text-xs text-slate-500 mt-1">{description}</p>
        </div>
        {getTrendIcon()}
      </div>
      <div className="mt-4">
        <div className="flex items-baseline gap-2">
          <span className={`text-3xl font-bold ${getTrendColor()}`}>{value}</span>
          <span className="text-sm text-slate-500">{unit}</span>
        </div>
      </div>
    </Card>
  );
}
