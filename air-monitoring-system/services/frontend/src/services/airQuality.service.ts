import apiClient from '../lib/axios';
import { ApiResponse, RegionalData, HistoricalData } from '../types/api.types';

export const airQualityService = {
  getRegionalOverview: async (): Promise<RegionalData[]> => {
    const response = await apiClient.get<ApiResponse<RegionalData[]>>('/dashboard/regional-overview');
    return response.data.data;
  },

  getLocationLatest: async (locationId: number): Promise<RegionalData> => {
    const response = await apiClient.get<ApiResponse<RegionalData>>(`/locations/${locationId}/air-quality/latest`);
    return response.data.data;
  },

  getLocationHistorical: async (locationId: number, range: string = '24h'): Promise<HistoricalData[]> => {
    const response = await apiClient.get<ApiResponse<HistoricalData[]>>(
      `/locations/${locationId}/air-quality/historical`,
      { params: { range } }
    );
    return response.data.data;
  }
};
