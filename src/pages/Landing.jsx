import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className="landing">
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">✨ AI-Powered Interview Prep</div>
          <h1>
            Ace Your Next Interview with{' '}
            <span className="gradient-text">AI Feedback</span>
          </h1>
          <p>
            Practice with real interview questions, get instant AI-powered feedback,
            track your progress, and build confidence for your dream job. 
            Your personal interview coach, available 24/7.
          </p>
          <div className="hero-buttons">
            {user ? (
              <Link to="/dashboard">
                <button className="btn btn-primary btn-lg">Go to Dashboard →</button>
              </Link>
            ) : (
              <>
                <Link to="/register">
                  <button className="btn btn-primary btn-lg">Start Practicing Free →</button>
                </Link>
                <Link to="/login">
                  <button className="btn btn-secondary btn-lg">Sign In</button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="features">
        <div className="section-title">
          <h2>Everything You Need to Prepare</h2>
          <p>Comprehensive tools to make your interview preparation effective</p>
        </div>
        <div className="features-grid">
          <div className="card feature-card">
            <div className="feature-icon blue">🤖</div>
            <h3>AI-Powered Feedback</h3>
            <p>Get instant, detailed feedback on your answers with scoring and improvement tips</p>
          </div>
          <div className="card feature-card">
            <div className="feature-icon purple">📚</div>
            <h3>Question Bank</h3>
            <p>Practice with curated questions across behavioral, technical, HR, and situational categories</p>
          </div>
          <div className="card feature-card">
            <div className="feature-icon green">📊</div>
            <h3>Progress Tracking</h3>
            <p>Monitor your improvement over time with detailed statistics and performance history</p>
          </div>
          <div className="card feature-card">
            <div className="feature-icon cyan">🎯</div>
            <h3>Sample Answers</h3>
            <p>Learn from expert sample answers and proven frameworks like the STAR method</p>
          </div>
        </div>
      </section>
    </div>
  );
}
