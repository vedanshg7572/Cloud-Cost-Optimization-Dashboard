const mockData = require('../mock/mockData');
const isMock = () => process.env.USE_MOCK_DATA !== 'false';

exports.getBudgets = async () => {
  if (isMock()) return mockData.budgets;
  return [];
};
exports.createBudget = async (budgetData) => {
  return { message: 'Budget created successfully', id: 'new-budget-id' };
};
exports.updateBudget = async (id, budgetData) => {
  return { message: 'Budget updated successfully', id };
};
exports.getBudgetAlerts = async () => {
  if (isMock()) return mockData.budgetAlerts;
  return [];
};
