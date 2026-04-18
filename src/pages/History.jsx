import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function History() {
  const { API } = useAuth();
  const navigate = useNavigate();
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const { data } = await API.get('/interviews/history');
      setInterviews(data);
    } catch (err) {
      console.error('Failed to fetch history');
    }
    setLoading(false);
  };

  const categoryIcons = {
    behavioral: '🗣️',
    technical: '💻',
    hr: '👔',
    situational: '🧩',
    mixed: '📋'
  };

  const getCategoryColor = (cat) => {
    const colors = {
      behavioral: 'rgba(59, 130, 246, 0.15)',
      technical: 'rgba(6, 182, 212, 0.15)',
      hr: 'rgba(16, 185, 129, 0.15)',
      situational: 'rgba(245, 158, 11, 0.15)',
      mixed: 'rgba(139, 92, 246, 0.15)'
    };
    return colors[cat] || colors.mixed;
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="history-page fade-in">
      <h1>Interview History</h1>
      <p>Review your past interview sessions and track your progress</p>

      {interviews.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No interviews yet</h3>
          <p>Complete your first interview to see your history here.</p>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/interview/setup')}
            style={{ marginTop: '16px' }}
          >
            Start Your First Interview
          </button>
        </div>
      ) : (
        <div className="history-list">
          {interviews.map((interview) => {
            const percentage = Math.round((interview.totalScore / interview.maxScore) * 100);
            const scoreClass = percentage >= 70 ? 'high' : percentage >= 40 ? 'medium' : 'low';
            return (
              <div
                key={interview._id}
                className="card history-item"
                onClick={() => navigate(`/interview/${interview._id}/results`, {
                  state: {
                    results: {
                      totalScore: interview.totalScore,
                      maxScore: interview.maxScore,
                      percentage,
                      overallFeedback: interview.overallFeedback,
                      answers: interview.answers
                    }
                  }
                })}
              >
                <div className="history-item-left">
                  <div className="history-icon" style={{ background: getCategoryColor(interview.category) }}>
                    {categoryIcons[interview.category] || '📋'}
                  </div>
                  <div>
                    <h3>{interview.category.charAt(0).toUpperCase() + interview.category.slice(1)} Interview</h3>
                    <p>{formatDate(interview.createdAt)} • {interview.answers?.length} questions • {interview.difficulty}</p>
                  </div>
                </div>
                <div className={`history-score ${scoreClass}`}>
                  {percentage}%
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
