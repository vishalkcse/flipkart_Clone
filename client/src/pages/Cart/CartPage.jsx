import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import PriceSummary from '../../components/Common/PriceSummary';
import { EMPTY_CART_IMAGE, FLIPKART_ASSURED_BADGE } from '../../data/homeBanners';
import { updateItemQuantity } from '../../redux/actions/cartActions';
import { openLoginModal, toggleWishlistItem } from '../../redux/actions/authActions';
import { formatCurrency, getExpectedDeliveryDate, handleImageError } from '../../utils/formatters';
import './CartPage.css';

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items: cartItems } = useSelector((state) => state.cart);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const handleQuantityChange = (item, delta) => {
    const nextQty = item.quantity + delta;
    dispatch(updateItemQuantity(item.productId, nextQty, item.selectedSize));
  };

  const handleSaveForLater = (item) => {
    if (!isAuthenticated) {
      dispatch(openLoginModal());
      return;
    }
    dispatch(toggleWishlistItem(item.productId));
    dispatch(updateItemQuantity(item.productId, 0, item.selectedSize));
  };

  const handlePlaceOrder = () => {
    if (!isAuthenticated) {
      dispatch(openLoginModal());
      return;
    }
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="fk-cart-empty-wrap">
        <div className="fk-cart-empty-card fk-card">
          <img src={EMPTY_CART_IMAGE} alt="Empty cart" onError={handleImageError} />
          <h2>Your cart is empty!</h2>
          <p>Add items to it now.</p>
          <Link to="/products" className="fk-btn-primary">
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="fk-cart-page">
      <div className="fk-cart-layout">
        <div className="fk-cart-left fk-card">
          <div className="fk-cart-header">
            <h2>My Cart ({cartItems.reduce((sum, i) => sum + i.quantity, 0)})</h2>
            <span className="fk-cart-delivery-note">
              Delivery by {getExpectedDeliveryDate(4)}
            </span>
          </div>

          <div className="fk-cart-items">
            {cartItems.map((item) => {
              const prod = item.product;
              if (!prod) return null;
              return (
                <div key={`${item.productId}-${item.selectedSize}`} className="fk-cart-item">
                  <div className="fk-cart-item-left">
                    <Link to={`/product/${prod.id}`} className="fk-cart-thumb">
                      <img src={prod.url} alt={prod.title.shortTitle} onError={handleImageError} />
                    </Link>

                    <div className="fk-qty-controls">
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(item, -1)}
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(item, 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="fk-cart-item-info">
                    <Link to={`/product/${prod.id}`} className="fk-cart-item-title">
                      {prod.title.longTitle}
                    </Link>

                    {item.selectedSize && (
                      <div className="fk-cart-size">Variant: {item.selectedSize}</div>
                    )}

                    <div className="fk-cart-seller">
                      <span>Seller: {prod.seller || 'SuperComNet'}</span>
                      {prod.assured && (
                        <img src={FLIPKART_ASSURED_BADGE} alt="Flipkart Assured" />
                      )}
                    </div>

                    <div className="fk-cart-price-row">
                      <span className="fk-cart-cost">
                        {formatCurrency(prod.price.cost * item.quantity)}
                      </span>
                      <span className="fk-cart-mrp">
                        {formatCurrency(prod.price.mrp * item.quantity)}
                      </span>
                      <span className="fk-cart-off">{prod.price.discount}</span>
                    </div>

                    <div className="fk-cart-item-actions">
                      <button type="button" onClick={() => handleSaveForLater(item)}>
                        SAVE FOR LATER
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(updateItemQuantity(item.productId, 0, item.selectedSize))
                        }
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="fk-cart-footer-bar">
            <button type="button" className="fk-btn-buy fk-place-order-btn" onClick={handlePlaceOrder}>
              Place Order
            </button>
          </div>
        </div>

        <div className="fk-cart-right">
          <PriceSummary items={cartItems} />
          <div className="fk-safe-badge">
            <VerifiedUserIcon style={{ color: '#878787', fontSize: 24 }} />
            <span>Safe and Secure Payments. Easy returns. 100% Authentic products.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
