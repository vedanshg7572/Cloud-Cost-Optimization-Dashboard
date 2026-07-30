const isMock = () => process.env.USE_MOCK_DATA !== 'false';
const mockData = require('../mock/mockData');
exports.describeInstances = async () => { if (isMock()) return mockData.resources.ec2; return []; };
exports.describeVolumes = async () => { if (isMock()) return mockData.resources.ebs; return []; };
exports.describeAddresses = async () => { if (isMock()) return mockData.resources.eip; return []; };
exports.describeSnapshots = async () => { if (isMock()) return mockData.resources.snapshots; return []; };
