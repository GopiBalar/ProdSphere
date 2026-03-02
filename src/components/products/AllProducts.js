import React from 'react';
import { Box } from '@mui/material';
import TableCommon from '../TableCommon';
import CircularLoading from '../circularLoading/CircularLoading';
import { useRouter } from 'next/router';
import { getColumns } from '@/lib/tableColumns/allProductsColumns';
import { useProducts } from '@/utils/hook/useProducts';
import { useDispatch } from 'react-redux';
import { deleteProduct } from '@/redux/slices/productSlice';
import { toast } from 'react-toastify';

const AllProducts = () => {
  const { rows, loading, hasFetchedOnce, products } = useProducts();
  const router = useRouter();
  const dispatch = useDispatch();

  const handleEdit = (row) => {
    router.push(`/dashboard/products/create?editId=${row.id}`);
  };

  const handleDelete = (row) => {
    dispatch(deleteProduct(row.id)).then(() => {
      toast.success('Product deleted successfully');
    });
  };

  const columns = getColumns(handleEdit, handleDelete);

  return (
    <Box sx={{ padding: 2 }}>
      {loading ? (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 2,
            height: '60vh',
          }}
        >
          <CircularLoading size={40} color="!text-primary-light" />
        </Box>
      ) : hasFetchedOnce && products?.length === 0 ? (
        <Box sx={{ textAlign: 'center', marginTop: 2 }}>
          <h2>No Products Available</h2>
        </Box>
      ) : (
        products.length > 0 && <TableCommon columns={columns} rows={rows} />
      )}
    </Box>
  );
};

export default AllProducts;
