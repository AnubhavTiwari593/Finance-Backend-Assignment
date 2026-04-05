const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const auth = require('../middleware/auth');
const checkRole = require('../middleware/checkRole');
const { validateTransaction } = require('../middleware/validator');

// All transaction routes require authentication
router.use(auth);

// Apply RBAC middleware to all transaction routes
// Viewer: GET only
// Analyst: GET + POST
// Admin: Full access
router.use(checkRole());

// Transaction routes
router.get('/', transactionController.getAllTransactions);
router.get('/categories', transactionController.getCategories);
router.get('/:id', transactionController.getTransactionById);
router.post('/', validateTransaction, transactionController.createTransaction);
router.put('/:id', validateTransaction, transactionController.updateTransaction);
router.delete('/:id', transactionController.deleteTransaction);

module.exports = router;
