const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const auth = require('../middleware/auth');
const checkRole = require('../middleware/checkRole');

// All dashboard routes require authentication
router.use(auth);
router.use(checkRole());

// Dashboard analytics routes (accessible to all authenticated users)
router.get('/summary', analyticsController.getDashboardSummary);
router.get('/trends', analyticsController.getMonthlyTrends);
router.get('/categories', analyticsController.getCategoryBreakdown);
router.get('/recent', analyticsController.getRecentActivity);

module.exports = router;