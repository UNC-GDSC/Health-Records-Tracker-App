import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

const Header = ({ appName }) => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div">
          {appName}
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
