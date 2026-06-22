import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { initialShops } from './components/data';
import FilterBar from './components/FilterBar';
import ShopCard from './components/ShopCard';
import ShopDetail from './components/ShopDetail';
import AddShopModal from './components/AddShopModal';
import './index.css';

// ── Hero banner: Indian commercial street / property photo (Unsplash, free) ──
const HERO_IMAGE = 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=1200&q=85&fit=crop';

const App = () => {
  const [shops, setShops]           = useState(initialShops);
  const [filter, setFilter]         = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const currentMonthYear = `${new Date().toLocaleString('default', { month: 'short' })} ${new Date().getFullYear()}`;

  const getShopStatus = (shop) =>
    shop.paymentHistory?.some(p => p.month === currentMonthYear) ? 'paid' : 'pending';

  const filteredShops = shops
    .filter(shop => filter === 'all' || getShopStatus(shop) === filter)
    .sort((a, b) => {
      const sa = getShopStatus(a), sb = getShopStatus(b);
      if (sa === 'pending' && sb === 'paid') return -1;
      if (sa === 'paid'    && sb === 'pending') return 1;
      return 0;
    });

  const handleAddShop = (newShop) => {
    setShops([{ ...newShop, id: Date.now(), status: 'pending', paymentHistory: [] }, ...shops]);
    setIsAddModalOpen(false);
  };

  const handleEditShop = (updatedShop) =>
    setShops(shops.map(s => s.id === updatedShop.id ? updatedShop : s));

  const handleMarkPaid = (shopId) => {
    const today        = new Date();
    const currentMonth = `${today.toLocaleString('default', { month: 'short' })} ${today.getFullYear()}`;
    const currentDate  = today.toISOString().split('T')[0];
    setShops(shops.map(shop => {
      if (shop.id === parseInt(shopId, 10) || shop.id === shopId) {
        if (shop.paymentHistory?.some(p => p.month === currentMonth)) return shop;
        return {
          ...shop,
          paymentHistory: [
            { month: currentMonth, datePaid: currentDate, amount: shop.rent },
            ...(shop.paymentHistory || [])
          ]
        };
      }
      return shop;
    }));
  };

  // Stats
  const totalShops     = shops.length;
  const paidShops      = shops.filter(s => getShopStatus(s) === 'paid').length;
  const pendingShops   = totalShops - paidShops;
  const totalCollected = shops
    .flatMap(s => s.paymentHistory?.filter(p => p.month === currentMonthYear) || [])
    .reduce((sum, p) => sum + (p.amount || 0), 0);

  const Dashboard = (
    <>
      {/* ── Hero ── */}
      <div className="hero-banner">
        <img src={HERO_IMAGE} alt="RentFlow" className="hero-img" />
        <div className="hero-overlay">
          <div className="hero-content">
            <div className="hero-wordmark">
              <span className="hero-logo-text">RentFlow</span>
            </div>
            <h1>Property <em>Ledger</em></h1>
            <p className="hero-tagline">
              <span className="rule"></span>
              Rent Collection Dashboard
            </p>
          </div>
        </div>
        <div className="hero-period-badge">{currentMonthYear}</div>
      </div>

      {/* ── Stats ── */}
      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-value">{totalShops}</span>
          <span className="stat-label">Total Shops</span>
        </div>
        <div className="stat-item">
          <span className="stat-value stat-value--paid">{paidShops}</span>
          <span className="stat-label">Paid</span>
        </div>
        <div className="stat-item">
          <span className="stat-value stat-value--pending">{pendingShops}</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="stat-item">
          <span className="stat-value stat-value--money">₹{totalCollected.toLocaleString()}</span>
          <span className="stat-label">Collected</span>
        </div>
      </div>

      {/* ── Section label ── */}
      <div className="section-label">Properties</div>

      {/* ── Toolbar ── */}
      <div className="toolbar">
        <FilterBar currentFilter={filter} setFilter={setFilter} />
        <button className="btn-primary" onClick={() => setIsAddModalOpen(true)}>
          + Add Shop
        </button>
      </div>

      {/* ── Shop list ── */}
      <main className="shop-list">
        {filteredShops.length === 0 ? (
          <p className="empty-state">No shops match the current filter.</p>
        ) : (
          filteredShops.map(shop => (
            <ShopCard
              key={shop.id}
              shop={shop}
              onMarkPaid={() => handleMarkPaid(shop.id)}
            />
          ))
        )}
      </main>

      <AddShopModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddShop={handleAddShop}
      />
    </>
  );

  return (
    <div className="app-wrapper">
      <Routes>
        <Route path="/"        element={Dashboard} />
        <Route path="/shop/:id" element={
          <ShopDetail
            shops={shops}
            onMarkPaid={handleMarkPaid}
            onEditShop={handleEditShop}
          />
        } />
      </Routes>
    </div>
  );
};

export default App;