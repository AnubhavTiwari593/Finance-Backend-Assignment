const analyticsService = require('../services/analyticsService');

/**
 * Get dashboard summary with financial analytics
 */
const getDashboardSummary = async (req, res) => {
  try {
    const { startDate, endDate, period = 'all' } = req.query;
    
    const summary = await analyticsService.calculateSummary({
      startDate,
      endDate,
      period
    });
    
    res.json({
      success: true,
      data: summary
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error generating dashboard summary',
      error: error.message
    });
  }
};

/**
 * Get monthly trends
 */
const getMonthlyTrends = async (req, res) => {
  try {
    const { year, months = 12 } = req.query;
    
    const trends = await analyticsService.getMonthlyTrends({
      year: year || new Date().getFullYear(),
      months: parseInt(months)
    });
    
    res.json({
      success: true,
      data: trends
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching monthly trends',
      error: error.message
    });
  }
};

/**
 * Get category-wise breakdown
 */
const getCategoryBreakdown = async (req, res) => {
  try {
    const { type, startDate, endDate } = req.query;
    
    const breakdown = await analyticsService.getCategoryBreakdown({
      type,
      startDate,
      endDate
    });
    
    res.json({
      success: true,
      data: breakdown
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching category breakdown',
      error: error.message
    });
  }
};

/**
 * Get recent activity
 */
const getRecentActivity = async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    const activity = await analyticsService.getRecentActivity(parseInt(limit));
    
    res.json({
      success: true,
      data: activity
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching recent activity',
      error: error.message
    });
  }
};

module.exports = {
  getDashboardSummary,
  getMonthlyTrends,
  getCategoryBreakdown,
  getRecentActivity
};
