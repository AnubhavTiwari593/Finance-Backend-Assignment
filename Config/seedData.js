const { User, Transaction } = require('../models');

/**
 * Seed demo data for testing
 * Creates demo users with different roles and sample transactions
 */
const seedData = async () => {
  try {
    // Check if data already exists
    const userCount = await User.count();
    
    if (userCount > 0) {
      console.log('Database already has data, skipping seed');
      return;
    }
    
    console.log('Seeding demo data...');
    
    // Create demo users
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@finance.com',
      password: 'admin123',
      role: 'admin',
      status: 'active'
    });
    
    const analyst = await User.create({
      name: 'Analyst User',
      email: 'analyst@finance.com',
      password: 'analyst123',
      role: 'analyst',
      status: 'active'
    });
    
    const viewer = await User.create({
      name: 'Viewer User',
      email: 'viewer@finance.com',
      password: 'viewer123',
      role: 'viewer',
      status: 'active'
    });
    
    console.log('✓ Demo users created');
    
    // Create sample transactions
    const transactions = [
      // Income transactions
      {
        userId: admin.id,
        amount: 5000.00,
        type: 'income',
        category: 'Salary',
        date: '2026-04-04',
        description: 'Monthly salary'
      },
      {
        userId: admin.id,
        amount: 1500.00,
        type: 'income',
        category: 'Freelance',
        date: '2026-04-04',
        description: 'Website development project'
      },
      {
        userId: analyst.id,
        amount: 4500.00,
        type: 'income',
        category: 'Salary',
        date: '2026-04-04',
        description: 'Monthly salary'
      },
      {
        userId: analyst.id,
        amount: 800.00,
        type: 'income',
        category: 'Investment',
        date: '2026-04-04',
        description: 'Stock dividends'
      },
      // Expense transactions
      {
        userId: admin.id,
        amount: 1200.00,
        type: 'expense',
        category: 'Rent',
        date: '2026-04-04',
        description: 'Monthly rent payment'
      },
      {
        userId: admin.id,
        amount: 450.00,
        type: 'expense',
        category: 'Groceries',
        date: '2026-04-04',
        description: 'Monthly groceries'
      },
      {
        userId: admin.id,
        amount: 80.00,
        type: 'expense',
        category: 'Utilities',
        date: '2026-04-04',
        description: 'Electricity bill'
      },
      {
        userId: analyst.id,
        amount: 1000.00,
        type: 'expense',
        category: 'Rent',
        date: '2026-04-04',
        description: 'Monthly rent payment'
      },
      {
        userId: analyst.id,
        amount: 350.00,
        type: 'expense',
        category: 'Groceries',
        date: '2026-04-04',
        description: 'Weekly groceries'
      },
      {
        userId: analyst.id,
        amount: 150.00,
        type: 'expense',
        category: 'Entertainment',
        date: '2026-04-04',
        description: 'Movie and dinner'
      },
      {
        userId: admin.id,
        amount: 200.00,
        type: 'expense',
        category: 'Transportation',
        date: '2026-04-04',
        description: 'Fuel and maintenance'
      },
      {
        userId: analyst.id,
        amount: 100.00,
        type: 'expense',
        category: 'Healthcare',
        date: '2026-04-04',
        description: 'Medical checkup'
      }
    ];
    
    await Transaction.bulkCreate(transactions);
    console.log('✓ Sample transactions created');
    
    console.log('\n=== Demo Credentials ===');
    console.log('Admin:   admin@finance.com / admin123');
    console.log('Analyst: analyst@finance.com / analyst123');
    console.log('Viewer:  viewer@finance.com / viewer123');
    console.log('========================\n');
    
  } catch (error) {
    console.error('Error seeding data:', error);
  }
};

module.exports = seedData;
