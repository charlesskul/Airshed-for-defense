import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../ui/Card';
import AQIGauge from '../ui/AQIGauge';
import { formatDistanceToNow } from 'date-fns';
import { MapPin, Clock } from 'lucide-react';
import { RegionalData } from '../../types/api.types';

interface ProvinceCardProps {
  data: RegionalData;
}

const ProvinceCard: React.FC<ProvinceCardProps> = ({ data }) => {
  return (
    <Link to={`/province/${data.province_id}`}>
      <Card className="cursor-pointer transition-all hover:scale-105">
        <CardContent className="p-6">
          <div className="flex flex-col items-center space-y-4">
            <h3 className="text-xl font-semibold text-slate-800 text-center">
              {data.province_name}
            </h3>
            
            <AQIGauge value={data.latest_aqi} size="md" />
            
            <div className="w-full space-y-2 text-sm text-slate-600">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="line-clamp-2">{data.location_name}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span>
                  {formatDistanceToNow(new Date(data.timestamp), { addSuffix: true })}
                </span>
              </div>
              
              <div className="pt-2 border-t border-slate-200 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">PM2.5:</span>
                  <span className="font-medium">{data.latest_pm25.toFixed(1)} μg/m³</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">PM10:</span>
                  <span className="font-medium">{data.latest_pm10.toFixed(1)} μg/m³</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">NO₂:</span>
                  <span className="font-medium">{data.latest_no2.toFixed(1)} ppb</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ProvinceCard;
