const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { isMongoReady } = require('../config/db');
const { getStore, persistStore } = require('../data/dataStore');

async function expandCartItems(items) {
  const products = isMongoReady() ? await Product.find({}).lean() : getStore().products;
  const productMap = new Map(products.map((p) => [p.id, p]));

  return items
    .map((entry) => {
      const product = productMap.get(entry.productId);
      if (!product) return null;
      return {
        productId: entry.productId,
        quantity: entry.quantity,
        selectedSize: entry.selectedSize || '',
        product
      };
    })
    .filter(Boolean);
}

async function getCart(req, res) {
  try {
    let items = [];
    if (isMongoReady()) {
      const cart = await Cart.findOne({ userId: req.user.id }).lean();
      items = cart ? cart.items : [];
    } else {
      const store = getStore();
      const cart = store.carts.find((c) => c.userId === req.user.id);
      items = cart ? cart.items : [];
    }

    const expanded = await expandCartItems(items);
    return res.status(200).json({ items: expanded });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function addToCart(req, res) {
  try {
    const { productId, quantity = 1, selectedSize = '' } = req.body;
    if (!productId) {
      return res.status(400).json({ message: 'productId is required' });
    }

    if (isMongoReady()) {
      let cart = await Cart.findOne({ userId: req.user.id });
      if (!cart) {
        cart = new Cart({ userId: req.user.id, items: [] });
      }
      const existing = cart.items.find(
        (i) => i.productId === productId && (i.selectedSize || '') === selectedSize
      );
      if (existing) {
        existing.quantity += Number(quantity);
      } else {
        cart.items.push({ productId, quantity: Number(quantity), selectedSize });
      }
      await cart.save();
      const expanded = await expandCartItems(cart.items);
      return res.status(200).json({ items: expanded });
    }

    const store = getStore();
    let cart = store.carts.find((c) => c.userId === req.user.id);
    if (!cart) {
      cart = { userId: req.user.id, items: [] };
      store.carts.push(cart);
    }
    const existing = cart.items.find(
      (i) => i.productId === productId && (i.selectedSize || '') === selectedSize
    );
    if (existing) {
      existing.quantity += Number(quantity);
    } else {
      cart.items.push({ productId, quantity: Number(quantity), selectedSize });
    }
    persistStore();
    const expanded = await expandCartItems(cart.items);
    return res.status(200).json({ items: expanded });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function updateCartQuantity(req, res) {
  try {
    const { productId, quantity, selectedSize = '' } = req.body;
    if (!productId || quantity === undefined) {
      return res.status(400).json({ message: 'productId and quantity are required' });
    }

    const qty = Number(quantity);

    if (isMongoReady()) {
      const cart = await Cart.findOne({ userId: req.user.id });
      if (!cart) return res.json({ items: [] });
      if (qty <= 0) {
        cart.items = cart.items.filter(
          (i) => !(i.productId === productId && (i.selectedSize || '') === selectedSize)
        );
      } else {
        const target = cart.items.find(
          (i) => i.productId === productId && (i.selectedSize || '') === selectedSize
        );
        if (target) target.quantity = qty;
      }
      await cart.save();
      const expanded = await expandCartItems(cart.items);
      return res.json({ items: expanded });
    }

    const store = getStore();
    const cart = store.carts.find((c) => c.userId === req.user.id);
    if (!cart) return res.json({ items: [] });

    if (qty <= 0) {
      cart.items = cart.items.filter(
        (i) => !(i.productId === productId && (i.selectedSize || '') === selectedSize)
      );
    } else {
      const target = cart.items.find(
        (i) => i.productId === productId && (i.selectedSize || '') === selectedSize
      );
      if (target) target.quantity = qty;
    }
    persistStore();
    const expanded = await expandCartItems(cart.items);
    return res.json({ items: expanded });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function clearCart(req, res) {
  try {
    if (isMongoReady()) {
      await Cart.findOneAndUpdate({ userId: req.user.id }, { items: [] });
      return res.json({ items: [] });
    }
    const store = getStore();
    const cart = store.carts.find((c) => c.userId === req.user.id);
    if (cart) cart.items = [];
    persistStore();
    return res.json({ items: [] });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

module.exports = {
  getCart,
  addToCart,
  updateCartQuantity,
  clearCart
};
