import { RegionalOverview } from '../types/database.types';

// Mock data for demonstration - represents current air quality across Central Luzon provinces
export const mockRegionalData: RegionalOverview[] = [
  {
    province_id: 1,
    province_name: 'Aurora',
    location_id: 1,
    location_name: 'Baler Monitoring Station',
    latest_aqi: 45,
    latest_pm25: 12.5,
    timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
    latitude: 15.7622,
    longitude: 121.5610
  },
  {
    province_id: 2,
    province_name: 'Bataan',
    location_id: 2,
    location_name: 'Balanga City Station',
    latest_aqi: 68,
    latest_pm25: 20.3,
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    latitude: 14.6768,
    longitude: 120.5363
  },
  {
    province_id: 3,
    province_name: 'Bulacan',
    location_id: 3,
    location_name: 'Malolos Monitoring Station',
    latest_aqi: 92,
    latest_pm25: 32.1,
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    latitude: 14.8433,
    longitude: 120.8114
  },
  {
    province_id: 4,
    province_name: 'Nueva Ecija',
    location_id: 4,
    location_name: 'Cabanatuan City Station',
    latest_aqi: 55,
    latest_pm25: 15.8,
    timestamp: new Date(Date.now() - 20 * 60 * 1000),
    latitude: 15.4860,
    longitude: 120.9670
  },
  {
    province_id: 5,
    province_name: 'Pampanga',
    location_id: 5,
    location_name: 'Angeles City Station',
    latest_aqi: 105,
    latest_pm25: 38.5,
    timestamp: new Date(Date.now() - 8 * 60 * 1000),
    latitude: 15.1450,
    longitude: 120.5887
  },
  {
    province_id: 6,
    province_name: 'Tarlac',
    location_id: 6,
    location_name: 'Tarlac City Station',
    latest_aqi: 72,
    latest_pm25: 22.0,
    timestamp: new Date(Date.now() - 12 * 60 * 1000),
    latitude: 15.4754,
    longitude: 120.5963
  },
  {
    province_id: 7,
    province_name: 'Zambales',
    location_id: 7,
    location_name: 'Iba Monitoring Station',
    latest_aqi: 38,
    latest_pm25: 10.2,
    timestamp: new Date(Date.now() - 25 * 60 * 1000),
    latitude: 15.3292,
    longitude: 119.9783
  }
];

// Historical data for charts (24 hours of mock data)
export const generateHistoricalData = (locationId: number, hours: number = 24) => {
  const data = [];
  const baseAqi = mockRegionalData.find(d => d.location_id === locationId)?.latest_aqi || 50;
  
  for (let i = hours; i >= 0; i--) {
    const timestamp = new Date(Date.now() - i * 60 * 60 * 1000);
    const variation = Math.sin(i / 4) * 15 + (Math.random() - 0.5) * 10;
    const aqi = Math.max(0, Math.min(300, Math.round(baseAqi + variation)));
    
    data.push({
      timestamp,
      location_id: locationId,
      aqi,
      pm25: aqi * 0.35,
      pm10: aqi * 0.5,
      temperature: 28 + Math.random() * 6,
      humidity: 60 + Math.random() * 25
    });
  }
  
  return data;
};

// Prediction data (mock forecast for next 24-72 hours)
export const generatePredictionData = (locationId: number, horizon: number = 24) => {
  const data = [];
  const currentData = mockRegionalData.find(d => d.location_id === locationId);
  const baseAqi = currentData?.latest_aqi || 50;
  
  for (let i = 1; i <= horizon; i++) {
    const timestamp = new Date(Date.now() + i * 60 * 60 * 1000);
    const trend = i * 0.5; // Slight upward trend
    const variation = Math.sin(i / 6) * 10 + (Math.random() - 0.5) * 8;
    const predictedAqi = Math.max(0, Math.min(300, Math.round(baseAqi + trend + variation)));
    
    data.push({
      timestamp,
      forecast_timestamp: timestamp,
      location_id: locationId,
      predicted_value: predictedAqi,
      confidence_lower: Math.max(0, predictedAqi - 15),
      confidence_upper: Math.min(300, predictedAqi + 15),
      model_type: 'ensemble'
    });
  }
  
  return data;
};
