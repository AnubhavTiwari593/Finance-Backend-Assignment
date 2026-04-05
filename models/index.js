const sequelize = require('../Config/database');
const User = require('./User');
const Transaction = require('./Transaction');

// Define associations
User.hasMany(Transaction, {
  foreignKey: 'userId',
  as: 'transactions',
  onDelete: 'CASCADE'
});

Transaction.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

module.exports = {
  sequelize,
  User,
  Transaction
};
