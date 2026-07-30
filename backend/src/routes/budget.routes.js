const express = require('express');
const router = express.Router();
const budgetController = require('../controllers/budget.controller');
const auth = require('../middleware/auth');

router.use(auth);
router.get('/', budgetController.getBudgets);
router.post('/', budgetController.createBudget);
router.put('/:id', budgetController.updateBudget);
router.get('/alerts', budgetController.getBudgetAlerts);

module.exports = router;
