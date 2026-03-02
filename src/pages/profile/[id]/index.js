import React from 'react';
import { useRouter } from 'next/router';

import SingleUserProfile from '@/components/profile/SingleUserProfile';
import UserAndProductsTabs from '@/components/profile/UserAndProductsTabs';
import { Box } from '@mui/material';

const ProfileByUser = () => {
  const { id } = useRouter().query;

  return (
    <Box
      sx={{
        backgroundColor: '#f8f9fa',
      }}
    >
      <SingleUserProfile targetUserId={id} />
      <UserAndProductsTabs targetUserId={id} />
    </Box>
  );
};

export default ProfileByUser;
