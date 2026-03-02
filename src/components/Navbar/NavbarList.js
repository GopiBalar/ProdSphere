import { Box, Button } from '@mui/material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

function NavbarList({ user }) {
  const pathname = usePathname();

  const navbar = [
    { label: 'Home', path: '/' },
    ...(user ? [{ label: 'Products', path: '/products' }] : []),
    ...(user ? [{ label: 'Wishlist', path: '/wishlist' }] : []),
    ...(user ? [{ label: 'Clients', path: '/clients' }] : []),
    ...(!user ? [{ label: 'Login', path: '/login' }] : []),
  ];

  return (
    <Box>
      {navbar.map((nav) => {
        const isActive = pathname === nav.path;
        return (
          <Button
            key={nav.path}
            component={Link}
            href={nav.path}
            className={isActive ? '!text-light !border-b-2 !border-light' : '!text-secondary'}
            sx={{
              mx: 1,
              fontWeight: isActive ? 700 : 400,
            }}
          >
            {nav.label}
          </Button>
        );
      })}
    </Box>
  );
}

export default NavbarList;
