import { getAllProducts } from '@/redux/slices/productSlice';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export const useAllProducts = () => {
  const dispatch = useDispatch();
  const { allProducts, allProductsLoading } = useSelector((state) => state.product);

  const [hasFetchedOnce, setHasFetchedOnce] = useState(false);

  useEffect(() => {
    dispatch(getAllProducts()).then(() => {
      setHasFetchedOnce(true);
    });
  }, [dispatch]);

  return {
    hasFetchedOnce,
    allProducts,
    allProductsLoading,
  };
};
