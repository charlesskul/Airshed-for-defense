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
  latest_pm10: number;
  latest_no2: number;
  latest_so2: number;
  latest_co: number;
  latest_o3: number;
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
  no2: number;
  so2: number;
  co: number;
  o3: number;
  temperature: number;
  humidity: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
