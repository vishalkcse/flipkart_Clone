import React, { useState } from 'react';
import { TextField } from '@mui/material';
import './CheckoutPage.css';

const AddressForm = ({ initialData = null, onSubmit, onCancel }) => {
  const [form, setForm] = useState({
    id: initialData?.id || '',
    name: initialData?.name || '',
    mobileNumber: initialData?.mobileNumber || '',
    pinCode: initialData?.pinCode || '',
    locality: initialData?.locality || '',
    address: initialData?.address || '',
    cityDistrictTown: initialData?.cityDistrictTown || '',
    state: initialData?.state || '',
    landmark: initialData?.landmark || '',
    alternatePhone: initialData?.alternatePhone || '',
    addressType: initialData?.addressType || 'home'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="fk-address-form" onSubmit={handleSubmit}>
      <div className="fk-addr-grid">
        <TextField
          label="Name"
          size="small"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          fullWidth
        />
        <TextField
          label="10-digit mobile number"
          size="small"
          value={form.mobileNumber}
          onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
          required
          fullWidth
        />
        <TextField
          label="Pincode"
          size="small"
          value={form.pinCode}
          onChange={(e) => setForm({ ...form, pinCode: e.target.value })}
          required
          fullWidth
        />
        <TextField
          label="Locality"
          size="small"
          value={form.locality}
          onChange={(e) => setForm({ ...form, locality: e.target.value })}
          fullWidth
        />
      </div>

      <TextField
        label="Address (Area and Street)"
        size="small"
        multiline
        rows={2}
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
        required
        fullWidth
      />

      <div className="fk-addr-grid">
        <TextField
          label="City/District/Town"
          size="small"
          value={form.cityDistrictTown}
          onChange={(e) => setForm({ ...form, cityDistrictTown: e.target.value })}
          required
          fullWidth
        />
        <TextField
          label="State"
          size="small"
          value={form.state}
          onChange={(e) => setForm({ ...form, state: e.target.value })}
          required
          fullWidth
        />
        <TextField
          label="Landmark (Optional)"
          size="small"
          value={form.landmark}
          onChange={(e) => setForm({ ...form, landmark: e.target.value })}
          fullWidth
        />
        <TextField
          label="Alternate Phone (Optional)"
          size="small"
          value={form.alternatePhone}
          onChange={(e) => setForm({ ...form, alternatePhone: e.target.value })}
          fullWidth
        />
      </div>

      <div className="fk-addr-type-row">
        <span>Address Type:</span>
        <label>
          <input
            type="radio"
            name="addressType"
            checked={form.addressType === 'home'}
            onChange={() => setForm({ ...form, addressType: 'home' })}
          />
          <span>Home (All day delivery)</span>
        </label>
        <label>
          <input
            type="radio"
            name="addressType"
            checked={form.addressType === 'work'}
            onChange={() => setForm({ ...form, addressType: 'work' })}
          />
          <span>Work (Delivery between 10 AM - 5 PM)</span>
        </label>
      </div>

      <div className="fk-addr-actions">
        <button type="submit" className="fk-btn-buy">
          Save and Deliver Here
        </button>
        {onCancel && (
          <button type="button" className="fk-addr-cancel" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default AddressForm;
