import React from 'react';
import { Box } from '@mui/material';
import { useSubCategories } from '@/utils/hook/useSubCategories';
import CircularLoading from '../circularLoading/CircularLoading';
import TableCommon from '../TableCommon';
import { getAllSubCategoryColumns } from '@/lib/tableColumns/allSubCategoryColumns';
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { deleteSubCategory } from '@/redux/slices/subCategorySlice';

const AllSubCategory = () => {
  const { subCategories, loading, hasFetchedOnce, rows } = useSubCategories();

  const router = useRouter();
  const dispatch = useDispatch();

  const handleEdit = (row) => {
    router.push(`/dashboard/subcategory/create?editId=${row.id}`);
  };

  const handleDelete = (row) => {
    dispatch(deleteSubCategory(row.id)).then(() => {
      toast.success('Sub Category deleted successfully');
    });
  };

  const columns = getAllSubCategoryColumns(handleEdit, handleDelete);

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
      ) : hasFetchedOnce && subCategories.length === 0 ? (
        <Box sx={{ textAlign: 'center', marginTop: 2 }}>
          <h2>No Sub Category Available</h2>
        </Box>
      ) : (
        subCategories.length > 0 && <TableCommon columns={columns} rows={rows} />
      )}
    </Box>
  );
};

export default AllSubCategory;
