import React from 'react';
import { Box } from '@mui/material';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';

const BackButton = ({ handleBack }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={handleBack}>
      <KeyboardBackspaceIcon className="text-primary-light" />
    </Box>
  );
};

export default BackButton;
