import { getProductByUser } from '@/redux/slices/productSlice';
import { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useUserById } from './useUserById';

export const useProducts = () => {
  const dispatch = useDispatch();
  const { products, loading, updateProductLoading, createProductLoading, allProducts } =
    useSelector((state) => state.product);
  const { userId } = useUserById();

  const [hasFetchedOnce, setHasFetchedOnce] = useState(false);

  useEffect(() => {
    if (userId) {
      dispatch(getProductByUser(userId)).then(() => {
        setHasFetchedOnce(true);
      });
    }
  }, [dispatch, userId]);

  const rows = useMemo(
    () =>
      products?.map((product) => ({
        id: product._id,
        title: product.title,
        desc: product.desc || 'N/A',
        imgCropped: product.imgCropped,
        imgOriginal: product.imgOriginal,
        categoryId: product?.categoryId?.name || 'N/A',
        subCategoryId: product?.subCategoryId?.name || 'N/A',
        colors: product.colors?.join(', ') || 'N/A',
        size: product.size?.join(', ') || 'N/A',
        price: product.price,
        oldPrice: product.oldPrice,
        discount: product.discount + '%',
      })) || [],
    [products]
  );

  return {
    rows,
    loading,
    hasFetchedOnce,
    products,
    updateProductLoading,
    createProductLoading,
    allProducts,
  };
};
