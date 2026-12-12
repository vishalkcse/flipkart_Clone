import api from '../../services/api';
import {
  FETCH_ORDERS_REQUEST,
  FETCH_ORDERS_SUCCESS,
  FETCH_ORDERS_FAIL,
  SET_CURRENT_ORDER,
  CLEAR_CART_LOCAL
} from '../constants/actionTypes';

export const placeOrder = (orderPayload) => async (dispatch) => {
  const { data } = await api.post('/orders', orderPayload);
  dispatch({ type: CLEAR_CART_LOCAL });
  localStorage.removeItem('fk_guest_cart');
  dispatch({ type: SET_CURRENT_ORDER, payload: data.order });
  return data.order;
};

export const fetchMyOrders = () => async (dispatch) => {
  dispatch({ type: FETCH_ORDERS_REQUEST });
  try {
    const { data } = await api.get('/orders/my-orders');
    dispatch({ type: FETCH_ORDERS_SUCCESS, payload: data.orders || [] });
  } catch (err) {
    dispatch({
      type: FETCH_ORDERS_FAIL,
      payload: err.response?.data?.message || err.message
    });
  }
};

export const fetchOrderDetail = (orderId) => async (dispatch) => {
  dispatch({ type: FETCH_ORDERS_REQUEST });
  try {
    const { data } = await api.get(`/orders/${orderId}`);
    dispatch({ type: SET_CURRENT_ORDER, payload: data.order });
    return data.order;
  } catch (err) {
    dispatch({
      type: FETCH_ORDERS_FAIL,
      payload: err.response?.data?.message || err.message
    });
    return null;
  }
};
