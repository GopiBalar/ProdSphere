'use client';

import { setUser } from '@/redux/slices/authSlice';
import { useUserById } from '@/utils/hook/useUserById';
import { useSession } from 'next-auth/react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

const SessionReduxBridge = () => {
  const { data: session } = useSession();
  const { userData: user } = useUserById();
  const dispatch = useDispatch();

  useEffect(() => {
    if (session?.user && !user) {
      dispatch(setUser(session.user));
    }
  }, [session, user, dispatch]);

  return null;
};

export default SessionReduxBridge;
