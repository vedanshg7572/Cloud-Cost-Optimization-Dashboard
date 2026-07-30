const reportService = require('../services/report.service');

exports.getDailyReport = async (req, res, next) => {
  try { res.json(await reportService.generateDailyReport()); } catch (error) { next(error); }
};
exports.getWeeklyReport = async (req, res, next) => {
  try { res.json(await reportService.generateWeeklyReport()); } catch (error) { next(error); }
};
exports.getMonthlyReport = async (req, res, next) => {
  try { res.json(await reportService.generateMonthlyReport()); } catch (error) { next(error); }
};
exports.exportPDF = async (req, res, next) => {
  try {
    const pdfBuffer = await reportService.exportPDF();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=report.pdf');
    res.send(pdfBuffer);
  } catch (error) { next(error); }
};
exports.exportCSV = async (req, res, next) => {
  try {
    const csvData = await reportService.exportCSV();
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=report.csv');
    res.send(csvData);
  } catch (error) { next(error); }
};
