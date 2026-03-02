import React from 'react';
import { Box } from '@mui/material';
import TableCommon from '../TableCommon';
import { allCategoryColumns } from '@/lib/tableColumns/allCategoryColumns';
import CircularLoading from '../circularLoading/CircularLoading';
import { useCategories } from '@/utils/hook/useCategories';
import { useRouter } from 'next/router';
import { deleteCategory } from '@/redux/slices/categorySlice';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';

const AllCategory = () => {
  const { rows, loading, categories, hasFetchedOnce } = useCategories();
  const router = useRouter();
  const dispatch = useDispatch();

  const handleEdit = (row) => {
    router.push(`/dashboard/category/create?editId=${row.id}`);
  };

  const handleDelete = async (row) => {
    await dispatch(deleteCategory(row.id)).then((res) =>
      toast.success('Category deleted successfully')
    );
  };

  const columns = allCategoryColumns(handleEdit, handleDelete);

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
      ) : hasFetchedOnce && categories?.length === 0 ? (
        <Box sx={{ textAlign: 'center', marginTop: 2 }}>
          <h2>No Category Available</h2>
        </Box>
      ) : (
        categories && <TableCommon columns={columns} rows={rows} />
      )}
    </Box>
  );
};

export default AllCategory;
