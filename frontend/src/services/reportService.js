import api from './api';

const MOCK_REPORT = [
  { date: '2023-11-01', cost: 410.50, service: 'EC2', region: 'us-east-1' },
  { date: '2023-11-01', cost: 120.00, service: 'RDS', region: 'us-east-1' },
  { date: '2023-11-02', cost: 415.00, service: 'EC2', region: 'us-east-1' }
];

export const reportService = {
  getDailyReport: async (startDate, endDate) => {
    try { const res = await api.get('/reports/daily', { params: { startDate, endDate } }); return res.data; } catch { return MOCK_REPORT; }
  },
  getWeeklyReport: async () => {
    try { const res = await api.get('/reports/weekly'); return res.data; } catch { return MOCK_REPORT; }
  },
  getMonthlyReport: async () => {
    try { const res = await api.get('/reports/monthly'); return res.data; } catch { return MOCK_REPORT; }
  },
  exportPDF: async () => {
    console.log('Exporting PDF...');
    return new Promise(resolve => setTimeout(resolve, 1000));
  },
  exportCSV: async () => {
    console.log('Exporting CSV...');
    return new Promise(resolve => setTimeout(resolve, 1000));
  }
};
