import React, { useState, useEffect } from 'react';

const EditShopModal = ({ isOpen, onClose, onEditShop, shop }) => {
  const [formData, setFormData] = useState({
    name: '',
    tenant: '',
    rent: '',
    dueDate: ''
  });

  useEffect(() => {
    if (shop) {
      setFormData({
        name: shop.name,
        tenant: shop.tenant,
        rent: shop.rent,
        dueDate: shop.dueDate
      });
    }
  }, [shop]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.tenant || !formData.rent || !formData.dueDate) return;
    
    onEditShop({
      ...shop,
      name: formData.name,
      tenant: formData.tenant,
      rent: Number(formData.rent),
      dueDate: formData.dueDate
    });
    
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2>Edit Shop Details</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Shop Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Tenant Name</label>
            <input type="text" name="tenant" value={formData.tenant} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Rent Amount</label>
            <input type="number" name="rent" value={formData.rent} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Due Date</label>
            <input type="text" name="dueDate" value={formData.dueDate} onChange={handleChange} required />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditShopModal;
