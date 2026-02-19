const { body } = require('express-validator');

const validateDistricts = [
  body('District').isArray({ min: 1 }).withMessage('District must be a non-empty array'),
  body('District.*').isString().withMessage('District items must be strings')
];

module.exports = { validateDistricts };
