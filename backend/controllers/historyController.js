const Analysis = require('../models/Analysis');

// @desc    Get all analyses for current user
// @route   GET /api/history
const getHistory = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const [analyses, total] = await Promise.all([
    Analysis.find({ userId: req.user._id })
      .select('fileName jobDescription atsScore matchPercentage createdAt missingKeywords')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Analysis.countDocuments({ userId: req.user._id })
  ]);

  res.json({
    analyses,
    pagination: {
      total,
      page,
      pages: Math.ceil(total / limit),
      hasMore: page * limit < total
    }
  });
};

// @desc    Delete an analysis
// @route   DELETE /api/history/:id
const deleteAnalysis = async (req, res) => {
  const analysis = await Analysis.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id
  });

  if (!analysis) {
    return res.status(404).json({ error: 'Analysis not found' });
  }

  res.json({ message: 'Analysis deleted successfully' });
};

module.exports = { getHistory, deleteAnalysis };
