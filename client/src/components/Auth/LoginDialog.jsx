import React, { useState } from 'react';
import { Dialog, IconButton, TextField } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useDispatch, useSelector } from 'react-redux';
import { closeLoginModal, loginUser, signupUser } from '../../redux/actions/authActions';
import './LoginDialog.css';

const initialSignup = {
  firstName: '',
  lastName: '',
  username: '',
  email: '',
  password: '',
  phone: ''
};

const LoginDialog = () => {
  const dispatch = useDispatch();
  const { loginModalOpen, loading, error } = useSelector((state) => state.auth);

  const [mode, setMode] = useState('login');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [signupForm, setSignupForm] = useState(initialSignup);
  const [localError, setLocalError] = useState('');

  const handleClose = () => {
    setLocalError('');
    dispatch(closeLoginModal());
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    if (!identifier.trim() || !password.trim()) {
      setLocalError('Please enter your email/username and password');
      return;
    }
    const res = await dispatch(loginUser({ identifier, password }));
    if (!res.ok) {
      setLocalError(res.message);
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    const res = await dispatch(signupUser(signupForm));
    if (!res.ok) {
      setLocalError(res.message);
    }
  };

  const fillDemoCustomer = () => {
    setMode('login');
    setIdentifier('vishal@example.com');
    setPassword('Vishal@123');
    setLocalError('');
  };

  const fillDemoAdmin = () => {
    setMode('login');
    setIdentifier('admin@flipkartclone.in');
    setPassword('Admin@123');
    setLocalError('');
  };

  return (
    <Dialog open={loginModalOpen} onClose={handleClose} maxWidth="md">
      <div className="fk-auth-modal">
        <div className="fk-auth-left">
          <div>
            <h2>{mode === 'login' ? 'Login' : "Looks like you're new here!"}</h2>
            <p>
              {mode === 'login'
                ? 'Get access to your Orders, Wishlist and Recommendations'
                : 'Sign up with your details to get started'}
            </p>
          </div>
          <img
            src="https://static-assets-web.flixcart.com/www/linchpin/fk-cp-zion/img/login_img_c4a81e.png"
            alt="Account access"
            className="fk-auth-illustration"
          />
        </div>

        <div className="fk-auth-right">
          <IconButton
            onClick={handleClose}
            className="fk-auth-close"
            aria-label="Close login modal"
          >
            <CloseIcon fontSize="small" />
          </IconButton>

          {mode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="fk-auth-form">
              <TextField
                variant="standard"
                label="Enter Email or Username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                fullWidth
              />
              <TextField
                variant="standard"
                type="password"
                label="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                fullWidth
              />

              {(localError || error) && (
                <p className="fk-auth-error">{localError || error}</p>
              )}

              <p className="fk-auth-terms">
                By continuing, you agree to Flipkart&apos;s Terms of Use and Privacy Policy.
              </p>

              <button type="submit" className="fk-auth-submit" disabled={loading}>
                {loading ? 'Signing in...' : 'Login'}
              </button>

              <div className="fk-demo-accounts">
                <span>Quick Demo Access:</span>
                <div className="fk-demo-buttons">
                  <button type="button" onClick={fillDemoCustomer}>
                    Customer Demo
                  </button>
                  <button type="button" onClick={fillDemoAdmin}>
                    Admin Demo
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="fk-auth-switch"
                onClick={() => {
                  setLocalError('');
                  setMode('signup');
                }}
              >
                New to Flipkart? Create an account
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignupSubmit} className="fk-auth-form">
              <div className="fk-auth-row">
                <TextField
                  variant="standard"
                  label="First Name"
                  value={signupForm.firstName}
                  onChange={(e) => setSignupForm({ ...signupForm, firstName: e.target.value })}
                  required
                  fullWidth
                />
                <TextField
                  variant="standard"
                  label="Last Name"
                  value={signupForm.lastName}
                  onChange={(e) => setSignupForm({ ...signupForm, lastName: e.target.value })}
                  required
                  fullWidth
                />
              </div>
              <TextField
                variant="standard"
                label="Username"
                value={signupForm.username}
                onChange={(e) => setSignupForm({ ...signupForm, username: e.target.value })}
                required
                fullWidth
              />
              <TextField
                variant="standard"
                type="email"
                label="Email Address"
                value={signupForm.email}
                onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                required
                fullWidth
              />
              <TextField
                variant="standard"
                label="Mobile Number"
                value={signupForm.phone}
                onChange={(e) => setSignupForm({ ...signupForm, phone: e.target.value })}
                fullWidth
              />
              <TextField
                variant="standard"
                type="password"
                label="Password"
                value={signupForm.password}
                onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                required
                fullWidth
              />

              {(localError || error) && (
                <p className="fk-auth-error">{localError || error}</p>
              )}

              <button type="submit" className="fk-auth-submit" disabled={loading}>
                {loading ? 'Creating Account...' : 'Continue'}
              </button>

              <button
                type="button"
                className="fk-auth-switch"
                onClick={() => {
                  setLocalError('');
                  setMode('login');
                }}
              >
                Existing User? Log in
              </button>
            </form>
          )}
        </div>
      </div>
    </Dialog>
  );
};

export default LoginDialog;
