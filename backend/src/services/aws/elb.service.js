const isMock = () => process.env.USE_MOCK_DATA !== 'false';
const mockData = require('../mock/mockData');
exports.describeLoadBalancers = async () => { if (isMock()) return mockData.resources.elb; return []; };
