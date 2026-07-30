# Deployment Guide

This guide details the process for deploying the Cloud Cost Optimization Dashboard to production environments. 

## 1. Backend Deployment (Render)

We use [Render](https://render.com) for hosting the Node.js backend API.

### Automated via `render.yaml` (Infrastructure as Code)
1. Push your code to GitHub.
2. Log into Render and go to the "Blueprints" page.
3. Connect your GitHub repository. Render will automatically detect the `backend/render.yaml` file.
4. Render will provision the Web Service.
5. In the Render Dashboard, navigate to the newly created service -> "Environment" and manually add your AWS credentials (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`). Ensure `USE_MOCK_DATA` is set to `false`.

### Manual Deployment
1. Log into Render -> New -> Web Service.
2. Connect your GitHub repository.
3. **Root Directory**: `backend`
4. **Environment**: `Node`
5. **Build Command**: `npm install`
6. **Start Command**: `node src/server.js`
7. Add Environment Variables:
   - `NODE_ENV`: `production`
   - `JWT_SECRET`: (Generate a strong random string)
   - `AWS_...` credentials.
8. Click **Create Web Service**.

---

## 2. Backend Deployment Alternative (AWS EC2)

If you prefer to host the API on AWS:

1. **Launch EC2 Instance**: Amazon Linux 2023 or Ubuntu 22.04 LTS.
2. **Security Group**: Allow Inbound TCP on ports 22 (SSH), 80 (HTTP), 443 (HTTPS), and 5000 (API).
3. **IAM Role**: Instead of environment variables, attach an IAM role to the EC2 instance containing the policy defined in `aws/iam-policy.json`.
4. **Setup Environment**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs git
   sudo npm install -g pm2
   ```
5. **Clone & Build**:
   ```bash
   git clone <repo-url>
   cd Cloud-Cost-Optimization-Dashboard/backend
   npm install
   ```
6. **Start with PM2**:
   ```bash
   pm2 start src/server.js --name "cloud-cost-api"
   pm2 startup
   pm2 save
   ```
7. Configure Nginx as a reverse proxy for SSL/TLS.

---

## 3. Frontend Deployment (Vercel)

Vercel is the recommended host for the React/Vite frontend.

1. Create a [Vercel](https://vercel.com) account and click **Add New Project**.
2. Import the GitHub repository.
3. **Framework Preset**: Vercel should auto-detect `Vite`.
4. **Root Directory**: Select `frontend`.
5. **Build Command**: `npm run build`
6. **Output Directory**: `dist`
7. **Environment Variables**:
   - `VITE_API_URL`: The URL of your deployed Render or EC2 backend (e.g., `https://api.yourdomain.com/api/v1`).
8. Click **Deploy**.

---

## 4. Custom Domain & SSL/TLS

### Frontend (Vercel)
1. Go to your project settings in Vercel.
2. Navigate to **Domains**.
3. Add your custom domain (e.g., `dashboard.yourdomain.com`).
4. Vercel provides automatic SSL certificates via Let's Encrypt. Update your DNS registrar with the provided CNAME/A records.

### Backend (Render)
1. Go to your Web Service settings in Render.
2. Scroll to **Custom Domains**.
3. Add your domain (e.g., `api.yourdomain.com`).
4. Render automatically provisions SSL. Configure DNS records as prompted.

---

## 5. Monitoring and Logging

- **Frontend**: Vercel Analytics can be enabled from the Vercel dashboard to track web vitals and visitor metrics.
- **Backend**: 
  - Render provides basic live logs in the dashboard.
  - For advanced logging, integrate an APM tool like Datadog, New Relic, or AWS CloudWatch logs within the Express application.
- **Alerts**: Budget alerts are handled natively by AWS (CloudWatch/SNS/Lambda). Monitor the Lambda executions in the AWS Management Console under CloudWatch Logs (`/aws/lambda/budget-alert-processor-production`).
