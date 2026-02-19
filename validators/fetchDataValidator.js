const { body } = require('express-validator');

const validateFetchData = [
  body('Group').optional().isArray().withMessage('Group must be an array'),
  body('Year').optional().isArray().withMessage('Year must be an array'),
  body('Year.*').optional().isInt().withMessage('Year must contain integers'),
  body('Community').optional().isArray().withMessage('Community must be an array'),
  body('Department').optional().isArray().withMessage('Department must be an array'),
  body('Region').optional().isArray().withMessage('Region must be an array'),
  body('District').optional().isArray().withMessage('District must be an array'),
  body('Cutoff').optional().isArray().withMessage('Cutoff must be an array'),
  body('Cutoff.*').optional().isIn(['between', '>', '<', '>=', '<=', '=']).withMessage('Invalid cutoff operator'),
  body('FirstValue').optional().isArray().withMessage('FirstValue must be an array'),
  body('FirstValue.*').optional().isFloat().withMessage('FirstValue must contain numbers'),
  body('SecondValue').optional().isArray().withMessage('SecondValue must be an array'),
  body('SecondValue.*').optional().isFloat().withMessage('SecondValue must contain numbers'),
  body('CollegeType').optional().isArray().withMessage('CollegeType must be an array')
];

module.exports = { validateFetchData };
