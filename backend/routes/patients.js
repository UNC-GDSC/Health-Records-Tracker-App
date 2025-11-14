const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patientController');
const { createPatientValidator, updatePatientValidator, idValidator } = require('../validators/patientValidator');
const { validate } = require('../middleware/validation');

// Get patient statistics
router.get('/stats/summary', patientController.getPatientStats);

// Get all patients
router.get('/', patientController.getAllPatients);

// Get single patient by ID
router.get('/:id', idValidator, validate, patientController.getPatientById);

// Create a new patient
router.post('/', createPatientValidator, validate, patientController.createPatient);

// Update a patient
router.put('/:id', updatePatientValidator, validate, patientController.updatePatient);

// Delete a patient
router.delete('/:id', idValidator, validate, patientController.deletePatient);

module.exports = router;
