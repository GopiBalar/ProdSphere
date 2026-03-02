import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  createCategoryAPI,
  deleteCategoryAPI,
  getCategoryByIdAPI,
  getCategoryByUserAPI,
  updateCategoryAPI,
} from '../api';

const initialState = {
  categories: [],
  category: null,
  loading: false,
  createCategoryLoading: false,
  error: null,
};

const categorySlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    setCategories: (state, action) => {
      state.categories = action.payload;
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
      .addCase(createCategory.pending, (state) => {
        state.status = 'loading';
        state.createCategoryLoading = true;
        state.error = null;
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.createCategoryLoading = false;
        state.categories = [...state.categories, action.payload.data];
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.status = 'failed';
        state.createCategoryLoading = false;
        state.error = action.error.message;
      })
      .addCase(getCategoryByUser.pending, (state) => {
        state.status = 'loading';
        state.loading = true;
        state.error = null;
      })
      .addCase(getCategoryByUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.loading = false;
        state.categories = action.payload?.data;
      })
      .addCase(getCategoryByUser.rejected, (state, action) => {
        state.status = 'failed';
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(getCategoryById.pending, (state) => {
        state.status = 'loading';
        state.loading = true;
        state.error = null;
      })
      .addCase(getCategoryById.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.loading = false;
        state.category = action.payload?.data;
      })
      .addCase(getCategoryById.rejected, (state, action) => {
        state.status = 'failed';
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateCategory.pending, (state) => {
        state.status = 'loading';
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.loading = false;
        const updatedCategory = action.payload.data || action.payload;
        const index = state.categories.findIndex(
          (category) => category._id === updatedCategory._id
        );
        if (index !== -1) {
          state.categories[index] = updatedCategory;
        }
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.status = 'failed';
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(deleteCategory.pending, (state) => {
        state.status = 'loading';
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.loading = false;
        state.categories = state.categories.filter(
          (category) => category._id !== action.payload.data._id
        );
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.status = 'failed';
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const createCategory = createAsyncThunk('/createCategoryAPI', async (data) => {
  const response = await createCategoryAPI(data);
  return response.data;
});

export const getCategoryByUser = createAsyncThunk('/getCategoryByUserAPI', async (userId) => {
  const response = await getCategoryByUserAPI(userId);
  return response.data;
});

export const getCategoryById = createAsyncThunk('/getCategoryById', async (id) => {
  const response = await getCategoryByIdAPI(id);
  return response.data;
});

export const updateCategory = createAsyncThunk('/updateCategoryAPI', async ({ id, formData }) => {
  const response = await updateCategoryAPI(id, formData);
  return response.data;
});

export const deleteCategory = createAsyncThunk('/deleteCategoryAPI', async (id) => {
  const response = await deleteCategoryAPI(id);
  return response.data;
});

export const { setCategory, setLoading, setError } = categorySlice.actions;
export default categorySlice.reducer;
