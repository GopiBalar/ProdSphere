import { fetchAllUsers } from '@/redux/slices/authSlice';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export const useUsers = () => {
  const dispatch = useDispatch();
  const allUsers = useSelector((state) => state.auth.allUser);
  const { users, count } = allUsers || {};
  const [hasFetchOnce, setHasFetchOnce] = useState(false);

  useEffect(() => {
    dispatch(fetchAllUsers()).then(() => {
      setHasFetchOnce(true);
    });
  }, [dispatch]);

  return { allUsers, hasFetchOnce, users, count };
};
