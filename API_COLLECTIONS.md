# SmartSpend API Collections

This document contains API endpoint documentation for the SmartSpend backend. You can import these into Postman, Insomnia, or any other API testing tool.

## Base URL
```
http://localhost:8000
```

## Authentication

All endpoints (except registration and login) require JWT authentication. Include the access token in the Authorization header:

```
Authorization: Bearer <access_token>
```

---

## 🔐 Authentication Endpoints

### 1. Register User

**Endpoint:** `POST /api/users/register/`

**Description:** Register a new user account

**Request Body:**
```json
{
  "email": "user@example.com",
  "full_name": "John Doe",
  "password": "securepassword123",
  "monthly_income": "50000.00",
  "savings_goal": "100000.00"
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "email": "user@example.com",
  "full_name": "John Doe",
  "monthly_income": "50000.00",
  "savings_goal": "100000.00"
}
```

**Test Credentials:**
```json
{
  "email": "test@gmail.com",
  "password": "test1234"
}
```

---

### 2. Login

**Endpoint:** `POST /api/users/login/`

**Description:** Authenticate user and receive JWT tokens

**Request Body:**
```json
{
  "email": "test@gmail.com",
  "password": "test1234"
}
```

**Response (200 OK):**
```json
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```

**Usage:**
- Store the `access` token for authenticated requests
- Use the `refresh` token to get a new access token when it expires

---

### 3. Refresh Token

**Endpoint:** `POST /api/users/token/refresh/`

**Description:** Get a new access token using refresh token

**Request Body:**
```json
{
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```

**Response (200 OK):**
```json
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```

---

## 💰 Expense Endpoints

### 4. List Expenses

**Endpoint:** `GET /api/expenses/`

**Description:** Get all expenses for the authenticated user

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "amount": "1500.00",
    "category": {
      "id": 1,
      "name": "Food & Dining"
    },
    "description": "Lunch at restaurant",
    "payment_mode": "upi",
    "expense_date": "2024-01-15",
    "created_at": "2024-01-15T12:00:00Z"
  }
]
```

---

### 5. Create Expense

**Endpoint:** `POST /api/expenses/`

**Description:** Create a new expense

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "amount": "2500.00",
  "category": 1,
  "description": "Grocery shopping",
  "payment_mode": "card",
  "expense_date": "2024-01-15"
}
```

**Payment Modes:** `cash`, `upi`, `card`, `netbanking`

**Response (201 Created):**
```json
{
  "id": 2,
  "amount": "2500.00",
  "category": {
    "id": 1,
    "name": "Food & Dining"
  },
  "description": "Grocery shopping",
  "payment_mode": "card",
  "expense_date": "2024-01-15",
  "created_at": "2024-01-15T12:30:00Z"
}
```

---

### 6. Get Expense Details

**Endpoint:** `GET /api/expenses/{id}/`

**Description:** Get details of a specific expense

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "id": 1,
  "amount": "1500.00",
  "category": {
    "id": 1,
    "name": "Food & Dining"
  },
  "description": "Lunch at restaurant",
  "payment_mode": "upi",
  "expense_date": "2024-01-15",
  "created_at": "2024-01-15T12:00:00Z"
}
```

---

### 7. Update Expense

**Endpoint:** `PUT /api/expenses/{id}/`

**Description:** Update an existing expense

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "amount": "2000.00",
  "category": 1,
  "description": "Updated description",
  "payment_mode": "cash",
  "expense_date": "2024-01-15"
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "amount": "2000.00",
  "category": {
    "id": 1,
    "name": "Food & Dining"
  },
  "description": "Updated description",
  "payment_mode": "cash",
  "expense_date": "2024-01-15",
  "created_at": "2024-01-15T12:00:00Z"
}
```

---

### 8. Delete Expense

**Endpoint:** `DELETE /api/expenses/{id}/`

**Description:** Delete an expense

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (204 No Content)**

---

## 💵 Budget Endpoints

### 9. List Budgets

**Endpoint:** `GET /api/budgets/`

**Description:** Get all budgets for the authenticated user

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "category": {
      "id": 1,
      "name": "Food & Dining"
    },
    "monthly_limit": "10000.00",
    "month": 1,
    "year": 2024
  }
]
```

---

### 10. Create Budget

**Endpoint:** `POST /api/budgets/`

**Description:** Create a new budget

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "category": 1,
  "monthly_limit": "15000.00",
  "month": 1,
  "year": 2024
}
```

