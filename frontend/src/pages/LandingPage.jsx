import { Link } from 'react-router-dom';
import Navbar from '../components/common/Navbar';

const features = [
  {
    icon: '🎯',
    title: 'ATS Score Analysis',
    description: 'Get a precise 0–100 ATS compatibility score with detailed reasoning on what\'s holding you back.',
  },
  {
    icon: '🔍',
    title: 'Keyword Gap Detection',
    description: 'Instantly discover which critical keywords from the job description are missing in your resume.',
  },
  {
    icon: '📊',
    title: 'Match Percentage',
    description: 'See exactly how well your experience and skills align with the job requirements.',
  },
  {
    icon: '✨',
    title: 'AI Resume Rewrite',
    description: 'Get a fully rewritten, optimized version of your resume tailored to the target role.',
  },
  {
    icon: '📝',
    title: 'Section-wise Feedback',
    description: 'Detailed feedback on Skills, Experience, and Projects sections individually.',
  },
  {
    icon: '⬇️',
    title: 'Download as PDF',
    description: 'Download your AI-improved resume as a professional PDF ready to submit.',
  },
];

const steps = [
  { step: '01', title: 'Upload Resume', desc: 'Upload your PDF or DOCX resume file.' },
  { step: '02', title: 'Paste Job Description', desc: 'Add the job posting you\'re targeting.' },
  { step: '03', title: 'AI Analysis', desc: 'Claude AI analyzes and scores your resume.' },
  { step: '04', title: 'Get Results', desc: 'View scores, gaps, and download improved resume.' },
];

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-36 pb-24 px-4 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-500/5 rounded-full blur-3xl" />
          <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-teal-500/5 rounded-full blur-3xl" />
          {/* Grid */}
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
              backgroundSize: '60px 60px'
            }}
          />
        </div>

        <div className="max-w-5xl mx-auto text-center relative">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 mb-8">
            <div className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-pulse" />
            <span className="text-brand-400 text-sm font-body">Powered by Claude AI</span>
          </div>

          <h1 className="font-display font-800 text-5xl sm:text-6xl md:text-7xl leading-[1.05] mb-6 tracking-tight">
            Land your dream job<br />
            <span className="gradient-text">with AI-powered</span><br />
            resume analysis
          </h1>

          <p className="text-white/50 font-body text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Upload your resume, paste a job description, and get an instant ATS score,
            keyword analysis, and a fully rewritten resume — in seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/register" className="btn-primary text-base px-8 py-4">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Analyze My Resume — Free
            </Link>
            <Link to="/login" className="btn-secondary text-base px-8 py-4">
              Sign In
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Social proof */}
          <div className="flex items-center justify-center gap-6 mt-12 text-white/30 text-sm font-body">
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-brand-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              No credit card required
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-brand-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Results in under 30 seconds
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-brand-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              History saved automatically
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display font-700 text-3xl md:text-4xl text-white mb-4">
              Everything you need to get hired
            </h2>
            <p className="text-white/40 font-body text-lg max-w-xl mx-auto">
              Our AI analyzes every aspect of your resume against the job description
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div key={i} className="glass p-6 hover:border-brand-500/20 transition-all duration-300 hover:-translate-y-0.5 group">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-display font-600 text-white/90 text-lg mb-2">{f.title}</h3>
                <p className="text-white/40 font-body text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display font-700 text-3xl md:text-4xl text-white mb-4">
              How it works
            </h2>
            <p className="text-white/40 font-body text-lg">Four simple steps to a better resume</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <div key={i} className="relative glass p-6">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-2.5 w-5 text-white/15 z-10">→</div>
                )}
                <div className="font-mono text-4xl font-700 text-brand-500/20 mb-4 leading-none">{s.step}</div>
                <h3 className="font-display font-600 text-white/90 mb-2">{s.title}</h3>
                <p className="text-white/40 font-body text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl border border-brand-500/20 bg-gradient-to-br from-brand-500/10 via-emerald-500/5 to-transparent p-12 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent" />
            <div className="relative">
              <h2 className="font-display font-800 text-3xl md:text-4xl text-white mb-4">
                Ready to land that job?
              </h2>
              <p className="text-white/50 font-body text-lg mb-8">
                Join thousands of job seekers who improved their resume with AI
              </p>
              <Link to="/register" className="btn-primary text-base px-10 py-4">
                Start Analyzing — It's Free
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-white/25 text-sm font-body">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-brand-500 to-emerald-400 flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span>ResumeAI — Built to get you hired</span>
          </div>
          <span>© {new Date().getFullYear()} ResumeAI. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
