import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  TextField,
  InputAdornment
} from '@mui/material';
import { Add as AddIcon, Search as SearchIcon } from '@mui/icons-material';
import { useApp } from '../context/AppContext';
import PatientList from '../components/PatientList';
import PatientForm from '../components/PatientForm';
import LoadingSpinner from '../components/LoadingSpinner';

const Patients = () => {
  const { patients, loading, fetchPatients } = useApp();
  const [view, setView] = useState('list');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  const handleSearch = (event) => {
    const query = event.target.value;
    setSearchQuery(query);
    fetchPatients({ search: query });
  };

  const handleAddPatient = () => {
    setSelectedPatient(null);
    setView('form');
  };

  const handleEditPatient = (patient) => {
    setSelectedPatient(patient);
    setView('form');
  };

  const handleFormClose = () => {
    setView('list');
    setSelectedPatient(null);
    fetchPatients();
  };

  if (loading && !patients.length) {
    return <LoadingSpinner fullScreen message="Loading patients..." />;
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {view === 'list' ? (
        <>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <div>
              <Typography variant="h4" gutterBottom>
                Patients
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Manage patient information
              </Typography>
            </div>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAddPatient}
            >
              Add Patient
            </Button>
          </Box>

          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search patients by name..."
            value={searchQuery}
            onChange={handleSearch}
            sx={{ mb: 3 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              )
            }}
          />

          <PatientList
            patients={patients}
            onPatientSelect={handleEditPatient}
            onViewRecords={(patient) => console.log('View records', patient)}
          />
        </>
      ) : (
        <PatientForm
          patient={selectedPatient}
          onPatientAdded={handleFormClose}
          onCancel={handleFormClose}
        />
      )}
    </Container>
  );
};

export default Patients;
