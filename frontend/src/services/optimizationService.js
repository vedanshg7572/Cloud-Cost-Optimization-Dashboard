import api from './api';

const MOCK_REC = [
  { id: 1, category: 'Compute', priority: 'High', title: 'Unused EC2 Instances', description: 'Terminate 3 idle t3.large instances in us-east-1', savings: 185.00 },
  { id: 2, category: 'Storage', priority: 'Medium', title: 'Unattached EBS Volumes', description: 'Delete 5 unattached gp3 volumes', savings: 45.50 },
  { id: 3, category: 'Network', priority: 'Low', title: 'Idle Elastic IPs', description: 'Release 2 unassociated EIPs', savings: 7.30 }
];

const MOCK_SAVINGS = {
  total: 237.80,
  byCategory: [
    { category: 'Compute', amount: 185.00 },
    { category: 'Storage', amount: 45.50 },
    { category: 'Network', amount: 7.30 }
  ]
};

export const optimizationService = {
  getRecommendations: async () => {
    try { const res = await api.get('/optimization/recommendations'); return res.data; } catch { return MOCK_REC; }
  },
  getSavings: async () => {
    try { const res = await api.get('/optimization/savings'); return res.data; } catch { return MOCK_SAVINGS; }
  }
};
