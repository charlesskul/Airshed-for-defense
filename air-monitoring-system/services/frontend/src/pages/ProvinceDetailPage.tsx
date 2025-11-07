import { useParams, Link } from 'react-router-dom';
import { useProvinceDetail } from '../hooks/useProvinceDetail';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import AQIGauge from '../components/ui/AQIGauge';
import AQITrendChart from '../components/charts/AQITrendChart';
import PollutantCard from '../components/province/PollutantCard';
import { ChevronLeft, MapPin, Calendar, TrendingUp } from 'lucide-react';

export default function ProvinceDetailPage() {
  const { provinceId } = useParams<{ provinceId: string }>();
  const { data, isLoading, isError } = useProvinceDetail(Number(provinceId));

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-slate-200 animate-pulse rounded" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="h-64 animate-pulse bg-slate-100" />
          <Card className="h-64 animate-pulse bg-slate-100" />
          <Card className="h-64 animate-pulse bg-slate-100" />
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-red-600">Failed to load province data</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-primary-600 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">{data.province_name}</h1>
        <p className="text-slate-600 mt-2">Detailed air quality monitoring and analytics</p>
      </div>

      {/* Current Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <div className="text-center">
            <h3 className="text-sm font-medium text-slate-600 mb-4">Current AQI</h3>
            <AQIGauge value={data.current_aqi} size="lg" />
            <p className="text-xs text-slate-500 mt-4 flex items-center justify-center gap-1">
              <Calendar className="w-3 h-3" />
              Updated: {new Date(data.last_updated).toLocaleString()}
            </p>
          </div>
        </Card>

        <Card>
          <h3 className="text-sm font-medium text-slate-600 mb-4">24-Hour Statistics</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-slate-500">Average AQI</span>
                <span className="text-lg font-semibold text-slate-800">{data.avg_aqi_24h}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="bg-primary-500 h-2 rounded-full"
                  style={{ width: `${(data.avg_aqi_24h / 200) * 100}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-slate-500">Peak AQI</span>
                <span className="text-lg font-semibold text-red-600">{data.max_aqi_24h}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="bg-red-500 h-2 rounded-full"
                  style={{ width: `${(data.max_aqi_24h / 200) * 100}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-slate-500">Lowest AQI</span>
                <span className="text-lg font-semibold text-green-600">{data.min_aqi_24h}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${(data.min_aqi_24h / 200) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-sm font-medium text-slate-600 mb-4">Monitoring Locations</h3>
          <div className="space-y-3">
            {data.locations.map((location) => (
              <div key={location.id} className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="font-medium text-slate-700">{location.name}</p>
                  <p className="text-xs text-slate-500">{location.municipality}</p>
                </div>
                <span className="text-xs font-semibold text-slate-700">AQI {location.current_aqi}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Trend Chart */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-slate-800">7-Day AQI Trend</h3>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <TrendingUp className="w-4 h-4" />
            <span>Last 7 days</span>
          </div>
        </div>
        <AQITrendChart data={data.trend_data} isLoading={false} />
      </Card>

      {/* Pollutant Breakdown */}
      <div>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Current Pollutant Levels</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <PollutantCard
            name="PM2.5"
            value={data.pollutants.pm25}
            unit="µg/m³"
            trend="up"
            description="Fine particulate matter"
          />
          <PollutantCard
            name="PM10"
            value={data.pollutants.pm10}
            unit="µg/m³"
            trend="down"
            description="Coarse particulate matter"
          />
          <PollutantCard
            name="O₃"
            value={data.pollutants.o3}
            unit="ppb"
            trend="stable"
            description="Ground-level ozone"
          />
          <PollutantCard
            name="NO₂"
            value={data.pollutants.no2}
            unit="ppb"
            trend="down"
            description="Nitrogen dioxide"
          />
          <PollutantCard
            name="SO₂"
            value={data.pollutants.so2}
            unit="ppb"
            trend="stable"
            description="Sulfur dioxide"
          />
          <PollutantCard
            name="CO"
            value={data.pollutants.co}
            unit="ppm"
            trend="down"
            description="Carbon monoxide"
          />
        </div>
      </div>
    </div>
  );
}
