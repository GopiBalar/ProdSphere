import { getProductsByUser } from '@/redux/slices/productSlice';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export const useAllProductsByUser = (userId) => {
  const dispatch = useDispatch();
  const { allProductsByUser, allProductByUserLoading } = useSelector((state) => state.product);
  const totalProducts = allProductsByUser?.length;

  const [hasFetchedOnce, setHasFetchedOnce] = useState(false);

  useEffect(() => {
    if (userId) {
      dispatch(getProductsByUser(userId)).then(() => {
        setHasFetchedOnce(true);
      });
    }
  }, [dispatch, userId]);

  return { allProductsByUser, allProductByUserLoading, hasFetchedOnce, totalProducts };
};
