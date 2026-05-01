import React, { useState, useEffect } from 'react';
import { useTask } from '../contexts/TaskContext';
import { Plus, X } from 'lucide-react';

const TaskForm = ({ taskToEdit, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const { addTask, editTask } = useTask();

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description || '');
    }
  }, [taskToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (taskToEdit) {
      editTask(taskToEdit.id, { title, description });
      if (onCancel) onCancel();
    } else {
      addTask(title, description);
      setTitle('');
      setDescription('');
    }
  };

  return (
    <div className="task-form-container glass-panel">
      <div className="form-header">
        <h3>{taskToEdit ? 'Edit Task' : 'Create New Task'}</h3>
        {taskToEdit && (
          <button type="button" onClick={onCancel} className="btn-icon">
            <X size={20} />
          </button>
        )}
      </div>
      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-group">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            required
            className="input-title"
          />
        </div>
        <div className="form-group">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add details (optional)"
            rows="2"
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {taskToEdit ? 'Update Task' : (
              <>
                <Plus size={18} /> Add Task
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
