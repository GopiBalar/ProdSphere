import { Box, Container, Divider, Grid, Paper, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import FormInput from '../FormInput';
import { FormProvider, useForm } from 'react-hook-form';
import { StyledButton } from '../button/StyledButton';
import { subCategoryFormFields } from '@/lib/data/subCategotyField';
import FileUpload from '../FileUpload';
import SelectInput from '../SelectInput';
import { useDispatch } from 'react-redux';
import {
  createSubCategory,
  getSubCategoryById,
  updateSubCategory,
} from '@/redux/slices/subCategorySlice';
import { toast } from 'react-toastify';
import { useRouter } from 'next/router';
import CircularLoading from '../circularLoading/CircularLoading';
import { useUserById } from '@/utils/hook/useUserById';
import { useCategories } from '@/utils/hook/useCategories';
import { useSubCategories } from '@/utils/hook/useSubCategories';
import getCroppedImg from '@/utils/image/cropImage';

const CreateSubCategory = () => {
  const { userId } = useUserById();
  const { categories } = useCategories();
  const { createSubCategoryLoading, updateSubCategoryLoading } = useSubCategories();

  const router = useRouter();
  const dispatch = useDispatch();
  const { editId } = router.query;
  const [originalImage, setOriginalImage] = useState(null);
  const [croppedImage, setCroppedImage] = useState(null);
  const [originalUrl, setOriginalUrl] = useState(originalImage);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const methods = useForm({
    defaultValues: {
      name: '',
      description: '',
      category: '',
      status: '',
      subImgOriginal: null,
      subImgCropped: null,
    },
  });
  const {
    register,
    setValue,
    watch,
    clearErrors,
    control,
    reset,
    formState: { errors },
  } = methods;

  useEffect(() => {
    register('subImgOriginal', {
      validate: (value) => (value && value.length > 0) || 'Sub category Original Image is required',
    });
  }, [register]);

  useEffect(() => {
    if (editId) {
      dispatch(getSubCategoryById(editId)).then((res) => {
        if (res?.payload?.data) {
          const subCategory = res.payload.data;
          setOriginalImage(subCategory?.imgOriginal);
          setCroppedImage(subCategory?.imgCropped);
          reset({
            name: subCategory.name,
            description: subCategory.desc,
            category: subCategory.categoryId?._id,
            status: subCategory.status,
            subImgCropped: subCategory.imgCropped ? [subCategory.imgCropped] : null,
            subImgOriginal: subCategory.imgOriginal ? [subCategory.imgOriginal] : null,
          });
        }
      });
    }
  }, [editId, dispatch, reset]);

  const onSubmit = async (data) => {
    const originalImgName = 'subImgOriginal';
    const croppedImgName = 'subImgCropped';

    const croppedFiled = await getCroppedImg(originalUrl, croppedAreaPixels);

    setValue(croppedImgName, [croppedFiled], { shouldValidate: true });
    const originalFile = watch(originalImgName)?.[0];
    const croppedFile = watch(croppedImgName)?.[0];

    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('desc', data.description);
    formData.append('categoryId', data.category);
    formData.append('status', data.status);
    if (originalFile) formData.append('imgOriginal', originalFile);
    if (croppedFile) formData.append('imgCropped', croppedFile);

    formData.append('userId', userId || '');
    let result;
    if (editId) {
      result = await dispatch(updateSubCategory({ id: editId, formData }));
    } else {
      result = await dispatch(createSubCategory(formData));
    }

    if (result) {
      toast.success(
        editId ? 'SubCategory updated successfully' : 'SubCategory created successfully'
      );
      reset();
      clearErrors(croppedImgName);
      router.push('/dashboard/subcategory');
    }
  };

  const handleFormSubmit = async (data) => {
    onSubmit(data);
  };

  return (
    <Container maxWidth="md">
      <Paper
        elevation={4}
        sx={{
          px: { xs: 3, md: 6 },
          py: 5,
          borderRadius: 4,
          backgroundColor: 'rgba(255,255,255,0.94)',
          boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          className="text-primary-light"
          sx={{ textAlign: 'center', mb: 1 }}
        >
          {editId ? 'Edit SubCategory' : 'Create SubCategory'}
        </Typography>

        <Typography variant="subtitle1" sx={{ textAlign: 'center', mb: 2, color: '#777' }}>
          Bring your subcategory to life with a message and a memory.
        </Typography>
        <Divider sx={{ mb: 4 }} />
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid size={12}>
            <FormProvider {...methods}>
              <Box
                component="form"
                onSubmit={methods.handleSubmit(handleFormSubmit)}
                sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}
              >
                {subCategoryFormFields.map((field) => {
                  let fieldOptions = field.options;

                  if (field.name === 'category') {
                    fieldOptions = categories;
                  }

                  if (field.type === 'select') {
                    return (
                      <SelectInput
                        key={field.name}
                        control={control}
                        name={field.name}
                        label={field.label}
                        options={fieldOptions}
                        validation={field.validation}
                      />
                    );
                  }

                  return (
                    <FormInput
                      key={field.name}
                      control={control}
                      name={field.name}
                      label={field.label}
                      validation={field.validation}
                      multiline={field.multiline}
                      rows={field.rows}
                      errors={errors}
                    />
                  );
                })}

                <FileUpload
                  name="subImg"
                  label="Upload Image"
                  setValue={setValue}
                  watch={watch}
                  clearErrors={clearErrors}
                  errors={errors}
                  originalImage={originalImage}
                  croppedImage={croppedImage}
                  originalUrl={originalUrl}
                  setOriginalUrl={setOriginalUrl}
                  croppedAreaPixels={croppedAreaPixels}
                  setCroppedAreaPixels={setCroppedAreaPixels}
                />

                <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                  <StyledButton
                    colorType="cancel"
                    fullWidth
                    variant="outlined"
                    onClick={() => reset()}
                  >
                    Cancel
                  </StyledButton>
                  <StyledButton
                    type="submit"
                    colorType="save"
                    fullWidth
                    disabled={createSubCategoryLoading || updateSubCategoryLoading}
                  >
                    {(updateSubCategoryLoading || createSubCategoryLoading) && <CircularLoading />}
                    {editId ? 'Update SubCategory' : 'Create SubCategory'}
                  </StyledButton>
                </Box>
              </Box>
            </FormProvider>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default CreateSubCategory;
