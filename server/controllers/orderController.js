const { v4: uuidv4 } = require('uuid');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const { isMongoReady } = require('../config/db');
const { getStore, persistStore } = require('../data/dataStore');

function buildInitialOrderTimeline() {
  const now = new Date().toISOString();
  return [
    { type: 'ordered', date: now, isCompleted: true },
    { type: 'packed', date: null, isCompleted: false },
    { type: 'shipped', date: null, isCompleted: false },
    { type: 'delivered', date: null, isCompleted: false }
  ];
}

async function createOrder(req, res) {
  try {
    const { address, items, totalAmount, totalSavings = 0, paymentType = 'cod', paymentId = '' } = req.body;

    if (!address || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Delivery address and at least one item are required' });
    }

    const orderPayload = {
      orderId: `FK${Date.now().toString().slice(-6)}${uuidv4().slice(0, 4).toUpperCase()}`,
      userId: req.user.id,
      username: req.user.username,
      address,
      items,
      totalAmount: Number(totalAmount),
      totalSavings: Number(totalSavings),
      paymentType,
      paymentStatus: paymentType === 'cod' ? 'pending' : 'completed',
      paymentId: paymentId || (paymentType === 'cod' ? '' : `PAY_${uuidv4().slice(0, 10).toUpperCase()}`),
      orderStatus: buildInitialOrderTimeline(),
      createdAt: new Date().toISOString()
    };

    if (isMongoReady()) {
      const created = await Order.create(orderPayload);
      await Cart.findOneAndUpdate({ userId: req.user.id }, { items: [] });
      return res.status(201).json({ order: created });
    }

    const store = getStore();
    store.orders.unshift(orderPayload);
    const cart = store.carts.find((c) => c.userId === req.user.id);
    if (cart) cart.items = [];
    persistStore();
    return res.status(201).json({ order: orderPayload });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function getUserOrders(req, res) {
  try {
    if (isMongoReady()) {
      const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 }).lean();
      return res.json({ orders });
    }

    const store = getStore();
    const orders = store.orders.filter((o) => o.userId === req.user.id);
    return res.json({ orders });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function getOrderById(req, res) {
  try {
    const { orderId } = req.params;
    const order = isMongoReady()
      ? await Order.findOne({ orderId }).lean()
      : getStore().orders.find((o) => o.orderId === orderId);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this order' });
    }

    return res.json({ order });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function getAllOrders(req, res) {
  try {
    if (isMongoReady()) {
      const orders = await Order.find({}).sort({ createdAt: -1 }).lean();
      return res.json({ orders });
    }
    return res.json({ orders: getStore().orders });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function updateOrderStatus(req, res) {
  try {
    const { orderId } = req.params;
    const { statusType } = req.body;
    const steps = ['ordered', 'packed', 'shipped', 'delivered'];
    const targetIndex = steps.indexOf(statusType);

    if (targetIndex === -1) {
      return res.status(400).json({ message: 'Invalid order status type' });
    }

    const now = new Date().toISOString();

    if (isMongoReady()) {
      const order = await Order.findOne({ orderId });
      if (!order) return res.status(404).json({ message: 'Order not found' });

      order.orderStatus = order.orderStatus.map((step, idx) => ({
        type: step.type,
        isCompleted: idx <= targetIndex,
        date: idx <= targetIndex ? step.date || now : null
      }));
      if (statusType === 'delivered') {
        order.paymentStatus = 'completed';
      }
      await order.save();
      return res.json({ order });
    }

    const store = getStore();
    const order = store.orders.find((o) => o.orderId === orderId);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    order.orderStatus = order.orderStatus.map((step, idx) => ({
      type: step.type,
      isCompleted: idx <= targetIndex,
      date: idx <= targetIndex ? step.date || now : null
    }));
    if (statusType === 'delivered') {
      order.paymentStatus = 'completed';
    }
    persistStore();
    return res.json({ order });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

module.exports = {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus
};
