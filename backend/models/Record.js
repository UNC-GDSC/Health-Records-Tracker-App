const mongoose = require('mongoose');

const RecordSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  recordType: { type: String, required: true }, // e.g., "Allergy", "Vaccination", "Diagnosis"
  description: { type: String, required: true },
  date: { type: Date, required: true },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Record', RecordSchema);
