import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  changeModeAPI,
  followUnfollowUserAPI,
  getAllUsersAPI,
  getUserByIdAPI,
  registerUserAPI,
  toggleWishlistAPI,
  updateUserProfileAPI,
} from '../api';

const initialState = {
  user: null,
  allUser: null,
  singleUser: null,
  singleUserLoading: false,
  loading: false,
  updateProfileLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.status = 'loading';
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed';
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateUserProfile.pending, (state) => {
        state.status = 'loading';
        state.updateProfileLoading = true;
        state.error = null;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.updateProfileLoading = false;
        state.user = action.payload.data;
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.status = 'failed';
        state.updateProfileLoading = false;
        state.error = action.error.message;
      })
      .addCase(changeUserMode.pending, (state) => {
        state.status = 'loading';
        state.loading = true;
        state.error = null;
      })
      .addCase(changeUserMode.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.loading = false;
        state.user = action.payload.data;
      })
      .addCase(changeUserMode.rejected, (state, action) => {
        state.status = 'failed';
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchAllUsers.pending, (state) => {
        state.status = 'loading';
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.loading = false;
        state.allUser = action.payload;
      })
      .addCase(fetchAllUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(followUnfollowUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(followUnfollowUser.fulfilled, (state, action) => {
        state.loading = false;
        const { targetUserId, following } = action.payload;
        if (state.user) {
          state.user.following = following;
        }
      })
      .addCase(followUnfollowUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(toggleWishlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(toggleWishlist.fulfilled, (state, action) => {
        state.loading = false;
        const { productId } = action.payload;
        if (state.user) {
          state.user.wishlist = state.user.wishlist.includes(productId)
            ? state.user.wishlist.filter((id) => id !== productId)
            : [...state.user.wishlist, productId];
        }
      })
      .addCase(toggleWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(getUserById.pending, (state) => {
        state.singleUserLoading = true;
        state.error = null;
      })
      .addCase(getUserById.fulfilled, (state, action) => {
        state.singleUserLoading = false;
        state.singleUser = action.payload.data;
      })
      .addCase(getUserById.rejected, (state, action) => {
        state.singleUserLoading = false;
        state.error = action.error.message;
      });
  },
});

export const registerUser = createAsyncThunk('auth/registerUserAPI', async (formData) => {
  const response = await registerUserAPI(formData);
  return response.data;
});

export const updateUserProfile = createAsyncThunk('auth/updateUserProfileAPI', async (payload) => {
  const response = await updateUserProfileAPI(payload);
  return response.data;
});

export const changeUserMode = createAsyncThunk('auth/changeUserModeAPI', async (data) => {
  const response = await changeModeAPI(data);
  return response.data;
});

export const fetchAllUsers = createAsyncThunk('auth/getAllUsersAPI', async () => {
  const response = await getAllUsersAPI();
  return response.data;
});

export const toggleWishlist = createAsyncThunk(
  'user/toggleWishlist',
  async ({ userId, productId }) => {
    const response = await toggleWishlistAPI({ userId, productId });
    return response.data;
  }
);

export const followUnfollowUser = createAsyncThunk(
  'auth/followUnfollowUser',
  async ({ userId, targetUserId }) => {
    const response = await followUnfollowUserAPI({ userId, targetUserId });
    return { targetUserId, following: response.data.following };
  }
);

export const getUserById = createAsyncThunk('auth/getUserByIdAPI', async (id) => {
  const response = await getUserByIdAPI(id);
  return response.data;
});

export const { setUser, setLoading } = authSlice.actions;
export default authSlice.reducer;
