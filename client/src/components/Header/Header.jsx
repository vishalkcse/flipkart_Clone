import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Badge,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Menu,
  MenuItem
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import MenuIcon from '@mui/icons-material/Menu';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import { FLIPKART_LOGO_URL, FLIPKART_PLUS_ICON } from '../../data/homeBanners';
import { logoutUser, openLoginModal } from '../../redux/actions/authActions';
import { handleImageError } from '../../utils/formatters';
import './Header.css';

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { items: cartItems } = useSelector((state) => state.cart);
  const { products } = useSelector((state) => state.catalog);

  const [searchText, setSearchText] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const filteredSuggestions = searchText.trim()
    ? products
        .filter((p) =>
          p.title.longTitle.toLowerCase().includes(searchText.trim().toLowerCase()) ||
          p.brand.toLowerCase().includes(searchText.trim().toLowerCase()) ||
          p.category.toLowerCase().includes(searchText.trim().toLowerCase())
        )
        .slice(0, 6)
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setShowDropdown(false);
    const trimmed = searchText.trim();
    if (trimmed) {
      navigate(`/products?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
  };

  const handleAccountMenuOpen = (e) => {
    setAnchorEl(e.currentTarget);
  };

  const handleAccountMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleAccountMenuClose();
    dispatch(logoutUser());
    navigate('/');
  };

  return (
    <header className="fk-header">
      <div className="fk-header-inner">
        <div className="fk-header-left">
          <IconButton
            className="fk-mobile-menu-btn"
            color="inherit"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
          >
            <MenuIcon />
          </IconButton>

          <Link to="/" className="fk-brand-link">
            <img
              src={FLIPKART_LOGO_URL}
              alt="Flipkart"
              className="fk-brand-logo"
              onError={handleImageError}
            />
            <span className="fk-explore-plus">
              Explore <span className="fk-plus-gold">Plus</span>
              <img src={FLIPKART_PLUS_ICON} alt="" className="fk-plus-star" />
            </span>
          </Link>

          <div className="fk-search-wrapper">
            <form onSubmit={handleSearchSubmit} className="fk-search-form">
              <input
                type="text"
                className="fk-search-input"
                placeholder="Search for products, brands and more"
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  setShowDropdown(true);
                }}
                onFocus={() => setShowDropdown(true)}
                onBlur={() => setTimeout(() => setShowDropdown(false), 180)}
              />
              <button type="submit" className="fk-search-btn" aria-label="Search">
                <SearchIcon fontSize="small" />
              </button>
            </form>

            {showDropdown && filteredSuggestions.length > 0 && (
              <div className="fk-search-suggestions">
                {filteredSuggestions.map((item) => (
                  <Link
                    key={item.id}
                    to={`/product/${item.id}`}
                    className="fk-suggestion-item"
                    onClick={() => {
                      setShowDropdown(false);
                      setSearchText('');
                    }}
                  >
                    <img
                      src={item.url}
                      alt={item.title.shortTitle}
                      className="fk-suggestion-thumb"
                      onError={handleImageError}
                    />
                    <div className="fk-suggestion-text">
                      <span className="fk-suggestion-title">{item.title.longTitle}</span>
                      <span className="fk-suggestion-cat">in {item.category}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <nav className="fk-header-actions">
          {isAuthenticated && user ? (
            <>
              <button
                type="button"
                className="fk-account-btn"
                onClick={handleAccountMenuOpen}
              >
                <span>{user.firstName}</span>
                <ExpandMoreIcon fontSize="small" />
              </button>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleAccountMenuClose}
              >
                <MenuItem
                  onClick={() => {
                    handleAccountMenuClose();
                    navigate('/orders');
                  }}
                >
                  <LocalShippingOutlinedIcon fontSize="small" style={{ marginRight: 8, color: '#2874f0' }} />
                  My Orders
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    handleAccountMenuClose();
                    navigate('/wishlist');
                  }}
                >
                  <FavoriteBorderIcon fontSize="small" style={{ marginRight: 8, color: '#2874f0' }} />
                  Wishlist
                </MenuItem>
                {user.role === 'admin' && (
                  <MenuItem
                    onClick={() => {
                      handleAccountMenuClose();
                      navigate('/admin');
                    }}
                  >
                    <AdminPanelSettingsOutlinedIcon fontSize="small" style={{ marginRight: 8, color: '#2874f0' }} />
                    Admin Dashboard
                  </MenuItem>
                )}
                <MenuItem onClick={handleLogout}>
                  <LogoutIcon fontSize="small" style={{ marginRight: 8, color: '#666' }} />
                  Logout
                </MenuItem>
              </Menu>
            </>
          ) : (
            <button
              type="button"
              className="fk-login-btn"
              onClick={() => dispatch(openLoginModal())}
            >
              Login
            </button>
          )}

          <Link to="/products" className="fk-nav-link">
            Store
          </Link>

          <Link to="/orders" className="fk-nav-link">
            Orders
          </Link>

          <Link to="/admin" className="fk-nav-link">
            Seller Admin
          </Link>

          <Link to="/cart" className="fk-cart-link">
            <Badge badgeContent={totalCartCount} color="error">
              <ShoppingCartIcon fontSize="small" />
            </Badge>
            <span>Cart</span>
          </Link>
        </nav>
      </div>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <div className="fk-mobile-drawer">
          <div className="fk-drawer-header">
            <span>{isAuthenticated && user ? `Hello, ${user.firstName}` : 'Flipkart Store'}</span>
          </div>
          <List>
            <ListItemButton onClick={() => { setDrawerOpen(false); navigate('/'); }}>
              <ListItemText primary="Home" />
            </ListItemButton>
            <ListItemButton onClick={() => { setDrawerOpen(false); navigate('/products'); }}>
              <ListItemText primary="All Products" />
            </ListItemButton>
            <ListItemButton onClick={() => { setDrawerOpen(false); navigate('/orders'); }}>
              <ListItemText primary="My Orders" />
            </ListItemButton>
            <ListItemButton onClick={() => { setDrawerOpen(false); navigate('/wishlist'); }}>
              <ListItemText primary="Wishlist" />
            </ListItemButton>
            <ListItemButton onClick={() => { setDrawerOpen(false); navigate('/cart'); }}>
              <ListItemText primary={`Cart (${totalCartCount})`} />
            </ListItemButton>
            <ListItemButton onClick={() => { setDrawerOpen(false); navigate('/admin'); }}>
              <ListItemText primary="Seller Admin" />
            </ListItemButton>
            {isAuthenticated ? (
              <ListItemButton onClick={() => { setDrawerOpen(false); handleLogout(); }}>
                <ListItemText primary="Logout" />
              </ListItemButton>
            ) : (
              <ListItemButton onClick={() => { setDrawerOpen(false); dispatch(openLoginModal()); }}>
                <ListItemText primary="Login / Sign Up" />
              </ListItemButton>
            )}
          </List>
        </div>
      </Drawer>
    </header>
  );
};

export default Header;
