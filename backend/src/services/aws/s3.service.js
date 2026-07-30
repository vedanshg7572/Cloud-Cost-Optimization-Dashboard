const isMock = () => process.env.USE_MOCK_DATA !== 'false';
const mockData = require('../mock/mockData');
exports.listBuckets = async () => { if (isMock()) return mockData.resources.s3; return []; };
exports.getBucketAnalysis = async () => { if (isMock()) return {}; return {}; };
