# Local Development Installation Guide

This guide provides step-by-step instructions to set up the Cloud Cost Optimization Dashboard on your local machine for development and testing.

## Prerequisites

Before you begin, ensure you have the following installed on your system:
- **Node.js**: Version 18.x or higher
- **npm**: Version 8.x or higher (usually comes with Node.js)
- **Git**: For version control and cloning the repository
- **AWS Account** (Optional): Only required if you want to pull live data. The application supports a `USE_MOCK_DATA` mode for local UI development.

## 1. Clone the Repository

First, clone the project to your local machine:

```bash
git clone https://github.com/vedanshg7572/Cloud-Cost-Optimization-Dashboard.git
cd Cloud-Cost-Optimization-Dashboard
```

## 2. Backend Setup

The backend is built with Node.js and Express.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   Create a `.env` file in the `backend` directory (you can copy `.env.example` if it exists):
   ```bash
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRY=1d
   
   # Set to 'true' to use mock data, 'false' to connect to AWS
   USE_MOCK_DATA=true 
   
   # Required only if USE_MOCK_DATA=false
   AWS_REGION=us-east-1
   AWS_ACCESS_KEY_ID=your_access_key
   AWS_SECRET_ACCESS_KEY=your_secret_key
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```
   *The server should now be running on `http://localhost:5000`.*

## 3. Frontend Setup

The frontend is built with React and Vite.

1. Open a new terminal window and navigate to the frontend directory from the project root:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   Create a `.env` file in the `frontend` directory:
   ```bash
   VITE_API_URL=http://localhost:5000/api/v1
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   *The Vite server will start, typically on `http://localhost:5173`.*

## 4. Verify the Installation

1. Open your web browser and navigate to `http://localhost:5173`.
2. You should see the login screen.
3. If using mock data, you can log in with the default mock credentials (e.g., `admin@example.com` / `password123` - refer to the mock data service implementation for exact credentials).
4. Verify that the dashboard loads charts and metrics properly.

## 5. Troubleshooting

*   **Port Conflicts**: If port 5000 or 5173 is in use, change the `PORT` in the backend `.env` or run vite with `--port` flag, and update `VITE_API_URL` accordingly.
*   **CORS Errors**: Ensure the backend allows requests from the frontend URL (configured in `backend/src/app.js` or `server.js`).
*   **AWS API Rate Limiting**: If `USE_MOCK_DATA=false`, frequent reloading might trigger AWS Cost Explorer rate limits. Switch to mock data if actively styling UI components.
*   **Missing Dependencies**: If you encounter module not found errors, try deleting `node_modules` and `package-lock.json` in the respective directory and run `npm install` again.
