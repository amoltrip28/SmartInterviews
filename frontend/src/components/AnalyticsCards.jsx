import React, { useState, useEffect } from 'react';
import api from '../api';
import { Calendar, CheckCircle, Clock, ListTodo } from 'lucide-react';

const AnalyticsCards = ({ updateTrigger }) => {
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    completionPercentage: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/tasks/analytics/stats');
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch analytics', error);
      }
    };
    fetchStats();
  }, [updateTrigger]);

  return (
    <div className="grid-analytics">
      <div className="card stat-card">
        <ListTodo size={32} color="var(--primary-color)" style={{ margin: '0 auto' }} />
        <h3 className="text-muted mb-1" style={{ marginTop: '0.5rem' }}>Total Tasks</h3>
        <div className="stat-value">{stats.total}</div>
      </div>
      <div className="card stat-card">
        <CheckCircle size={32} color="var(--secondary-color)" style={{ margin: '0 auto' }} />
        <h3 className="text-muted mb-1" style={{ marginTop: '0.5rem' }}>Completed</h3>
        <div className="stat-value">{stats.completed}</div>
      </div>
      <div className="card stat-card">
        <Clock size={32} color="#f59e0b" style={{ margin: '0 auto' }} />
        <h3 className="text-muted mb-1" style={{ marginTop: '0.5rem' }}>Pending</h3>
        <div className="stat-value">{stats.pending}</div>
      </div>
      <div className="card stat-card">
        <Calendar size={32} color="#8b5cf6" style={{ margin: '0 auto' }} />
        <h3 className="text-muted mb-1" style={{ marginTop: '0.5rem' }}>Completion</h3>
        <div className="stat-value">{stats.completionPercentage}%</div>
      </div>
    </div>
  );
};

export default AnalyticsCards;
