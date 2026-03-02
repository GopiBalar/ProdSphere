import { Button, CircularProgress } from '@mui/material';

function CommonButton({ label, loading = false }) {
  return (
    <Button
      type="submit"
      variant="contained"
      fullWidth
      className="!bg-primary-light animatedButton"
      sx={{
        padding: '12px 0',
        mt: 2,
        '&:hover': {
          backgroundColor: '#2a552a',
        },
      }}
      disabled={loading}
    >
      {loading ? <CircularProgress size={22} className="!text-light" /> : label}
    </Button>
  );
}

export default CommonButton;
