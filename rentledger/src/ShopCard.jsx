import React from 'react';
import { useNavigate } from 'react-router-dom';
import shopIconSrc from '../assets/shop_icon.png';

const ShopCard = ({ shop, onMarkPaid }) => {
  const navigate = useNavigate();
  const currentMonthYear = `${new Date().toLocaleString('default', { month: 'short' })} ${new Date().getFullYear()}`;
  const currentPayment = shop.paymentHistory?.find(p => p.month === currentMonthYear);
  const isPaidThisMonth = !!currentPayment;

  return (
    <div className={`shop-row ${isPaidThisMonth ? 'shop-row--paid' : 'shop-row--pending'}`}>
      {/* Left: Icon + Info */}
      <div className="shop-row__left">
        <div className="shop-row__icon">
          <img src={shopIconSrc} alt="shop" />
        </div>
        <div className="shop-row__info">
          <span className="shop-row__name">{shop.name}</span>
          <span className="shop-row__tenant">{shop.tenant}</span>
        </div>
      </div>

      {/* Center: Rent + Date */}
      <div className="shop-row__center">
        <span className="shop-row__rent">₹{shop.rent.toLocaleString()}</span>
        <span className="shop-row__date">
          {isPaidThisMonth ? `Paid · ${currentPayment.datePaid}` : `Due · ${shop.dueDate} of month`}
        </span>
      </div>

      {/* Right: Status Badge + Actions */}
      <div className="shop-row__right">
        <span className={`status-pill ${isPaidThisMonth ? 'pill--paid' : 'pill--pending'}`}>
          {isPaidThisMonth ? 'Paid' : 'Pending'}
        </span>
        <div className="shop-row__actions">
          {!isPaidThisMonth && (
            <button className="btn-pay" onClick={onMarkPaid}>Mark Paid</button>
          )}
          <button className="btn-details" onClick={() => navigate(`/shop/${shop.id}`)}>Details</button>
        </div>
      </div>
    </div>
  );
};

export default ShopCard;
