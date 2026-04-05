# Finance Data Processing and Access Control Backend

A professional Node.js backend system for managing financial records with role-based access control (RBAC). Built with Express.js, Sequelize ORM, and SQLite database.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [API Documentation](#api-documentation)
- [Access Control Rules](#access-control-rules)
- [Database Schema](#database-schema)
- [Demo Credentials](#demo-credentials)
- [Assumptions](#assumptions)

## ✨ Features

### Core Functionality
- **User Management**: Create, read, update, and delete users with role assignment
- **Financial Records**: Complete CRUD operations for income/expense transactions
- **Role-Based Access Control (RBAC)**: Three-tier access system (Admin, Analyst, Viewer)
- **Dashboard Analytics**: Real-time financial summaries and insights
- **Advanced Filtering**: Filter transactions by type, category, and date range
- **Pagination**: Efficient data retrieval with pagination support
- **Search**: Category-based search functionality
- **Validation**: Comprehensive input validation using Joi
- **Authentication**: JWT-based secure authentication

### Analytics Features
- Total Income & Expenses calculation
- Net Balance tracking
- Category-wise breakdown
- Monthly trends analysis
- Recent activity monitoring

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: SQLite with Sequelize ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Joi
- **Password Hashing**: bcryptjs
- **CORS**: cors middleware

## 📁 Project Structure

```
/Anubhav_Tiwari_Finance_Backend_Assignment/
├── server.js                    # Main application entry point
├── package.json                 # Dependencies and scripts
├── .env                         # Environment variables
├── database.sqlite              # SQLite database file
├── config/
│   ├── database.js             # Sequelize configuration
│   └── seedData.js             # Demo data seeding
├── models/
│   ├── index.js                # Model associations
│   ├── User.js                 # User model
│   └── Transaction.js          # Transaction model
├── controllers/
│   ├── authController.js       # Authentication logic
│   ├── userController.js       # User management logic
│   ├── transactionController.js # Transaction CRUD logic
│   └── analyticsController.js  # Dashboard analytics logic
├── routes/
│   ├── authRoutes.js           # Authentication endpoints
│   ├── userRoutes.js           # User management endpoints
│   ├── transactionRoutes.js    # Transaction endpoints
│   └── dashboardRoutes.js      # Analytics endpoints
├── middleware/
│   ├── auth.js                 # JWT verification
│   ├── checkRole.js            # RBAC implementation
│   └── validator.js            # Request validation
└── services/
    └── analyticsService.js     # Heavy business logic for analytics
```

## 🚀 Installation

### Prerequisites
 Node.js (v14 or higher)

### Setup Steps
1. **Navigate to project directory**
cd Anubhav_Tiwari_Finance_Backend_Assignment
 
2. **Install dependencies**
npm install

3. **Start the server**
npm start
  or
node server.js

4. **Server will start on**: `http://localhost:8001`

### Automatic Setup

The application automatically:
- Creates the SQLite database
- Syncs all models (creates tables)
- Seeds demo data with 3 users and sample transactions
- Displays demo credentials in the console

## 📚 API Documentation

### Base URL
```
http://localhost:8001/api
```

### Authentication Endpoints

#### 1. Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "viewer"  // optional: admin, analyst, viewer
}

Response: 201 Created
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": { ... },
    "token": "jwt_token_here"
  }
}
```

#### 2. Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@finance.com",
  "password": "admin123"
}

Response: 200 OK
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { ... },
    "token": "jwt_token_here"
  }
}
```

#### 3. Get Profile
```http
GET /api/auth/profile
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "data": { user_details }
}
```

### User Management Endpoints (Admin Only)

#### 4. Get All Users
```http
GET /api/users
Authorization: Bearer {admin_token}

Response: 200 OK
{
  "success": true,
  "data": [ ... ],
  "count": 3
}
```

#### 5. Create User
```http
POST /api/users
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "name": "New User",
  "email": "user@example.com",
  "password": "password123",
  "role": "analyst",
  "status": "active"
}
```

#### 6. Update User
```http
PUT /api/users/:id
Authorization: Bearer {admin_token}
```

#### 7. Delete User
```http
DELETE /api/users/:id
Authorization: Bearer {admin_token}
```

### Transaction Endpoints

#### 8. Get All Transactions
```http
GET /api/transactions?page=1&limit=10&type=income&category=Salary&startDate=2026-01-01&endDate=2026-12-31
Authorization: Bearer {token}

Query Parameters:
- page: Page number (default: 1)
- limit: Items per page (default: 10)
- type: income or expense
- category: Filter by category
- startDate: Start date (YYYY-MM-DD)
- endDate: End date (YYYY-MM-DD)
- sortBy: Field to sort by (default: date)
- order: ASC or DESC (default: DESC)

Response: 200 OK
{
  "success": true,
  "data": [ ... ],
  "pagination": {
    "total": 50,
    "page": 1,
    "limit": 10,
    "totalPages": 5
  }
}
```

#### 9. Get Transaction by ID
```http
GET /api/transactions/:id
Authorization: Bearer {token}
```

#### 10. Create Transaction
```http
POST /api/transactions
Authorization: Bearer {token}
Content-Type: application/json

{
  "amount": 1500.50,
  "type": "income",
  "category": "Salary",
  "date": "2026-04-04",
  "description": "Monthly salary payment"
}

Validation Rules:
- amount: Must be positive number
- type: Must be "income" or "expense"
- category: 2-50 characters
- date: Valid date, cannot be in future
- description: Optional, max 500 characters
```

#### 11. Update Transaction (Admin Only)
```http
PUT /api/transactions/:id
Authorization: Bearer {admin_token}
```

#### 12. Delete Transaction (Admin Only)
```http
DELETE /api/transactions/:id
Authorization: Bearer {admin_token}
```

#### 13. Get Categories
```http
GET /api/transactions/categories
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "data": ["Salary", "Rent", "Groceries", ...]
}
```

### Dashboard Analytics Endpoints

#### 14. Get Dashboard Summary
```http
GET /api/dashboard/summary?period=month
Authorization: Bearer {token}

Query Parameters:
- period: today, week, month, year, all (default: all)
- startDate: Custom start date
- endDate: Custom end date

Response: 200 OK
{
  "success": true,
  "data": {
    "summary": {
      "totalIncome": "11800.00",
      "totalExpenses": "3530.00",
      "netBalance": "8270.00",
      "transactionCounts": {
        "income": 4,
        "expense": 8
      }
    },
    "categoryBreakdown": [ ... ],
    "period": "month"
  }
}
```

#### 15. Get Monthly Trends
```http
GET /api/dashboard/trends?year=2026
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "data": [
    {
      "month": "2026-01",
      "income": "11800.00",
      "expense": "3530.00",
      "netBalance": "8270.00",
      "transactionCount": 12
    },
    ...
  ]
}
```

#### 16. Get Category Breakdown
```http
GET /api/dashboard/categories?type=expense
Authorization: Bearer {token}
```

#### 17. Get Recent Activity
```http
GET /api/dashboard/recent?limit=10
Authorization: Bearer {token}
```

### Health Check
```http
GET /api/health

Response: 200 OK
{
  "status": "ok",
  "message": "Finance Backend API is running"
}
```

## 🔐 Access Control Rules

### Role Hierarchy

| Role    | GET (View) | POST (Create) | PUT (Update) | DELETE |
|---------|------------|---------------|--------------|--------|
| Viewer  | ✅         | ❌            | ❌           | ❌     |
| Analyst | ✅         | ✅            | ❌           | ❌     |
| Admin   | ✅         | ✅            | ✅           | ✅     |

### RBAC Implementation

The `checkRole` middleware enforces these rules:

1. **Viewer**: Read-only access to all data
   - Can view transactions, dashboard, analytics
   - Cannot create, update, or delete anything

2. **Analyst**: Can view and create
   - All Viewer permissions
   - Can create new transactions
   - Cannot modify or delete existing records

3. **Admin**: Full access
   - All Analyst permissions
   - Can update and delete transactions
   - Can manage users (CRUD operations)
   - Full system control

### Middleware Stack

1. **auth.js**: Verifies JWT token and attaches user to request
2. **checkRole.js**: Checks user role and HTTP method to enforce RBAC
3. **validator.js**: Validates request body using Joi schemas

## 💾 Database Schema

### User Model
```javascript
{
  id: INTEGER (Primary Key, Auto Increment),
  name: STRING (2-100 chars, required),
  email: STRING (unique, valid email, required),
  password: STRING (hashed with bcrypt, required),
  role: ENUM('admin', 'analyst', 'viewer') (default: 'viewer'),
  status: ENUM('active', 'inactive') (default: 'active'),
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

### Transaction Model
```javascript
{
  id: INTEGER (Primary Key, Auto Increment),
  userId: INTEGER (Foreign Key -> User.id),
  amount: DECIMAL(10, 2) (positive, required),
  type: ENUM('income', 'expense') (required),
  category: STRING (2-50 chars, required),
  date: DATE (cannot be future, required),
  description: TEXT (optional, max 500 chars),
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

### Relationships
- **One-to-Many**: User → Transactions
- **Cascade Delete**: Deleting a user deletes all their transactions

## 🔑 Demo Credentials

The system automatically creates three demo users:

| Role    | Email                  | Password    |
|---------|------------------------|-------------|
| Admin   | admin@finance.com      | admin123    |
| Analyst | analyst@finance.com    | analyst123  |
| Viewer  | viewer@finance.com     | viewer123   |

### Sample Transactions

The seed data includes 12 sample transactions:
- 4 Income transactions (Salary, Freelance, Investment)
- 8 Expense transactions (Rent, Groceries, Utilities, Entertainment, Transportation, Healthcare)

## 📝 Assumptions

### Design Decisions

1. **Database Choice**: SQLite was chosen for portability and ease of setup. For production, PostgreSQL or MySQL would be recommended.

2. **Authentication**: JWT-based authentication with 7-day token expiry. No refresh token implementation to keep it simple.

3. **Password Security**: Using bcryptjs with salt rounds of 10. Passwords are hashed before storage.

4. **Soft Delete**: Not implemented. Actual deletion is performed (can be added if needed).

5. **User Management**: Only Admin can manage users. Users cannot self-register as Admin (must be created by existing Admin).

6. **Transaction Ownership**: All users can view all transactions. In production, you might want to restrict users to their own transactions.

7. **Date Handling**: All dates are stored in YYYY-MM-DD format. Timezone handling is simplified.

8. **Error Handling**: Centralized error handling middleware. All errors return consistent JSON format.

9. **Validation**: Server-side validation using Joi. Client-side validation is recommended as additional layer.

10. **CORS**: Enabled for all origins in development. Should be restricted in production.

### Business Logic Assumptions

1. **Categories**: Free-text categories. Could be enhanced with predefined category list.

2. **Currency**: No currency field. Assumes single currency (USD). Multi-currency support could be added.

3. **Analytics Period**: Default is 'all time'. Users can filter by predefined periods or custom date ranges.

4. **Pagination**: Default 10 items per page. Configurable via query parameters.

5. **Decimal Precision**: Amounts stored with 2 decimal places for cents/paise precision.

### Security Assumptions

1. **Rate Limiting**: Not implemented. Should be added for production.

2. **Input Sanitization**: Basic validation with Joi. Additional sanitization recommended.

3. **SQL Injection**: Protected by Sequelize ORM parameterized queries.

4. **XSS Protection**: Basic protection via Express. Helmet.js recommended for production.

## 🧪 Testing

### Quick Test with cURL

```bash
# 1. Health Check
curl http://localhost:8001/api/health

# 2. Login as Admin
curl -X POST http://localhost:8001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@finance.com","password":"admin123"}'

# 3. Get Dashboard Summary (use token from login)
curl -X GET http://localhost:8001/api/dashboard/summary \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# 4. Create Transaction
curl -X POST http://localhost:8001/api/transactions \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 500,
    "type": "expense",
    "category": "Food",
    "date": "2026-04-04",
    "description": "Grocery shopping"
  }'
```

## 🚀 Production Considerations

For production deployment, consider:

1. **Database**: Migrate to PostgreSQL/MySQL
2. **Environment Variables**: Use proper secrets management
3. **Rate Limiting**: Implement rate limiting (express-rate-limit)
4. **Logging**: Add proper logging (Winston, Morgan)
5. **Monitoring**: Add APM and error tracking (Sentry, New Relic)
6. **Security Headers**: Use Helmet.js
7. **HTTPS**: Enforce HTTPS only
8. **CORS**: Restrict to specific origins
9. **Testing**: Add unit and integration tests (Jest, Supertest)
10. **Documentation**: Consider Swagger/OpenAPI documentation

## 📄 License

This project is created for evaluation purposes.

## 🤝 Support

For questions or issues, please refer to the documentation or contact the development team.

---

**Built with ❤️ using Node.js, Express, and Sequelize**