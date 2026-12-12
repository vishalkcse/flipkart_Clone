const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    mobileNumber: { type: String, required: true, trim: true },
    pinCode: { type: String, required: true, trim: true },
    locality: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    cityDistrictTown: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    landmark: { type: String, default: '' },
    alternatePhone: { type: String, default: '' },
    addressType: { type: String, enum: ['home', 'work'], default: 'home' }
  },
  { _id: true }
);

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    username: { type: String, required: true, unique: true, lowercase: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    phone: { type: String, default: '' },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    addresses: [addressSchema],
    wishlist: [{ type: String }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
