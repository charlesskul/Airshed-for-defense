import { Request, Response } from 'express';
import { mockRegionalData, generateHistoricalData } from '../data/mockData';

/**
 * Get regional overview for all 4 Central Luzon Airshed provinces
 * Returns current AQI and all 6 EPA criteria pollutants (PM2.5, PM10, NO2, SO2, CO, O3)
 * Coverage: Bataan, Bulacan, Pampanga, Tarlac
 */
export const getRegionalOverview = async (req: Request, res: Response) => {
  try {
    // Simulate slight random variations to show "live" data
    const data = mockRegionalData.map(item => ({
      ...item,
      latest_aqi: Math.max(0, item.latest_aqi + Math.floor((Math.random() - 0.5) * 5)),
      timestamp: new Date()
    }));
    
    res.json({
      success: true,
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching regional overview',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * Get historical data for a specific monitoring location
 * Includes all 6 pollutants tracked over specified time range
 * @param locationId - Monitoring station ID
 * @param range - Time range: '24h' (default), '7d', or '30d'
 */
export const getLocationHistorical = async (req: Request, res: Response) => {
  try {
    const { locationId } = req.params;
    const { range = '24h' } = req.query;
    
    const hours = range === '7d' ? 168 : range === '30d' ? 720 : 24;
    const data = generateHistoricalData(parseInt(locationId), hours);
    
    res.json({
      success: true,
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching historical data',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * Get latest air quality reading for a specific monitoring location
 * Returns comprehensive data including all 6 EPA criteria pollutants
 * @param locationId - Monitoring station ID
 */
export const getLocationLatest = async (req: Request, res: Response) => {
  try {
    const { locationId } = req.params;
    const location = mockRegionalData.find(d => d.location_id === parseInt(locationId));
    
    if (!location) {
      return res.status(404).json({
        success: false,
        message: 'Location not found'
      });
    }
    
    res.json({
      success: true,
      data: {
        ...location,
        timestamp: new Date()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching latest reading',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};
