import React from 'react';
import { TextField } from '@mui/material';
import { Controller } from 'react-hook-form';

export default function FormInput({
  name,
  control,
  label,
  type = 'text',
  validation = {},
  errors = {},
  sx = {},
  multiline = false,
  rows = 1,
  disabled = false,
  variant = 'outlined',
  required = false,
  ...props
}) {
  const error =
    name &&
    errors &&
    name.split('.').reduce((acc, key) => (acc && acc[key] ? acc[key] : null), errors);

  return (
    <Controller
      name={name}
      control={control}
      rules={validation}
      render={({ field }) => (
        <TextField
          {...field}
          fullWidth
          label={label}
          type={type}
          disabled={disabled}
          multiline={multiline}
          rows={rows}
          required={required}
          // error={!!errors?.[name]}
          // helperText={errors?.[name]?.message}
          error={!!error}
          helperText={error?.message}
          variant={variant}
          sx={{
            mt: 2,
            '& .MuiInputBase-root': {
              backgroundColor: 'var(--color-light)',
            },
            '& .MuiInput-underline:before': {
              borderBottom: '1px solid var(--color-secondary)',
            },
            '& .MuiInput-underline:hover:not(.Mui-disabled):before': {
              borderBottom: '1px solid var(--color-secondary)',
            },
            '& .MuiInput-underline:after': {
              borderBottom: '2px solid var(--color-primary-light)',
            },
            ...sx,
          }}
          {...props}
        />
      )}
    />
  );
}
