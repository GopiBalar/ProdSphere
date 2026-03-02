import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import CircularLoading from '../circularLoading/CircularLoading';
import ProductCard from '../ProductCard';

const ProductGridSection = ({
  title = 'Products',
  products = [],
  loading = false,
  showEmptyText = true,
  toggleWishlist = () => {},
  wishlistMap = {},
  gridSize = { xs: 12, sm: 6, md: 4, lg: 2.4 },
}) => {
  return (
    <Box sx={{ p: 5, textAlign: 'center', background: 'transparent' }}>
      <Typography variant="h4" fontWeight="bold" sx={{ mb: 4 }}>
        {title}
      </Typography>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <CircularLoading size={40} />
        </Box>
      ) : products.length === 0 ? (
        showEmptyText && <Typography>No products found.</Typography>
      ) : (
        <Grid container justifyContent="center" alignItems="stretch" spacing={3}>
          {products.map((product) => (
            <Grid key={product._id} size={gridSize}>
              <ProductCard
                product={product}
                isWishlist={wishlistMap[product._id] || false}
                toggleWishlist={() => toggleWishlist(product._id)}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default ProductGridSection;
