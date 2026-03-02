import React from 'react';
import Navbar from './Navbar/Navbar';
import Sidebar from './Sidebar';
import { useUserById } from '@/utils/hook/useUserById';
// import SimpleBackdrop from './backdrop/Backdrop';

function Layout({ children }) {
  const { userData: user } = useUserById();
  const onSwitch = user?.adminMode || false;
  // if (!user) {
  //   return <SimpleBackdrop />;
  // }
  return (
    <>
      {onSwitch ? (
        <Sidebar>{children}</Sidebar>
      ) : (
        <>
          <Navbar />
          {children}
        </>
      )}
    </>
  );
}

export default Layout;
