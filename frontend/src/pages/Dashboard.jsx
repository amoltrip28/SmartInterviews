import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LogOut, Moon, Sun, Plus } from 'lucide-react';
import AnalyticsCards from '../components/AnalyticsCards';
import TaskList from '../components/TaskList';
import TaskModal from '../components/TaskModal';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [isDark, setIsDark] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [updateTrigger, setUpdateTrigger] = useState(0);

  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      setIsDark(true);
      document.body.setAttribute('data-theme', 'dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.body.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  const handleCreateTask = () => {
    setTaskToEdit(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const triggerUpdate = () => {
    setUpdateTrigger(prev => prev + 1);
  };

  return (
    <div className="container">
      <nav className="navbar">
        <div className="nav-brand">TaskTracker</div>
        <div className="nav-actions">
          <span>{user?.email}</span>
          <button onClick={toggleTheme} title="Toggle Theme" style={{ background: 'transparent', padding: '0.25rem' }}>
            {isDark ? <Sun size={20} color="var(--text-color)"/> : <Moon size={20} color="var(--text-color)"/>}
          </button>
          <button onClick={logout} title="Logout" style={{ background: 'transparent', padding: '0.25rem' }}>
            <LogOut size={20} className="text-danger" />
          </button>
        </div>
      </nav>

      <div className="tasks-header">
        <h2>Dashboard Overview</h2>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={handleCreateTask}>
          <Plus size={18} /> New Task
        </button>
      </div>

      <AnalyticsCards updateTrigger={updateTrigger} />

      <div className="card" style={{ marginBottom: '2rem' }}>
        <TaskList 
          updateTrigger={updateTrigger} 
          onEdit={handleEditTask} 
          onDeleteSuccess={triggerUpdate} 
        />
      </div>

      <TaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSaved={triggerUpdate}
        existingTask={taskToEdit}
      />
    </div>
  );
};

export default Dashboard;
