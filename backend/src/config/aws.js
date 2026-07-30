const { CostExplorerClient } = require('@aws-sdk/client-cost-explorer');
const { BudgetsClient } = require('@aws-sdk/client-budgets');
const { CloudWatchClient } = require('@aws-sdk/client-cloudwatch');
const { SNSClient } = require('@aws-sdk/client-sns');
const { EC2Client } = require('@aws-sdk/client-ec2');
const { S3Client } = require('@aws-sdk/client-s3');
const { RDSClient } = require('@aws-sdk/client-rds');
const { ElasticLoadBalancingV2Client } = require('@aws-sdk/client-elastic-load-balancing-v2');

const region = process.env.AWS_REGION || 'us-east-1';
const awsConfig = { region };

module.exports = {
  costExplorerClient: new CostExplorerClient(awsConfig),
  budgetsClient: new BudgetsClient(awsConfig),
  cloudWatchClient: new CloudWatchClient(awsConfig),
  snsClient: new SNSClient(awsConfig),
  ec2Client: new EC2Client(awsConfig),
  s3Client: new S3Client(awsConfig),
  rdsClient: new RDSClient(awsConfig),
  elbClient: new ElasticLoadBalancingV2Client(awsConfig),
};
