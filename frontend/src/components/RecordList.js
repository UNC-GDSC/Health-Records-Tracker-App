import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Box, Typography, Button, Grid, Card, CardContent, CardActions } from '@mui/material';
import config from '../config';

const RecordList = ({ patient, onAddRecord, onBack }) => {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetchRecords();
    // eslint-disable-next-line
  }, []);

  const fetchRecords = async () => {
    try {
      const res = await axios.get(config.backendUrl + '/api/records');
      // Filter records for the selected patient
      const patientRecords = res.data.filter(record => record.patient._id === patient._id);
      setRecords(patientRecords);
    } catch (error) {
      console.error('Error fetching records', error);
    }
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Health Records for {patient.firstName} {patient.lastName}
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
        <Button variant="contained" onClick={onAddRecord}>
          Add Record
        </Button>
      </Box>
      {records.length === 0 ? (
        <Typography variant="body1">No records available.</Typography>
      ) : (
        <Grid container spacing={2}>
          {records.map((record) => (
            <Grid item xs={12} sm={6} md={4} key={record._id}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{record.recordType}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    Date: {new Date(record.date).toLocaleDateString()}
                  </Typography>
                  <Typography variant="body2">{record.description}</Typography>
                </CardContent>
                <CardActions>
                  <Button size="small">View Details</Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
      <Box sx={{ mt: 2 }}>
        <Button variant="outlined" onClick={onBack}>
          Back
        </Button>
      </Box>
    </Box>
  );
};

export default RecordList;
