const express = require('express');
const { getCategories, createCategory } = require('../controllers/categoryController');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getCategories);
router.post('/', requireAuth, requireAdmin, createCategory);

module.exports = router;
