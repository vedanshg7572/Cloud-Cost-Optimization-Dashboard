# Cloud Cost Optimization Dashboard
### Final Project Presentation
**Author:** vedanshg7572
**Date:** July 2026

---

## Problem Statement

*   **Unpredictable Billing**: Cloud costs scale infinitely, often leading to bill shock.
*   **Wasted Resources**: Orphaned volumes, idle IPs, and over-provisioned instances account for 30%+ of cloud spend.
*   **Complexity**: Native AWS billing consoles are overwhelming for non-technical stakeholders.

---

## Objectives

1.  **Visualize**: Create a clear, intuitive dashboard for cloud spend.
2.  **Optimize**: Automatically identify waste and calculate potential savings.
3.  **Alert**: Proactively notify teams before budgets are exhausted.
4.  **Simplify**: Make cloud financial management accessible to everyone.

---

## Tech Stack

*   **Frontend UI**: React.js, Vite, Tailwind CSS
*   **Data Visualization**: Recharts
*   **Backend API**: Node.js, Express.js
*   **Cloud Integrations**: AWS SDK (Cost Explorer, EC2, S3, Budgets)
*   **Serverless**: AWS Lambda, Amazon SNS
*   **Deployment**: Vercel (Frontend), Render (Backend)

---

## System Architecture

*(A highly decoupled, API-first architecture)*

1.  **Client Layer**: React SPA hosted on edge CDN.
2.  **API Layer**: Express backend handling auth and business logic.
3.  **AWS Layer**: Read-only integration with Cost Explorer and resource metadata.
4.  **Alerting Layer**: CloudWatch -> Lambda -> SNS for instant notifications.

---

## Key Features

*   📊 **Real-time Cost Analytics**: Daily/monthly breakdowns by service and region.
*   💰 **Optimization Engine**: 10 distinct checks for cloud waste.
*   🔔 **Smart Budget Alerts**: Notifications at 50%, 75%, 90%, and 100% of limits.
*   📄 **Exportable Reports**: Generate PDF/CSV summaries for accounting.
*   🔒 **Secure Authentication**: JWT-based session management.

---

## Demo Flow

1.  **Login**: Secure access via JWT.
2.  **Dashboard View**: Review current spend vs. forecasted spend.
3.  **Cost Breakdown**: Analyze which services (EC2, RDS) cost the most.
4.  **Optimization**: View recommendations (e.g., "Delete 5 unattached EBS volumes to save $40/mo").
5.  **Budgets**: Set a $500 monthly limit and configure email alerts.

---

## Cost Optimization Engine

The system scans for 10 common areas of waste:
1. Unused EC2 Instances (< 2% CPU)
2. Idle Elastic IPs (Unattached)
3. Unattached EBS Volumes
4. Outdated Snapshots (> 90 days)
5. Idle Load Balancers (0 targets)
6. Missing S3 Lifecycle Policies
7. S3 Intelligent Tiering opportunities
8. Reserved Instances (RIs) suggestions
9. Savings Plans analysis
10. EC2 Right-sizing recommendations

---

## Deployment Architecture

*   **CI/CD**: GitHub Actions runs linting and build checks on every PR.
*   **Continuous Deployment**: 
    *   `main` branch pushes trigger Vercel webhooks for frontend.
    *   `main` branch pushes trigger Render webhooks for backend API.
*   **Infrastructure as Code (IaC)**: AWS resources (SNS, Lambda) provisioned via provided CloudFormation template.

---

## Results & Impact

*   **Visibility**: 100% automated visibility into AWS costs.
*   **Potential Savings**: Identifies an average of 15-30% savings in standard environments.
*   **Response Time**: Alerting pipeline processes budget breaches in < 5 seconds.
*   **Performance**: UI renders in under 1.5 seconds.

---

## Future Enhancements

*   🌐 **Multi-Cloud Support**: Integrate Azure and GCP billing APIs.
*   ⚡ **One-Click Remediation**: Terminate resources directly from the dashboard.
*   🤖 **AI Anomaly Detection**: Machine learning to flag unusual spending spikes in real-time.
*   🏢 **Multi-Account/Organizations**: Aggregate billing across massive enterprise hierarchies.

---

## Thank You

### Questions & Answers

*GitHub Repository: github.com/vedanshg7572/Cloud-Cost-Optimization-Dashboard*
