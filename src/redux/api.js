import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: `${process.env.NEXT_API_BASE_URL || 'http://localhost:3000/api'}`,
});

// User Authentication APIs
export const registerUserAPI = async (formData) => {
  try {
    const result = await axiosInstance.post('auth/signup', formData);
    return result;
  } catch (error) {
    throw error;
  }
};

export const updateUserProfileAPI = async (formData) => {
  try {
    const result = await axiosInstance.post('/user/profile', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return result;
  } catch (error) {
    throw error;
  }
};

export const changeModeAPI = async (data) => {
  try {
    const result = await axiosInstance.put('/user/mode', data);
    return result;
  } catch (error) {
    throw error;
  }
};

export const followUnfollowUserAPI = async ({ userId, targetUserId }) => {
  try {
    const result = await axiosInstance.put('/user/follow', { userId, targetUserId });
    return result;
  } catch (error) {
    throw error;
  }
};

export const getAllUsersAPI = async () => {
  try {
    const result = await axiosInstance.get('/user');
    return result;
  } catch (error) {
    throw error;
  }
};

export const toggleWishlistAPI = async ({ userId, productId }) => {
  try {
    const result = await axiosInstance.put('/user/wishlist', { userId, productId });
    return result;
  } catch (error) {
    throw error;
  }
};

export const getUserByIdAPI = async (id) => {
  try {
    const result = await axiosInstance.get(`/user/${id}`);
    return result;
  } catch (error) {
    throw error;
  }
};

export const getProductsByUserAPI = async (userId) => {
  try {
    const result = await axiosInstance.get(`/products/byUser/${userId}`);
    return result;
  } catch (error) {
    throw error;
  }
};

// Category APIs
export const createCategoryAPI = async (data) => {
  try {
    const result = await axiosInstance.post('/category', data);
    return result;
  } catch (error) {
    throw error;
  }
};

export const getCategoryByUserAPI = async (userId) => {
  try {
    const result = await axiosInstance.get('/category', { params: { userId } });
    return result;
  } catch (error) {
    throw error;
  }
};

export const getCategoryByIdAPI = async (id) => {
  try {
    // const result = await axiosInstance.get(`/category?id=${id}`);
    const result = await axiosInstance.get(`/category/${id}`);
    return result;
  } catch (error) {
    throw error;
  }
};

export const updateCategoryAPI = async (id, data) => {
  try {
    // const result = await axiosInstance.put(`category?id=${id}`, data);
    const result = await axiosInstance.put(`category/${id}`, data);
    return result;
  } catch (error) {
    throw error;
  }
};

export const deleteCategoryAPI = async (id) => {
  try {
    const result = await axiosInstance.delete(`category/${id}`);
    return result;
  } catch (error) {
    throw error;
  }
};

// SubCategory APIs
export const createSubCategoryAPI = async (data) => {
  try {
    const result = await axiosInstance.post('/category/subCategory', data);
    return result;
  } catch (error) {
    throw error;
  }
};

export const getSubCategoryByUserAPI = async (userId) => {
  try {
    const result = await axiosInstance.get('/category/subCategory', { params: { userId } });
    return result;
  } catch (error) {
    throw error;
  }
};

export const getSubCategoryByIdAPI = async (id) => {
  try {
    const result = await axiosInstance.get(`/category/subCategory/${id}`);
    return result;
  } catch (error) {
    throw error;
  }
};

export const updateSubCategoryAPI = async (id, formData) => {
  try {
    const result = await axiosInstance.put(`/category/subCategory/${id}`, formData);
    return result;
  } catch (error) {
    throw error;
  }
};

export const deleteSubCategoryAPI = async (id) => {
  try {
    const result = await axiosInstance.delete(`/category/subCategory/${id}`);
    return result;
  } catch (error) {
    throw error;
  }
};

// Product APIs
export const getAllProductsAPI = async () => {
  try {
    const result = await axiosInstance.get('/category/subCategory/product');
    return result;
  } catch (error) {
    throw error;
  }
};

export const getProductByUserAPI = async (userId) => {
  try {
    const result = await axiosInstance.get('/category/subCategory/product', { params: { userId } });
    return result;
  } catch (error) {
    throw error;
  }
};

export const createProductAPI = async (data) => {
  try {
    const result = await axiosInstance.post('/category/subCategory/product', data);
    return result;
  } catch (error) {
    throw error;
  }
};

export const getProductByIdAPI = async (id) => {
  try {
    const result = await axiosInstance.get(`/category/subCategory/product/${id}`);
    return result;
  } catch (error) {
    throw error;
  }
};

export const updateProductAPI = async (id, formData) => {
  try {
    const result = await axiosInstance.put(`/category/subCategory/product/${id}`, formData);
    return result;
  } catch (error) {
    throw error;
  }
};

export const deleteProductAPI = async (id) => {
  try {
    const result = await axiosInstance.delete(`/category/subCategory/product/${id}`);
    return result;
  } catch (error) {
    throw error;
  }
};
