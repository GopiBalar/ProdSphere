import React, { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Box, Container, Typography, Paper, Divider } from '@mui/material';
import { StyledButton } from '@/components/button/StyledButton';
import { productFormFields } from '@/lib/data/productFormField';
import FormInput from '@/components/FormInput';
import FileUpload from '../FileUpload';
import DynamicFieldArray from '../DynamicFieldArray';
import { useDispatch } from 'react-redux';
import { createProduct, getProductById, updateProduct } from '@/redux/slices/productSlice';
import SelectInput from '../SelectInput';
import { toast } from 'react-toastify';
import { useRouter } from 'next/router';
import CircularLoading from '../circularLoading/CircularLoading';
import { useUserById } from '@/utils/hook/useUserById';
import { useCategories } from '@/utils/hook/useCategories';
import { useSubCategories } from '@/utils/hook/useSubCategories';
import { useProducts } from '@/utils/hook/useProducts';
import getCroppedImg from '@/utils/image/cropImage';

const CreateProducts = () => {
  const router = useRouter();
  const { userId } = useUserById();
  const { categories } = useCategories();
  const { subCategories } = useSubCategories();
  const { createProductLoading, updateProductLoading } = useProducts();
  const dispatch = useDispatch();
  const { editId } = router.query;
  const [originalImage, setOriginalImage] = useState(null);
  const [croppedImage, setCroppedImage] = useState(null);
  const [originalUrl, setOriginalUrl] = useState(originalImage);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const methods = useForm({
    defaultValues: {
      colors: [''],
      size: [''],
      title: '',
      desc: '',
      category: '',
      subCategory: '',
      price: '',
      oldPrice: '',
      imgOriginal: null,
      imgCropped: null,
      discount: 0,
    },
  });
  const {
    register,
    setValue,
    watch,
    clearErrors,
    control,
    reset,
    trigger,
    formState: { errors },
  } = methods;

  useEffect(() => {
    register('imgOriginal', {
      validate: (value) => (value && value.length > 0) || 'Product Original Image is required',
    });
  }, [register]);

  useEffect(() => {
    if (editId) {
      dispatch(getProductById(editId)).then((res) => {
        if (res?.payload?.data) {
          const product = res.payload.data;
          setOriginalImage(product?.imgOriginal);
          setCroppedImage(product?.imgCropped);

          reset({
            title: product.title,
            desc: product.desc,
            category: product.categoryId?._id,
            subCategory: product.subCategoryId?._id,
            colors: product.colors || [''],
            size: product.size || [''],
            price: product.price,
            oldPrice: product.oldPrice,
            discount: product.discount,
            imgOriginal: null,
            imgCropped: null,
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
    formData.append('title', data.title);
    formData.append('desc', data.desc);
    if (originalFile) formData.append('imgOriginal', originalFile);
    if (croppedFile) formData.append('imgCropped', croppedFile);
    formData.append('categoryId', data.category);
    formData.append('subCategoryId', data.subCategory);
    formData.append('colors', data.colors);
    formData.append('size', data.size);
    formData.append('price', data.price);
    formData.append('oldPrice', data.oldPrice);
    formData.append('discount', data.discount);
    formData.append('userId', userId);

    let result;
    if (editId) {
      result = await dispatch(updateProduct({ id: editId, formData }));
    } else {
      result = await dispatch(createProduct(formData));
    }

    if (result) {
      toast.success(editId ? 'Product updated successfully' : 'Product created successfully');
      reset();
      clearErrors(croppedImgName);
      router.push('/dashboard/products');
    }
  };

  const handleFormSubmit = async (data) => {
    const originalValid = await trigger('imgOriginal');
    const croppedValid = await trigger('imgCropped');

    if (!originalValid && !croppedValid) return;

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
          {editId ? 'Edit Product' : 'Create Product'}
        </Typography>

        <Typography variant="subtitle1" sx={{ textAlign: 'center', mb: 2, color: '#777' }}>
          Bring your product to life with a message and a memory.
        </Typography>

        <Divider sx={{ mb: 4 }} />
        <FormProvider {...methods}>
          <Box
            component="form"
            onSubmit={methods.handleSubmit(handleFormSubmit)}
            sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}
          >
            {productFormFields
              .filter((field) => field.name !== 'colors' && field.name !== 'size')
              .map((field) => {
                let fieldOptions = field.options;

                if (field.name === 'category') {
                  fieldOptions = categories;
                }

                if (field.name === 'subCategory') {
                  fieldOptions = subCategories;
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
                    control={control}
                    key={field.name}
                    name={field.name}
                    type={field.type || 'text'}
                    label={field.label}
                    placeholder={field.placeholder}
                    rows={field.rows || 1}
                    fullWidth
                    multiline={field.type === 'textarea'}
                    errors={errors}
                    validation={field.validation}
                  />
                );
              })}

            <DynamicFieldArray
              control={control}
              name="colors"
              label="Colors"
              register={methods.register}
              errors={methods.formState.errors}
            />

            <DynamicFieldArray
              control={control}
              name="size"
              label="Sizes"
              register={methods.register}
              errors={methods.formState.errors}
            />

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
              <StyledButton colorType="cancel" fullWidth variant="outlined" onClick={() => reset()}>
                Cancel
              </StyledButton>
              <StyledButton
                type="submit"
                colorType="save"
                fullWidth
                disabled={createProductLoading || updateProductLoading}
              >
                {(updateProductLoading || createProductLoading) && <CircularLoading />}
                {editId ? 'Update Product' : 'Create Product'}
              </StyledButton>
            </Box>
          </Box>
        </FormProvider>
      </Paper>
    </Container>
  );
};

export default CreateProducts;
