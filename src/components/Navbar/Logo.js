import { Typography } from '@mui/material';
import { useRouter } from 'next/router';
import React from 'react';

const Logo = ({ path }) => {
  const router = useRouter();
  return (
    <Typography
      variant="h5"
      className="text-light cursor-pointer"
      sx={{ flexGrow: 1 }}
      onClick={() => router.push(path)}
    >
      DevInk
    </Typography>
  );
};

export default Logo;
