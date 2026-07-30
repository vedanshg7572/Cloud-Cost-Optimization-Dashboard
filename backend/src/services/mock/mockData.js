module.exports = {
  costSummary: {
    totalMonthly: 45230,
    todayCost: 1520,
    lastMonth: 42180,
    forecast: 47500
  },
  dailyCosts: Array.from({ length: 30 }, (_, i) => ({ date: new Date(Date.now() - i * 86400000).toISOString().split('T')[0], cost: 1400 + Math.random() * 200 })),
  monthlyCosts: Array.from({ length: 12 }, (_, i) => ({ month: `2023-${(i+1).toString().padStart(2, '0')}`, cost: 40000 + i * 500 })),
  costByService: [
    { service: 'EC2', cost: 18450 },
    { service: 'RDS', cost: 8900 },
    { service: 'S3', cost: 3200 },
    { service: 'CloudFront', cost: 2100 },
    { service: 'DynamoDB', cost: 1800 },
    { service: 'Lambda', cost: 1200 },
    { service: 'API Gateway', cost: 950 }
  ],
  costByRegion: [
    { region: 'us-east-1', cost: 25000 },
    { region: 'us-west-2', cost: 12000 },
    { region: 'eu-west-1', cost: 8230 }
  ],
  budgets: [
    { id: 'b1', name: 'Overall Monthly', limit: 50000, current: 45230, alertThreshold: 90 }
  ],
  budgetAlerts: [
    { id: 'a1', budgetId: 'b1', message: 'Budget exceeding 90% threshold', date: new Date().toISOString() }
  ],
  optimizations: [
    { id: 'opt1', type: 'Unused EC2', title: 'Terminate idle EC2 instances', description: 'Instances i-1234567890abcdef0 have low CPU usage.', resource: 'i-1234567890abcdef0', currentCost: 120, estimatedSavings: 120, priority: 'high', action: 'Terminate' },
    { id: 'opt2', type: 'Idle Elastic IPs', title: 'Release unused EIPs', description: 'EIP 192.168.1.1 is unattached.', resource: 'eipalloc-123', currentCost: 3.6, estimatedSavings: 3.6, priority: 'low', action: 'Release' },
    { id: 'opt3', type: 'Unused EBS volumes', title: 'Delete unattached EBS volumes', description: 'Volume vol-0abcdef1234567890 is unattached.', resource: 'vol-0abcdef1234567890', currentCost: 15, estimatedSavings: 15, priority: 'medium', action: 'Delete' },
    { id: 'opt4', type: 'Old snapshots', title: 'Delete snapshots older than 30 days', description: 'Snapshot snap-0123456789abcdef0 is 45 days old.', resource: 'snap-0123456789abcdef0', currentCost: 5, estimatedSavings: 5, priority: 'low', action: 'Delete' },
    { id: 'opt5', type: 'Unused Load Balancers', title: 'Delete ELB without instances', description: 'Load Balancer my-lb has no registered instances.', resource: 'my-lb', currentCost: 20, estimatedSavings: 20, priority: 'medium', action: 'Delete' },
    { id: 'opt6', type: 'S3 Lifecycle', title: 'Move old objects to Infrequent Access', description: 'Bucket my-bucket has old objects.', resource: 'my-bucket', currentCost: 50, estimatedSavings: 20, priority: 'medium', action: 'Configure' },
    { id: 'opt7', type: 'S3 Intelligent Tiering', title: 'Enable Intelligent Tiering', description: 'Bucket my-logs can benefit from Intelligent Tiering.', resource: 'my-logs', currentCost: 100, estimatedSavings: 30, priority: 'low', action: 'Enable' },
    { id: 'opt8', type: 'Reserved Instances', title: 'Purchase EC2 RIs', description: 'High baseline usage detected.', resource: 'EC2', currentCost: 500, estimatedSavings: 150, priority: 'high', action: 'Purchase' },
    { id: 'opt9', type: 'Savings Plans', title: 'Purchase Compute Savings Plan', description: 'Consistent compute usage.', resource: 'Compute', currentCost: 1000, estimatedSavings: 200, priority: 'high', action: 'Purchase' },
    { id: 'opt10', type: 'Right-sizing', title: 'Downsize underutilized RDS', description: 'Database my-db is overprovisioned.', resource: 'my-db', currentCost: 200, estimatedSavings: 100, priority: 'high', action: 'Modify' }
  ],
  resources: {
    ec2: [{ instanceId: 'i-1234567890abcdef0', state: 'running' }],
    ebs: [{ volumeId: 'vol-0abcdef1234567890', state: 'available' }],
    eip: [{ allocationId: 'eipalloc-123', publicIp: '192.168.1.1' }],
    snapshots: [{ snapshotId: 'snap-0123456789abcdef0', startTime: '2023-01-01T00:00:00Z' }],
    elb: [{ loadBalancerName: 'my-lb' }],
    s3: [{ name: 'my-bucket' }],
    rds: [{ dbInstanceIdentifier: 'my-db' }]
  }
};
