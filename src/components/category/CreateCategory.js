import { categoryFormFields } from '@/lib/data/categoryField';
import { Box, Container, Divider, Grid, Paper, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import FormInput from '../FormInput';
import { useForm } from 'react-hook-form';
import { StyledButton } from '../button/StyledButton';
import SelectInput from '../SelectInput';
import FileUpload from '../FileUpload';
import { useDispatch, useSelector } from 'react-redux';
import { createCategory, getCategoryById, updateCategory } from '@/redux/slices/categorySlice';
import { toast } from 'react-toastify';
import { useRouter } from 'next/router';
import CircularLoading from '../circularLoading/CircularLoading';
import { useUserById } from '@/utils/hook/useUserById';
import getCroppedImg from '@/utils/image/cropImage';

const CreateCategory = () => {
  const { userId } = useUserById();
  const createCategoryLoading = useSelector((state) => state.category.createCategoryLoading);
  const router = useRouter();
  const dispatch = useDispatch();
  const { editId } = router.query;
  const [originalImage, setOriginalImage] = useState(null);
  const [croppedImage, setCroppedImage] = useState(null);
  const [originalUrl, setOriginalUrl] = useState(originalImage);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    clearErrors,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      description: '',
      imgOriginal: null,
      imgCropped: null,
      status: '',
    },
    mode: 'onBlur',
  });

  useEffect(() => {
    register('imgOriginal', {
      validate: (value) => (value && value.length > 0) || 'Category Original Image is required',
    });
  }, [register]);

  useEffect(() => {
    if (editId) {
      dispatch(getCategoryById(editId)).then((response) => {
        if (response?.payload?.data) {
          const category = response.payload.data;
          setOriginalImage(category?.imgOriginal);
          setCroppedImage(category?.imgCropped);

          reset({
            name: category.name,
            description: category.desc,
            status: category.status,
            imgCropped: null,
            imgOriginal: null,
          });
        }
      });
    }
  }, [editId, dispatch, reset]);

  const onSubmit = async (data) => {
    const originalImgName = 'imgOriginal';
    const croppedImgName = 'imgCropped';

    const croppedFiled = await getCroppedImg(originalUrl, croppedAreaPixels);

    setValue(croppedImgName, [croppedFiled], { shouldValidate: true });
    const originalFile = watch(originalImgName)?.[0];
    const croppedFile = watch(croppedImgName)?.[0];

    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('desc', data.description);
    formData.append('status', data.status);
    if (originalFile) formData.append('imgOriginal', originalFile);
    if (croppedFile) formData.append('imgCropped', croppedFile);

    formData.append('userId', userId || '');

    let result;

    if (editId) {
      result = await dispatch(updateCategory({ id: editId, formData }));
    } else {
      result = await dispatch(createCategory(formData));
    }
    if (result) {
      toast.success(editId ? 'Update category successfully!' : 'Create category successfully!');
      reset();
      clearErrors(croppedImgName);
      router.push('/dashboard/category');
    }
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
          {editId ? 'Edit Category' : 'Create Category'}
        </Typography>

        <Typography variant="subtitle1" sx={{ textAlign: 'center', mb: 2, color: '#777' }}>
          {editId
            ? 'Update your category details.'
            : 'Bring your category to life with a message and a memory.'}
        </Typography>

        <Divider sx={{ mb: 4 }} />
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid size={12}>
            <form onSubmit={handleSubmit(onSubmit)}>
              {categoryFormFields.map((field) => {
                let fieldOptions = field.options;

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
                    control={control}
                    key={field.name}
                    name={field.name}
                    label={field.label}
                    type={field.type}
                    validation={field.validation}
                    rows={field.rows}
                    multiline={field.multiline}
                    errors={errors}
                  />
                );
              })}

              <FileUpload
                name="img"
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
                  disabled={createCategoryLoading}
                >
                  {createCategoryLoading && <CircularLoading />}
                  Submit
                </StyledButton>
              </Box>
            </form>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default CreateCategory;
