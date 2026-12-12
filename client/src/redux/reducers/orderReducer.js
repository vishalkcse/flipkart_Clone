import {
  FETCH_ORDERS_REQUEST,
  FETCH_ORDERS_SUCCESS,
  FETCH_ORDERS_FAIL,
  SET_CURRENT_ORDER
} from '../constants/actionTypes';

const initialState = {
  orders: [],
  currentOrder: null,
  loading: false,
  error: null
};

export default function orderReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_ORDERS_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_ORDERS_SUCCESS:
      return { ...state, loading: false, orders: action.payload };
    case FETCH_ORDERS_FAIL:
      return { ...state, loading: false, error: action.payload };
    case SET_CURRENT_ORDER:
      return { ...state, loading: false, currentOrder: action.payload };
    default:
      return state;
  }
}
