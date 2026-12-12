import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import PrintIcon from '@mui/icons-material/Print';
import Breadcrumb from '../../components/Common/Breadcrumb';
import { fetchOrderDetail } from '../../redux/actions/orderActions';
import { formatCurrency, formatReadableDate, handleImageError } from '../../utils/formatters';
import './OrderDetailPage.css';

const OrderDetailPage = () => {
  const { orderId } = useParams();
  const dispatch = useDispatch();
  const { currentOrder: order, loading } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchOrderDetail(orderId));
  }, [dispatch, orderId]);

  if (loading || !order) {
    return (
      <div className="fk-order-detail-loading fk-card">
        {loading ? 'Loading order details...' : 'Order not found.'}
      </div>
    );
  }

  return (
    <div className="fk-order-detail-page">
      <div className="fk-order-detail-container">
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: 'My Orders', to: '/orders' },
            { label: order.orderId }
          ]}
        />

        <div className="fk-delivery-card fk-card">
          <div className="fk-delivery-col">
            <h3>Delivery Address</h3>
            <div className="fk-delivery-name">{order.address?.name}</div>
            <p className="fk-delivery-text">
              {order.address?.address}, {order.address?.locality ? `${order.address.locality}, ` : ''}
              {order.address?.cityDistrictTown}, {order.address?.state} - {order.address?.pinCode}
            </p>
            <div className="fk-delivery-phone">
              Phone number: <strong>{order.address?.mobileNumber}</strong>
            </div>
          </div>

          <div className="fk-delivery-col fk-delivery-meta">
            <h3>Order Summary</h3>
            <div>Order ID: <strong>{order.orderId}</strong></div>
            <div>Payment Mode: <strong>{order.paymentType?.toUpperCase()}</strong></div>
            <div>Total Paid: <strong>{formatCurrency(order.totalAmount)}</strong></div>
            <button
              type="button"
              className="fk-invoice-btn"
              onClick={() => window.print()}
            >
              <PrintIcon fontSize="small" />
              <span>Download / Print Invoice</span>
            </button>
          </div>
        </div>

        {order.items.map((item, idx) => (
          <div key={idx} className="fk-track-item-card fk-card">
            <div className="fk-track-item-left">
              <img src={item.image} alt={item.title} onError={handleImageError} />
              <div>
                <div className="fk-track-item-title">{item.title}</div>
                <div className="fk-track-item-sub">
                  Qty: {item.quantity}
                  {item.selectedSize ? ` | Variant: ${item.selectedSize}` : ''}
                </div>
                <div className="fk-track-item-price">
                  {formatCurrency(item.price * item.quantity)}
                </div>
              </div>
            </div>

            <div className="fk-order-tracker">
              {(order.orderStatus || []).map((stage, sIdx) => {
                const isLast = sIdx === order.orderStatus.length - 1;
                return (
                  <div
                    key={stage.type}
                    className={`fk-track-step ${stage.isCompleted ? 'completed' : ''} ${
                      isLast ? 'last' : ''
                    }`}
                  >
                    <div className="fk-track-dot" />
                    <div className="fk-track-label">
                      <span className="fk-track-type">{stage.type}</span>
                      <span className="fk-track-date">
                        {stage.date ? formatReadableDate(stage.date) : 'Pending'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderDetailPage;
