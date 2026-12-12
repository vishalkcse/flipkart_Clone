const express = require('express');
const {
  getCart,
  addToCart,
  updateCartQuantity,
  clearCart
} = require('../controllers/cartController');
const { requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', requireAuth, getCart);
router.post('/add', requireAuth, addToCart);
router.put('/update', requireAuth, updateCartQuantity);
router.delete('/clear', requireAuth, clearCart);

module.exports = router;
