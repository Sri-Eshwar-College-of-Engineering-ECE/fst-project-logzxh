import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const { user, API, refreshProfile } = useAuth();
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  const [historyData, setHistoryData] = useState([]);

  useEffect(() => {
    refreshProfile();
    fetchCategories();
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const { data } = await API.get('/interviews/history');
      const chartData = data.reverse().map((interview, index) => ({
        name: `Int ${index + 1}`,
        score: Math.round((interview.totalScore / interview.maxScore) * 100)
      }));
      setHistoryData(chartData);
    } catch (err) {
      console.error('Failed to fetch history');
    }
  };

  const fetchCategories = async () => {
    try {
      const { data } = await API.get('/questions/categories');
      setCategories(data);
    } catch (err) {
      console.error('Failed to fetch categories');
    }
  };

  const categoryConfig = {
    behavioral: { icon: '🗣️', color: 'blue', desc: 'Communication, teamwork, and leadership questions' },
    technical: { icon: '💻', color: 'cyan', desc: 'Programming, system design, and technical concepts' },
    hr: { icon: '👔', color: 'green', desc: 'Salary, career goals, and workplace expectations' },
    situational: { icon: '🧩', color: 'orange', desc: 'Problem-solving and hypothetical scenarios' }
  };

  return (
    <div className="dashboard fade-in">
      <div className="dashboard-header">
        <h1>Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
        <p>Ready to ace your next interview? Pick a category to start practicing.</p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(59, 130, 246, 0.15)', color: 'var(--accent-blue)' }}>
            📝
          </div>
          <div className="stat-info">
            <h3>{user?.interviewsTaken || 0}</h3>
            <p>Interviews Taken</p>
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent-green)' }}>
            📊
          </div>
          <div className="stat-info">
            <h3>{user?.averageScore || 0}%</h3>
            <p>Average Score</p>
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(139, 92, 246, 0.15)', color: 'var(--accent-purple)' }}>
            📚
          </div>
          <div className="stat-info">
            <h3>{categories.reduce((sum, c) => sum + c.count, 0)}</h3>
            <p>Total Questions</p>
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(6, 182, 212, 0.15)', color: 'var(--accent-cyan)' }}>
            🏆
          </div>
          <div className="stat-info">
            <h3>{categories.length}</h3>
            <p>Categories</p>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="categories-section">
        <h2>Choose a Category</h2>
        <div className="categories-grid">
          {categories.map((cat) => {
            const config = categoryConfig[cat.name] || { icon: '📋', color: 'blue', desc: '' };
            return (
              <div
                key={cat.name}
                className={`card category-card ${cat.name}`}
                onClick={() => navigate(`/interview/setup?category=${cat.name}`)}
              >
                <div className="cat-icon" style={{
                  background: `rgba(var(--accent-${config.color}-rgb, 59, 130, 246), 0.15)`,
                }}>
                  {config.icon}
                </div>
                <h3>{cat.label}</h3>
                <p>{config.desc}</p>
                <div className="cat-meta">
                  <span className="cat-count">{cat.count} questions</span>
                  <span className="cat-arrow">→</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Start */}
        <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '40px' }}>
          <button
            className="btn btn-primary btn-lg"
            onClick={() => navigate('/interview/setup')}
          >
            🚀 Quick Start — Mixed Questions
          </button>
        </div>

        {/* Progress Chart */}
        {historyData.length > 0 && (
          <div className="card" style={{ marginBottom: '40px' }}>
            <h2 style={{ marginBottom: '20px', fontSize: '1.3rem' }}>Your Progress</h2>
            <div style={{ height: '300px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-muted)" />
                  <YAxis stroke="var(--text-muted)" domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--text-primary)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="var(--accent-blue)" 
                    strokeWidth={3}
                    activeDot={{ r: 8 }} 
                    dot={{ fill: 'var(--bg-card)', stroke: 'var(--accent-blue)', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
