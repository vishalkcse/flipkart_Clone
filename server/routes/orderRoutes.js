const express = require('express');
const {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus
} = require('../controllers/orderController');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', requireAuth, createOrder);
router.get('/my-orders', requireAuth, getUserOrders);
router.get('/admin/all', requireAuth, requireAdmin, getAllOrders);
router.patch('/admin/:orderId/status', requireAuth, requireAdmin, updateOrderStatus);
router.get('/:orderId', requireAuth, getOrderById);

module.exports = router;
