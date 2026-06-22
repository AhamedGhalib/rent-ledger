import React from 'react';
import { useNavigate } from 'react-router-dom';
import mobileRepairIconSrc from '../assets/mobile_repair_icon.png';

// ── Real shop-type photos from Unsplash (free, no key needed) ──────────────
// Each key is matched against the shop name (case-insensitive).
// Add more entries to cover your own shop names.
const SHOP_IMAGES = {
  'textile':   'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=300&q=80&fit=crop',
  'hardware':  'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=300&q=80&fit=crop',
  'cafe':      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=300&q=80&fit=crop',
  'mobile':    mobileRepairIconSrc,
  'repair':    mobileRepairIconSrc,
  'grocery':   'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=300&q=80&fit=crop',
  'pharmacy':  'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80&fit=crop',
  'bakery':    'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&q=80&fit=crop',
  'salon':     'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=300&q=80&fit=crop',
  'hotel':     'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&q=80&fit=crop',
  'restaurant':'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&q=80&fit=crop',
  'store':     'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=300&q=80&fit=crop',
};

// Fallback for unrecognised shop types
const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&q=80&fit=crop';

export function getShopImage(shopName = '') {
  const lower = shopName.toLowerCase();
  for (const [key, url] of Object.entries(SHOP_IMAGES)) {
    if (lower.includes(key)) return url;
  }
  return FALLBACK_IMAGE;
}

const ShopCard = ({ shop, onMarkPaid }) => {
  const navigate = useNavigate();
  const currentMonthYear = `${new Date().toLocaleString('default', { month: 'short' })} ${new Date().getFullYear()}`;
  const currentPayment = shop.paymentHistory?.find(p => p.month === currentMonthYear);
  const isPaidThisMonth = !!currentPayment;
  const imgSrc = shop.image || getShopImage(shop.name);

  return (
    <div className={`shop-row ${isPaidThisMonth ? 'shop-row--paid' : 'shop-row--pending'}`}>

      {/* ── Thumbnail ── */}
      <div className="shop-row__thumb">
        <img src={imgSrc} alt={shop.name} loading="lazy" />
      </div>

      {/* ── Body ── */}
      <div className="shop-row__body">

        {/* Left: name + tenant */}
        <div className="shop-row__left">
          <div className="shop-row__info">
            <span className="shop-row__name">{shop.name}</span>
            <span className="shop-row__tenant">{shop.tenant}</span>
          </div>
        </div>

        {/* Center: rent + date */}
        <div className="shop-row__center">
          <span className="shop-row__rent">₹{shop.rent.toLocaleString()}</span>
          <span className="shop-row__date">
            {isPaidThisMonth
              ? `Paid · ${currentPayment.datePaid}`
              : `Due · ${shop.dueDate} of month`}
          </span>
        </div>

        {/* Right: status + actions */}
        <div className="shop-row__right">
          <span className={`status-pill ${isPaidThisMonth ? 'pill--paid' : 'pill--pending'}`}>
            {isPaidThisMonth ? 'Paid' : 'Pending'}
          </span>
          <div className="shop-row__actions">
            {!isPaidThisMonth && (
              <button className="btn-pay" onClick={onMarkPaid}>Mark Paid</button>
            )}
            <button className="btn-details" onClick={() => navigate(`/shop/${shop.id}`)}>
              Details
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ShopCard;