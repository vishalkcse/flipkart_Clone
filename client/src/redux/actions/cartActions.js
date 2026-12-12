import api from '../../services/api';
import {
  SET_CART_ITEMS,
  ADD_TO_CART_LOCAL,
  UPDATE_CART_QTY_LOCAL,
  REMOVE_FROM_CART_LOCAL,
  CLEAR_CART_LOCAL
} from '../constants/actionTypes';

const LOCAL_CART_KEY = 'fk_guest_cart';

function readGuestCart() {
  try {
    const raw = localStorage.getItem(LOCAL_CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeGuestCart(items) {
  localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(items));
}

export const loadCart = () => async (dispatch) => {
  const token = localStorage.getItem('fk_token');
  if (token) {
    try {
      const { data } = await api.get('/cart');
      dispatch({ type: SET_CART_ITEMS, payload: data.items || [] });
      return;
    } catch (err) {
      console.error('Failed to fetch server cart:', err.message);
    }
  }
  dispatch({ type: SET_CART_ITEMS, payload: readGuestCart() });
};

export const addItemToCart = (product, quantity = 1, selectedSize = '') => async (dispatch, getState) => {
  const token = localStorage.getItem('fk_token');
  if (token) {
    try {
      const { data } = await api.post('/cart/add', {
        productId: product.id,
        quantity,
        selectedSize
      });
      dispatch({ type: SET_CART_ITEMS, payload: data.items || [] });
      return;
    } catch (err) {
      console.error('Error adding to server cart:', err.message);
    }
  }

  dispatch({
    type: ADD_TO_CART_LOCAL,
    payload: { productId: product.id, quantity, selectedSize, product }
  });
  writeGuestCart(getState().cart.items);
};

export const updateItemQuantity = (productId, quantity, selectedSize = '') => async (dispatch, getState) => {
  const token = localStorage.getItem('fk_token');
  if (token) {
    try {
      const { data } = await api.put('/cart/update', {
        productId,
        quantity,
        selectedSize
      });
      dispatch({ type: SET_CART_ITEMS, payload: data.items || [] });
      return;
    } catch (err) {
      console.error('Error updating server cart:', err.message);
    }
  }

  if (quantity <= 0) {
    dispatch({ type: REMOVE_FROM_CART_LOCAL, payload: { productId, selectedSize } });
  } else {
    dispatch({ type: UPDATE_CART_QTY_LOCAL, payload: { productId, quantity, selectedSize } });
  }
  writeGuestCart(getState().cart.items);
};

export const clearCartItems = () => async (dispatch) => {
  const token = localStorage.getItem('fk_token');
  if (token) {
    try {
      await api.delete('/cart/clear');
    } catch (err) {
      console.error('Failed to clear server cart:', err.message);
    }
  }
  localStorage.removeItem(LOCAL_CART_KEY);
  dispatch({ type: CLEAR_CART_LOCAL });
};
