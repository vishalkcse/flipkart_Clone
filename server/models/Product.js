const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    userId: { type: String },
    userName: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String, default: '' },
    comment: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  },
  { _id: true }
);

const productSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    url: { type: String, required: true },
    detailUrl: { type: String, required: true },
    gallery: [{ type: String }],
    title: {
      shortTitle: { type: String, required: true },
      longTitle: { type: String, required: true }
    },
    brand: { type: String, required: true },
    category: { type: String, required: true },
    subCategory: { type: String, default: '' },
    price: {
      mrp: { type: Number, required: true },
      cost: { type: Number, required: true },
      discount: { type: String, required: true }
    },
    discountPercent: { type: Number, default: 0 },
    rating: { type: Number, default: 4.2 },
    reviewCount: { type: Number, default: 120 },
    stock: { type: Number, default: 25 },
    assured: { type: Boolean, default: true },
    ram: { type: String, default: '' },
    sizes: [{ type: String }],
    highlights: [{ type: String }],
    offers: [{ type: String }],
    specifications: [
      {
        label: { type: String },
        value: { type: String }
      }
    ],
    description: { type: String, default: '' },
    discountTag: { type: String, default: '' },
    tagline: { type: String, default: '' },
    seller: { type: String, default: 'SuperComNet' },
    reviews: [reviewSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
