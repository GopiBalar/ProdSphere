import { Button } from '@mui/material';
import { signIn } from 'next-auth/react';
import Image from 'next/image';
import React from 'react';

function GoogleButton() {
  return (
    <Button
      fullWidth
      variant="outlined"
      onClick={() => signIn('google', { callbackUrl: '/' })}
      className="!border-primary-light !text-primary-light"
      sx={{
        mt: 3,
        textTransform: 'none',
        fontWeight: 'bold',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 0.5,
      }}
    >
      <Image
        src="/google.png"
        alt="Google logo"
        width={30}
        height={30}
        style={{ objectFit: 'contain' }}
      />
      Continue with Google
    </Button>
  );
}

export default GoogleButton;
