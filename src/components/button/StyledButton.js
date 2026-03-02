'use client';
import { Button } from '@mui/material';

export const StyledButton = ({
  variant = 'contained',
  colorType = 'default', // 'cancel' | 'save' | 'default'
  children,
  sx = {},
  ...props
}) => {
  const buttonStyles = {
    default: {
      backgroundColor: 'var(--color-primary-light)',
      color: 'var(--color-light)',
    },
    cancel: {
      backgroundColor: 'var(--color-light)',
      borderColor: 'var(--color-primary-light)',
      color: 'var(--color-primary-light)',
    },
    save: {
      backgroundColor: 'var(--color-primary-light)',
      color: 'var(--color-light)',
    },
  };

  const commonStyles = {
    textTransform: 'capitalize',
    fontSize: '1rem',
    fontWeight: 500,
    width: '100%',
    minHeight: '2.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
    '&.Mui-disabled': {
      opacity: 1,
      color: 'var(--color-light)',
      backgroundColor:
        colorType === 'save'
          ? 'var(--color-primary-light)'
          : colorType === 'cancel'
            ? 'rgba(128, 128, 128, 0.4)'
            : 'var(--color-primary-light)',
    },
  };

  return (
    <Button
      variant={variant}
      sx={{ ...commonStyles, ...buttonStyles[colorType], ...sx }}
      {...props}
    >
      {children}
    </Button>
  );
};
