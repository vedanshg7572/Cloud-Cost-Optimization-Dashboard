# API Documentation

The Cloud Cost Optimization Dashboard exposes a comprehensive RESTful API for integrating frontend applications or third-party tools.

## Base URL
All API requests should be prefixed with the following base URL:
```text
http://<host>:<port>/api/v1
```

## Authentication

The API uses **JWT (JSON Web Token)** for authentication.
Except for the login and registration endpoints, all endpoints require a Bearer token in the `Authorization` header.

```http
Authorization: Bearer <your_jwt_token>
```

---

## 1. Authentication Endpoints

### 1.1 Login
Authenticate a user and return a JWT.
- **URL**: `/auth/login`
- **Method**: `POST`
- **Body**:
  ```json
  {
    "email": "admin@example.com",
    "password": "password123"
  }
  ```
- **Success Response** (`200 OK`):
  ```json
  {
    "success": true,
    "token": "eyJhbGciOiJIUzI1NiIsInR5...",
    "user": {
      "id": "u-12345",
      "email": "admin@example.com",
      "role": "admin"
    }
  }
  ```

### 1.2 Get Current User (Me)
Retrieve the authenticated user's profile.
- **URL**: `/auth/me`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <token>`
- **Success Response** (`200 OK`): Return user object.

---

## 2. Cost Explorer Endpoints

### 2.1 Cost Summary
Get aggregated cost summary for the current month and forecasted spend.
- **URL**: `/costs/summary`
- **Method**: `GET`
- **Success Response** (`200 OK`):
  ```json
  {
    "success": true,
    "data": {
      "currentMonthSpend": 1250.45,
      "forecastedSpend": 1800.00,
      "currency": "USD",
      "trendPercentage": -5.2
    }
  }
  ```

### 2.2 Costs By Service
Get breakdown of costs grouped by AWS Service.
- **URL**: `/costs/by-service`
- **Method**: `GET`
- **Success Response** (`200 OK`):
  ```json
  {
    "success": true,
    "data": [
      { "service": "Amazon EC2", "amount": 800.00 },
      { "service": "Amazon RDS", "amount": 300.00 },
      { "service": "Amazon S3", "amount": 150.45 }
    ]
  }
  ```

### 2.3 Costs By Region
Get breakdown of costs grouped by AWS Region.
- **URL**: `/costs/by-region`
- **Method**: `GET`
- **Success Response** (`200 OK`):
  ```json
  {
    "success": true,
    "data": [
      { "region": "us-east-1", "amount": 1000.00 },
      { "region": "eu-west-1", "amount": 250.45 }
    ]
  }
  ```

---

## 3. Budget & Alerts Endpoints

### 3.1 Get Budget Configurations
- **URL**: `/budgets`
- **Method**: `GET`
- **Success Response** (`200 OK`):
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "b-1",
        "amount": 2000.00,
        "currency": "USD",
        "thresholds": [50, 75, 90, 100],
        "email": "alerts@example.com"
      }
    ]
  }
  ```

### 3.2 Update Budget
- **URL**: `/budgets/:id`
- **Method**: `PUT`
- **Body**:
  ```json
  {
    "amount": 2500.00,
    "email": "new-alerts@example.com"
  }
  ```

---

## 4. Optimization Endpoints

### 4.1 Get Optimization Recommendations
Fetches all detected waste and right-sizing recommendations.
- **URL**: `/optimizations/recommendations`
- **Method**: `GET`
- **Success Response** (`200 OK`):
  ```json
  {
    "success": true,
    "summary": {
      "totalPotentialSavings": 450.00,
      "currency": "USD"
    },
    "recommendations": [
      {
        "type": "Unused EC2",
        "resourceId": "i-0abcd123456789",
        "region": "us-east-1",
        "potentialSavings": 120.00,
        "description": "Instance has had < 1% CPU utilization for 7 days."
      },
      {
        "type": "Idle EIP",
        "resourceId": "eipalloc-0123456",
        "region": "us-east-1",
        "potentialSavings": 3.60,
        "description": "Elastic IP is unattached."
      }
    ]
  }
  ```

---

## 5. Reports Endpoints

### 5.1 Export Report (CSV / PDF)
- **URL**: `/reports/export`
- **Method**: `GET`
- **Query Parameters**:
  - `format` (required): `csv` or `pdf`
  - `timeframe` (optional): `daily`, `weekly`, or `monthly`
- **Success Response** (`200 OK`): Binary stream (application/pdf or text/csv).

---

## 6. Error Handling

Standardized error responses are returned for failed requests.

```json
{
  "success": false,
  "error": {
    "code": 401,
    "message": "Unauthorized. Invalid or missing token."
  }
}
```
