import { combineReducers } from 'redux';
import productReducer from './productReducer';
import authReducer from './authReducer';
import cartReducer from './cartReducer';
import orderReducer from './orderReducer';

const rootReducer = combineReducers({
  catalog: productReducer,
  auth: authReducer,
  cart: cartReducer,
  orders: orderReducer
});

export default rootReducer;
