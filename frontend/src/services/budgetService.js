import api from './api';

const MOCK_BUDGETS = [
  { id: 1, name: 'Overall AWS Budget', amount: 15000, currentSpend: 12450, thresholds: [50, 75, 90, 100] },
  { id: 2, name: 'EC2 Budget', amount: 6000, currentSpend: 5200, thresholds: [80, 90, 100] }
];

const MOCK_ALERTS = [
  { id: 1, budgetName: 'Overall AWS Budget', threshold: 75, status: 'Triggered', date: '2023-11-15T10:00:00Z' },
  { id: 2, budgetName: 'EC2 Budget', threshold: 80, status: 'Triggered', date: '2023-11-20T14:30:00Z' }
];

export const budgetService = {
  getBudgets: async () => {
    try { const res = await api.get('/budgets'); return res.data; } catch { return MOCK_BUDGETS; }
  },
  createBudget: async (data) => {
    try { const res = await api.post('/budgets', data); return res.data; } catch { return { id: 3, ...data, currentSpend: 0 }; }
  },
  updateBudget: async (id, data) => {
    try { const res = await api.put(`/budgets/${id}`, data); return res.data; } catch { return { id, ...data }; }
  },
  getAlerts: async () => {
    try { const res = await api.get('/budgets/alerts'); return res.data; } catch { return MOCK_ALERTS; }
  }
};
