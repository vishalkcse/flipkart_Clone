import {
  FETCH_CATEGORIES_SUCCESS,
  FETCH_PRODUCTS_REQUEST,
  FETCH_PRODUCTS_SUCCESS,
  FETCH_PRODUCTS_FAIL,
  FETCH_PRODUCT_DETAIL_REQUEST,
  FETCH_PRODUCT_DETAIL_SUCCESS,
  FETCH_PRODUCT_DETAIL_FAIL
} from '../constants/actionTypes';

const initialState = {
  categories: [],
  products: [],
  loading: false,
  error: null,
  productDetail: null,
  detailLoading: false
};

export default function productReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_CATEGORIES_SUCCESS:
      return { ...state, categories: action.payload };
    case FETCH_PRODUCTS_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_PRODUCTS_SUCCESS:
      return { ...state, loading: false, products: action.payload };
    case FETCH_PRODUCTS_FAIL:
      return { ...state, loading: false, error: action.payload };
    case FETCH_PRODUCT_DETAIL_REQUEST:
      return { ...state, detailLoading: true, error: null };
    case FETCH_PRODUCT_DETAIL_SUCCESS:
      return { ...state, detailLoading: false, productDetail: action.payload };
    case FETCH_PRODUCT_DETAIL_FAIL:
      return { ...state, detailLoading: false, error: action.payload };
    default:
      return state;
  }
}
