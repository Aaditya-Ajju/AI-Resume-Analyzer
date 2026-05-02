const OpenAI = require('openai');
const Analysis = require('../models/Analysis');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Build the analysis prompt
const buildAnalysisPrompt = (resumeText, jobDescription) => `
You are an expert ATS (Applicant Tracking System) analyzer and career coach with 15+ years of experience.

Analyze the following resume against the job description and provide a detailed evaluation.

RESUME:
"""
${resumeText}
"""

JOB DESCRIPTION:
"""
${jobDescription}
"""

Provide your analysis as a valid JSON object with EXACTLY this structure (no extra text, just JSON):
{
  "ats_score": <integer 0-100, be realistic and strict>,
  "match_percentage": <integer 0-100>,
  "missing_keywords": [<array of important keywords/skills from JD that are missing in resume, max 15>],
  "feedback": {
    "skills": "<detailed feedback on technical and soft skills match, 2-3 sentences>",
    "experience": "<feedback on experience relevance and gaps, 2-3 sentences>",
    "projects": "<feedback on projects/achievements section, 2-3 sentences>",
    "summary": "<overall summary and top 2 actionable improvements, 2-3 sentences>"
  },
  "reasoning": "<brief explanation of the ATS score, 1-2 sentences>",
  "improved_resume": "<Complete rewritten resume optimized for this job description. Use proper resume formatting with sections: Professional Summary, Skills, Experience, Education, Projects. Make it ATS-friendly with relevant keywords naturally integrated. Keep it professional and truthful to the original content but significantly enhanced.>"
}

Scoring criteria:
- ATS Score: Based on keyword density, formatting quality, section completeness, and ATS-parsability
- Match Percentage: Based on how well skills, experience, and qualifications align with JD requirements
- Be realistic: most resumes score 40-75, only exceptional matches score 80+
`;

// @desc    Analyze resume against job description using OpenAI GPT
// @route   POST /api/analyze
const analyzeResume = async (req, res) => {
  const { resumeText, jobDescription, fileName } = req.body;

  if (!resumeText || !jobDescription) {
    return res.status(400).json({ error: 'Resume text and job description are required' });
  }

  if (resumeText.trim().length < 50) {
    return res.status(400).json({ error: 'Resume text is too short to analyze' });
  }

  if (jobDescription.trim().length < 30) {
    return res.status(400).json({ error: 'Job description is too short' });
  }

  try {
    console.log('🤖 Sending to OpenAI for analysis...');

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      max_tokens: 4000,
      messages: [
        {
          role: 'user',
          content: buildAnalysisPrompt(resumeText, jobDescription)
        }
      ]
    });

    const responseText = completion.choices[0].message.content;

    // Extract JSON from response
    let analysisData;
    try {
      // Try direct parse first
      analysisData = JSON.parse(responseText);
    } catch {
      // Extract JSON if wrapped in markdown
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysisData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('AI returned invalid response format');
      }
    }

    // Validate required fields
    const requiredFields = ['ats_score', 'match_percentage', 'missing_keywords', 'feedback', 'improved_resume'];
    for (const field of requiredFields) {
      if (analysisData[field] === undefined) {
        throw new Error(`Missing required field: ${field}`);
      }
    }

    // Save analysis to database
    const savedAnalysis = await Analysis.create({
      userId: req.user._id,
      originalResume: resumeText,
      fileName: fileName || 'resume',
      jobDescription,
      atsScore: Math.min(100, Math.max(0, analysisData.ats_score)),
      matchPercentage: Math.min(100, Math.max(0, analysisData.match_percentage)),
      missingKeywords: analysisData.missing_keywords || [],
      feedback: {
        skills: analysisData.feedback?.skills || '',
        experience: analysisData.feedback?.experience || '',
        projects: analysisData.feedback?.projects || '',
        summary: analysisData.feedback?.summary || ''
      },
      improvedResume: analysisData.improved_resume || '',
      reasoning: analysisData.reasoning || ''
    });

    console.log('✅ Analysis saved:', savedAnalysis._id);

    res.json({
      message: 'Analysis completed successfully',
      analysisId: savedAnalysis._id,
      atsScore: savedAnalysis.atsScore,
      matchPercentage: savedAnalysis.matchPercentage,
      missingKeywords: savedAnalysis.missingKeywords,
      feedback: savedAnalysis.feedback,
      improvedResume: savedAnalysis.improvedResume,
      reasoning: savedAnalysis.reasoning,
      createdAt: savedAnalysis.createdAt
    });

  } catch (error) {
    console.error('Analysis error:', error);

    if (error.status === 401) {
      return res.status(500).json({ error: 'Invalid OpenAI API key. Please check your configuration.' });
    }
    if (error.status === 429) {
      return res.status(429).json({ error: 'AI service rate limit reached. Please try again in a moment.' });
    }
    if (error.status === 529 || error.message?.includes('overloaded')) {
      return res.status(503).json({ error: 'AI service is temporarily busy. Please try again.' });
    }

    res.status(500).json({ error: 'Analysis failed: ' + error.message });
  }
};

// @desc    Get a single analysis by ID
// @route   GET /api/analyze/:id
const getAnalysis = async (req, res) => {
  const analysis = await Analysis.findOne({
    _id: req.params.id,
    userId: req.user._id
  });

  if (!analysis) {
    return res.status(404).json({ error: 'Analysis not found' });
  }

  res.json(analysis);
};

module.exports = { analyzeResume, getAnalysis };
