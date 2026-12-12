import api from '../../services/api';
import {
  AUTH_REQUEST,
  AUTH_SUCCESS,
  AUTH_FAIL,
  AUTH_LOGOUT,
  UPDATE_USER_PROFILE,
  OPEN_LOGIN_MODAL,
  CLOSE_LOGIN_MODAL
} from '../constants/actionTypes';
import { loadCart } from './cartActions';

export const openLoginModal = () => ({ type: OPEN_LOGIN_MODAL });
export const closeLoginModal = () => ({ type: CLOSE_LOGIN_MODAL });

export const loginUser = (credentials) => async (dispatch) => {
  dispatch({ type: AUTH_REQUEST });
  try {
    const { data } = await api.post('/auth/login', credentials);
    localStorage.setItem('fk_token', data.token);
    localStorage.setItem('fk_user', JSON.stringify(data.user));
    dispatch({ type: AUTH_SUCCESS, payload: data.user });
    dispatch(loadCart());
    return { ok: true, user: data.user };
  } catch (err) {
    const message = err.response?.data?.message || 'Unable to sign in';
    dispatch({ type: AUTH_FAIL, payload: message });
    return { ok: false, message };
  }
};

export const signupUser = (formValues) => async (dispatch) => {
  dispatch({ type: AUTH_REQUEST });
  try {
    const { data } = await api.post('/auth/signup', formValues);
    localStorage.setItem('fk_token', data.token);
    localStorage.setItem('fk_user', JSON.stringify(data.user));
    dispatch({ type: AUTH_SUCCESS, payload: data.user });
    dispatch(loadCart());
    return { ok: true, user: data.user };
  } catch (err) {
    const message = err.response?.data?.message || 'Registration failed';
    dispatch({ type: AUTH_FAIL, payload: message });
    return { ok: false, message };
  }
};

export const restoreSession = () => async (dispatch) => {
  const token = localStorage.getItem('fk_token');
  if (!token) return;
  try {
    const { data } = await api.get('/auth/profile');
    localStorage.setItem('fk_user', JSON.stringify(data.user));
    dispatch({ type: AUTH_SUCCESS, payload: data.user });
    dispatch(loadCart());
  } catch (err) {
    localStorage.removeItem('fk_token');
    localStorage.removeItem('fk_user');
    dispatch({ type: AUTH_LOGOUT });
  }
};

export const logoutUser = () => (dispatch) => {
  localStorage.removeItem('fk_token');
  localStorage.removeItem('fk_user');
  dispatch({ type: AUTH_LOGOUT });
  dispatch(loadCart());
};

export const saveUserAddress = (addressData) => async (dispatch, getState) => {
  const { data } = await api.post('/auth/address', addressData);
  const currentUser = getState().auth.user;
  const updated = { ...currentUser, addresses: data.addresses };
  localStorage.setItem('fk_user', JSON.stringify(updated));
  dispatch({ type: UPDATE_USER_PROFILE, payload: updated });
  return data.addresses;
};

export const deleteUserAddress = (addressId) => async (dispatch, getState) => {
  const { data } = await api.delete(`/auth/address/${addressId}`);
  const currentUser = getState().auth.user;
  const updated = { ...currentUser, addresses: data.addresses };
  localStorage.setItem('fk_user', JSON.stringify(updated));
  dispatch({ type: UPDATE_USER_PROFILE, payload: updated });
  return data.addresses;
};

export const toggleWishlistItem = (productId) => async (dispatch, getState) => {
  const { auth } = getState();
  if (!auth.isAuthenticated) {
    dispatch(openLoginModal());
    return;
  }
  const { data } = await api.post('/auth/wishlist/toggle', { productId });
  const updated = { ...auth.user, wishlist: data.wishlist };
  localStorage.setItem('fk_user', JSON.stringify(updated));
  dispatch({ type: UPDATE_USER_PROFILE, payload: updated });
};
