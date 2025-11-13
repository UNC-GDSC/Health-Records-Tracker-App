const express = require('express');
const router = express.Router();
const recordController = require('../controllers/recordController');
const { createRecordValidator, updateRecordValidator, idValidator } = require('../validators/recordValidator');
const { validate } = require('../middleware/validation');

// Get all records (optionally filter by patientId query param)
router.get('/', recordController.getAllRecords);

// Get a record by ID
router.get('/:id', idValidator, validate, recordController.getRecordById);

// Create a new record
router.post('/', createRecordValidator, validate, recordController.createRecord);

// Update a record
router.put('/:id', updateRecordValidator, validate, recordController.updateRecord);

// Delete a record
router.delete('/:id', idValidator, validate, recordController.deleteRecord);

module.exports = router;
