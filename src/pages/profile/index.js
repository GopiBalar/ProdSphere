'use client';
import React, { useEffect, useRef, useState } from 'react';
import { Container, Paper, Typography, Box, Avatar, IconButton, Divider } from '@mui/material';
import { Edit } from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import FormInput from '@/components/FormInput';
import { useDispatch, useSelector } from 'react-redux';
import { updateUserProfile } from '@/redux/slices/authSlice';
import { formFields } from '@/lib/data/profileField';
import { StyledButton } from '@/components/button/StyledButton';
import { useUserById } from '@/utils/hook/useUserById';
import { useAllProductsByUser } from '@/utils/hook/useAllProductsByUser';

export default function Profile() {
  const { userData: user } = useUserById();
  const updateProfileLoading = useSelector((state) => state.auth.updateProfileLoading);
  const [selectedImgUrl, setSelectedImgUrl] = useState('/default-avatar.png');
  const [selectedFile, setSelectedFile] = useState(null);
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const { totalProducts } = useAllProductsByUser(user?._id);

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      image: '',
    },
  });

  useEffect(() => {
    if (user) {
      setValue('name', user.name || '');
      setValue('email', user.email || '');

      if (user.image) {
        setSelectedImgUrl(user.image);
      }
    }
  }, [user, reset, setValue]);

  const handleClose = () => {
    reset({
      name: user.name || '',
      email: user.email || '',
      image: user.image || null,
    });
    setSelectedFile(null);
    setSelectedImgUrl(user.image || '/default-avatar.png');
  };

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('email', data.email);
      if (selectedFile) {
        formData.append('image', selectedFile);
      }
      formData.append('userId', user._id || '');

      const result = await dispatch(updateUserProfile(formData));
      if (result) {
        setSelectedFile(null);
        toast.success('Profile updated successfully!');
      }
    } catch (error) {
      toast.error('Failed to update profile123');
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setSelectedImgUrl(URL.createObjectURL(file)); // preview selected image
      setValue('image', file); // set image in form data
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper elevation={4} className="!bg-light" sx={{ p: 4, borderRadius: 3 }}>
          <Typography
            variant="h5"
            fontWeight="bold"
            className="text-primary-light"
            align="center"
            gutterBottom
          >
            Edit Profile
          </Typography>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Box
              sx={{
                position: 'relative',
                width: 90,
                height: 90,
                mx: 'auto',
                mb: 2,
                '&:hover .avatar-img': {
                  opacity: 0.8,
                  boxShadow: '0 0 0 2px',
                },
                '&:hover .edit-icon': {
                  opacity: 1,
                },
              }}
              onClick={() => fileInputRef.current.click()}
            >
              <Avatar
                src={selectedImgUrl}
                alt={user?.name || 'User Avatar'}
                sx={{
                  width: 90,
                  height: 90,
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  border: '2px solid transparent',
                }}
                className="avatar-img"
              />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleImageChange}
              />
              <IconButton
                className="edit-icon !text-primary-dark"
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  borderRadius: '50%',
                  p: 0.8,
                  opacity: 0,
                  transition: 'all 0.3s ease',
                  zIndex: 1,
                }}
              >
                <Edit fontSize="small" />
              </IconButton>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleImageChange}
              />
            </Box>

            <Box display="flex" justifyContent="space-around" textAlign="center">
              <Box>
                <Typography variant="h6">{user?.followers?.length || 0}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Followers
                </Typography>
              </Box>
              <Box>
                <Typography variant="h6">{user?.following?.length || 0}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Following
                </Typography>
              </Box>
              {totalProducts !== 0 && (
                <Box>
                  <Typography variant="h6">{totalProducts}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Products
                  </Typography>
                </Box>
              )}
            </Box>
            <Divider sx={{ my: 3 }} />

            <Box>
              {formFields.map((field) => (
                <FormInput
                  control={control}
                  key={field.name}
                  name={field.name}
                  label={field.label}
                  type={field.type || 'text'}
                  validation={field.validation}
                  errors={errors}
                  disabled={field.disabled}
                  variant="outlined"
                />
              ))}

              <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                <StyledButton colorType="cancel" fullWidth variant="outlined" onClick={handleClose}>
                  cancel
                </StyledButton>
                <StyledButton
                  type="submit"
                  colorType="save"
                  fullWidth
                  className="animatedButton"
                  disabled={updateProfileLoading}
                >
                  {updateProfileLoading ? 'Saving...' : 'Save Changes'}
                </StyledButton>
              </Box>
            </Box>
          </form>
        </Paper>
      </Container>
    </Box>
  );
}
