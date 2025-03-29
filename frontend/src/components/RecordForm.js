import React, { useState } from 'react';
import axios from 'axios';
import config from '../config';
import { Box, TextField, Button, Typography } from '@mui/material';

const RecordForm = ({ patient, onRecordAdded, onCancel }) => {
  const [formData, setFormData] = useState({
    patient: patient._id,
    recordType: '',
    description: '',
    date: '',
    notes: ''
  });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(config.backendUrl + '/api/records', formData);
      onRecordAdded();
    } catch (err) {
      setError('Failed to add record. Please try again.');
      console.error(err);
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h5" gutterBottom>
        Add Record for {patient.firstName} {patient.lastName}
      </Typography>
      {error && <Typography color="error">{error}</Typography>}
      <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 2 }}>
        <TextField
          fullWidth
          label="Record Type"
          name="recordType"
          value={formData.recordType}
          onChange={handleChange}
          required
          margin="normal"
          placeholder="e.g., Allergy, Vaccination, Diagnosis"
        />
        <TextField
          fullWidth
          label="Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          margin="normal"
          multiline
          rows={3}
        />
        <TextField
          fullWidth
          label="Date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          margin="normal"
          InputLabelProps={{
            shrink: true,
          }}
        />
        <TextField
          fullWidth
          label="Notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          margin="normal"
          multiline
          rows={3}
        />
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between' }}>
          <Button type="submit" variant="contained">
            Add Record
          </Button>
          <Button variant="outlined" onClick={onCancel}>
            Cancel
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default RecordForm;
