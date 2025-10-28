import React from 'react';
import { useRegionalOverview } from '@/hooks/useAirQuality';
import ProvinceCard from '@/components/dashboard/ProvinceCard';
import { Card, CardContent } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { AlertTriangle } from 'lucide-react';

const RegionalDashboardPage: React.FC = () => {
  const { data, isLoading, isError, error } = useRegionalOverview();

  if (isError) {
    return (
      <div className="min-h-screen bg-slate-50 p-8">
        <div className="max-w-7xl mx-auto">
          <Card className="bg-red-50 border-red-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 text-red-700">
                <AlertTriangle className="w-6 h-6" />
                <div>
                  <h3 className="font-semibold">Error Loading Data</h3>
                  <p className="text-sm">{error instanceof Error ? error.message : 'Failed to fetch air quality data'}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const hasHazardousAQI = data?.some(item => item.latest_aqi > 300);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">
            Central Luzon Air Quality Dashboard
          </h1>
          <p className="text-slate-600">
            Real-time air quality monitoring across Region 3
          </p>
        </div>

        {/* Alert Banner */}
        {hasHazardousAQI && !isLoading && (
          <div className="mb-6 bg-red-100 border border-red-200 text-red-800 rounded-lg p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold">Health Alert</h3>
              <p className="text-sm">
                Hazardous air quality detected in one or more provinces. Stay indoors and avoid outdoor activities.
              </p>
            </div>
          </div>
        )}

        {/* Province Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(7)].map((_, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex flex-col items-center space-y-4">
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="w-32 h-32 rounded-full" />
                    <div className="w-full space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data?.map((provinceData) => (
              <ProvinceCard key={provinceData.province_id} data={provinceData} />
            ))}
          </div>
        )}

        {/* System Info */}
        <div className="mt-12 text-center text-sm text-slate-500">
          <p>A.I.R. (An Intelligent Response) - Air Quality Monitoring System</p>
          <p className="mt-1">Data updates every minute • Predictions powered by ML</p>
        </div>
      </div>
    </div>
  );
};

export default RegionalDashboardPage;
