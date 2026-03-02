import BackButton from '@/components/BackButton';
import { StyledButton } from '@/components/button/StyledButton';
import AllSubCategory from '@/components/category/AllSubCategory';
import { Box, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import React from 'react';

const AllSubCategoryPage = () => {
  const router = useRouter();
  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <BackButton handleBack={() => router.back()} />
          <Typography variant="h4" className="text-text-primary">
            Sub Category List
          </Typography>
        </Box>

        <StyledButton
          type="submit"
          colorType="save"
          className="animatedButton"
          sx={{
            marginTop: 2,
            width: 'fit-content',
            alignSelf: 'flex-start',
            padding: '8px 16px',
            fontSize: '1rem',
          }}
          onClick={() => {
            router.push('/dashboard/subcategory/create');
          }}
        >
          Create SubCategory
        </StyledButton>
      </Box>
      <AllSubCategory />
    </Box>
  );
};

export default AllSubCategoryPage;
