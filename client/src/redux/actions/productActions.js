import api from '../../services/api';
import {
  FETCH_CATEGORIES_SUCCESS,
  FETCH_PRODUCTS_REQUEST,
  FETCH_PRODUCTS_SUCCESS,
  FETCH_PRODUCTS_FAIL,
  FETCH_PRODUCT_DETAIL_REQUEST,
  FETCH_PRODUCT_DETAIL_SUCCESS,
  FETCH_PRODUCT_DETAIL_FAIL
} from '../constants/actionTypes';

export const fetchCategories = () => async (dispatch) => {
  try {
    const { data } = await api.get('/categories');
    dispatch({ type: FETCH_CATEGORIES_SUCCESS, payload: data.categories || [] });
  } catch (err) {
    console.error('Failed to load categories:', err.message);
  }
};

export const fetchProducts = (params = {}) => async (dispatch) => {
  dispatch({ type: FETCH_PRODUCTS_REQUEST });
  try {
    const { data } = await api.get('/products', { params });
    dispatch({ type: FETCH_PRODUCTS_SUCCESS, payload: data.products || [] });
  } catch (err) {
    dispatch({
      type: FETCH_PRODUCTS_FAIL,
      payload: err.response?.data?.message || err.message
    });
  }
};

export const fetchProductDetail = (id) => async (dispatch) => {
  dispatch({ type: FETCH_PRODUCT_DETAIL_REQUEST });
  try {
    const { data } = await api.get(`/products/${id}`);
    dispatch({ type: FETCH_PRODUCT_DETAIL_SUCCESS, payload: data.product });
  } catch (err) {
    dispatch({
      type: FETCH_PRODUCT_DETAIL_FAIL,
      payload: err.response?.data?.message || err.message
    });
  }
};

export const submitProductReview = (productId, reviewPayload) => async (dispatch) => {
  const { data } = await api.post(`/products/${productId}/reviews`, reviewPayload);
  dispatch({ type: FETCH_PRODUCT_DETAIL_SUCCESS, payload: data.product });
  return data.product;
};
