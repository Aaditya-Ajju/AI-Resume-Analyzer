const express = require('express');
const router = express.Router();
const { getHistory, deleteAnalysis } = require('../controllers/historyController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getHistory);
router.delete('/:id', protect, deleteAnalysis);

module.exports = router;
