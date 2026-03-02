import React from 'react';
import OverviewCards from '@/components/overview/OverviewCards';
import { Box, Typography } from '@mui/material';

const Overview = () => {
  return (
    <Box>
      <Typography variant="h4" className="text-text-primary">
        Overview
      </Typography>
      <OverviewCards />
    </Box>
  );
};

export default Overview;
