import { getProductById } from '@/redux/slices/productSlice';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export const useProductById = (productId) => {
  const dispatch = useDispatch();
  const { product, loading } = useSelector((state) => state.product);

  const [hasFetchedOnce, setHasFetchedOnce] = useState(false);

  useEffect(() => {
    if (productId) {
      dispatch(getProductById(productId)).then(() => {
        setHasFetchedOnce(true);
      });
    }
  }, [dispatch, productId]);

  const row = product
    ? {
        id: product._id,
        title: product.title,
        desc: product.desc || 'N/A',
        img: product.img,
        categoryId: product?.categoryId?.name || 'N/A',
        subCategoryId: product?.subCategoryId?.name || 'N/A',
        colors: product.colors?.join(', ') || 'N/A',
        size: product.size?.join(', ') || 'N/A',
        price: product.price,
        oldPrice: product.oldPrice,
      }
    : null;

  return { row, loading, hasFetchedOnce, product };
};
