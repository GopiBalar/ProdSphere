import HeroSection from '@/components/Home/HeroSection';
import CardSection from '@/components/Home/CardSection';
import QuoteCardSection from '@/components/Home/QuoteCardSection';
import { Box } from '@mui/material';

export default function Home() {
  return (
    <Box>
      <HeroSection />
      <CardSection />
      <QuoteCardSection />
    </Box>
  );
}
