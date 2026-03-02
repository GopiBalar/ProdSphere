import { followUnfollowUser } from '@/redux/slices/authSlice';
import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';

export const useFollow = (userData) => {
  const dispatch = useDispatch();

  const handleFollowToggle = useCallback(
    async (targetUserId) => {
      if (!userData?._id) return;
      try {
        await dispatch(followUnfollowUser({ userId: userData._id, targetUserId }));
      } catch (err) {
        toast.error('Follow/unfollow failed');
      }
    },
    [dispatch, userData?._id]
  );

  return {
    handleFollowToggle,
  };
};
