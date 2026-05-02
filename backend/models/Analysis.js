const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  originalResume: {
    type: String,
    required: true
  },
  fileName: {
    type: String,
    default: 'resume'
  },
  jobDescription: {
    type: String,
    required: true
  },
  atsScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  matchPercentage: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  missingKeywords: [{
    type: String
  }],
  feedback: {
    skills: { type: String, default: '' },
    experience: { type: String, default: '' },
    projects: { type: String, default: '' },
    summary: { type: String, default: '' }
  },
  improvedResume: {
    type: String,
    default: ''
  },
  reasoning: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Analysis', analysisSchema);
