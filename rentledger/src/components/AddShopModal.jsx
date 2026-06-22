import React, { useState } from 'react';

const AddShopModal = ({ isOpen, onClose, onAddShop }) => {
  const [formData, setFormData] = useState({
    name: '',
    tenant: '',
    rent: '',
    dueDate: ''
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.tenant || !formData.rent || !formData.dueDate) return;
    
    onAddShop({
      name: formData.name,
      tenant: formData.tenant,
      rent: Number(formData.rent),
      dueDate: formData.dueDate
    });
    
    // Reset form
    setFormData({ name: '', tenant: '', rent: '', dueDate: '' });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2>Add New Shop</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Shop Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g., Corner Bakery" required />
          </div>
          <div className="form-group">
            <label>Tenant Name</label>
            <input type="text" name="tenant" value={formData.tenant} onChange={handleChange} placeholder="e.g., Sarah Smith" required />
          </div>
          <div className="form-group">
            <label>Rent Amount</label>
            <input type="number" name="rent" value={formData.rent} onChange={handleChange} placeholder="e.g., 15000" required />
          </div>
          <div className="form-group">
            <label>Due Date</label>
            <input type="text" name="dueDate" value={formData.dueDate} onChange={handleChange} placeholder="e.g., 5th" required />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">Save Shop</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddShopModal;
