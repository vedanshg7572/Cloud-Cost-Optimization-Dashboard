const mockData = require('./mock/mockData');
const isMock = () => process.env.USE_MOCK_DATA !== 'false';

exports.getRecommendations = async () => {
  if (isMock()) return mockData.optimizations;
  return [];
};
exports.getSavings = async () => {
  if (isMock()) {
    return {
      totalEstimatedSavings: mockData.optimizations.reduce((acc, curr) => acc + curr.estimatedSavings, 0),
      potentialSavingsPercentage: 15
    };
  }
  return {};
};
