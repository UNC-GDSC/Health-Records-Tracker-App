import React from 'react';
import { Snackbar, Alert } from '@mui/material';
import { useApp } from '../context/AppContext';

const Notification = () => {
  const { notification, closeNotification } = useApp();

  if (!notification) return null;

  return (
    <Snackbar
      open={notification.open}
      autoHideDuration={6000}
      onClose={closeNotification}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    >
      <Alert
        onClose={closeNotification}
        severity={notification.severity}
        variant="filled"
        sx={{ width: '100%' }}
      >
        {notification.message}
      </Alert>
    </Snackbar>
  );
};

export default Notification;
