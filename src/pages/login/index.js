'use client';
import React, { useState } from 'react';
import { Container, Typography, Box, Paper, Button } from '@mui/material';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { Fields } from '@/lib/data/loginField';
import FormInput from '@/components/FormInput';
import CommonButton from '@/components/CommonButton';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { toast } from 'react-toastify';
import GoogleButton from '@/components/GoogleButton';

export default function Login() {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data) => {
    const { email, password } = data;

    try {
      const res = await signIn('credentials', {
        redirect: false,
        email,
        password,
      });

      if (res.ok) {
        toast.success('Login successful!');
        router.push('/');
        reset();
      } else {
        toast.error(res.error || 'Login failed');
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
            Login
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
            <CommonButton label={'Login'} loading={isLoading} />
          </Box>
          <GoogleButton />
          <Typography variant="body2" align="center" sx={{ mt: 2 }}>
            Create a New account?{' '}
            <Link
              href="/signup"
              className="text-primary-light"
              style={{
                fontWeight: 'bold',
                textDecoration: 'none',
              }}
            >
              Sign Up
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
