import {
  SET_CART_ITEMS,
  ADD_TO_CART_LOCAL,
  UPDATE_CART_QTY_LOCAL,
  REMOVE_FROM_CART_LOCAL,
  CLEAR_CART_LOCAL
} from '../constants/actionTypes';

const initialState = {
  items: []
};

export default function cartReducer(state = initialState, action) {
  switch (action.type) {
    case SET_CART_ITEMS:
      return { ...state, items: action.payload };

    case ADD_TO_CART_LOCAL: {
      const { productId, quantity, selectedSize, product } = action.payload;
      const existing = state.items.find(
        (item) => item.productId === productId && (item.selectedSize || '') === (selectedSize || '')
      );
      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.productId === productId && (item.selectedSize || '') === (selectedSize || '')
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        };
      }
      return {
        ...state,
        items: [...state.items, { productId, quantity, selectedSize: selectedSize || '', product }]
      };
    }

    case UPDATE_CART_QTY_LOCAL: {
      const { productId, quantity, selectedSize } = action.payload;
      return {
        ...state,
        items: state.items.map((item) =>
          item.productId === productId && (item.selectedSize || '') === (selectedSize || '')
            ? { ...item, quantity }
            : item
        )
      };
    }

    case REMOVE_FROM_CART_LOCAL: {
      const { productId, selectedSize } = action.payload;
      return {
        ...state,
        items: state.items.filter(
          (item) => !(item.productId === productId && (item.selectedSize || '') === (selectedSize || ''))
        )
      };
    }

    case CLEAR_CART_LOCAL:
      return { ...state, items: [] };

    default:
      return state;
  }
}
