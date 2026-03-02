import React from 'react';
import { Grid, Paper, Avatar, Typography, Box } from '@mui/material';

export const QuoteCard = ({ name, role, quote, avatarSrc, bgColor }) => {
  return (
    <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
      <Paper
        className="!bg-background-info"
        sx={{
          height: '100%',
          padding: 3,
          textAlign: 'center',
          borderRadius: 2,
          boxShadow: 2,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <Avatar
          alt={name}
          src={avatarSrc}
          sx={{ width: 100, height: 100, margin: '0 auto 16px' }}
        />
        <Typography
          variant="h6"
          className="text-text-primary !font-labrada"
          sx={{
            marginBottom: 2,
            wordBreak: 'break-word',
          }}
        >
          {quote}
        </Typography>
        <Box mt="auto">
          <Typography variant="body1" className="text-secondary" sx={{ fontWeight: 'bold' }}>
            {name}
          </Typography>
          <Typography variant="body2" className="text-primary-dark">
            {role}
          </Typography>
        </Box>
      </Paper>
    </Grid>
  );
};
