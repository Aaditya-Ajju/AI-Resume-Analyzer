const express = require('express');
const router = express.Router();
const { analyzeResume, getAnalysis } = require('../controllers/analyzeController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, analyzeResume);
router.get('/:id', protect, getAnalysis);

module.exports = router;
