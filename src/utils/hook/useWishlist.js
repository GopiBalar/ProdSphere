import { toggleWishlist } from '@/redux/slices/authSlice';
import { useEffect, useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';

export const useWishlist = (userData) => {
  const dispatch = useDispatch();
  const [wishlistMap, setWishlistMap] = useState({});

  useEffect(() => {
    if (userData?.wishlist) {
      const initialMap = {};
      userData.wishlist.forEach((id) => {
        initialMap[id] = true;
      });
      setWishlistMap(initialMap);
    }
  }, [userData]);

  const handleToggleWishlist = useCallback(
    async (productId) => {
      if (!userData?._id) return;

      try {
        const result = await dispatch(toggleWishlist({ userId: userData._id, productId }));

        console.log('toggleWishlist result:', result);

        if (result.payload?.success) {
          setWishlistMap((prev) => ({
            ...prev,
            [productId]: !!prev[productId],
          }));
          toast.success(result.payload.message);
        } else {
          toast.error(result.payload?.message || 'Wishlist update failed');
        }
      } catch (err) {
        console.error('toggleWishlist error:', err);
        toast.error('Failed to toggle wishlist');
      }
    },
    [dispatch, userData?._id]
  );

  return {
    wishlistMap,
    handleToggleWishlist,
  };
};
