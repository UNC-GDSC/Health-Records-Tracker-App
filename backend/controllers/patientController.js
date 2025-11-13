const Patient = require('../models/Patient');
const Record = require('../models/Record');
const { parseQueryParams, formatPaginatedResponse } = require('../utils/helpers');

// Get all patients with pagination, sorting, and filtering
exports.getAllPatients = async (req, res, next) => {
  try {
    const { page, limit, skip, sort, filter } = parseQueryParams(req);

    const patients = await Patient.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const total = await Patient.countDocuments(filter);

    res.json(formatPaginatedResponse(patients, total, page, limit));
  } catch (error) {
    next(error);
  }
};

// Get single patient by ID
exports.getPatientById = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    res.json(patient);
  } catch (error) {
    next(error);
  }
};

// Create a new patient
exports.createPatient = async (req, res, next) => {
  try {
    const newPatient = new Patient(req.body);
    const savedPatient = await newPatient.save();
    res.status(201).json(savedPatient);
  } catch (error) {
    next(error);
  }
};

// Update a patient
exports.updatePatient = async (req, res, next) => {
  try {
    const updatedPatient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedPatient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    res.json(updatedPatient);
  } catch (error) {
    next(error);
  }
};

// Delete a patient
exports.deletePatient = async (req, res, next) => {
  try {
    const deletedPatient = await Patient.findByIdAndDelete(req.params.id);
    if (!deletedPatient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    // Also delete all records associated with this patient
    await Record.deleteMany({ patient: req.params.id });

    res.json({
      message: 'Patient and associated records deleted successfully',
      deletedPatient
    });
  } catch (error) {
    next(error);
  }
};

// Get patient statistics
exports.getPatientStats = async (req, res, next) => {
  try {
    const totalPatients = await Patient.countDocuments();
    const recentPatients = await Patient.countDocuments({
      createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }
    });

    const genderStats = await Patient.aggregate([
      {
        $group: {
          _id: '$gender',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      totalPatients,
      recentPatients,
      genderDistribution: genderStats
    });
  } catch (error) {
    next(error);
  }
};
