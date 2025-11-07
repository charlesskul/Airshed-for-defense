import { RegionalOverview } from '../types/database.types';

// Mock data for demonstration - Central Luzon Airshed (4 provinces as per thesis)
// Coverage: Bulacan, Pampanga, Bataan, Tarlac
// All 6 EPA Criteria Pollutants: PM2.5, PM10, NO2, SO2, CO, O3
export const mockRegionalData: RegionalOverview[] = [
  {
    province_id: 1,
    province_name: 'Bataan',
    location_id: 1,
    location_name: 'Balanga City Monitoring Station',
    latest_aqi: 68,
    latest_pm25: 20.3,  // µg/m³ - Fine particulate matter
    latest_pm10: 35.8,  // µg/m³ - Coarse particulate matter
    latest_no2: 28.5,   // ppb - Nitrogen dioxide
    latest_so2: 12.3,   // ppb - Sulfur dioxide
    latest_co: 0.8,     // ppm - Carbon monoxide
    latest_o3: 45.2,    // ppb - Ground-level ozone
    timestamp: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
    latitude: 14.6768,
    longitude: 120.5363
  },
  {
    province_id: 2,
    province_name: 'Bulacan',
    location_id: 2,
    location_name: 'Malolos City Monitoring Station',
    latest_aqi: 92,
    latest_pm25: 32.1,  // µg/m³ - Higher due to urban/industrial activity
    latest_pm10: 58.4,  // µg/m³
    latest_no2: 42.7,   // ppb - Elevated from vehicular emissions
    latest_so2: 18.6,   // ppb - Industrial sources
    latest_co: 1.2,     // ppm
    latest_o3: 52.8,    // ppb
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    latitude: 14.8433,
    longitude: 120.8114
  },
  {
    province_id: 3,
    province_name: 'Pampanga',
    location_id: 3,
    location_name: 'Angeles City Monitoring Station',
    latest_aqi: 105,
    latest_pm25: 38.5,  // µg/m³ - Highest due to Clark area industrial activity
    latest_pm10: 68.2,  // µg/m³
    latest_no2: 48.3,   // ppb
    latest_so2: 22.1,   // ppb
    latest_co: 1.5,     // ppm
    latest_o3: 58.9,    // ppb
    timestamp: new Date(Date.now() - 8 * 60 * 1000),
    latitude: 15.1450,
    longitude: 120.5887
  },
  {
    province_id: 4,
    province_name: 'Tarlac',
    location_id: 4,
    location_name: 'Tarlac City Monitoring Station',
    latest_aqi: 72,
    latest_pm25: 22.0,  // µg/m³ - Lower, more agricultural area
    latest_pm10: 38.5,  // µg/m³
    latest_no2: 30.2,   // ppb
    latest_so2: 14.8,   // ppb
    latest_co: 0.9,     // ppm
    latest_o3: 47.6,    // ppb
    timestamp: new Date(Date.now() - 12 * 60 * 1000),
    latitude: 15.4754,
    longitude: 120.5963
  }
];

// Historical data for charts (24 hours of mock data)
// Includes all 6 EPA criteria pollutants
export const generateHistoricalData = (locationId: number, hours: number = 24) => {
  const data = [];
  const baseAqi = mockRegionalData.find(d => d.location_id === locationId)?.latest_aqi || 50;
  const basePm25 = mockRegionalData.find(d => d.location_id === locationId)?.latest_pm25 || 20;
  const basePm10 = mockRegionalData.find(d => d.location_id === locationId)?.latest_pm10 || 35;
  const baseNo2 = mockRegionalData.find(d => d.location_id === locationId)?.latest_no2 || 30;
  const baseSo2 = mockRegionalData.find(d => d.location_id === locationId)?.latest_so2 || 15;
  const baseCo = mockRegionalData.find(d => d.location_id === locationId)?.latest_co || 1.0;
  const baseO3 = mockRegionalData.find(d => d.location_id === locationId)?.latest_o3 || 50;
  
  for (let i = hours; i >= 0; i--) {
    const timestamp = new Date(Date.now() - i * 60 * 60 * 1000);
    const variation = Math.sin(i / 4) * 15 + (Math.random() - 0.5) * 10;
    const aqi = Math.max(0, Math.min(300, Math.round(baseAqi + variation)));
    
    // Realistic variations for each pollutant
    const pm25Variation = Math.sin(i / 4) * 5 + (Math.random() - 0.5) * 3;
    const pm10Variation = Math.sin(i / 4) * 8 + (Math.random() - 0.5) * 5;
    const no2Variation = Math.sin(i / 6) * 10 + (Math.random() - 0.5) * 5;
    const so2Variation = Math.sin(i / 8) * 4 + (Math.random() - 0.5) * 2;
    const coVariation = (Math.random() - 0.5) * 0.3;
    const o3Variation = Math.sin(i / 5) * 12 + (Math.random() - 0.5) * 6;
    
    data.push({
      timestamp,
      location_id: locationId,
      aqi,
      pm25: Math.max(0, basePm25 + pm25Variation),
      pm10: Math.max(0, basePm10 + pm10Variation),
      no2: Math.max(0, baseNo2 + no2Variation),
      so2: Math.max(0, baseSo2 + so2Variation),
      co: Math.max(0, baseCo + coVariation),
      o3: Math.max(0, baseO3 + o3Variation),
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
