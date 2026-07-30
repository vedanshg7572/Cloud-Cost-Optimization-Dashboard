# Cost Optimization Documentation

The Cloud Cost Optimization Dashboard implements 10 distinct strategies to identify waste and recommend savings in AWS infrastructure.

## 1. Unused EC2 Instances
- **Detection Criteria**: Instances running for > 7 days with average CPU utilization < 2% and network I/O < 5MB.
- **Cost Impact**: Varies by instance size. Leaving a t3.xlarge running idle costs ~$120/month.
- **Remediation**: Stop or terminate the instance. If needed sporadically, implement auto-start/stop schedules.

## 2. Idle Elastic IPs (EIPs)
- **Detection Criteria**: EIPs allocated to the AWS account but not associated with any running EC2 instance or NAT gateway.
- **Cost Impact**: AWS charges ~$3.60/month per unattached EIP.
- **Remediation**: Release the EIP back to the AWS pool.

## 3. Unused (Unattached) EBS Volumes
- **Detection Criteria**: EBS volumes with state `available` (meaning they are not attached to any EC2 instance).
- **Cost Impact**: ~ $0.08 - $0.12 per GB-month (e.g., a 500GB gp3 volume costs ~$40/month doing nothing).
- **Remediation**: Snapshot the volume if data retention is needed, then delete the volume.

## 4. Old EBS Snapshots
- **Detection Criteria**: Snapshots older than 90 days that are not tied to an active AMI.
- **Cost Impact**: ~$0.05 per GB-month. Accumulating daily snapshots scales costs linearly.
- **Remediation**: Implement Amazon Data Lifecycle Manager (DLM) policies to retain only the last X snapshots and delete the rest.

## 5. Unused Elastic Load Balancers (ELBs)
- **Detection Criteria**: Application or Classic Load Balancers with 0 healthy target instances registered for > 7 days.
- **Cost Impact**: ~$16 - $20/month base hourly charge + LCU charges per idle load balancer.
- **Remediation**: Delete the ELB and its associated target groups.

## 6. S3 Lifecycle Policies
- **Detection Criteria**: S3 buckets larger than 100GB without any Lifecycle configurations applied.
- **Cost Impact**: Standard storage ($0.023/GB) is 2-4x more expensive than infrequent access tiers.
- **Remediation**: Implement rules to move objects older than 30 days to S3 Standard-IA, and older than 365 days to Glacier.

## 7. S3 Intelligent Tiering
- **Detection Criteria**: High storage volumes in S3 Standard with variable or unknown access patterns.
- **Cost Impact**: Intelligent tiering automatically moves data between frequent and infrequent access tiers, potentially saving up to 30%.
- **Remediation**: Change the default storage class for the bucket to `INTELLIGENT_TIERING`.

## 8. Reserved Instances (RIs) Analysis
- **Detection Criteria**: Baseline compute usage that remains constant 24/7 across months.
- **Cost Impact**: On-demand pricing is the most expensive. Standard RIs offer up to 72% savings compared to On-Demand.
- **Remediation**: Purchase 1-year or 3-year No Upfront or Partial Upfront RIs for predictable workloads.

## 9. Savings Plans
- **Detection Criteria**: Similar to RIs, but evaluates whether flexibility (Compute Savings Plan) is better than rigid RIs.
- **Cost Impact**: Offers up to 66% savings with the flexibility to change instance families, sizes, OS, or regions.
- **Remediation**: Commit to a consistent baseline spend measured in $/hour over 1 or 3 years.

## 10. EC2 Right-Sizing
- **Detection Criteria**: Instances where max CPU utilization hasn't exceeded 20% and memory usage is < 30% over 14 days.
- **Cost Impact**: Over-provisioned resources cost up to 50% more. Downsizing an m5.2xlarge to an m5.xlarge halves the cost.
- **Remediation**: Change the instance type to a smaller size within the same family during a scheduled maintenance window.
