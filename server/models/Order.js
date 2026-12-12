const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    userId: { type: String, required: true },
    username: { type: String, required: true },
    address: {
      name: String,
      mobileNumber: String,
      pinCode: String,
      locality: String,
      address: String,
      cityDistrictTown: String,
      state: String,
      addressType: String
    },
    items: [
      {
        productId: String,
        title: String,
        image: String,
        price: Number,
        mrp: Number,
        quantity: Number,
        selectedSize: String
      }
    ],
    totalAmount: { type: Number, required: true },
    totalSavings: { type: Number, default: 0 },
    paymentType: { type: String, enum: ['cod', 'upi', 'card', 'netbanking'], default: 'cod' },
    paymentStatus: { type: String, enum: ['pending', 'completed', 'cancelled', 'refunded'], default: 'pending' },
    paymentId: { type: String, default: '' },
    orderStatus: [
      {
        type: { type: String, enum: ['ordered', 'packed', 'shipped', 'delivered'] },
        date: { type: Date },
        isCompleted: { type: Boolean, default: false }
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