**Response (201 Created):**
```json
{
  "id": 2,
  "category": {
    "id": 1,
    "name": "Food & Dining"
  },
  "monthly_limit": "15000.00",
  "month": 1,
  "year": 2024
}
```

---

### 11. Get Budget Details

**Endpoint:** `GET /api/budgets/{id}/`

**Description:** Get details of a specific budget

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "id": 1,
  "category": {
    "id": 1,
    "name": "Food & Dining"
  },
  "monthly_limit": "10000.00",
  "month": 1,
  "year": 2024
}
```

---

### 12. Update Budget

**Endpoint:** `PUT /api/budgets/{id}/`

**Description:** Update an existing budget

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "category": 1,
  "monthly_limit": "20000.00",
  "month": 1,
  "year": 2024
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "category": {
    "id": 1,
    "name": "Food & Dining"
  },
  "monthly_limit": "20000.00",
  "month": 1,
  "year": 2024
}
```

---

### 13. Delete Budget

**Endpoint:** `DELETE /api/budgets/{id}/`

**Description:** Delete a budget

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (204 No Content)**

---

## 📊 Analytics Endpoints

### 14. Monthly Summary

**Endpoint:** `GET /api/analytics/monthly-summary/?month={month}&year={year}`

**Description:** Get monthly spending summary with category breakdown and budget status

**Headers:**
```
Authorization: Bearer <access_token>
```

**Query Parameters:**
- `month` (required): Month number (1-12)
- `year` (required): Year (e.g., 2024)

**Example:**
```
GET /api/analytics/monthly-summary/?month=1&year=2024
```

**Response (200 OK):**
```json
{
  "total_spent": "45000.00",
  "category_breakdown": [
    {
      "category__name": "Food & Dining",
      "total": "15000.00"
    },
    {
      "category__name": "Transportation",
      "total": "10000.00"
    }
  ],
  "budget_status": [
    {
      "category": "Food & Dining",
      "limit": "20000.00",
      "spent": "15000.00",
      "remaining": "5000.00"
    }
  ]
}
```

---

## 🤖 AI Engine Endpoints

### 15. Generate Spending Insight

**Endpoint:** `POST /api/ai/insights/`

**Description:** Generate AI-powered financial insights based on spending data

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "total_expense": "45000.00",
  "top_category": "Food & Dining"
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "insight_id": 1,
  "ai_insights": "Based on your spending patterns, I notice that Food & Dining is your top spending category at ₹45,000. Here are some suggestions:\n\n1. Consider meal planning to reduce dining out expenses\n2. Look for discounts and coupons when dining\n3. Set a monthly budget for this category..."
}
```

---

### 16. AI Financial Chat

**Endpoint:** `POST /api/ai/chat/`

**Description:** Chat with AI financial advisor

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "message": "How can I save more money?"
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "response": "Here are some effective ways to save more money:\n\n1. Track all your expenses to identify unnecessary spending\n2. Create a realistic budget and stick to it\n3. Automate your savings by setting up automatic transfers..."
}
```

---

### 17. Generate Monthly AI Report

**Endpoint:** `POST /api/ai/monthly-report/`

