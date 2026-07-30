const express = require('express');
const router = express.Router();
const costController = require('../controllers/cost.controller');
const auth = require('../middleware/auth');

router.use(auth);
router.get('/summary', costController.getCostSummary);
router.get('/daily', costController.getDailyCosts);
router.get('/monthly', costController.getMonthlyCosts);
router.get('/by-service', costController.getCostByService);
router.get('/by-region', costController.getCostByRegion);

module.exports = router;
