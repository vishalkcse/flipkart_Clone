import React from 'react';
import { formatCurrency } from '../../utils/formatters';
import './PriceSummary.css';

const PriceSummary = ({ items = [] }) => {
  const totalMrp = items.reduce(
    (sum, item) => sum + (item.product?.price?.mrp || 0) * item.quantity,
    0
  );
  const totalCost = items.reduce(
    (sum, item) => sum + (item.product?.price?.cost || 0) * item.quantity,
    0
  );
  const totalDiscount = Math.max(0, totalMrp - totalCost);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const deliveryCharge = totalCost >= 500 || totalCost === 0 ? 0 : 40;
  const finalAmount = totalCost + deliveryCharge;

  return (
    <div className="fk-price-card fk-card">
      <div className="fk-price-card-header">PRICE DETAILS</div>
      <div className="fk-price-card-body">
        <div className="fk-price-line">
          <span>Price ({totalCount} {totalCount === 1 ? 'item' : 'items'})</span>
          <span>{formatCurrency(totalMrp)}</span>
        </div>
        <div className="fk-price-line">
          <span>Discount</span>
          <span className="fk-green">- {formatCurrency(totalDiscount)}</span>
        </div>
        <div className="fk-price-line">
          <span>Delivery Charges</span>
          <span className={deliveryCharge === 0 ? 'fk-green' : ''}>
            {deliveryCharge === 0 ? 'FREE' : formatCurrency(deliveryCharge)}
          </span>
        </div>
        <div className="fk-price-total">
          <span>Total Amount</span>
          <span>{formatCurrency(finalAmount)}</span>
        </div>
        <div className="fk-price-savings">
          You will save {formatCurrency(totalDiscount)} on this order
        </div>
      </div>
    </div>
  );
};

export default PriceSummary;
