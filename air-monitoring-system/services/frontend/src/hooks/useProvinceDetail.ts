import { useQuery } from '@tanstack/react-query';
import apiClient from '../lib/axios';

interface Location {
  id: number;
  name: string;
  municipality: string;
  current_aqi: number;
}

interface ProvinceDetail {
  province_id: number;
  province_name: string;
  current_aqi: number;
  avg_aqi_24h: number;
  max_aqi_24h: number;
  min_aqi_24h: number;
  last_updated: string;
  locations: Location[];
  trend_data: Array<{
    timestamp: string;
    aqi: number;
  }>;
  pollutants: {
    pm25: number;
    pm10: number;
    o3: number;
    no2: number;
    so2: number;
    co: number;
  };
}

export function useProvinceDetail(provinceId: number) {
  return useQuery<ProvinceDetail>({
    queryKey: ['provinceDetail', provinceId],
    queryFn: async () => {
      const { data } = await apiClient.get(`/provinces/${provinceId}/detail`);
      return data;
    },
    enabled: !!provinceId,
  });
}
