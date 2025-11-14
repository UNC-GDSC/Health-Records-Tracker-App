import React, { createContext, useContext, useState, useCallback } from 'react';
import axios from 'axios';
import config from '../config';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [patients, setPatients] = useState([]);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState(null);

  // Fetch patients with pagination
  const fetchPatients = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${config.backendUrl}/api/patients`, { params });
      setPatients(response.data.data || response.data);
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to fetch patients';
      setError(errorMessage);
      showNotification(errorMessage, 'error');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch single patient
  const fetchPatient = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${config.backendUrl}/api/patients/${id}`);
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to fetch patient';
      setError(errorMessage);
      showNotification(errorMessage, 'error');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create patient
  const createPatient = useCallback(async (patientData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${config.backendUrl}/api/patients`, patientData);
      showNotification('Patient created successfully', 'success');
      fetchPatients();
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to create patient';
      setError(errorMessage);
      showNotification(errorMessage, 'error');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchPatients]);

  // Update patient
  const updatePatient = useCallback(async (id, patientData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.put(`${config.backendUrl}/api/patients/${id}`, patientData);
      showNotification('Patient updated successfully', 'success');
      fetchPatients();
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to update patient';
      setError(errorMessage);
      showNotification(errorMessage, 'error');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchPatients]);

  // Delete patient
  const deletePatient = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await axios.delete(`${config.backendUrl}/api/patients/${id}`);
      showNotification('Patient deleted successfully', 'success');
      fetchPatients();
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to delete patient';
      setError(errorMessage);
      showNotification(errorMessage, 'error');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchPatients]);

  // Fetch records
  const fetchRecords = useCallback(async (patientId = null) => {
    setLoading(true);
    setError(null);
    try {
      const params = patientId ? { patientId } : {};
      const response = await axios.get(`${config.backendUrl}/api/records`, { params });
      setRecords(response.data.data || response.data);
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to fetch records';
      setError(errorMessage);
      showNotification(errorMessage, 'error');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create record
  const createRecord = useCallback(async (recordData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${config.backendUrl}/api/records`, recordData);
      showNotification('Record created successfully', 'success');
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to create record';
      setError(errorMessage);
      showNotification(errorMessage, 'error');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Show notification
  const showNotification = (message, severity = 'info') => {
    setNotification({ message, severity, open: true });
  };

  // Close notification
  const closeNotification = () => {
    setNotification(prev => prev ? { ...prev, open: false } : null);
  };

  const value = {
    patients,
    records,
    loading,
    error,
    notification,
    fetchPatients,
    fetchPatient,
    createPatient,
    updatePatient,
    deletePatient,
    fetchRecords,
    createRecord,
    showNotification,
    closeNotification
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
