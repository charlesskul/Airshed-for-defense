export interface Province {
  id: number;
  name: string;
  region: string;
}

export interface RegionalData {
  province_id: number;
  province_name: string;
  location_id: number;
  location_name: string;
  latest_aqi: number;
  latest_pm25: number;
  timestamp: string;
  latitude: number;
  longitude: number;
}

export interface HistoricalData {
  timestamp: string;
  location_id: number;
  aqi: number;
  pm25: number;
  pm10: number;
  temperature: number;
  humidity: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
