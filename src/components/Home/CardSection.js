'use client';
import React from 'react';
import { useAllProducts } from '@/utils/hook/useAllProducts';
import { useUserById } from '@/utils/hook/useUserById';
import ProductGridSection from './ProductGridSection';
import { useWishlist } from '@/utils/hook/useWishlist';

function CardSection() {
  const { allProducts, allProductsLoading, hasFetchedOnce } = useAllProducts();
  const { userData: user } = useUserById();
  const { wishlistMap, handleToggleWishlist } = useWishlist(user);

  return (
    <ProductGridSection
      title="Discover What’s New"
      products={allProducts}
      loading={allProductsLoading && !hasFetchedOnce}
      toggleWishlist={handleToggleWishlist}
      wishlistMap={wishlistMap}
    />
  );
}

export default CardSection;
