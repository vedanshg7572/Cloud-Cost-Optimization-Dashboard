const PDFDocument = require('pdfkit');
const { Parser } = require('json2csv');
const mockData = require('./mock/mockData');

exports.generateDailyReport = async () => {
  return { title: 'Daily Report', total: mockData.costSummary.todayCost };
};
exports.generateWeeklyReport = async () => {
  return { title: 'Weekly Report', total: 10500 };
};
exports.generateMonthlyReport = async () => {
  return { title: 'Monthly Report', total: mockData.costSummary.totalMonthly };
};
exports.exportPDF = async () => {
  return new Promise((resolve) => {
    const doc = new PDFDocument();
    let buffers = [];
    doc.on('data', buffers.push.bind(buffers));
    doc.on('end', () => resolve(Buffer.concat(buffers)));
    doc.fontSize(20).text('Cloud Cost Optimization Report', { align: 'center' });
    doc.moveDown();
    doc.fontSize(14).text(`Total Monthly Cost: $${mockData.costSummary.totalMonthly}`);
    doc.end();
  });
};
exports.exportCSV = async () => {
  const parser = new Parser();
  return parser.parse(mockData.dailyCosts);
};
