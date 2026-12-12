import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Breadcrumb from '../../components/Common/Breadcrumb';
import { EMPTY_CART_IMAGE } from '../../data/homeBanners';
import { openLoginModal } from '../../redux/actions/authActions';
import { fetchMyOrders } from '../../redux/actions/orderActions';
import { formatCurrency, formatReadableDate, handleImageError } from '../../utils/formatters';
import './OrdersPage.css';

const OrdersPage = () => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { orders, loading } = useSelector((state) => state.orders);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchMyOrders());
    }
  }, [dispatch, isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="fk-orders-empty fk-card">
        <img src={EMPTY_CART_IMAGE} alt="Sign in required" onError={handleImageError} />
        <h2>Missing your order history?</h2>
        <p>Login to view your past orders and track active deliveries.</p>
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

  return (
    <div className="fk-orders-page">
      <div className="fk-orders-container">
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: 'My Orders' }
          ]}
        />

        {loading ? (
          <div className="fk-orders-empty fk-card">Loading your orders...</div>
        ) : orders.length === 0 ? (
          <div className="fk-orders-empty fk-card">
            <img src={EMPTY_CART_IMAGE} alt="No orders" onError={handleImageError} />
            <h2>You have not placed any orders yet</h2>
            <p>Explore top deals across mobiles, electronics, and fashion.</p>
            <Link to="/products" className="fk-btn-primary">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="fk-orders-list">
            {orders.map((order) => {
              const latestStage =
                [...(order.orderStatus || [])].reverse().find((s) => s.isCompleted)?.type ||
                'ordered';
              return (
                <Link
                  key={order.orderId}
                  to={`/order/${order.orderId}`}
                  className="fk-order-card fk-card"
                >
                  <div className="fk-order-card-head">
                    <span>Order ID: {order.orderId}</span>
                    <span>Placed on {formatReadableDate(order.createdAt)}</span>
                  </div>

                  {order.items.map((item, idx) => (
                    <div key={`${order.orderId}-${idx}`} className="fk-order-item-row">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="fk-order-thumb"
                        onError={handleImageError}
                      />
                      <div className="fk-order-title-col">
                        <div className="fk-order-item-name">{item.title}</div>
                        <div className="fk-order-item-sub">
                          Qty: {item.quantity}
                          {item.selectedSize ? ` | Variant: ${item.selectedSize}` : ''}
                        </div>
                      </div>
                      <div className="fk-order-price-col">
                        {formatCurrency(item.price * item.quantity)}
                      </div>
                      <div className="fk-order-status-col">
                        <span className="fk-status-dot" />
                        <span className="fk-status-text">{latestStage}</span>
                        <div className="fk-payment-meta">
                          Payment: {order.paymentType.toUpperCase()} ({order.paymentStatus})
                        </div>
                      </div>
                    </div>
                  ))}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
