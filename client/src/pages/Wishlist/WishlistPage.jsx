import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Breadcrumb from '../../components/Common/Breadcrumb';
import ProductCard from '../../components/Common/ProductCard';
import { openLoginModal } from '../../redux/actions/authActions';
import { fetchProducts } from '../../redux/actions/productActions';
import './WishlistPage.css';

const WishlistPage = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { products } = useSelector((state) => state.catalog);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  if (!isAuthenticated) {
    return (
      <div className="fk-wishlist-empty fk-card">
        <h2>Sign in to view your Wishlist</h2>
        <p>Save your favorite items and access them anytime.</p>
        <button
          type="button"
          className="fk-btn-primary"
          onClick={() => dispatch(openLoginModal())}
        >
          Login
        </button>
      </div>
    );
  }

  const wishlistIds = user?.wishlist || [];
  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="fk-wishlist-page">
      <div className="fk-wishlist-container">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'My Wishlist' }]} />
        <div className="fk-wishlist-box fk-card">
          <div className="fk-wishlist-head">
            <h2>My Wishlist ({savedProducts.length})</h2>
          </div>

          {savedProducts.length === 0 ? (
            <div className="fk-wishlist-none">
              <p>Your wishlist is empty.</p>
              <Link to="/products" className="fk-btn-primary">
                Explore Products
              </Link>
            </div>
          ) : (
            <div className="fk-wishlist-grid">
              {savedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
