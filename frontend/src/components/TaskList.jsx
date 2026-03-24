import React, { useState, useEffect } from 'react';
import { Search, Edit2, Trash2, ArrowUpDown } from 'lucide-react';
import api from '../api';

const TaskList = ({ updateTrigger, onEdit, onDeleteSuccess }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters & Pagination state
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [sortField, setSortField] = useState('dueDate');
  const [sortOrder, setSortOrder] = useState('asc');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalTasks, setTotalTasks] = useState(0);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page,
        limit: 5,
        sort: sortField,
        order: sortOrder
      });
      if (search) params.append('search', search);
      if (statusFilter) params.append('status', statusFilter);
      if (priorityFilter) params.append('priority', priorityFilter);

      const { data } = await api.get(`/tasks?${params.toString()}`);
      setTasks(data.tasks);
      setTotalPages(data.pages);
      setTotalTasks(data.total);
    } catch (error) {
      console.error('Error fetching tasks', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [page, sortField, sortOrder, statusFilter, priorityFilter, updateTrigger]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchTasks();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.delete(`/tasks/${id}`);
        onDeleteSuccess();
      } catch (error) {
        console.error('Error deleting task', error);
      }
    }
  };

  const toggleSortOrder = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
  };

  return (
    <div>
      <div className="filters-bar">
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', flex: 1 }}>
          <input 
            type="text" 
            placeholder="Search tasks..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn-primary" style={{ padding: '0.5rem' }}>
            <Search size={20} />
          </button>
        </form>

        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="">All Statuses</option>
          <option value="Todo">Todo</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>

        <select value={priorityFilter} onChange={(e) => { setPriorityFilter(e.target.value); setPage(1); }}>
          <option value="">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <select value={sortField} onChange={(e) => { setSortField(e.target.value); setPage(1); }}>
          <option value="dueDate">Due Date</option>
          <option value="priority">Priority</option>
          <option value="status">Status</option>
          <option value="title">Title</option>
        </select>

        <button onClick={toggleSortOrder} title="Toggle Sort Order" style={{ border: '1px solid var(--border-color)', background: 'var(--card-bg)', color: 'var(--text-color)' }}>
          <ArrowUpDown size={20} />
        </button>
      </div>

      {loading ? (
        <div className="loader"></div>
      ) : tasks.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
          <p>No tasks found. Try adjusting your filters or create a new task!</p>
        </div>
      ) : (
        <div className="task-list">
          <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>
            Showing {tasks.length} of {totalTasks} tasks
          </p>
          {tasks.map(task => (
            <div key={task._id} className="task-item">
              <div className="task-content">
                <h3>{task.title}</h3>
                <p>{task.description}</p>
                <div className="task-meta">
                  <span className={`badge badge-status-${task.status.replace(' ', '')}`}>{task.status}</span>
                  <span className={`badge badge-priority-${task.priority}`}>{task.priority} Priority</span>
                  {task.dueDate && (
                    <span className="badge" style={{ border: '1px solid var(--border-color)' }}>
                      Due: {new Date(task.dueDate).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
              <div className="task-actions">
                <button onClick={() => onEdit(task)} title="Edit" style={{ background: 'transparent', color: 'var(--primary-color)' }}>
                  <Edit2 size={18} />
                </button>
                <button onClick={() => handleDelete(task._id)} title="Delete" style={{ background: 'transparent', color: 'var(--danger-color)' }}>
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button 
            disabled={page === 1} 
            onClick={() => setPage(page - 1)}
            style={{ border: '1px solid var(--border-color)', background: 'var(--card-bg)', color: 'var(--text-color)' }}
          >
            Previous
          </button>
          <span>Page {page} of {totalPages}</span>
          <button 
            disabled={page === totalPages} 
            onClick={() => setPage(page + 1)}
            style={{ border: '1px solid var(--border-color)', background: 'var(--card-bg)', color: 'var(--text-color)' }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default TaskList;
