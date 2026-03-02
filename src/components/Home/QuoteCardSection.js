import { quotes } from '@/lib/data/quote';
import { Box, Grid, Typography } from '@mui/material';
import React from 'react';
import { QuoteCard } from '../QuoteCard';

function QuoteCardSection() {
  return (
    <Box sx={{ padding: 4, textAlign: 'center' }}>
      <Typography variant="h4" fontWeight="bold" className="text-text-primary" sx={{ mb: 4 }}>
        Testimonials
      </Typography>

      <Grid container spacing={2} justifyContent="center">
        {quotes.map((quote, index) => (
          <QuoteCard
            key={index}
            name={quote.name}
            role={quote.role}
            quote={quote.quote}
            avatarSrc={quote.avatarSrc}
            bgColor={quote.bgColor}
          />
        ))}
      </Grid>
    </Box>
  );
}

export default QuoteCardSection;
