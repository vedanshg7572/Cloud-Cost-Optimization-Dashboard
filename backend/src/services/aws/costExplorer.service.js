const mockData = require('../mock/mockData');
const isMock = () => process.env.USE_MOCK_DATA !== 'false';

exports.getCostSummary = async () => {
  if (isMock()) return mockData.costSummary;
  return {};
};
exports.getDailyCosts = async () => {
  if (isMock()) return mockData.dailyCosts;
  return [];
};
exports.getMonthlyCosts = async () => {
  if (isMock()) return mockData.monthlyCosts;
  return [];
};
exports.getCostByService = async () => {
  if (isMock()) return mockData.costByService;
  return [];
};
exports.getCostByRegion = async () => {
  if (isMock()) return mockData.costByRegion;
  return [];
};
