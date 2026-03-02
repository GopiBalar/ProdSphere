import { CircularProgress } from '@mui/material';
import React from 'react';

const CircularLoading = ({ size, color }) => {
  return <CircularProgress size={size || 24} className={color || '!text-background'} />;
};

export default CircularLoading;
