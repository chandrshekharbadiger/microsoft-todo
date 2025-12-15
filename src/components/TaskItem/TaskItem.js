import { useState } from 'react';
import { useTodo } from '../../contexts/TodoContext';
import './TaskItem.css';

const TaskItem = ({ task }) => {
  const { dispatch } = useTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleToggle = () => {
    dispatch({ type: 'TOGGLE_TASK', payload: task.id });
  };

  const handleDelete = () => {
    dispatch({ type: 'DELETE_TASK', payload: task.id });
  };

  const handleImportant = () => {
    dispatch({ type: 'TOGGLE_IMPORTANT', payload: task.id });
  };

  const handleEdit = () => {
    if (isEditing && editText.trim() !== '') {
      dispatch({ type: 'UPDATE_TASK_TEXT', payload: { id: task.id, text: editText } });
    }
    setIsEditing(!isEditing);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <button
        className={`task-checkbox ${task.completed ? 'checked' : ''}`}
        onClick={handleToggle}
      >
        {task.completed && '✓'}
      </button>

      <div className="task-content">
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={handleKeyPress}
            onBlur={handleEdit}
            className="task-edit-input"
            autoFocus
          />
        ) : (
          <span 
            className="task-text"
            onDoubleClick={() => setIsEditing(true)}
          >
            {task.text}
          </span>
        )}
        
        <div className="task-meta">
          {task.dueDate && (
            <span className="due-date">
              📅 {new Date(task.dueDate).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>

      <div className="task-actions">
        <button
          className={`important-btn ${task.important ? 'important' : ''}`}
          onClick={handleImportant}
          title="Important"
        >
          ⭐
        </button>
        <button
          className="delete-btn"
          onClick={handleDelete}
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TaskItem;