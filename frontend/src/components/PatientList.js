import React from 'react';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

const PatientList = ({ patients, onPatientSelect, onViewRecords }) => {
  return (
    <Grid container spacing={2}>
      {patients.length === 0 ? (
        <Typography variant="body1">No patients available at the moment.</Typography>
      ) : (
        patients.map((patient) => (
          <Grid item xs={12} sm={6} md={4} key={patient._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">
                  {patient.firstName} {patient.lastName}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  DOB: {new Date(patient.dateOfBirth).toLocaleDateString()}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => onPatientSelect(patient)}>
                  Details
                </Button>
                <Button size="small" variant="contained" onClick={() => onViewRecords(patient)}>
                  Records
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))
      )}
    </Grid>
  );
};

export default PatientList;
