import { useState, useRef } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Interview() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { API } = useAuth();

  const [questions] = useState(location.state?.questions || []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [selectedOption, setSelectedOption] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);

  // Voice recording state
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef(null);

  const toggleRecording = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support speech recognition. Please try Chrome.");
      return;
    }

    if (isRecording) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setAnswer(transcript);
      };

      recognition.onerror = () => setIsRecording(false);
      recognition.onend = () => setIsRecording(false);

      recognitionRef.current = recognition;
      recognition.start();
      setIsRecording(true);
    }
  };

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;
  const isLastQuestion = currentIndex === questions.length - 1;

  const difficultyBadge = (d) => {
    if (d === 'easy') return 'badge-green';
    if (d === 'medium') return 'badge-orange';
    return 'badge-red';
  };

  const handleSubmitAnswer = async () => {
    const isMultipleChoice = currentQuestion.type === 'multiple-choice';
    const finalAnswer = isMultipleChoice ? selectedOption : answer.trim();

    if (!finalAnswer) return;

    setSubmitting(true);
    try {
      const { data } = await API.post(`/interviews/${id}/answer`, {
        questionId: currentQuestion._id,
        answer: finalAnswer,
        isMultipleChoice
      });
      setFeedback(data);
      setAnsweredQuestions([...answeredQuestions, {
        question: currentQuestion.question,
        answer: finalAnswer,
        type: currentQuestion.type,
        ...data
      }]);
    } catch (err) {
      console.error('Failed to submit answer');
    }
    setSubmitting(false);
  };

  const handleNext = () => {
    setAnswer('');
    setSelectedOption('');
    setFeedback(null);
    setCurrentIndex(currentIndex + 1);
  };

  const handleFinish = async () => {
    try {
      const { data } = await API.post(`/interviews/${id}/complete`);
      navigate(`/interview/${id}/results`, {
        state: {
          results: data,
          answeredQuestions
        }
      });
    } catch (err) {
      console.error('Failed to complete interview');
    }
  };

  if (!questions.length) {
    return (
      <div className="interview-page fade-in">
        <div className="empty-state">
          <div className="empty-icon">⚠️</div>
          <h3>No questions loaded</h3>
          <p>Please start a new interview from the dashboard.</p>
          <button className="btn btn-primary" onClick={() => navigate('/dashboard')} style={{ marginTop: '16px' }}>
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="interview-page fade-in">
      {/* Progress Bar */}
      <div className="interview-progress">
        <div className="progress-header">
          <span>Question {currentIndex + 1} of {questions.length}</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Question Card */}
      <div className="card question-card">
        <div className="question-meta">
          <span className={`badge ${difficultyBadge(currentQuestion.difficulty)}`}>
            {currentQuestion.difficulty}
          </span>
          <span className="badge badge-blue">{currentQuestion.category}</span>
        </div>
        <h2>{currentQuestion.question}</h2>

        {currentQuestion.tips && currentQuestion.tips.length > 0 && (
          <div className="question-tips">
            <p>💡 Tips</p>
            <ul>
              {currentQuestion.tips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Answer Section */}
      {!feedback ? (
        <div className="answer-section">
          <label>
            Your Answer
            {isRecording && <span style={{ color: 'var(--accent-red)', marginLeft: '8px', fontSize: '0.85rem', animation: 'pulse 1.5s infinite' }}>🔴 Listening...</span>}
          </label>

          {currentQuestion.type === 'multiple-choice' ? (
            <div className="multiple-choice-options">
              {currentQuestion.options?.map((option, index) => (
                <label key={index} className={`option-item ${selectedOption === option.text ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="answer"
                    value={option.text}
                    checked={selectedOption === option.text}
                    onChange={(e) => setSelectedOption(e.target.value)}
                  />
                  <span className="option-text">{option.text}</span>
                </label>
              ))}
            </div>
          ) : (
            <textarea
              className="form-input"
              placeholder="Type your answer here or click the microphone to speak... Be detailed and use specific examples."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              rows={6}
            />
          )}

          <div className="answer-actions" style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between' }}>
            {currentQuestion.type !== 'multiple-choice' && (
              <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', alignSelf: 'center' }}>
                {answer.split(/\s+/).filter(Boolean).length} words
              </span>
            )}
            <div style={{ display: 'flex', gap: '12px' }}>
              {currentQuestion.type !== 'multiple-choice' && (
                <button
                  className={`btn ${isRecording ? 'btn-danger' : 'btn-secondary'}`}
                  onClick={toggleRecording}
                >
                  {isRecording ? '🛑 Stop Recording' : '🎤 Use Voice'}
                </button>
              )}
              <button
                className="btn btn-primary"
                onClick={handleSubmitAnswer}
                disabled={(!answer.trim() && !selectedOption) || submitting}
              >
                {submitting ? 'Analyzing...' : '🤖 Get AI Feedback'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Feedback Card */}
          <div className="card feedback-card">
            <h3>🤖 AI Feedback</h3>

            <div className="score-display">
              <div className={`score-circle ${feedback.score >= 7 ? 'high' : feedback.score >= 4 ? 'medium' : 'low'}`}>
                {feedback.score}/10
              </div>
              <div className="score-details">
                <p>{feedback.feedback}</p>
              </div>
            </div>

            <div className="sample-answer">
              <h4>📝 Sample Answer</h4>
              <p>{feedback.sampleAnswer}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="answer-actions">
            {isLastQuestion ? (
              <button className="btn btn-success btn-lg" onClick={handleFinish}>
                ✅ Complete Interview & See Results
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleNext}>
                Next Question →
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
