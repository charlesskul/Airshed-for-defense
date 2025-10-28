import { useQuery } from '@tanstack/react-query';
import { airQualityService } from '../services/airQuality.service';

export const useRegionalOverview = () => {
  return useQuery({
    queryKey: ['regionalOverview'],
    queryFn: airQualityService.getRegionalOverview,
    refetchInterval: 60000, // Refetch every minute
    staleTime: 30000
  });
};

export const useLocationLatest = (locationId: number) => {
  return useQuery({
    queryKey: ['locationLatest', locationId],
    queryFn: () => airQualityService.getLocationLatest(locationId),
    enabled: !!locationId,
    refetchInterval: 60000
  });
};

export const useLocationHistorical = (locationId: number, range: string = '24h') => {
  return useQuery({
    queryKey: ['locationHistorical', locationId, range],
    queryFn: () => airQualityService.getLocationHistorical(locationId, range),
    enabled: !!locationId
  });
};
