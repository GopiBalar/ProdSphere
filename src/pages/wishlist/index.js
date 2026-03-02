'use client';
import React from 'react';
import { useAllProducts } from '@/utils/hook/useAllProducts';
import { useUserById } from '@/utils/hook/useUserById';
import ProductGridSection from '@/components/Home/ProductGridSection';
import { useWishlist } from '@/utils/hook/useWishlist';

const WishlistPage = () => {
  const { allProducts, allProductsLoading } = useAllProducts();
  const { userData } = useUserById();

  const { wishlistMap, handleToggleWishlist } = useWishlist(userData);

  const wishlistProductIds = userData?.wishlist || [];

  const wishlistProducts = allProducts.filter((product) =>
    wishlistProductIds.includes(product._id)
  );

  return (
    <ProductGridSection
      title="My Wishlist"
      products={wishlistProducts}
      loading={allProductsLoading}
      toggleWishlist={(productId) => {
        handleToggleWishlist(productId);
      }}
      wishlistMap={wishlistMap}
    />
  );
};

export default WishlistPage;
