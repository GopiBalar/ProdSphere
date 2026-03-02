import { getUserById } from '@/redux/slices/authSlice';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export const useSingleUser = (userId) => {
  const dispatch = useDispatch();
  const { singleUser, singleUserLoading } = useSelector((state) => state.auth);

  const [hasFetchedOnce, setHasFetchedOnce] = useState(false);

  useEffect(() => {
    if (userId) {
      dispatch(getUserById(userId)).then(() => {
        setHasFetchedOnce(true);
      });
    }
  }, [dispatch, userId]);

  return { singleUserLoading, hasFetchedOnce, singleUser };
};
