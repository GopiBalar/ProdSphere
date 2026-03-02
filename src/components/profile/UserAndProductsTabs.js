import { useSingleUser } from '@/utils/hook/useSingleUser';
import { Avatar, Box, Container, Divider, Tab, Tabs, Typography } from '@mui/material';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { StyledButton } from '@/components/button/StyledButton';
import { useUserById } from '@/utils/hook/useUserById';
import { singleUserTabData } from '@/lib/options/singleUserTabData';
import { useAllProductsByUser } from '@/utils/hook/useAllProductsByUser';
import ProductGridSection from '../Home/ProductGridSection';
import { useWishlist } from '@/utils/hook/useWishlist';
import { useFollow } from '@/utils/hook/useFollow';

const UserAndProductsTabs = ({ targetUserId }) => {
  const router = useRouter();
  const [tabIndex, setTabIndex] = useState(0);

  const { singleUser: user } = useSingleUser(targetUserId);
  const { userData } = useUserById();
  const { allProductsByUser, allProductByUserLoading, hasFetchedOnce } =
    useAllProductsByUser(targetUserId);
  const { wishlistMap, handleToggleWishlist } = useWishlist(userData);
  const { handleFollowToggle } = useFollow(userData);

  const handleTabChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  const renderUserRow = (targetUser) => {
    const isFollowed = user?.following?.some((u) => u._id === targetUser._id);

    return (
      <Box
        key={targetUser._id}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          py: 1.5,
          px: 2,
          borderRadius: 2,
          cursor: 'pointer',
          '&:hover': {
            backgroundColor: '#f0f0f0',
          },
        }}
      >
        <Box
          sx={{ display: 'flex', alignItems: 'center', gap: 2 }}
          onClick={() => router.push(`/profile/${targetUser._id}`)}
        >
          <Avatar src={targetUser?.image} alt={targetUser?.name} />
          <Box>
            <Typography variant="subtitle1" fontWeight={500}>
              {targetUser?.name || 'Unknown'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {targetUser?.email || ''}
            </Typography>
          </Box>
        </Box>

        {targetUser._id !== userData?._id && (
          <StyledButton
            variant={isFollowed ? 'outlined' : 'contained'}
            colorType={isFollowed ? 'cancel' : 'save'}
            onClick={(e) => {
              e.stopPropagation();
              handleFollowToggle(targetUser._id);
            }}
            sx={{ width: '100px' }}
          >
            {isFollowed ? 'Unfollow' : 'Follow'}
          </StyledButton>
        )}
      </Box>
    );
  };

  return (
    <Container maxWidth="lg">
      <Tabs
        value={tabIndex}
        onChange={handleTabChange}
        variant="fullWidth"
        textColor="inherit"
        sx={{
          mb: 3,
          '& .MuiTabs-indicator': {
            backgroundColor: 'var(--color-primary-dark)',
          },
          '& .MuiTab-root.Mui-selected': {
            color: 'var(--color-primary-dark)',
            fontWeight: 600,
          },
        }}
      >
        {singleUserTabData.map((tab) => (
          <Tab key={tab.value} label={tab.label} />
        ))}
      </Tabs>

      {tabIndex === 0 && (
        <Box>
          {user?.followers?.length > 0 ? (
            user.followers.map((follower) => (
              <React.Fragment key={follower._id}>
                {renderUserRow(follower)}
                <Divider />
              </React.Fragment>
            ))
          ) : (
            <Typography>No followers</Typography>
          )}
        </Box>
      )}

      {tabIndex === 1 && (
        <Box>
          {user?.following?.length > 0 ? (
            user.following.map((followingUser) => (
              <React.Fragment key={followingUser._id}>
                {renderUserRow(followingUser)}
                <Divider />
              </React.Fragment>
            ))
          ) : (
            <Typography>No following</Typography>
          )}
        </Box>
      )}

      {tabIndex === 2 && (
        <Box>
          <ProductGridSection
            title="User's Products"
            products={allProductsByUser}
            loading={allProductByUserLoading && !hasFetchedOnce}
            toggleWishlist={handleToggleWishlist}
            wishlistMap={wishlistMap}
            gridSize={{ xs: 12, sm: 6, md: 4, lg: 4 }}
          />
        </Box>
      )}
    </Container>
  );
};

export default UserAndProductsTabs;
