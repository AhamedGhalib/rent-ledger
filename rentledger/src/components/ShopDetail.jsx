import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import EditShopModal from './EditShopModal';
import { getShopImage } from './ShopCard';

const ShopDetail = ({ shops, onMarkPaid, onEditShop }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const shop = shops.find(s => s.id === parseInt(id, 10) || s.id === id);

  if (!shop) {
    return (
      <div className="shop-detail-container">
        <button className="btn-back" onClick={() => navigate('/')}>← Back</button>
        <h2>Shop not found</h2>
      </div>
    );
  }

  const currentMonthName = new Date().toLocaleString('default', { month: 'short' });
  const currentYear      = new Date().getFullYear();
  const currentMonthYear = `${currentMonthName} ${currentYear}`;
  const isPaidThisMonth  = shop.paymentHistory?.some(p => p.month === currentMonthYear);
  const imgSrc           = shop.image || getShopImage(shop.name);

  return (
    <div className="shop-detail-container">
      <button className="btn-back" onClick={() => navigate('/')}>← Back to Dashboard</button>

      {/* Hero image for this shop */}
      <img
        src={imgSrc}
        alt={shop.name}
        className="detail-hero-img"
        loading="lazy"
      />

      <div className="detail-header">
        <div className="detail-title-group">
          <h2 className="detail-title-row">
            {shop.name}
            <button className="btn-view-details" onClick={() => setIsEditModalOpen(true)}>
              Edit
            </button>
          </h2>
          <span className={`status-badge ${isPaidThisMonth ? 'badge-paid' : 'badge-pending'}`}>
            {isPaidThisMonth ? 'Paid this Month' : 'Payment Pending'}
          </span>
        </div>

        {!isPaidThisMonth && (
          <button className="btn-mark-paid-large" onClick={() => onMarkPaid(shop.id)}>
            ✓ Mark as Paid
          </button>
        )}
      </div>

      <div className="detail-info-grid">
        <div className="info-card">
          <span className="info-label">Tenant</span>
          <span className="info-value">{shop.tenant}</span>
        </div>
        <div className="info-card">
          <span className="info-label">Monthly Rent</span>
          <span className="info-value">₹{shop.rent.toLocaleString()}</span>
        </div>
        <div className="info-card">
          <span className="info-label">Due Date</span>
          <span className="info-value">{shop.dueDate}</span>
        </div>
      </div>

      <div className="payment-history-full">
        <h3>Payment History</h3>
        {shop.paymentHistory && shop.paymentHistory.length > 0 ? (
          <table className="history-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Date Paid</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {shop.paymentHistory.map((payment, index) => (
                <tr key={index}>
                  <td className="font-semibold">{payment.month}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
                    {payment.datePaid}
                  </td>
                  <td style={{ fontWeight: 700 }}>
                    ₹{payment.amount?.toLocaleString() || shop.rent.toLocaleString()}
                  </td>
                  <td>
                    <span className="status-badge badge-paid badge-paid-sm">Paid</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="no-history">No payment records yet.</p>
        )}
      </div>

      <EditShopModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onEditShop={onEditShop}
        shop={shop}
      />
    </div>
  );
};

export default ShopDetail;