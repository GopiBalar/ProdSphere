import { Box, Grid, Paper, Typography } from '@mui/material';
import CategoryIcon from '@mui/icons-material/Category';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PeopleIcon from '@mui/icons-material/People';
import Link from 'next/link';
import TrendingFlatIcon from '@mui/icons-material/TrendingFlat';
import { useProducts } from '@/utils/hook/useProducts';
import { useCategories } from '@/utils/hook/useCategories';
import { useUsers } from '@/utils/hook/useUsers';

const OverviewCards = () => {
  const { products, loading } = useProducts();
  const { categories, loading: categoryLoading } = useCategories();
  const { count: userCount } = useUsers();

  return (
    <Box sx={{ paddingTop: 2 }}>
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Paper
            elevation={3}
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '100%',
            }}
          >
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="h6">Products</Typography>
                <Typography variant="body2">
                  {' '}
                  Total Products: {loading ? '...' : products?.length || 0}
                </Typography>
              </Box>
              <ShoppingCartIcon fontSize="large" />
            </Box>
            <Box mt={1}>
              <Link
                href="/dashboard/products"
                passHref
                className="!text-primary-dark flex flex-wrap gap-1"
              >
                <Typography variant="body" sx={{ cursor: 'pointer' }}>
                  See all products
                </Typography>
                <TrendingFlatIcon />
              </Link>
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Paper
            elevation={3}
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '100%',
            }}
          >
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="h6">Categories</Typography>
                <Typography variant="body2">
                  Total Categories: {categoryLoading ? '...' : categories?.length || 0}
                </Typography>
              </Box>
              <CategoryIcon fontSize="large" />
            </Box>
            <Box mt={1}>
              <Link
                href="/dashboard/category"
                passHref
                className="!text-primary-dark flex flex-wrap gap-1"
              >
                <Typography
                  variant="body"
                  className="!text-primary-dark"
                  sx={{ cursor: 'pointer' }}
                >
                  See all categories
                </Typography>
                <TrendingFlatIcon />
              </Link>
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Paper
            elevation={3}
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '100%',
            }}
          >
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="h6">Users</Typography>
                <Typography variant="body2">Registered Users: {userCount}</Typography>
              </Box>
              <PeopleIcon fontSize="large" />
            </Box>
            <Box mt={1}>
              <Link
                href="/dashboard/users"
                passHref
                className="!text-primary-dark flex flex-wrap gap-1"
              >
                <Typography
                  variant="body"
                  className="!text-primary-dark"
                  sx={{ cursor: 'pointer' }}
                >
                  See all users
                </Typography>
                <TrendingFlatIcon />
              </Link>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default OverviewCards;
