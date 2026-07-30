import api from './api';

const MOCK_DATA = {
  summary: { totalMonthly: 12450.00, today: 415.50, lastMonth: 11200.00, forecast: 13500.00, trend: 11.1 },
  daily: { labels: Array.from({length: 14}, (_, i) => `Day ${i+1}`), data: Array.from({length: 14}, () => Math.random() * 500 + 200) },
  monthly: { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], data: [9500, 10200, 11000, 10800, 11200, 12450] },
  services: [
    { name: 'EC2', cost: 5200, change: 5.2 },
    { name: 'RDS', cost: 3100, change: -2.1 },
    { name: 'S3', cost: 1800, change: 8.5 },
    { name: 'CloudFront', cost: 1200, change: 12.0 },
    { name: 'Lambda', cost: 650, change: 1.5 },
    { name: 'DynamoDB', cost: 300, change: -5.0 },
    { name: 'API Gateway', cost: 150, change: 2.0 },
    { name: 'IAM', cost: 50, change: 0 }
  ],
  regions: [
    { name: 'us-east-1', cost: 8500 },
    { name: 'eu-west-1', cost: 2400 },
    { name: 'ap-southeast-1', cost: 1550 }
  ]
};

export const costService = {
  getSummary: async () => {
    try { const res = await api.get('/costs/summary'); return res.data; } catch { return MOCK_DATA.summary; }
  },
  getDailyCosts: async () => {
    try { const res = await api.get('/costs/daily'); return res.data; } catch { return MOCK_DATA.daily; }
  },
  getMonthlyCosts: async () => {
    try { const res = await api.get('/costs/monthly'); return res.data; } catch { return MOCK_DATA.monthly; }
  },
  getByService: async () => {
    try { const res = await api.get('/costs/services'); return res.data; } catch { return MOCK_DATA.services; }
  },
  getByRegion: async () => {
    try { const res = await api.get('/costs/regions'); return res.data; } catch { return MOCK_DATA.regions; }
  }
};
