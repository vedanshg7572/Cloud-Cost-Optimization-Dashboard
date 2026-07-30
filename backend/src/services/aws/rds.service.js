const isMock = () => process.env.USE_MOCK_DATA !== 'false';
const mockData = require('../mock/mockData');
exports.describeDBInstances = async () => { if (isMock()) return mockData.resources.rds; return []; };
