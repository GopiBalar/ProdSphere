'use client';
import { AppBar, Toolbar } from '@mui/material';
import React from 'react';
import Logo from './Logo';
import NavbarList from './NavbarList';
import ProfileMenu from './ProfileMenu';
import { useUserById } from '@/utils/hook/useUserById';

export default function Navbar() {
  const { userData } = useUserById();

  return (
    <AppBar position="sticky" className="!bg-primary-dark" sx={{ boxShadow: 3, p: 1 }}>
      <Toolbar sx={{ maxWidth: '1200px', mx: 'auto', width: '100%' }}>
        <Logo path={'/'} />
        <NavbarList user={userData} />
        {userData && <ProfileMenu />}
      </Toolbar>
    </AppBar>
  );
}
