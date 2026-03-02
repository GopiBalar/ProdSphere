import { useSelector } from 'react-redux';

export const useUserById = () => {
  const userData = useSelector((state) => state.auth.user);
  const userId = userData?._id;

  const followingCount = userData?.following?.length || 0;
  const followersCount = userData?.followers?.length || 0;

  return { userData, userId, followingCount, followersCount };
};
