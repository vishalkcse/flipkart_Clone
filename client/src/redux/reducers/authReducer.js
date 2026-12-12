import {
  AUTH_REQUEST,
  AUTH_SUCCESS,
  AUTH_FAIL,
  AUTH_LOGOUT,
  UPDATE_USER_PROFILE,
  OPEN_LOGIN_MODAL,
  CLOSE_LOGIN_MODAL
} from '../constants/actionTypes';

function loadSavedUser() {
  try {
    const raw = localStorage.getItem('fk_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const savedUser = loadSavedUser();

const initialState = {
  user: savedUser,
  isAuthenticated: Boolean(savedUser && localStorage.getItem('fk_token')),
  loading: false,
  error: null,
  loginModalOpen: false
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case OPEN_LOGIN_MODAL:
      return { ...state, loginModalOpen: true, error: null };
    case CLOSE_LOGIN_MODAL:
      return { ...state, loginModalOpen: false, error: null };
    case AUTH_REQUEST:
      return { ...state, loading: true, error: null };
    case AUTH_SUCCESS:
      return {
        ...state,
        loading: false,
        user: action.payload,
        isAuthenticated: true,
        loginModalOpen: false,
        error: null
      };
    case AUTH_FAIL:
      return { ...state, loading: false, error: action.payload };
    case UPDATE_USER_PROFILE:
      return { ...state, user: action.payload };
    case AUTH_LOGOUT:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null
      };
    default:
      return state;
  }
}
