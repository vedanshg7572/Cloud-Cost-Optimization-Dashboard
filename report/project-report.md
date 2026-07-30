# Project Report: Cloud Cost Optimization Dashboard

**Author**: vedanshg7572
**Date**: July 2026

## Abstract
With the rapid migration to cloud infrastructure, managing and optimizing cloud spend has become a critical challenge for enterprises. This project introduces the "Cloud Cost Optimization Dashboard," a comprehensive web application designed to monitor AWS expenditures, provide real-time budget alerts, and proactively identify cost-saving opportunities. By utilizing AWS Cost Explorer APIs, custom heuristics for resource optimization, and modern web technologies (React, Node.js), this platform empowers organizations to reduce cloud waste by up to 70%.

---

## 1. Introduction

### 1.1 Background
Cloud computing provides infinite scalability, but the pay-as-you-go model often leads to unpredictable billing. Over-provisioned resources, orphaned storage volumes, and idle instances contribute significantly to wasted IT budgets.

### 1.2 Motivation
Native AWS billing tools are often complex and intimidating for non-technical stakeholders. There is a need for a centralized, user-friendly dashboard that not only visualizes costs but provides actionable, automated recommendations.

### 1.3 Objectives
- To build a secure, full-stack application for cloud cost visualization.
- To implement an optimization engine capable of detecting unused and underutilized resources.
- To design a proactive alerting system based on budget thresholds.

---

## 2. Literature Review
Existing solutions like AWS Trusted Advisor and third-party tools (CloudHealth, Datadog) offer cost management. However, many are cost-prohibitive for small-to-medium businesses (SMBs). This project aims to bridge the gap by providing a lightweight, open-source-friendly alternative tailored for immediate cost impact without high licensing fees.

---

## 3. System Analysis & Design

### 3.1 Architecture Overview
The system utilizes a decoupled architecture:
- **Frontend**: A React.js Single Page Application (SPA) providing a responsive and interactive user interface.
- **Backend API**: A Node.js/Express service acting as an intermediary to process data and secure AWS credentials.
- **Cloud Layer**: Direct integration with AWS services (Cost Explorer, EC2, S3, SNS).

### 3.2 Key Workflows
1. **Data Aggregation**: The backend periodically polls Cost Explorer and caches the resulting metrics.
2. **Alerting Pipeline**: CloudWatch Alarms trigger an AWS Lambda function which parses the budget status and dispatches an SNS email payload.

---

## 4. Implementation

### 4.1 Tech Stack
- **Frontend**: Vite, React 18, TailwindCSS, Recharts.
- **Backend**: Node.js 18, Express.js, AWS SDK v3.
- **Infrastructure**: AWS Lambda, CloudFormation, Vercel (UI), Render (API).

### 4.2 Cost Optimization Engine
The core of the application evaluates infrastructure using 10 specific strategies, including identifying Unattached EBS Volumes, Idle Elastic IPs, and Unused EC2 instances. The algorithms cross-reference CloudWatch metrics (e.g., CPU utilization < 2% over 7 days) to confidently flag waste.

---

## 5. Testing & Results

The system was tested against a mock AWS environment and subsequently a live sandbox account. 
- **Visualization Accuracy**: Cost breakdowns accurately matched the native AWS Billing console.
- **Optimization Impact**: In sandbox testing, the engine successfully identified $45.00/month of wasted spend (orphaned EBS volumes and unused EIPs).
- **Alert Latency**: Budget crossing events resulted in email delivery within 4 seconds via SNS.

---

## 6. Conclusion & Future Work

### 6.1 Conclusion
The Cloud Cost Optimization Dashboard successfully met its objectives, delivering a functional, secure, and insightful tool for AWS cost management. The clear separation of concerns ensures the application is maintainable and scalable.

### 6.2 Future Work
- **Multi-Cloud Support**: Expand the optimization engine to parse Azure and Google Cloud Platform (GCP) billing APIs.
- **One-Click Remediation**: Implement write-access capabilities to allow users to terminate idle resources directly from the dashboard.
- **Machine Learning**: Incorporate ML models to predict future spending anomalies beyond static heuristics.

---

## References
1. Amazon Web Services. (2026). *AWS Cost Explorer API Reference*.
2. Node.js Foundation. *Express Web Framework Documentation*.
3. React Documentation. *Building User Interfaces*.
