import { useLocation, useNavigate } from 'react-router-dom';

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const results = location.state?.results;
  const answeredQuestions = location.state?.answeredQuestions || [];

  if (!results) {
    return (
      <div className="results-page fade-in">
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No results found</h3>
          <p>Start a new interview to see your results here.</p>
          <button className="btn btn-primary" onClick={() => navigate('/dashboard')} style={{ marginTop: '16px' }}>
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const scoreClass = results.percentage >= 70 ? 'high' : results.percentage >= 40 ? 'medium' : 'low';

  return (
    <div className="results-page fade-in">
      {/* Header with Score */}
      <div className="results-header">
        <div className={`results-score-circle score-circle ${scoreClass}`}>
          {results.percentage}%
          <span>Score</span>
        </div>
        <h1>Interview Complete!</h1>
        <p>{results.overallFeedback}</p>
      </div>

      {/* Score Summary */}
      <div className="card" style={{ padding: '24px', marginBottom: '32px', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--accent-blue)' }}>
              {results.totalScore}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Points Earned</div>
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-secondary)' }}>
              {results.maxScore}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Max Points</div>
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--accent-green)' }}>
              {results.answers?.length || 0}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Questions</div>
          </div>
        </div>
      </div>

      {/* Individual Answers */}
      <div className="results-answers">
        <h2>📝 Detailed Review</h2>
        {(results.answers || []).map((item, index) => (
          <div key={index} className="card result-item">
            <h3>
              <span>Q{index + 1}. {item.questionText}</span>
              <span className={`badge ${item.score >= 7 ? 'badge-green' : item.score >= 4 ? 'badge-orange' : 'badge-red'}`}>
                {item.score}/10
              </span>
            </h3>
            {item.userAnswer && (
              <div className="answer-text">
                <strong style={{ color: 'var(--text-primary)', fontSize: '0.8rem' }}>Your Answer:</strong><br />
                {item.userAnswer}
              </div>
            )}
            {item.feedback && (
              <div className="feedback-text">
                💡 {item.feedback}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="results-actions">
        <button className="btn btn-primary btn-lg" onClick={() => navigate('/interview/setup')}>
          🔄 Practice Again
        </button>
        <button className="btn btn-secondary btn-lg" onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}
