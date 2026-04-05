# Test Credentials for Finance Backend

## Demo User Accounts (Seeded for April 2026)

### Admin Account
- **Email**: admin@finance.com
- **Password**: admin123
- **Role**: admin
- **Permissions**: Full system access (All CRUD operations + User Management)

### Analyst Account
- **Email**: analyst@finance.com
- **Password**: analyst123
- **Role**: analyst
- **Permissions**: Create/View transactions and access Dashboard. Can update/delete their own records.

### Viewer Account
- **Email**: viewer@finance.com
- **Password**: viewer123
- **Role**: viewer
- **Permissions**: Read-only access to dashboard and transactions.

## JWT Configuration
- **Secret Key**: finance_secret_key_2026_secure_random_string
- **Token Expiry**: 7 days

## Testing Notes
1. **RBAC Testing**: Use different tokens to verify Access Control.
2. **Admin**: Can manage all records and users.
3. **Analyst**: Can add data and manage their own entries.
4. **Viewer**: Strictly restricted to 'GET' requests only.