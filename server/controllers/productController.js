const { v4: uuidv4 } = require('uuid');
const Product = require('../models/Product');
const { isMongoReady } = require('../config/db');
const { getStore, persistStore } = require('../data/dataStore');
const { DEFAULT_OFFERS } = require('../data/seedData');

function filterAndSortProducts(list, query) {
  let result = [...list];
  const { category, subCategory, search, minPrice, maxPrice, minRating, ram, assured, sort } = query;

  if (category && category !== 'all' && category !== 'top-offers') {
    result = result.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }

  if (category === 'top-offers') {
    result = result.filter((p) => (p.discountPercent || 0) >= 40);
  }

  if (subCategory) {
    result = result.filter((p) => (p.subCategory || '').toLowerCase() === subCategory.toLowerCase());
  }

  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    result = result.filter(
      (p) =>
        p.title.longTitle.toLowerCase().includes(q) ||
        p.title.shortTitle.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q)
    );
  }

  if (minPrice !== undefined && minPrice !== '') {
    result = result.filter((p) => p.price.cost >= Number(minPrice));
  }

  if (maxPrice !== undefined && maxPrice !== '') {
    result = result.filter((p) => p.price.cost <= Number(maxPrice));
  }

  if (minRating !== undefined && minRating !== '') {
    result = result.filter((p) => (p.rating || 0) >= Number(minRating));
  }

  if (ram && ram.trim()) {
    result = result.filter((p) => (p.ram || '').toLowerCase() === ram.trim().toLowerCase());
  }

  if (assured === 'true') {
    result = result.filter((p) => Boolean(p.assured));
  }

  if (sort === 'price_asc') {
    result.sort((a, b) => a.price.cost - b.price.cost);
  } else if (sort === 'price_desc') {
    result.sort((a, b) => b.price.cost - a.price.cost);
  } else if (sort === 'discount') {
    result.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0));
  } else {
    result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  return result;
}

async function getProducts(req, res) {
  try {
    const raw = isMongoReady() ? await Product.find({}).lean() : getStore().products;
    const products = filterAndSortProducts(raw, req.query);
    return res.status(200).json({ products });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function getProductById(req, res) {
  try {
    const { id } = req.params;
    const product = isMongoReady()
      ? await Product.findOne({ id }).lean()
      : getStore().products.find((p) => p.id === id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.status(200).json({ product });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function addProductReview(req, res) {
  try {
    const { id } = req.params;
    const { rating, title, comment } = req.body;

    if (!rating || !comment || !comment.trim()) {
      return res.status(400).json({ message: 'Rating and review comment are required' });
    }

    const review = {
      id: `rev-${uuidv4().slice(0, 8)}`,
      userId: req.user.id,
      userName: req.user.username,
      rating: Number(rating),
      title: (title || '').trim(),
      comment: comment.trim(),
      createdAt: new Date().toISOString()
    };

    if (isMongoReady()) {
      const product = await Product.findOne({ id });
      if (!product) return res.status(404).json({ message: 'Product not found' });
      product.reviews.unshift(review);
      product.reviewCount = (product.reviewCount || 0) + 1;
      await product.save();
      return res.status(201).json({ product });
    }

    const store = getStore();
    const product = store.products.find((p) => p.id === id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    product.reviews = product.reviews || [];
    product.reviews.unshift(review);
    product.reviewCount = (product.reviewCount || 0) + 1;
    persistStore();
    return res.status(201).json({ product });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function createProduct(req, res) {
  try {
    const {
      shortTitle,
      longTitle,
      brand,
      category,
      subCategory,
      mrp,
      cost,
      url,
      description,
      stock,
      sizes,
      highlights
    } = req.body;

    if (!shortTitle || !longTitle || !category || !mrp || !cost) {
      return res.status(400).json({ message: 'Required product fields are missing' });
    }

    const mrpNum = Number(mrp);
    const costNum = Number(cost);
    const discountPercent = mrpNum > costNum ? Math.round(((mrpNum - costNum) / mrpNum) * 100) : 0;

    const newProduct = {
      id: `fk-${category.slice(0, 4)}-${uuidv4().slice(0, 6)}`,
      url: url || '/images/products/men1.webp',
      detailUrl: url || '/images/products/men1.webp',
      gallery: [url || '/images/products/men1.webp'],
      title: {
        shortTitle: shortTitle.trim(),
        longTitle: longTitle.trim()
      },
      brand: (brand || 'Flipkart SmartBuy').trim(),
      category: category.trim().toLowerCase(),
      subCategory: (subCategory || '').trim().toLowerCase(),
      price: {
        mrp: mrpNum,
        cost: costNum,
        discount: `${discountPercent}% off`
      },
      discountPercent,
      rating: 4.3,
      reviewCount: 1,
      stock: Number(stock || 20),
      assured: true,
      ram: '',
      sizes: Array.isArray(sizes) ? sizes : [],
      highlights: Array.isArray(highlights) ? highlights : ['Genuine Brand Product', '7 Days Replacement Policy'],
      offers: DEFAULT_OFFERS,
      specifications: [{ label: 'Brand', value: brand || 'Flipkart SmartBuy' }],
      description: description || longTitle,
      discountTag: `${discountPercent}% Off`,
      tagline: 'New Arrival',
      seller: 'SuperComNet',
      reviews: []
    };

    if (isMongoReady()) {
      const created = await Product.create(newProduct);
      return res.status(201).json({ product: created });
    }

    const store = getStore();
    store.products.unshift(newProduct);
    persistStore();
    return res.status(201).json({ product: newProduct });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function deleteProduct(req, res) {
  try {
    const { id } = req.params;
    if (isMongoReady()) {
      const deleted = await Product.findOneAndDelete({ id });
      if (!deleted) return res.status(404).json({ message: 'Product not found' });
      return res.json({ message: 'Product removed', id });
    }

    const store = getStore();
    const before = store.products.length;
    store.products = store.products.filter((p) => p.id !== id);
    if (store.products.length === before) {
      return res.status(404).json({ message: 'Product not found' });
    }
    persistStore();
    return res.json({ message: 'Product removed', id });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

module.exports = {
  getProducts,
  getProductById,
  addProductReview,
  createProduct,
  deleteProduct
};
