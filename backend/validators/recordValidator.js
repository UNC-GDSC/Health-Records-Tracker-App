const { body, param } = require('express-validator');

exports.createRecordValidator = [
  body('patient')
    .notEmpty().withMessage('Patient ID is required')
    .isMongoId().withMessage('Invalid patient ID'),
  body('recordType')
    .trim()
    .notEmpty().withMessage('Record type is required')
    .isIn(['Allergy', 'Vaccination', 'Diagnosis', 'Medication', 'Lab Result', 'Procedure', 'Other'])
    .withMessage('Invalid record type'),
  body('description')
    .trim()
    .notEmpty().withMessage('Description is required')
    .isLength({ min: 3, max: 500 }).withMessage('Description must be between 3 and 500 characters'),
  body('date')
    .notEmpty().withMessage('Date is required')
    .isISO8601().withMessage('Invalid date format'),
  body('notes')
    .optional()
    .isLength({ max: 1000 }).withMessage('Notes must not exceed 1000 characters')
];

exports.updateRecordValidator = [
  param('id').isMongoId().withMessage('Invalid record ID'),
  body('patient')
    .optional()
    .isMongoId().withMessage('Invalid patient ID'),
  body('recordType')
    .optional()
    .isIn(['Allergy', 'Vaccination', 'Diagnosis', 'Medication', 'Lab Result', 'Procedure', 'Other'])
    .withMessage('Invalid record type'),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 3, max: 500 }).withMessage('Description must be between 3 and 500 characters'),
  body('date')
    .optional()
    .isISO8601().withMessage('Invalid date format'),
  body('notes')
    .optional()
    .isLength({ max: 1000 }).withMessage('Notes must not exceed 1000 characters')
];

exports.idValidator = [
  param('id').isMongoId().withMessage('Invalid record ID')
];
