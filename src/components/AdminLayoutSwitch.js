import { useDispatch } from 'react-redux';
import { Switch } from '@mui/material';
import { changeUserMode } from '@/redux/slices/authSlice';
import { useRouter } from 'next/router';
import { useUserById } from '@/utils/hook/useUserById';

const AdminLayoutSwitch = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { userData: user, userId } = useUserById();
  const adminMode = user?.adminMode || false;

  const handleToggle = () => {
  const newMode = !adminMode;

  dispatch(changeUserMode({ adminMode: newMode, userId }));

  if (newMode) {
    router.push('/dashboard');
  } else {
    router.push('/');
  }
};


  return (
    <Switch
      checked={adminMode}
      onChange={handleToggle}
      sx={{
        '& .MuiSwitch-switchBase.Mui-checked': {
          color: '#F0FDF4',
        },
        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
          backgroundColor: '#F0FDF4',
        },
      }}
    />
  );
};

export default AdminLayoutSwitch;
