const isMock = () => process.env.USE_MOCK_DATA !== 'false';
exports.getMetricData = async () => {
  if (isMock()) return { metrics: [] };
  return {};
};
exports.getAlarms = async () => {
  if (isMock()) return { alarms: [] };
  return {};
};
