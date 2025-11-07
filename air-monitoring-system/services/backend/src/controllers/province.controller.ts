import { Request, Response } from 'express';

/**
 * Get list of provinces in Central Luzon Airshed
 * Returns only the 4 officially designated airshed provinces as per DENR DAO 2011-11
 */
export const getProvinces = async (req: Request, res: Response) => {
  try {
    // Central Luzon Airshed - 4 provinces as per thesis and DENR designation
    const provinces = [
      { id: 1, name: 'Bataan', region: 'Region 3 (Central Luzon Airshed)' },
      { id: 2, name: 'Bulacan', region: 'Region 3 (Central Luzon Airshed)' },
      { id: 3, name: 'Pampanga', region: 'Region 3 (Central Luzon Airshed)' },
      { id: 4, name: 'Tarlac', region: 'Region 3 (Central Luzon Airshed)' },
    ];
    res.json(provinces);
  } catch (error) {
    console.error('Error fetching provinces:', error);
    res.status(500).json({ error: 'Failed to fetch provinces' });
  }
};

/**
 * Get detailed information for a specific province
 * Includes all 6 EPA criteria pollutants, trend data, and monitoring locations
 */
export const getProvinceDetail = async (req: Request, res: Response) => {
  try {
    const { provinceId } = req.params;
    
    // Mock detailed data for the province
    const provinceNames: Record<string, string> = {
      '1': 'Bataan',
      '2': 'Bulacan',
      '3': 'Pampanga',
      '4': 'Tarlac',
    };

    const provinceName = provinceNames[provinceId] || 'Unknown Province';
    
    // Generate mock 7-day trend data
    const trendData = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      return {
        timestamp: date.toISOString(),
        aqi: Math.floor(Math.random() * 100) + 30, // Random AQI between 30-130
      };
    });

    // Mock locations data
    const locations = [
      { id: 1, name: `${provinceName} City Center`, municipality: `${provinceName} City`, current_aqi: 75 },
      { id: 2, name: `${provinceName} Industrial Area`, municipality: `${provinceName} City`, current_aqi: 95 },
      { id: 3, name: `${provinceName} Residential`, municipality: `${provinceName} Municipality`, current_aqi: 58 },
    ];

    const mockDetail = {
      province_id: parseInt(provinceId),
      province_name: provinceName,
      current_aqi: Math.floor(Math.random() * 100) + 30,
      avg_aqi_24h: Math.floor(Math.random() * 80) + 40,
      max_aqi_24h: Math.floor(Math.random() * 120) + 80,
      min_aqi_24h: Math.floor(Math.random() * 40) + 20,
      last_updated: new Date().toISOString(),
      locations: locations,
      trend_data: trendData,
      pollutants: {
        pm25: Math.floor(Math.random() * 50) + 10,
        pm10: Math.floor(Math.random() * 80) + 20,
        o3: Math.floor(Math.random() * 100) + 30,
        no2: Math.floor(Math.random() * 50) + 10,
        so2: Math.floor(Math.random() * 30) + 5,
        co: parseFloat((Math.random() * 5 + 1).toFixed(1)),
      },
    };

    res.json(mockDetail);
  } catch (error) {
    console.error('Error fetching province detail:', error);
    res.status(500).json({ error: 'Failed to fetch province detail' });
  }
};