**Description:** Generate comprehensive AI-powered monthly financial report

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "month": 1,
  "year": 2024,
  "total_expense": "45000.00",
  "top_category": "Food & Dining"
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "created": true,
  "report_id": 1,
  "ai_summary": "Monthly Financial Report - January 2024\n\nTotal Expenses: ₹45,000\nTop Spending Category: Food & Dining\n\nAnalysis:\nYour spending this month shows a focus on Food & Dining. Here's a detailed breakdown:\n\n1. Spending Analysis: You spent ₹45,000 this month, with Food & Dining being your largest expense category.\n\n2. Areas for Improvement:\n   - Consider reducing dining out frequency\n   - Plan meals in advance\n   - Look for bulk purchase discounts\n\n3. Savings Recommendations:\n   - Set a monthly dining budget of ₹20,000\n   - Cook more meals at home\n   - Use cashback offers when available\n\n4. Next Steps:\n   - Review your budget allocations\n   - Track expenses daily\n   - Set savings goals for next month"
}
```

---

## 📋 Postman Collection

You can import the following JSON into Postman:

```json
{
  "info": {
    "name": "SmartSpend API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Authentication",
      "item": [
        {
          "name": "Register",
          "request": {
            "method": "POST",
            "header": [],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"test@gmail.com\",\n  \"full_name\": \"Test User\",\n  \"password\": \"test1234\",\n  \"monthly_income\": \"50000\",\n  \"savings_goal\": \"100000\"\n}"
            },
            "url": {
              "raw": "{{base_url}}/api/users/register/",
              "host": ["{{base_url}}"],
              "path": ["api", "users", "register", ""]
            }
          }
        },
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "header": [],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"test@gmail.com\",\n  \"password\": \"test1234\"\n}"
            },
            "url": {
              "raw": "{{base_url}}/api/users/login/",
              "host": ["{{base_url}}"],
              "path": ["api", "users", "login", ""]
            }
          },
          "event": [
            {
              "listen": "test",
              "script": {
                "exec": [
                  "if (pm.response.code === 200) {",
                  "    var jsonData = pm.response.json();",
                  "    pm.environment.set(\"access_token\", jsonData.access);",
                  "    pm.environment.set(\"refresh_token\", jsonData.refresh);",
                  "}"
                ]
              }
            }
          ]
        }
      ]
    },
    {
      "name": "Expenses",
      "item": [
        {
          "name": "List Expenses",
          "request": {
            "method": "GET",
            "header": [
              {
                "key": "Authorization",
                "value": "Bearer {{access_token}}",
                "type": "text"
              }
            ],
            "url": {
              "raw": "{{base_url}}/api/expenses/",
              "host": ["{{base_url}}"],
              "path": ["api", "expenses", ""]
            }
          }
        },
        {
          "name": "Create Expense",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Authorization",
                "value": "Bearer {{access_token}}",
                "type": "text"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"amount\": \"1500.00\",\n  \"category\": 1,\n  \"description\": \"Lunch\",\n  \"payment_mode\": \"upi\",\n  \"expense_date\": \"2024-01-15\"\n}"
            },
            "url": {
              "raw": "{{base_url}}/api/expenses/",
              "host": ["{{base_url}}"],
              "path": ["api", "expenses", ""]
            }
          }
        }
      ]
    },
    {
      "name": "AI",
      "item": [
        {
          "name": "Generate Insight",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Authorization",
                "value": "Bearer {{access_token}}",
                "type": "text"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"total_expense\": \"45000.00\",\n  \"top_category\": \"Food & Dining\"\n}"
            },
            "url": {
              "raw": "{{base_url}}/api/ai/insights/",
              "host": ["{{base_url}}"],
              "path": ["api", "ai", "insights", ""]
            }
          }
        },
        {
          "name": "AI Chat",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Authorization",
                "value": "Bearer {{access_token}}",
                "type": "text"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"message\": \"How can I save more money?\"\n}"
            },
            "url": {
              "raw": "{{base_url}}/api/ai/chat/",
              "host": ["{{base_url}}"],
              "path": ["api", "ai", "chat", ""]
            }
          }
        }
      ]
    }
  ],
  "variable": [
    {
      "key": "base_url",
      "value": "http://localhost:8000"
    }
  ]
}
```

---

## 🔧 Environment Variables for API Testing

Set these in your API client:

- `base_url`: `http://localhost:8000`
- `access_token`: (Auto-populated after login)
- `refresh_token`: (Auto-populated after login)

---

## 📝 Notes

1. **Token Expiration**: Access tokens expire after 30 minutes. Use the refresh token endpoint to get a new one.

2. **Error Responses**: All endpoints return standard HTTP status codes:
   - `200 OK`: Success
   - `201 Created`: Resource created
   - `400 Bad Request`: Invalid input
   - `401 Unauthorized`: Missing or invalid token
   - `404 Not Found`: Resource not found
   - `500 Internal Server Error`: Server error

3. **Date Format**: Use `YYYY-MM-DD` format for all date fields.

4. **Decimal Values**: All monetary values should be strings with 2 decimal places (e.g., `"1500.00"`).

---

## 🚀 Quick Start Testing

1. **Register a new user** or use test credentials
2. **Login** to get access token
3. **Create an expense** to have data
4. **Get monthly summary** to see analytics
5. **Generate AI insight** to test AI features

---

**Happy Testing! 🎉**

