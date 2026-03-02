import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  createSubCategoryAPI,
  deleteSubCategoryAPI,
  getSubCategoryByIdAPI,
  getSubCategoryByUserAPI,
  updateSubCategoryAPI,
} from '../api';

const initialState = {
  subCategories: [],
  subCategory: null,
  createSubCategoryLoading: false,
  updateSubCategoryLoading: false,
  deleteSubCategoryLoading: false,
  loading: false,
  error: null,
};

const subCategorySlice = createSlice({
  name: 'subCategories',
  initialState,
  reducers: {
    setSubCategory: (state, action) => {
      state.subCategories = action.payload;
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
      .addCase(createSubCategory.pending, (state) => {
        state.status = 'loading';
        state.createSubCategoryLoading = true;
        state.error = null;
      })
      .addCase(createSubCategory.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.createSubCategoryLoading = false;
        state.subCategories = [...state.subCategories, action.payload.data];
      })
      .addCase(createSubCategory.rejected, (state, action) => {
        state.status = 'failed';
        state.createSubCategoryLoading = false;
        state.error = action.error.message;
      })
      .addCase(getSubCategoryByUser.pending, (state) => {
        state.status = 'loading';
        state.loading = true;
        state.error = null;
      })
      .addCase(getSubCategoryByUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.subCategories = action.payload.data;
        state.loading = false;
      })
      .addCase(getSubCategoryByUser.rejected, (state, action) => {
        state.status = 'failed';
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(getSubCategoryById.pending, (state) => {
        state.status = 'loading';
        state.loading = true;
        state.error = null;
      })
      .addCase(getSubCategoryById.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.loading = false;
        state.subCategory = action.payload.data || null;
      })
      .addCase(getSubCategoryById.rejected, (state, action) => {
        state.status = 'failed';
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateSubCategory.pending, (state) => {
        state.status = 'loading';
        state.updateSubCategoryLoading = true;
        state.error = null;
      })
      .addCase(updateSubCategory.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.updateSubCategoryLoading = false;
        const updatedSubCategory = action.payload.data || action.payload;
        const index = state.subCategories.findIndex(
          (subCategory) => subCategory._id === updatedSubCategory._id
        );
        if (index !== -1) {
          state.subCategories[index] = updatedSubCategory;
        }
      })
      .addCase(updateSubCategory.rejected, (state, action) => {
        state.status = 'failed';
        state.updateSubCategoryLoading = false;
        state.error = action.error.message;
      })
      .addCase(deleteSubCategory.pending, (state) => {
        state.status = 'loading';
        state.deleteSubCategoryLoading = true;
        state.error = null;
      })
      .addCase(deleteSubCategory.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.deleteSubCategoryLoading = false;
        state.subCategories = state.subCategories.filter(
          (subCategory) => subCategory._id !== action.payload.data._id
        );
      })
      .addCase(deleteSubCategory.rejected, (state, action) => {
        state.status = 'failed';
        state.deleteSubCategoryLoading = false;
        state.error = action.error.message;
      });
  },
});

export const createSubCategory = createAsyncThunk('/createSubCategoryAPI', async (data) => {
  const response = await createSubCategoryAPI(data);
  return response.data;
});

export const getSubCategoryByUser = createAsyncThunk('/getSubCategoryByUserAPI', async (userId) => {
  const response = await getSubCategoryByUserAPI(userId);
  return response.data;
});

export const getSubCategoryById = createAsyncThunk('/getSubCategoryByIdAPI', async (id) => {
  const response = await getSubCategoryByIdAPI(id);
  return response.data;
});

export const updateSubCategory = createAsyncThunk(
  '/updateSubCategoryAPI',
  async ({ id, formData }) => {
    const response = await updateSubCategoryAPI(id, formData);
    return response.data;
  }
);

export const deleteSubCategory = createAsyncThunk('/deleteSubCategoryAPI', async (id) => {
  const response = await deleteSubCategoryAPI(id);
  return response.data;
});

export const { setSubCategory, setLoading, setError } = subCategorySlice.actions;
export default subCategorySlice.reducer;
