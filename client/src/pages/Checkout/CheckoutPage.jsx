import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CheckIcon from '@mui/icons-material/Check';
import AddIcon from '@mui/icons-material/Add';
import PriceSummary from '../../components/Common/PriceSummary';
import AddressForm from './AddressForm';
import {
  deleteUserAddress,
  openLoginModal,
  saveUserAddress
} from '../../redux/actions/authActions';
import { updateItemQuantity } from '../../redux/actions/cartActions';
import { placeOrder } from '../../redux/actions/orderActions';
import { formatCurrency, handleImageError } from '../../utils/formatters';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { items: cartItems } = useSelector((state) => state.cart);

  const addresses = user?.addresses || [];
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [confirmedAddress, setConfirmedAddress] = useState(null);
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [summaryConfirmed, setSummaryConfirmed] = useState(false);
  const [paymentType, setPaymentType] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [placingOrder, setPlacingOrder] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (addresses.length > 0 && !selectedAddressId) {
      setSelectedAddressId(addresses[0].id || addresses[0]._id);
    }
  }, [addresses, selectedAddressId]);

  const totalCost = cartItems.reduce(
    (sum, item) => sum + (item.product?.price?.cost || 0) * item.quantity,
    0
  );
  const totalMrp = cartItems.reduce(
    (sum, item) => sum + (item.product?.price?.mrp || 0) * item.quantity,
    0
  );
  const deliveryCharge = totalCost >= 500 || totalCost === 0 ? 0 : 40;
  const finalPayable = totalCost + deliveryCharge;

  const handleSaveAddress = async (addrPayload) => {
    const updatedList = await dispatch(saveUserAddress(addrPayload));
    const latest = addrPayload.id
      ? updatedList.find((a) => (a.id || a._id) === addrPayload.id)
      : updatedList[updatedList.length - 1];
    if (latest) {
      setSelectedAddressId(latest.id || latest._id);
      setConfirmedAddress(latest);
    }
    setShowNewAddressForm(false);
    setEditingAddress(null);
  };

  const handleConfirmOrder = async () => {
    if (!confirmedAddress) {
      setErrorMsg('Please select and confirm a delivery address first.');
      return;
    }
    if (cartItems.length === 0) {
      setErrorMsg('Your cart is empty.');
      return;
    }

    try {
      setPlacingOrder(true);
      setErrorMsg('');
      const orderItems = cartItems.map((entry) => ({
        productId: entry.product.id,
        title: entry.product.title.longTitle,
        image: entry.product.url,
        price: entry.product.price.cost,
        mrp: entry.product.price.mrp,
        quantity: entry.quantity,
        selectedSize: entry.selectedSize || ''
      }));

      const order = await dispatch(
        placeOrder({
          address: confirmedAddress,
          items: orderItems,
          totalAmount: finalPayable,
          totalSavings: Math.max(0, totalMrp - totalCost),
          paymentType
        })
      );

      navigate(`/order/${order.orderId}`);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Could not complete your order.');
    } finally {
      setPlacingOrder(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="fk-checkout-empty fk-card">
        <h2>No items in your checkout</h2>
        <p>Add products to your cart before proceeding to checkout.</p>
        <button type="button" className="fk-btn-primary" onClick={() => navigate('/products')}>
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="fk-checkout-page">
      <div className="fk-checkout-layout">
        <div className="fk-checkout-steps">
          <div className="fk-step-card fk-card">
            <div className={`fk-step-head ${isAuthenticated ? 'completed' : 'active'}`}>
              <span className="fk-step-num">1</span>
              <span className="fk-step-title">LOGIN</span>
              {isAuthenticated && <CheckIcon style={{ fontSize: 18, color: '#2874f0' }} />}
            </div>
            <div className="fk-step-body">
              {isAuthenticated && user ? (
                <div className="fk-step-inline">
                  <div>
                    <strong>
                      {user.firstName} {user.lastName}
                    </strong>{' '}
                    <span className="fk-muted">{user.email}</span>
                  </div>
                </div>
              ) : (
                <div className="fk-step-inline">
                  <span>Please sign in to place your order</span>
                  <button
                    type="button"
                    className="fk-btn-primary"
                    onClick={() => dispatch(openLoginModal())}
                  >
                    Sign In / Register
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="fk-step-card fk-card">
            <div
              className={`fk-step-head ${
                confirmedAddress ? 'completed' : isAuthenticated ? 'active' : ''
              }`}
              onClick={() => isAuthenticated && setConfirmedAddress(null)}
            >
              <span className="fk-step-num">2</span>
              <span className="fk-step-title">DELIVERY ADDRESS</span>
              {confirmedAddress && <CheckIcon style={{ fontSize: 18, color: '#2874f0' }} />}
            </div>

            {isAuthenticated && (
              <div className="fk-step-body">
                {confirmedAddress ? (
                  <div className="fk-step-inline">
                    <div>
                      <strong>{confirmedAddress.name}</strong> &middot;{' '}
                      {confirmedAddress.address}, {confirmedAddress.cityDistrictTown},{' '}
                      {confirmedAddress.state} - {confirmedAddress.pinCode}
                    </div>
                    <button
                      type="button"
                      className="fk-change-btn"
                      onClick={() => setConfirmedAddress(null)}
                    >
                      CHANGE
                    </button>
                  </div>
                ) : (
                  <>
                    {addresses.map((adr) => {
                      const adrId = adr.id || adr._id;
                      const isSelected = selectedAddressId === adrId;
                      return (
                        <div key={adrId} className="fk-addr-option">
                          {editingAddress && (editingAddress.id || editingAddress._id) === adrId ? (
                            <AddressForm
                              initialData={adr}
                              onSubmit={handleSaveAddress}
                              onCancel={() => setEditingAddress(null)}
                            />
                          ) : (
                            <div className="fk-addr-row">
                              <input
                                type="radio"
                                name="selectedAddress"
                                checked={isSelected}
                                onChange={() => setSelectedAddressId(adrId)}
                              />
                              <div className="fk-addr-details">
                                <div className="fk-addr-top">
                                  <strong>{adr.name}</strong>
                                  <span className="fk-addr-badge">{adr.addressType}</span>
                                  <span>{adr.mobileNumber}</span>
                                  {isSelected && (
                                    <div className="fk-addr-edit-links">
                                      <button
                                        type="button"
                                        onClick={() => setEditingAddress(adr)}
                                      >
                                        EDIT
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => dispatch(deleteUserAddress(adrId))}
                                      >
                                        DELETE
                                      </button>
                                    </div>
                                  )}
                                </div>
                                <p>
                                  {adr.address}, {adr.locality ? `${adr.locality}, ` : ''}
                                  {adr.cityDistrictTown}, {adr.state} -{' '}
                                  <strong>{adr.pinCode}</strong>
                                </p>
                                {isSelected && (
                                  <button
                                    type="button"
                                    className="fk-btn-buy"
                                    style={{ marginTop: 10 }}
                                    onClick={() => setConfirmedAddress(adr)}
                                  >
                                    Deliver Here
                                  </button>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}

                    <div className="fk-add-addr-block">
                      {!showNewAddressForm ? (
                        <button
                          type="button"
                          className="fk-add-addr-trigger"
                          onClick={() => setShowNewAddressForm(true)}
                        >
                          <AddIcon fontSize="small" />
                          <span>Add a new address</span>
                        </button>
                      ) : (
                        <AddressForm
                          onSubmit={handleSaveAddress}
                          onCancel={() => setShowNewAddressForm(false)}
                        />
                      )}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="fk-step-card fk-card">
            <div
              className={`fk-step-head ${
                summaryConfirmed ? 'completed' : confirmedAddress ? 'active' : ''
              }`}
              onClick={() => confirmedAddress && setSummaryConfirmed(false)}
            >
              <span className="fk-step-num">3</span>
              <span className="fk-step-title">ORDER SUMMARY</span>
              {summaryConfirmed && <CheckIcon style={{ fontSize: 18, color: '#2874f0' }} />}
            </div>

            {confirmedAddress && !summaryConfirmed && (
              <div className="fk-step-body">
                {cartItems.map((item) => (
                  <div
                    key={`${item.productId}-${item.selectedSize}`}
                    className="fk-summary-item"
                  >
                    <img
                      src={item.product.url}
                      alt={item.product.title.shortTitle}
                      onError={handleImageError}
                    />
                    <div className="fk-summary-info">
                      <div className="fk-summary-title">{item.product.title.longTitle}</div>
                      {item.selectedSize && (
                        <div className="fk-muted">Variant: {item.selectedSize}</div>
                      )}
                      <div className="fk-summary-price">
                        {formatCurrency(item.product.price.cost * item.quantity)}
                      </div>
                      <div className="fk-qty-controls" style={{ marginTop: 8 }}>
                        <button
                          type="button"
                          onClick={() =>
                            dispatch(
                              updateItemQuantity(
                                item.productId,
                                item.quantity - 1,
                                item.selectedSize
                              )
                            )
                          }
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            dispatch(
                              updateItemQuantity(
                                item.productId,
                                item.quantity + 1,
                                item.selectedSize
                              )
                            )
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="fk-summary-continue">
                  <span>
                    Order confirmation email will be sent to <strong>{user?.email}</strong>
                  </span>
                  <button
                    type="button"
                    className="fk-btn-buy"
                    onClick={() => setSummaryConfirmed(true)}
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {summaryConfirmed && (
              <div className="fk-step-body fk-step-inline">
                <span>
                  {cartItems.reduce((s, i) => s + i.quantity, 0)} item(s) reviewed
                </span>
                <button
                  type="button"
                  className="fk-change-btn"
                  onClick={() => setSummaryConfirmed(false)}
                >
                  CHANGE
                </button>
              </div>
            )}
          </div>

          <div className="fk-step-card fk-card">
            <div className={`fk-step-head ${summaryConfirmed ? 'active' : ''}`}>
              <span className="fk-step-num">4</span>
              <span className="fk-step-title">PAYMENT OPTIONS</span>
            </div>

            {summaryConfirmed && (
              <div className="fk-step-body fk-payment-options">
                <label className="fk-pay-option">
                  <input
                    type="radio"
                    name="paymentType"
                    checked={paymentType === 'upi'}
                    onChange={() => setPaymentType('upi')}
                  />
                  <div>
                    <strong>UPI (Google Pay / PhonePe / Paytm)</strong>
                    {paymentType === 'upi' && (
                      <div className="fk-upi-box">
                        <input
                          type="text"
                          placeholder="Enter UPI ID (e.g. name@upi)"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                        />
                      </div>
                    )}
                  </div>
                </label>

                <label className="fk-pay-option">
                  <input
                    type="radio"
                    name="paymentType"
                    checked={paymentType === 'card'}
                    onChange={() => setPaymentType('card')}
                  />
                  <div>
                    <strong>Credit / Debit / ATM Card</strong>
                  </div>
                </label>

                <label className="fk-pay-option">
                  <input
                    type="radio"
                    name="paymentType"
                    checked={paymentType === 'netbanking'}
                    onChange={() => setPaymentType('netbanking')}
                  />
                  <div>
                    <strong>Net Banking</strong>
                  </div>
                </label>

                <label className="fk-pay-option">
                  <input
                    type="radio"
                    name="paymentType"
                    checked={paymentType === 'cod'}
                    onChange={() => setPaymentType('cod')}
                  />
                  <div>
                    <strong>Cash on Delivery</strong>
                  </div>
                </label>

                {errorMsg && <p className="fk-checkout-error">{errorMsg}</p>}

                <div className="fk-pay-submit-row">
                  <button
                    type="button"
                    className="fk-btn-buy"
                    disabled={placingOrder}
                    onClick={handleConfirmOrder}
                  >
                    {placingOrder
                      ? 'Placing Order...'
                      : paymentType === 'cod'
                      ? `Confirm Order (${formatCurrency(finalPayable)})`
                      : `Pay ${formatCurrency(finalPayable)} & Confirm`}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="fk-checkout-right">
          <PriceSummary items={cartItems} />
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
