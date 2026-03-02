import { Box, Typography } from '@mui/material';
import React from 'react';

function HeroSection() {
  return (
    <Box
      sx={{
        backgroundImage: 'url("/images/heroImg.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: { xs: '300px', md: '650px' },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        textAlign: 'center',
        px: 2,
      }}
    >
      <Typography variant="h3" fontWeight="bold" className="text-secondary" sx={{ mb: 1 }}>
        Explore Ideas That Matter
      </Typography>
      <Typography variant="h6" className="!text-text-primary" sx={{ maxWidth: 600 }}>
        Weekly deep-dives on creativity, productivity, and personal growth
      </Typography>
    </Box>
  );
}

export default HeroSection;
