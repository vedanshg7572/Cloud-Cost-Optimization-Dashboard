<h1 align="center">Cloud Cost Optimization Dashboard ☁️💸</h1>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-blue.svg" alt="Version">
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/build-passing-brightgreen.svg" alt="Build Status">
  <img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs Welcome">
</p>

<p align="center">
  A comprehensive solution to monitor, analyze, and optimize your AWS cloud infrastructure costs. Identify waste, set budgets, and save up to 70% on cloud spend.
</p>

## ✨ Feature Highlights

*   📊 **Real-time Cost Analytics**: View daily, monthly, and forecasted costs broken down by service and region.
*   💰 **10+ Optimization Strategies**: Automatically detect unused EC2 instances, unattached EBS volumes, idle Load Balancers, and more.
*   🔔 **Smart Budget Alerts**: Multi-tier alerts via SNS/Email at 50%, 75%, 90%, and 100% of your allocated budget.
*   📄 **Exportable Reports**: Generate detailed PDF and CSV cost reports for stakeholders and accounting.
*   🔒 **Secure Authentication**: JWT-based authentication ensuring data privacy and access control.
*   📱 **Responsive UI**: Fully mobile-responsive dashboard built with React and Tailwind CSS.

## 🏗️ Architecture

```mermaid
graph TD
    Client[Web Browser] -->|HTTPS| Frontend[React + Vite CDN]
    Frontend -->|REST API| API[Express.js Backend]
    API --> Services[AWS SDK Integration]
    Services -->|Cost Data| CE[AWS Cost Explorer]
    Services -->|Alerts| BD[AWS Budgets & SNS]
    Services -->|Optimization Metrics| EC2[EC2, S3, RDS, ELB]
```

## 🛠️ Tech Stack

| Component | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | React, Vite, Tailwind CSS, Recharts | Fast, modern, responsive UI component rendering |
| **Backend** | Node.js, Express.js | Scalable REST API architecture |
| **Cloud/Infra**| AWS (Cost Explorer, EC2, S3, SNS) | Cloud provider integrations and serverless alerts |
| **Security** | JWT, bcrypt | Session management and secure credential handling |
| **CI/CD** | GitHub Actions, Vercel, Render | Automated testing and deployment pipelines |

## 🚀 Quick Start Guide

Follow these 5 steps to get the project running locally:

**Step 1: Clone the repository**
```bash
git clone https://github.com/vedanshg7572/Cloud-Cost-Optimization-Dashboard.git
cd Cloud-Cost-Optimization-Dashboard
```

**Step 2: Install Backend Dependencies**
```bash
cd backend
npm install
```

**Step 3: Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

**Step 4: Configure Environment Variables**
Copy `.env.example` to `.env` in both frontend and backend directories and fill in your AWS credentials.
*(If you want to test without AWS, set `USE_MOCK_DATA=true` in backend/.env)*

**Step 5: Run the Application**
Start backend: `cd backend && npm run dev` (Runs on port 5000)
Start frontend: `cd frontend && npm run dev` (Runs on port 5173)

## 📂 Folder Structure

```text
Cloud-Cost-Optimization-Dashboard/
├── architecture/          # System architecture diagrams (Mermaid)
├── aws/                   # AWS CloudFormation templates and IAM policies
│   └── lambda/            # Serverless functions for budget alerts
├── backend/               # Node.js/Express API server
├── docs/                  # Extensive technical documentation
├── frontend/              # React UI application
├── report/                # Academic project reports and presentations
├── screenshots/           # UI showcases
├── .github/workflows/     # CI/CD pipelines
├── README.md              # Project overview
└── LICENSE                # MIT License
```

## 🔌 API Reference Summary

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/v1/auth/login` | POST | Authenticate user and return JWT |
| `/api/v1/costs/summary` | GET | Retrieve overall cost metrics and forecast |
| `/api/v1/costs/services`| GET | Cost breakdown by AWS service |
| `/api/v1/optimizations` | GET | List actionable optimization recommendations |
| `/api/v1/budgets` | GET/POST | Manage and retrieve budget alerts |
| `/api/v1/reports/export`| GET | Generate and download PDF/CSV reports |

*For full API details, check `docs/api-documentation.md`.*

## 📸 Screenshots

Navigate to the `screenshots/` directory for visual showcases of the dashboard, optimization insights, and mobile responsiveness views.

## 🚢 Deployment

The application is fully containerized and includes CI/CD workflows for instant deployment.
*   **Backend**: Deploys automatically to Render via `render.yaml`.
*   **Frontend**: Deploys automatically to Vercel.
*   **AWS Infrastructure**: Provisioned using `aws/cloudformation-template.yaml`.

See `docs/deployment-guide.md` for detailed instructions.

## ⚙️ Environment Variables

### Backend (`backend/.env`)
*   `PORT`: API Port (default: 5000)
*   `JWT_SECRET`: Secret key for token signing
*   `AWS_ACCESS_KEY_ID`: AWS IAM user access key
*   `AWS_SECRET_ACCESS_KEY`: AWS IAM user secret
*   `USE_MOCK_DATA`: Set to 'true' to bypass AWS API requirements during dev.

### Frontend (`frontend/.env`)
*   `VITE_API_URL`: Backend API URL (e.g., http://localhost:5000/api/v1)

## 🤝 Contributing

We welcome contributions! Please follow these steps:
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📜 License

Distributed under the MIT License. Copyright 2026 vedanshg7572. See `LICENSE` for more information.

---
**Author**: [vedanshg7572](https://github.com/vedanshg7572)
