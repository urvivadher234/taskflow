import React from 'react';
import { useTask } from '../contexts/TaskContext';
import { Edit2, Trash2, CheckCircle2, Circle } from 'lucide-react';

const TaskItem = ({ task, onEdit }) => {
  const { toggleTaskStatus, deleteTask } = useTask();
  const isCompleted = task.status === 'completed';

  const handleToggle = () => toggleTaskStatus(task.id);
  const handleDelete = () => deleteTask(task.id);

  return (
    <div className={`task-item ${isCompleted ? 'completed' : ''}`}>
      <button onClick={handleToggle} className="status-toggle" aria-label="Toggle status">
        {isCompleted ? (
          <CheckCircle2 className="icon-completed" size={24} />
        ) : (
          <Circle className="icon-pending" size={24} />
        )}
      </button>
      
      <div className="task-content">
        <h4 className="task-title">{task.title}</h4>
        {task.description && <p className="task-desc">{task.description}</p>}
      </div>

      <div className="task-actions">
        <button onClick={() => onEdit(task)} className="btn-icon" aria-label="Edit task">
          <Edit2 size={18} />
        </button>
        <button onClick={handleDelete} className="btn-icon delete-btn" aria-label="Delete task">
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
