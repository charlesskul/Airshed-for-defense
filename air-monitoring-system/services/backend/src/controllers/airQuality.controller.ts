import { Request, Response } from 'express';
import { mockRegionalData, generateHistoricalData } from '../data/mockData';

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
