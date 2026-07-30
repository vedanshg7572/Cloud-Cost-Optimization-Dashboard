# Testing Guide

Quality assurance is a critical part of the Cloud Cost Optimization Dashboard. This document outlines the testing strategy, tools, and scenarios.

## 1. Testing Strategy

The project follows a multi-tiered testing approach:
1.  **Unit Tests**: Testing isolated utility functions, data formatting logic, and pure services.
2.  **Integration Tests**: Testing API endpoints and database/mock-data integrations.
3.  **End-to-End (E2E) Tests**: Testing the frontend UI flows simulating real user interactions.

## 2. Tools Used

*   **Backend**: Jest, Supertest (for API mocking).
*   **Frontend**: Vitest, React Testing Library.
*   **E2E (Future Scope)**: Cypress or Playwright.

## 3. Running Tests

### Backend Tests
Navigate to the `backend` directory and run:
```bash
# Run all tests
npm test

# Run with coverage report
npm run test:coverage

# Run tests in watch mode (for active development)
npm run test:watch
```

### Frontend Tests
Navigate to the `frontend` directory and run:
```bash
# Run all tests via Vitest
npm test

# Run UI tests with coverage
npm run test:coverage
```

## 4. Test Scenarios and Coverage Targets

Our goal is to maintain >80% test coverage across the codebase.

### 4.1 Authentication Scenarios
*   [x] Login with valid credentials returns 200 and a JWT.
*   [x] Login with invalid credentials returns 401 Unauthorized.
*   [x] Accessing protected routes without a JWT returns 401.
*   [x] Accessing protected routes with an expired JWT returns 403.

### 4.2 Cost Explorer Data Scenarios
*   [x] `GET /costs/summary` correctly aggregates daily metrics into a monthly total.
*   [x] Cost trend calculation correctly identifies positive (cost increase) and negative (cost decrease) percentage changes.
*   [x] Mock data service injects fallback data successfully when `USE_MOCK_DATA=true`.

### 4.3 Optimization Engine Scenarios
*   [x] EC2 optimization function accurately flags instances with < 1% CPU utilization as "Unused".
*   [x] EIP optimization function accurately flags IPs with `AssociationId == null`.
*   [x] Savings calculation logic correctly sums the total potential savings across all recommendation types.

### 4.4 Frontend Component Scenarios
*   [x] `Dashboard` component renders loading states while waiting for API response.
*   [x] `CostChart` renders the correct SVG elements provided by Recharts.
*   [x] Alert notifications disappear automatically after 5 seconds.

## 5. Mocking External Services (AWS)

We strictly avoid calling actual AWS APIs during unit/integration tests to prevent unintended charges and ensure test stability.
We use `jest.mock('aws-sdk')` to intercept SDK calls and return stubbed responses.

```javascript
// Example Mock
jest.mock('aws-sdk', () => {
  return {
    CostExplorer: jest.fn(() => ({
      getCostAndUsage: jest.fn().mockReturnValue({
        promise: jest.fn().mockResolvedValue(mockCostData)
      })
    }))
  };
});
```
