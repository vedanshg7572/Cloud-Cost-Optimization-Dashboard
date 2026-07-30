# Environment Variables

This document outlines all environment variables used in the Cloud Cost Optimization Dashboard for both the backend API and the frontend client.

## Backend Environment Variables

Create a `.env` file in the `backend/` directory.

| Variable Name | Description | Default Value | Required |
| :--- | :--- | :--- | :--- |
| `PORT` | The port number on which the Express server will run. | `5000` | Optional |
| `NODE_ENV` | Application environment (`development`, `test`, `production`). | `development` | Optional |
| `JWT_SECRET` | Secret key used for signing JWT tokens. **Must be highly secure in production.** | `super_secret_key` | **Yes** |
| `JWT_EXPIRY` | Time-to-live for the JWT token (e.g., `1h`, `7d`). | `1d` | Optional |
| `USE_MOCK_DATA` | If `true`, bypasses real AWS API calls and serves static mock data. Great for UI dev. | `false` | Optional |
| `AWS_ACCESS_KEY_ID` | IAM User Access Key ID with permissions defined in `aws-setup-guide.md`. | `undefined` | Yes* |
| `AWS_SECRET_ACCESS_KEY` | IAM User Secret Access Key. | `undefined` | Yes* |
| `AWS_REGION` | Default AWS region for API requests (e.g., `us-east-1`). | `us-east-1` | Yes* |
| `SNS_TOPIC_ARN` | The ARN of the SNS topic for triggering budget alerts manually via API. | `undefined` | Optional |
| `ADMIN_EMAIL` | Email for the default seeded admin account. | `admin@example.com` | Optional |
| `ADMIN_PASSWORD` | Password for the default seeded admin account. | `password123` | Optional |

*\* AWS variables are only required if `USE_MOCK_DATA` is set to `false`.*

## Frontend Environment Variables

Create a `.env` file in the `frontend/` directory. Note that Vite requires environment variables exposed to the client to be prefixed with `VITE_`.

| Variable Name | Description | Default Value | Required |
| :--- | :--- | :--- | :--- |
| `VITE_API_URL` | The base URL of the backend REST API. | `http://localhost:5000/api/v1` | **Yes** |

## Notes on Production Security

- **Never** commit `.env` files to Git. They are ignored in this repository by `.gitignore`.
- When deploying to platforms like Vercel or Render, add these variables directly in the platform's dashboard UI.
- Use strong, randomly generated strings (e.g., output of `openssl rand -hex 32`) for `JWT_SECRET` in production.
