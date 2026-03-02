import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  createProductAPI,
  deleteProductAPI,
  getAllProductsAPI,
  getProductByIdAPI,
  getProductByUserAPI,
  getProductsByUserAPI,
  updateProductAPI,
} from '../api';

const initialState = {
  products: [],
  allProducts: [],
  allProductsByUser: [],
  allProductByUserLoading: false,
  product: null,
  allProductsLoading: false,
  loading: false,
  createProductLoading: false,
  updateProductLoading: false,
  deleteProductLoading: false,
  error: null,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.products = action.payload;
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
      .addCase(getAllProducts.pending, (state) => {
        state.status = 'loading';
        state.allProductsLoading = true;
        state.error = null;
      })
      .addCase(getAllProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.allProductsLoading = false;
        state.allProducts = action.payload.data;
      })
      .addCase(getAllProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.allProductsLoading = false;
        state.error = action.error.message;
      })
      .addCase(getProductByUser.pending, (state) => {
        state.status = 'loading';
        state.loading = true;
        state.error = null;
      })
      .addCase(getProductByUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.loading = false;
        state.products = action.payload.data;
      })
      .addCase(getProductByUser.rejected, (state, action) => {
        state.status = 'failed';
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createProduct.pending, (state) => {
        state.status = 'loading';
        state.createProductLoading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.createProductLoading = false;
        state.products = [...state.products, action.payload.data];
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.status = 'failed';
        state.createProductLoading = false;
        state.error = action.error.message;
      })
      .addCase(getProductById.pending, (state) => {
        state.status = 'loading';
        state.loading = true;
        state.error = null;
      })
      .addCase(getProductById.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.loading = false;
        state.product = action.payload.data || null;
        // state.products = state.products.map((product) =>
        //   product._id === action.payload.data._id ? action.payload.data : product
        // );
      })
      .addCase(getProductById.rejected, (state, action) => {
        state.status = 'failed';
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateProduct.pending, (state) => {
        state.status = 'loading';
        state.updateProductLoading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.updateProductLoading = false;
        const updatedProduct = action.payload.data || action.payload;
        const index = state.products.findIndex((product) => product._id === updatedProduct._id);
        if (index !== -1) {
          state.products[index] = updatedProduct;
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.status = 'failed';
        state.updateProductLoading = false;
        state.error = action.error.message;
      })
      .addCase(deleteProduct.pending, (state) => {
        state.status = 'loading';
        state.deleteProductLoading = true;
        state.error = null;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.deleteProductLoading = false;
        state.products = state.products.filter(
          (product) => product._id !== action.payload.data._id
        );
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.status = 'failed';
        state.deleteProductLoading = false;
        state.error = action.error.message;
      })
      .addCase(getProductsByUser.pending, (state) => {
        state.status = 'loading';
        state.allProductByUserLoading = true;
        state.error = null;
      })
      .addCase(getProductsByUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.allProductByUserLoading = false;
        state.allProductsByUser = action.payload;
      })
      .addCase(getProductsByUser.rejected, (state, action) => {
        state.status = 'failed';
        state.allProductByUserLoading = false;
        state.error = action.error.message;
      });
  },
});

export const getAllProducts = createAsyncThunk('/getAllProductsAPI', async () => {
  const response = await getAllProductsAPI();
  return response.data;
});

export const getProductByUser = createAsyncThunk('/getProductByUserAPI', async (userId) => {
  const response = await getProductByUserAPI(userId);
  return response.data;
});

export const createProduct = createAsyncThunk('/createProductAPI', async (data) => {
  const response = await createProductAPI(data);
  return response.data;
});

export const getProductById = createAsyncThunk('/getProductByIdAPI', async (id) => {
  const response = await getProductByIdAPI(id);
  return response.data;
});

export const updateProduct = createAsyncThunk('/updateProductAPI', async ({ id, formData }) => {
  const response = await updateProductAPI(id, formData);
  return response.data;
});

export const deleteProduct = createAsyncThunk('/deleteProductAPI', async (id) => {
  const response = await deleteProductAPI(id);
  return response.data;
});

export const getProductsByUser = createAsyncThunk('/getProductsByUserAPI', async (userId) => {
  const response = await getProductsByUserAPI(userId);
  return response.data;
});

export const { setUser, setLoading, setError } = productSlice.actions;
export default productSlice.reducer;
