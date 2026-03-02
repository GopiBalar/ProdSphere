'use client';
import React, { useEffect } from 'react';
import { Box, IconButton } from '@mui/material';
import { Add, Remove } from '@mui/icons-material';
import { useFieldArray, useFormContext } from 'react-hook-form';
import FormInput from './FormInput';

const DynamicFieldArray = ({ control, name, label, register, errors }) => {
  const { fields, append, remove } = useFieldArray({ control, name });
  const { setError, getValues, clearErrors } = useFormContext();

  useEffect(() => {
    if (fields.length === 0) {
      append('');
    }
  }, [fields, append]);

  const handleAppend = () => {
    const values = getValues(name);
    const lastValue = values?.[fields.length - 1];

    if (!lastValue || lastValue.trim() === '') {
      setError(`${name}.${fields.length - 1}`, {
        type: 'manual',
        message: `${label} is required`,
      });
    } else {
      clearErrors(`${name}.${fields.length - 1}`);
      append('');
    }
  };

  return (
    <Box>
      {fields.map((field, index) => (
        <Box key={field.id} sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
          <FormInput
            control={control}
            name={`${name}.${index}`}
            type="text"
            label={`${label} ${index + 1}`}
            placeholder={`Enter ${label.toLowerCase()} ${index + 1}`}
            fullWidth
            errors={errors}
            validation={{
              validate: (value) => {
                const values = getValues(name);
                const isFilled = values.some((v) => v && v.trim() !== '');
                if (!isFilled) return true;
                return value?.trim() !== '' || `${label} is required`;
              },
            }}
          />

          {fields.length > 1 && (
            <IconButton
              onClick={() => remove(index)}
              className="!bg-error !text-background"
              sx={{
                width: '22px',
                height: '22px',
              }}
            >
              <Remove size="small" />
            </IconButton>
          )}

          {index === fields.length - 1 && (
            <IconButton
              onClick={handleAppend}
              className="!bg-primary-dark !text-background"
              sx={{
                width: '22px',
                height: '22px',
              }}
            >
              <Add size="small" />
            </IconButton>
          )}
        </Box>
      ))}
    </Box>
  );
};

export default DynamicFieldArray;
