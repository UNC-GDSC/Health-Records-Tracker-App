import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Header from './components/Header';
import Footer from './components/Footer';
import PatientList from './components/PatientList';
import PatientForm from './components/PatientForm';
import RecordList from './components/RecordList';
import RecordForm from './components/RecordForm';
import config from './config';

function App() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [view, setView] = useState('list'); // views: 'list' | 'patientDetail' | 'addPatient' | 'viewRecords' | 'addRecord'

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await axios.get(config.backendUrl + '/api/patients');
      setPatients(res.data);
    } catch (error) {
      console.error('Error fetching patients', error);
    }
  };

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
    setView('patientDetail');
  };

  const handleAddPatient = () => {
    setView('addPatient');
  };

  const handlePatientAdded = (newPatient) => {
    setPatients([newPatient, ...patients]);
    setView('list');
  };

  const handleViewRecords = (patient) => {
    setSelectedPatient(patient);
    setView('viewRecords');
  };

  const handleAddRecord = () => {
    setView('addRecord');
  };

  return (
    <>
      <Header appName={config.appName} />
      <Container sx={{ mt: 4, mb: 4 }}>
        {view === 'list' && (
          <>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
              <Button variant="contained" onClick={handleAddPatient}>
                Add Patient
              </Button>
            </Box>
            <PatientList patients={patients} onPatientSelect={handlePatientSelect} onViewRecords={handleViewRecords} />
          </>
        )}
        {view === 'patientDetail' && selectedPatient && (
          <Box>
            <Typography variant="h4" component="h2" gutterBottom>
              {selectedPatient.firstName} {selectedPatient.lastName}
            </Typography>
            <Typography variant="body1" gutterBottom>
              Date of Birth: {new Date(selectedPatient.dateOfBirth).toLocaleDateString()}
            </Typography>
            <Typography variant="body2" gutterBottom>
              Gender: {selectedPatient.gender}
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Button variant="outlined" onClick={() => setView('list')} sx={{ mr: 2 }}>
                Back to Patients
              </Button>
              <Button variant="contained" onClick={() => handleViewRecords(selectedPatient)}>
                View Records
              </Button>
            </Box>
          </Box>
        )}
        {view === 'addPatient' && (
          <PatientForm onPatientAdded={handlePatientAdded} onCancel={() => setView('list')} />
        )}
        {view === 'viewRecords' && selectedPatient && (
          <RecordList patient={selectedPatient} onAddRecord={handleAddRecord} onBack={() => setView('list')} />
        )}
        {view === 'addRecord' && selectedPatient && (
          <RecordForm patient={selectedPatient} onRecordAdded={() => setView('viewRecords')} onCancel={() => setView('viewRecords')} />
        )}
      </Container>
      <Footer appName={config.appName} />
    </>
  );
}

export default App;
