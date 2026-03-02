import { useDispatch, useSelector } from 'react-redux';
import { useUserById } from './useUserById';
import { getSubCategoryByUser } from '@/redux/slices/subCategorySlice';
import { useEffect, useMemo, useState } from 'react';

export const useSubCategories = () => {
  const { userId } = useUserById();
  const { subCategories, loading, createSubCategoryLoading, updateSubCategoryLoading } =
    useSelector((state) => state.subCategories);
  const dispatch = useDispatch();

  const [hasFetchedOnce, setHasFetchedOnce] = useState(false);

  useEffect(() => {
    if (userId) {
      dispatch(getSubCategoryByUser(userId)).then(() => {
        setHasFetchedOnce(true);
      });
    }
  }, [dispatch, userId]);

  const rows = useMemo(
    () =>
      subCategories?.map((item) => ({
        id: item._id,
        name: item.name,
        desc: item.desc || 'N/A',
        status: item.status || 'N/A',
        categoryId: item?.categoryId?.name || 'N/A',
        imgCropped: item.imgCropped,
        imgOriginal: item.imgOriginal,
      })) || [],
    [subCategories]
  );

  return {
    rows,
    loading,
    hasFetchedOnce,
    subCategories,
    createSubCategoryLoading,
    updateSubCategoryLoading,
  };
};
