const express = require('express');
const router = express.Router();
const optimizationController = require('../controllers/optimization.controller');
const auth = require('../middleware/auth');

router.use(auth);
router.get('/recommendations', optimizationController.getRecommendations);
router.get('/savings', optimizationController.getSavings);

module.exports = router;
