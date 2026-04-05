const { Transaction, User } = require('../models');
const { Op } = require('sequelize');
const sequelize = require('../Config/database');

/**
 * Calculate financial summary with aggregated data
 * This service handles heavy business logic for analytics
 */
class AnalyticsService {
  /**
   * Calculate overall financial summary
   */
  async calculateSummary({ startDate, endDate, period = 'all' }) {
    try {
      // Build date filter
      const dateFilter = this.buildDateFilter(startDate, endDate, period);
      
      // Calculate total income
      const totalIncome = await Transaction.sum('amount', {
        where: {
          type: 'income',
          ...dateFilter
        }
      }) || 0;
      
      // Calculate total expenses
      const totalExpenses = await Transaction.sum('amount', {
        where: {
          type: 'expense',
          ...dateFilter
        }
      }) || 0;
      
      // Calculate net balance
      const netBalance = totalIncome - totalExpenses;
      
      // Get category-wise breakdown
      const categoryBreakdown = await this.getCategoryBreakdown({
        startDate,
        endDate
      });
      
      // Get transaction counts
      const transactionCounts = await Transaction.findAll({
        attributes: [
          'type',
          [sequelize.fn('COUNT', sequelize.col('id')), 'count']
        ],
        where: dateFilter,
        group: ['type'],
        raw: true
      });
      
      const counts = {
        income: 0,
        expense: 0
      };
      
      transactionCounts.forEach(item => {
        counts[item.type] = parseInt(item.count);
      });
      
      return {
        summary: {
          totalIncome: parseFloat(totalIncome).toFixed(2),
          totalExpenses: parseFloat(totalExpenses).toFixed(2),
          netBalance: parseFloat(netBalance).toFixed(2),
          transactionCounts: counts
        },
        categoryBreakdown,
        period: period,
        dateRange: {
          startDate: startDate || 'beginning',
          endDate: endDate || 'now'
        }
      };
    } catch (error) {
      throw new Error(`Error calculating summary: ${error.message}`);
    }
  }
  
  /**
   * Get category-wise financial breakdown
   */
  async getCategoryBreakdown({ type, startDate, endDate }) {
    try {
      const where = {};
      
      if (type && ['income', 'expense'].includes(type)) {
        where.type = type;
      }
      
      if (startDate || endDate) {
        where.date = {};
        if (startDate) where.date[Op.gte] = startDate;
        if (endDate) where.date[Op.lte] = endDate;
      }
      
      const breakdown = await Transaction.findAll({
        attributes: [
          'category',
          'type',
          [sequelize.fn('SUM', sequelize.col('amount')), 'total'],
          [sequelize.fn('COUNT', sequelize.col('id')), 'count']
        ],
        where,
        group: ['category', 'type'],
        order: [[sequelize.literal('total'), 'DESC']],
        raw: true
      });
      
      // Format the breakdown
      const formattedBreakdown = breakdown.reduce((acc, item) => {
        const category = item.category;
        if (!acc[category]) {
          acc[category] = {
            category,
            income: 0,
            expense: 0,
            count: 0
          };
        }
        
        acc[category][item.type] = parseFloat(item.total).toFixed(2);
        acc[category].count += parseInt(item.count);
        
        return acc;
      }, {});
      
      return Object.values(formattedBreakdown);
    } catch (error) {
      throw new Error(`Error calculating category breakdown: ${error.message}`);
    }
  }
  
  /**
   * Get monthly trends for the past N months
   */
  async getMonthlyTrends({ year, months = 12 }) {
    try {
      const currentYear = year || new Date().getFullYear();
      const startDate = new Date(currentYear, 0, 1); // January 1st
      const endDate = new Date(currentYear, 11, 31); // December 31st
      
      const trends = await Transaction.findAll({
        attributes: [
          [sequelize.fn('strftime', '%Y-%m', sequelize.col('date')), 'month'],
          'type',
          [sequelize.fn('SUM', sequelize.col('amount')), 'total'],
          [sequelize.fn('COUNT', sequelize.col('id')), 'count']
        ],
        where: {
          date: {
            [Op.gte]: startDate,
            [Op.lte]: endDate
          }
        },
        group: ['month', 'type'],
        order: [[sequelize.literal('month'), 'ASC']],
        raw: true
      });
      
      // Format monthly data
      const monthlyData = trends.reduce((acc, item) => {
        const month = item.month;
        if (!acc[month]) {
          acc[month] = {
            month,
            income: 0,
            expense: 0,
            netBalance: 0,
            transactionCount: 0
          };
        }
        
        const amount = parseFloat(item.total);
        acc[month][item.type] = amount.toFixed(2);
        acc[month].transactionCount += parseInt(item.count);
        
        return acc;
      }, {});
      
      // Calculate net balance for each month
      Object.values(monthlyData).forEach(month => {
        const income = parseFloat(month.income) || 0;
        const expense = parseFloat(month.expense) || 0;
        month.netBalance = (income - expense).toFixed(2);
      });
      
      return Object.values(monthlyData);
    } catch (error) {
      throw new Error(`Error calculating monthly trends: ${error.message}`);
    }
  }
  
  /**
   * Get recent transaction activity
   */
  async getRecentActivity(limit = 10) {
    try {
      const recentTransactions = await Transaction.findAll({
        include: [{
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email', 'role']
        }],
        order: [['createdAt', 'DESC']],
        limit: limit
      });
      
      return recentTransactions;
    } catch (error) {
      throw new Error(`Error fetching recent activity: ${error.message}`);
    }
  }
  
  /**
   * Helper method to build date filter based on period
   */
  buildDateFilter(startDate, endDate, period) {
    const filter = {};
    
    if (startDate && endDate) {
      filter.date = {
        [Op.gte]: startDate,
        [Op.lte]: endDate
      };
      return filter;
    }
    
    const now = new Date();
    
    switch (period) {
      case 'today':
        filter.date = {
          [Op.gte]: new Date(now.getFullYear(), now.getMonth(), now.getDate())
        };
        break;
      case 'week':
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        filter.date = { [Op.gte]: weekAgo };
        break;
      case 'month':
        filter.date = {
          [Op.gte]: new Date(now.getFullYear(), now.getMonth(), 1)
        };
        break;
      case 'year':
        filter.date = {
          [Op.gte]: new Date(now.getFullYear(), 0, 1)
        };
        break;
      case 'all':
      default:
        // No date filter
        break;
    }
    
    return filter;
  }
}

module.exports = new AnalyticsService();