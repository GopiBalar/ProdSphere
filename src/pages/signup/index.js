'use client';
import React, { useState } from 'react';
import { Container, Typography, Box, Paper } from '@mui/material';
import { useForm } from 'react-hook-form';
import FormInput from '@/components/FormInput';
import { Fields } from '@/lib/data/registerField';
import CommonButton from '@/components/CommonButton';
import Link from 'next/link';
import { toast } from 'react-toastify';
import { signIn } from 'next-auth/react';
import GoogleButton from '@/components/GoogleButton';
import { registerUser } from '@/redux/slices/authSlice';
import { useDispatch } from 'react-redux';

export default function SignUp() {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const onSubmit = async (data) => {
    try {
      const res = await dispatch(registerUser(data));
      if (res) {
        await signIn('credentials', {
          email: data.email,
          password: data.password,
          callbackUrl: '/',
        });
        toast.success('Sign up successful! Please log in.');
        reset();
      } else {
        toast.error(res.error || 'Sign up failed');
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper elevation={4} className="!bg-light" sx={{ padding: 4, borderRadius: 3 }}>
          <Typography
            variant="h5"
            fontWeight="bold"
            className="text-primary-light"
            align="center"
            gutterBottom
          >
            Create Your Account
          </Typography>

          <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
            {Fields.map((field) => (
              <FormInput
                control={control}
                key={field.name}
                name={field.name}
                label={field.label}
                type={field.type}
                validation={field.validation}
                errors={errors}
              />
            ))}
            <CommonButton label={'Sign Up'} loading={isLoading} />
          </Box>
          <GoogleButton />
          <Typography variant="body2" align="center" sx={{ mt: 2 }}>
            Already have an account?{' '}
            <Link
              href="/login"
              className="text-primary-light"
              style={{
                fontWeight: 'bold',
                textDecoration: 'none',
              }}
            >
              Login Now
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
