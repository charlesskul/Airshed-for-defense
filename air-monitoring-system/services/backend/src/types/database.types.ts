export interface Province {
  id: number;
  name: string;
  region: string;
}

export interface Municipality {
  id: number;
  name: string;
  province_id: number;
}

export interface MonitoringLocation {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  municipality_id: number;
  is_active: boolean;
}

export interface AirQualityReading {
  timestamp: Date;
  location_id: number;
  pm25: number | null;
  pm10: number | null;
  co2: number | null;
  no2: number | null;
  so2: number | null;
  o3: number | null;
  aqi: number | null;
}

export interface RegionalOverview {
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
  timestamp: Date;
  latitude: number;
  longitude: number;
}
