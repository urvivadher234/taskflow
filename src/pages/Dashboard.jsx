import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { LogOut, CheckCircle2 } from 'lucide-react';

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const [taskToEdit, setTaskToEdit] = useState(null);

  const handleEditTask = (task) => {
    setTaskToEdit(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setTaskToEdit(null);
  };

  return (
    <div className="dashboard-layout">
      <header className="dashboard-header glass-panel">
        <div className="header-content">
          <div className="brand">
            <CheckCircle2 className="logo-icon" size={32} />
            <h2>TaskFlow</h2>
          </div>
          <div className="user-controls">
            <span className="welcome-text">Welcome, <strong>{currentUser?.username}</strong></span>
            <button onClick={logout} className="btn-icon logout-btn" title="Logout">
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-grid">
          <div className="dashboard-sidebar">
             <TaskForm taskToEdit={taskToEdit} onCancel={handleCancelEdit} />
          </div>
          <div className="dashboard-content glass-panel">
            <div className="content-header">
              <h3>Your Tasks</h3>
            </div>
            <TaskList onEditTask={handleEditTask} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
