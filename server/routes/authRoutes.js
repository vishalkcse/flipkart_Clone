const express = require('express');
const {
  signup,
  login,
  getProfile,
  saveAddress,
  deleteAddress,
  toggleWishlist
} = require('../controllers/authController');
const { requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/profile', requireAuth, getProfile);
router.post('/address', requireAuth, saveAddress);
router.delete('/address/:addressId', requireAuth, deleteAddress);
router.post('/wishlist/toggle', requireAuth, toggleWishlist);

module.exports = router;
