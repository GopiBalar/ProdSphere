import React, { useState } from 'react';
import { Typography, Box, Avatar, Menu, MenuItem, Divider } from '@mui/material';
import { useRouter } from 'next/router';
import AdminLayoutSwitch from '../AdminLayoutSwitch';
import { signOut } from 'next-auth/react';
import { useUserById } from '@/utils/hook/useUserById';

function ProfileMenu() {
  const { userData: user, followersCount } = useUserById();

  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleAvatarClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();
    signOut();
  };

  const menuOptions = [
    {
      label: 'Profile',
      action: () => router.push('/profile'),
      color: '#000',
    },
    {
      label: 'Logout',
      action: () => handleLogout(),
      color: 'red',
    },
  ];

  return (
    <>
      <Avatar
        alt={user?.name || 'User'}
        src={user?.image || '/images/cardImg/avatar.jpeg'}
        sx={{ width: 40, height: 40, cursor: 'pointer', m: 2 }}
        onClick={handleAvatarClick}
      />
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        disableScrollLock={true}
        PaperProps={{
          sx: {
            mt: 1.5,
            minWidth: 180,
            borderRadius: 2,
            backgroundColor: 'var(--color-background-default)',
          },
        }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <Box sx={{ px: 2, py: 1 }}>
          <Box display="flex" alignItems="center" justifyContent={'space-between'} gap={1}>
            <Typography variant="subtitle2" color="gray">
              Signed in as
            </Typography>
            {(user.role === 'admin' || user.role === 'superAdmin') && (
              <AdminLayoutSwitch />
            )}
          </Box>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 0.5,
            }}
          >
            <Typography variant="body" fontWeight="semibold">
              {user.name || 'Guest'}
            </Typography>
            <Typography variant="body" fontWeight="semibold">
              Followers: {followersCount}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ m: '0px !important' }} />

        {menuOptions.map((option, index) => (
          <MenuItem
            key={index}
            onClick={option.action}
            sx={{
              color: option.color,
              '&:hover': { backgroundColor: option.backgroundColor },
            }}
          >
            {option.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

export default ProfileMenu;
