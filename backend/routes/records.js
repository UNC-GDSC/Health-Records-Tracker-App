const express = require('express');
const router = express.Router();
const Record = require('../models/Record');

// Get all records
router.get('/', async (req, res, next) => {
  try {
    const records = await Record.find().populate('patient').sort({ date: -1 });
    res.json(records);
  } catch (error) {
    next(error);
  }
});

// Get a record by ID
router.get('/:id', async (req, res, next) => {
  try {
    const record = await Record.findById(req.params.id).populate('patient');
    if (!record) return res.status(404).json({ error: 'Record not found' });
    res.json(record);
  } catch (error) {
    next(error);
  }
});

// Create a new record
router.post('/', async (req, res, next) => {
  try {
    const newRecord = new Record(req.body);
    const savedRecord = await newRecord.save();
    res.status(201).json(savedRecord);
  } catch (error) {
    next(error);
  }
});

// Update a record
router.put('/:id', async (req, res, next) => {
  try {
    const updatedRecord = await Record.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedRecord) return res.status(404).json({ error: 'Record not found' });
    res.json(updatedRecord);
  } catch (error) {
    next(error);
  }
});

// Delete a record
router.delete('/:id', async (req, res, next) => {
  try {
    const deletedRecord = await Record.findByIdAndDelete(req.params.id);
    if (!deletedRecord) return res.status(404).json({ error: 'Record not found' });
    res.json({ message: 'Record deleted successfully' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
