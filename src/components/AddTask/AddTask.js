// src/components/AddTask/AddTask.js
import { useState } from 'react';
import { useTodo } from '../../contexts/TodoContext';
import './AddTask.css';

const AddTask = () => {
  const [inputValue, setInputValue] = useState('');
  const { selectedList, dispatch } = useTodo();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() !== '') {
      dispatch({
        type: 'ADD_TASK',
        payload: {
          text: inputValue,
          listId: selectedList,
        },
      });
      setInputValue('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <button type="button" className="add-task-button">
        +
      </button>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Add a task"
        className="add-task-input"
      />
    </form>
  );
};

export default AddTask;