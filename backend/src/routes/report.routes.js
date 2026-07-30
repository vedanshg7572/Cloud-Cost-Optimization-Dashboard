const express = require('express');
const router = express.Router();
const reportController = require('../controllers/report.controller');
const auth = require('../middleware/auth');

router.use(auth);
router.get('/daily', reportController.getDailyReport);
router.get('/weekly', reportController.getWeeklyReport);
router.get('/monthly', reportController.getMonthlyReport);
router.post('/export/pdf', reportController.exportPDF);
router.post('/export/csv', reportController.exportCSV);

module.exports = router;
