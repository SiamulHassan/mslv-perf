import { Request, Response } from 'express';
import * as analyticsService from '../../services/order/analyticsService.js';

export const getDashboardAnalytics = async (req: Request, res: Response) => {
  try {
    const { today, startDate, endDate } = req.query;

    const filters: any = {};

    if (today === 'true') {
      filters.today = true;
    } else if (startDate && endDate) {
      filters.startDate = new Date(startDate as string);
      filters.endDate = new Date(endDate as string);
    }

    const analytics = await analyticsService.getDashboardAnalytics(filters);

    res.json({
      success: true,
      data: analytics,
      period:
        today === 'true'
          ? 'today'
          : startDate && endDate
            ? 'custom'
            : 'all-time',
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const getTotalRevenue = async (req: Request, res: Response) => {
  try {
    const { today, startDate, endDate } = req.query;

    const filters: any = {};
    if (today === 'true') {
      filters.today = true;
    } else if (startDate && endDate) {
      filters.startDate = new Date(startDate as string);
      filters.endDate = new Date(endDate as string);
    }

    const revenue = await analyticsService.getTotalRevenue(filters);

    res.json({
      success: true,
      data: { totalRevenue: revenue },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const getTotalProfit = async (req: Request, res: Response) => {
  try {
    const { today, startDate, endDate } = req.query;

    const filters: any = {};
    if (today === 'true') {
      filters.today = true;
    } else if (startDate && endDate) {
      filters.startDate = new Date(startDate as string);
      filters.endDate = new Date(endDate as string);
    }

    const profit = await analyticsService.getTotalProfit(filters);

    res.json({
      success: true,
      data: { totalProfit: profit },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const getOrderCounts = async (req: Request, res: Response) => {
  try {
    const { today, startDate, endDate } = req.query;

    const filters: any = {};
    if (today === 'true') {
      filters.today = true;
    } else if (startDate && endDate) {
      filters.startDate = new Date(startDate as string);
      filters.endDate = new Date(endDate as string);
    }

    const orderCounts = await analyticsService.getOrderCounts(filters);

    res.json({
      success: true,
      data: orderCounts,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
