import * as React from 'react';
import Backdrop from '@mui/material/Backdrop';
import { Box } from '@mui/material';

export default function SimpleBackdrop() {
  return (
    <Backdrop
      sx={(theme) => ({ zIndex: theme.zIndex.drawer + 1 })}
      open={true}
      className="text-text-primary !font-labrada !bg-background"
    >
      <Box sx={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Loading...</Box>
    </Backdrop>
  );
}
