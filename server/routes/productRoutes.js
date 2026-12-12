const express = require('express');
const {
  getProducts,
  getProductById,
  addProductReview,
  createProduct,
  deleteProduct
} = require('../controllers/productController');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/:id/reviews', requireAuth, addProductReview);
router.post('/', requireAuth, requireAdmin, createProduct);
router.delete('/:id', requireAuth, requireAdmin, deleteProduct);

module.exports = router;
