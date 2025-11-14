const Record = require('../models/Record');

// Get all records
exports.getAllRecords = async (req, res, next) => {
  try {
    const { patientId } = req.query;
    const query = patientId ? { patient: patientId } : {};
    const records = await Record.find(query).populate('patient').sort({ date: -1 });
    res.json(records);
  } catch (error) {
    next(error);
  }
};

// Get a record by ID
exports.getRecordById = async (req, res, next) => {
  try {
    const record = await Record.findById(req.params.id).populate('patient');
    if (!record) {
      return res.status(404).json({ error: 'Record not found' });
    }
    res.json(record);
  } catch (error) {
    next(error);
  }
};

// Create a new record
exports.createRecord = async (req, res, next) => {
  try {
    const newRecord = new Record(req.body);
    const savedRecord = await newRecord.save();
    const populatedRecord = await savedRecord.populate('patient');
    res.status(201).json(populatedRecord);
  } catch (error) {
    next(error);
  }
};

// Update a record
exports.updateRecord = async (req, res, next) => {
  try {
    const updatedRecord = await Record.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('patient');
    if (!updatedRecord) {
      return res.status(404).json({ error: 'Record not found' });
    }
    res.json(updatedRecord);
  } catch (error) {
    next(error);
  }
};

// Delete a record
exports.deleteRecord = async (req, res, next) => {
  try {
    const deletedRecord = await Record.findByIdAndDelete(req.params.id);
    if (!deletedRecord) {
      return res.status(404).json({ error: 'Record not found' });
    }
    res.json({ message: 'Record deleted successfully' });
  } catch (error) {
    next(error);
  }
};
