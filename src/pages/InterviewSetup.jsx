import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function InterviewSetup() {
  const [searchParams] = useSearchParams();
  const preCategory = searchParams.get('category') || '';
  const [category, setCategory] = useState(preCategory);
  const [difficulty, setDifficulty] = useState('');
  const [questionCount, setQuestionCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { API } = useAuth();
  const navigate = useNavigate();

  const difficultyPreview = {
    easy: [
      'Tell me about yourself.',
      'What is the difference between let, const, and var in JavaScript? (Multiple Choice)',
      'Where do you see yourself in 5 years?'
    ],
    medium: [
      'Describe a time when you faced a difficult challenge at work. How did you handle it?',
      'How would you handle a disagreement with a colleague about project approach? (Multiple Choice)',
      'What is your biggest weakness?'
    ],
    hard: [
      'Describe a situation where you had to lead a project under tight deadlines with limited resources.',
      'Explain the concept of database indexing and how it improves query performance.',
      'You discover that a senior colleague is not following security best practices in their code. What do you do?'
    ]
  };

  const handleStart = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await API.post('/interviews/start', {
        category: category || undefined,
        difficulty: difficulty || undefined,
        questionCount
      });
      navigate(`/interview/${data.interviewId}`, {
        state: { questions: data.questions, totalQuestions: data.totalQuestions }
      });
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || 'Failed to start interview'
      );
    }
    setLoading(false);
  };

  return (
    <div className="setup-page fade-in">
      <h1>Configure Your Interview</h1>
      <p>Customize your practice session to focus on what matters most</p>

      <div className="card setup-card">
        {error && <div className="error-message">{error}</div>}

        <div className="form-group">
          <label>Category</label>
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories (Mixed)</option>
            <option value="behavioral">🗣️ Behavioral</option>
            <option value="technical">💻 Technical</option>
            <option value="hr">👔 HR</option>
            <option value="situational">🧩 Situational</option>
          </select>
        </div>

        <div className="form-group">
          <label>Difficulty Level</label>
          <div className="difficulty-options">
            <button
              className={`difficulty-option easy ${difficulty === 'easy' ? 'selected' : ''}`}
              onClick={() => setDifficulty(difficulty === 'easy' ? '' : 'easy')}
            >
              🟢 Easy
            </button>
            <button
              className={`difficulty-option ${difficulty === 'medium' ? 'selected' : ''}`}
              onClick={() => setDifficulty(difficulty === 'medium' ? '' : 'medium')}
            >
              🟡 Medium
            </button>
            <button
              className={`difficulty-option hard ${difficulty === 'hard' ? 'selected' : ''}`}
              onClick={() => setDifficulty(difficulty === 'hard' ? '' : 'hard')}
            >
              🔴 Hard
            </button>
          </div>
        </div>

        <div className="difficulty-preview-card card">
          <h3>{difficulty ? `${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} questions` : 'Mixed difficulty questions'}</h3>
          <p className="preview-note">
            {difficulty
              ? `Selected difficulty: ${difficulty}. The interview will show ${questionCount} ${difficulty} questions.`
              : `No difficulty selected yet — the interview will show ${questionCount} mixed-difficulty questions.`}
          </p>
          <p className="preview-note" style={{ marginTop: '10px' }}>
            Questions are not displayed before the interview begins.
          </p>
        </div>

        <div className="form-group">
          <label>Number of Questions</label>
          <select
            className="form-select"
            value={questionCount}
            onChange={(e) => setQuestionCount(parseInt(e.target.value))}
          >
            <option value={3}>3 Questions (~10 min)</option>
            <option value={5}>5 Questions (~15 min)</option>
            <option value={8}>8 Questions (~25 min)</option>
            <option value={10}>10 Questions (~30 min)</option>
          </select>
        </div>

        <button
          className="btn btn-primary btn-block btn-lg"
          onClick={handleStart}
          disabled={loading}
          style={{ marginTop: '12px' }}
        >
          {loading ? 'Preparing questions...' : '🎯 Start Interview'}
        </button>
      </div>
    </div>
  );
}
