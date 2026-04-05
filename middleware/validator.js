const Joi = require('joi');

// Transaction validation schema
const transactionSchema = Joi.object({
  amount: Joi.number().positive().precision(2).required()
    .messages({
      'number.base': 'Amount must be a number',
      'number.positive': 'Amount must be positive',
      'any.required': 'Amount is required'
    }),
  type: Joi.string().valid('income', 'expense').required()
    .messages({
      'any.only': 'Type must be either income or expense',
      'any.required': 'Type is required'
    }),
  category: Joi.string().min(2).max(50).required()
    .messages({
      'string.min': 'Category must be at least 2 characters',
      'string.max': 'Category cannot exceed 50 characters',
      'any.required': 'Category is required'
    }),
  date: Joi.date().iso().max('now').required()
    .messages({
      'date.max': 'Date cannot be in the future',
      'any.required': 'Date is required'
    }),
  description: Joi.string().max(500).allow('', null)
    .messages({
      'string.max': 'Description cannot exceed 500 characters'
    })
});

// User registration validation schema
const registerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required()
    .messages({
      'string.min': 'Name must be at least 2 characters',
      'any.required': 'Name is required'
    }),
  email: Joi.string().email().required()
    .messages({
      'string.email': 'Please provide a valid email',
      'any.required': 'Email is required'
    }),
  password: Joi.string().min(6).required()
    .messages({
      'string.min': 'Password must be at least 6 characters',
      'any.required': 'Password is required'
    }),
  role: Joi.string().valid('admin', 'analyst', 'viewer').default('viewer')
});

// User login validation schema
const loginSchema = Joi.object({
  email: Joi.string().email().required()
    .messages({
      'string.email': 'Please provide a valid email',
      'any.required': 'Email is required'
    }),
  password: Joi.string().required()
    .messages({
      'any.required': 'Password is required'
    })
});

// Validation middleware factory
const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });
    
    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors
      });
    }
    
    req.body = value;
    next();
  };
};

module.exports = {
  validateTransaction: validate(transactionSchema),
  validateRegister: validate(registerSchema),
  validateLogin: validate(loginSchema)
};
