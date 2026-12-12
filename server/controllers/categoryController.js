const Category = require('../models/Category');
const { isMongoReady } = require('../config/db');
const { getStore, persistStore } = require('../data/dataStore');
const { v4: uuidv4 } = require('uuid');

async function getCategories(req, res) {
  try {
    const categories = isMongoReady() ? await Category.find({}).lean() : getStore().categories;
    return res.status(200).json({ categories });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function createCategory(req, res) {
  try {
    const { name, image, children } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Category name is required' });
    }

    const slug = name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');

    const categoryObj = {
      id: `cat-${uuidv4().slice(0, 6)}`,
      name: name.trim(),
      slug,
      image: image || 'https://rukminim1.flixcart.com/flap/128/128/image/f15c02bfeb02d15d.png?q=100',
      children: Array.isArray(children) ? children : []
    };

    if (isMongoReady()) {
      const created = await Category.create(categoryObj);
      return res.status(201).json({ category: created });
    }

    const store = getStore();
    store.categories.push(categoryObj);
    persistStore();
    return res.status(201).json({ category: categoryObj });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

module.exports = {
  getCategories,
  createCategory
};
