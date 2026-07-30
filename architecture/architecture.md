# Architecture Diagrams

This document contains architectural diagrams for the Cloud Cost Optimization Dashboard project.

## 1. System Architecture

```mermaid
graph TD
    Client[Client / Web Browser] -->|HTTPS| CDN[Vercel Edge CDN]
    CDN -->|Static Assets + React App| Frontend[React Frontend]
    
    Frontend -->|REST API Requests| API[Express.js Backend - Render.com]
    
    subgraph Backend Infrastructure
        API --> Auth[Authentication Middleware]
        API --> Controllers[Route Controllers]
        Controllers --> Services[AWS Integration Services]
        Controllers --> Cache[Redis Cache]
        Controllers --> DB[(PostgreSQL Database)]
    end
    
    subgraph AWS Cloud Integration
        Services -->|aws-sdk| CE[AWS Cost Explorer]
        Services -->|aws-sdk| CB[AWS Budgets]
        Services -->|aws-sdk| CW[Amazon CloudWatch]
        
        subgraph Optimization Scanners
            Services -->|aws-sdk| EC2[Amazon EC2]
            Services -->|aws-sdk| S3[Amazon S3]
            Services -->|aws-sdk| RDS[Amazon RDS]
            Services -->|aws-sdk| ELB[Amazon ELB]
        end
    end
```

## 2. Data Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API as Backend API
    participant Cache as Redis
    participant AWS
    
    User->>Frontend: Request Cost Summary
    Frontend->>API: GET /api/v1/costs/summary
    API->>Cache: Check cached summary
    
    alt Cache Hit
        Cache-->>API: Return cached data
    else Cache Miss
        API->>AWS: GetCostAndUsage (Cost Explorer)
        AWS-->>API: Return Raw Cost Data
        API->>API: Aggregate & Format Data
        API->>Cache: Set formatted data (TTL: 1h)
    end
    
    API-->>Frontend: 200 OK (Formatted Cost JSON)
    Frontend-->>User: Render Dashboard Charts
```

## 3. Authentication Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API as Backend API
    participant DB as Database
    
    User->>Frontend: Enter credentials (email/password)
    Frontend->>API: POST /api/v1/auth/login
    API->>DB: Query User by Email
    DB-->>API: Return User Record & Hashed Password
    API->>API: Verify bcrypt(password)
    
    alt Invalid Credentials
        API-->>Frontend: 401 Unauthorized
        Frontend-->>User: Show Error Message
    else Valid Credentials
        API->>API: Generate Access JWT (15m) & Refresh JWT (7d)
        API-->>Frontend: 200 OK + JWT Tokens
        Frontend->>Frontend: Store in Secure/HttpOnly Cookies
        Frontend-->>User: Redirect to Dashboard
    end
    
    Note over Frontend,API: Subsequent Requests
    Frontend->>API: GET /api/v1/secure-route (w/ Access Token)
    API->>API: Validate Token
    API-->>Frontend: Return Protected Data
```

## 4. Budget Alert Flow

```mermaid
graph TD
    Billing[AWS Billing & Cost Management] -->|Emits Spend Data| Budgets[AWS Budgets]
    Budgets -->|Crosses 50%, 75%, 90%, 100%| CloudWatch[CloudWatch Events / Alarms]
    CloudWatch -->|Triggers| Lambda[AWS Lambda: budgetAlert.js]
    
    Lambda -->|Parses & Formats Message| SNS[Amazon SNS Topic]
    
    SNS -->|Publishes to Subscribers| Email[Email Notification]
    SNS -->|Publishes to Subscribers| Webhook[Dashboard Webhook]
    
    Webhook --> API[Backend API]
    API --> DB[(Database: Alerts Log)]
    API --> Socket[WebSocket / SSE]
    Socket --> UI[Dashboard UI Notification]
```

## 5. CI/CD Pipeline

```mermaid
graph LR
    Dev[Developer] -->|Push Code| Github[GitHub Repository]
    Github -->|Triggers| Actions[GitHub Actions]
    
    subgraph CI Pipeline
        Actions --> Lint[ESLint / Prettier]
        Actions --> Test[Unit & Integration Tests]
        Actions --> Build[Build Frontend & Backend]
    end
    
    Build -->|On Success & Main Branch| Deploy[CD Pipeline]
    
    subgraph CD Pipeline
        Deploy --> Vercel[Deploy Frontend to Vercel]
        Deploy --> Render[Deploy Backend to Render]
    end
    
    Vercel --> Prod[Production Environment]
    Render --> Prod
```

## 6. Database Schema / State Flow

```mermaid
erDiagram
    USER {
        uuid id PK
        string email
        string password_hash
        string role
        datetime created_at
    }
    
    BUDGET_CONFIG {
        uuid id PK
        uuid user_id FK
        decimal limit_amount
        string currency
        int alert_thresholds
        datetime updated_at
    }
    
    ALERT_HISTORY {
        uuid id PK
        uuid user_id FK
        string alert_type
        string message
        boolean read_status
        datetime triggered_at
    }
    
    OPTIMIZATION_REPORT {
        uuid id PK
        uuid user_id FK
        json report_data
        decimal potential_savings
        datetime generated_at
    }

    USER ||--o{ BUDGET_CONFIG : configures
    USER ||--o{ ALERT_HISTORY : receives
    USER ||--o{ OPTIMIZATION_REPORT : generates
```
