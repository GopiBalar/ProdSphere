import React from 'react';
import { Avatar, Box, Container, Divider, Paper, Typography } from '@mui/material';
import { StyledButton } from '@/components/button/StyledButton';
import { toast } from 'react-toastify';
import { useSingleUser } from '@/utils/hook/useSingleUser';
import CircularLoading from '../circularLoading/CircularLoading';
import { useUserById } from '@/utils/hook/useUserById';
import { useAllProductsByUser } from '@/utils/hook/useAllProductsByUser';
import { useFollow } from '@/utils/hook/useFollow';

const SingleUserProfile = ({ targetUserId }) => {
  const { userData } = useUserById();
  const { singleUserLoading, hasFetchedOnce, singleUser: user } = useSingleUser(targetUserId);
  const { totalProducts } = useAllProductsByUser(targetUserId);
  const { handleFollowToggle } = useFollow(userData);

  const isFollowed = userData?.following?.includes(targetUserId);

  return singleUserLoading ? (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 2,
        height: '90vh',
      }}
    >
      <CircularLoading size={40} color="!text-primary-light" />
    </Box>
  ) : hasFetchedOnce && !user ? (
    <h2>No User Available</h2>
  ) : (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={4}
          sx={{
            p: 4,
            borderRadius: 3,
          }}
        >
          <Box display="flex" flexDirection="column" alignItems="center">
            <Avatar
              src={user?.image}
              alt={user?.name || 'User Avatar'}
              sx={{
                width: 100,
                height: 100,
                mb: 2,
              }}
            />
            <Typography variant="h5" fontWeight="bold">
              {user?.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {user?.email}
            </Typography>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Box display="flex" justifyContent="space-around" textAlign="center">
            <Box>
              <Typography variant="h6">{user?.followers?.length || 0}</Typography>
              <Typography variant="body2" color="text.secondary">
                Followers
              </Typography>
            </Box>
            <Box>
              <Typography variant="h6">{user?.following?.length || 0}</Typography>
              <Typography variant="body2" color="text.secondary">
                Following
              </Typography>
            </Box>
            {totalProducts !== 0 && (
              <Box>
                <Typography variant="h6">{totalProducts}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Products
                </Typography>
              </Box>
            )}
          </Box>

          <Divider sx={{ my: 3 }} />

          <Box display="flex" justifyContent="center" gap={2} mb={3}>
            <StyledButton
              variant={isFollowed ? 'outlined' : 'contained'}
              colorType={isFollowed ? 'cancel' : 'save'}
              onClick={() => handleFollowToggle(targetUserId)}
              sx={{ width: '120px' }}
            >
              {isFollowed ? 'Unfollow' : 'Follow'}
            </StyledButton>
            <StyledButton
              variant="outlined"
              colorType="cancel"
              sx={{ width: '120px' }}
              onClick={() => toast.info('Message Feature Coming Soon')}
            >
              Message
            </StyledButton>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default SingleUserProfile;
