const isMock = () => process.env.USE_MOCK_DATA !== 'false';
exports.publish = async () => { return { messageId: 'mock-msg-id' }; };
exports.createTopic = async () => { return { topicArn: 'mock-topic-arn' }; };
exports.subscribe = async () => { return { subscriptionArn: 'mock-sub-arn' }; };
