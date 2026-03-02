import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCategoryByUser } from '@/redux/slices/categorySlice';
import { useUserById } from './useUserById';

export const useCategories = () => {
  const dispatch = useDispatch();
  const { categories, loading } = useSelector((state) => state.category);
  const { userId } = useUserById();

  const [hasFetchedOnce, setHasFetchedOnce] = useState(false);

  useEffect(() => {
    if (userId) {
      dispatch(getCategoryByUser(userId)).then(() => {
        setHasFetchedOnce(true);
      });
    }
  }, [dispatch, userId]);

  const rows = useMemo(
    () =>
      categories?.map((items) => ({
        id: items._id,
        name: items.name,
        desc: items.desc || 'N/A',
        status: items.status || 'N/A',
        imgCropped: items.imgCropped,
        imgOriginal: items.imgOriginal,
      })) || [],
    [categories]
  );

  return { rows, loading, hasFetchedOnce, categories };
};
