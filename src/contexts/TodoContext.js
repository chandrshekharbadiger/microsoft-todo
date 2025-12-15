import React, { createContext, useContext, useReducer } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const TodoContext = createContext();

const initialState = {
  tasks: [],
  lists: [
    { id: 'my-day', name: 'My Day', icon: '☀️', count: 0 },
    { id: 'important', name: 'Important', icon: '⭐', count: 0 },
    { id: 'planned', name: 'Planned', icon: '📅', count: 0 },
    { id: 'tasks', name: 'Tasks', icon: '🏠', count: 0 },
  ],
  selectedList: 'my-day',
  searchQuery: '',
};

const todoReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TASK':
      const newTask = {
        id: Date.now(),
        text: action.payload.text,
        completed: false,
        important: action.payload.listId === 'important',
        dueDate: action.payload.dueDate || null,
        listId: action.payload.listId || 'tasks',
        createdAt: new Date().toISOString(),
      };
      return {
        ...state,
        tasks: [...state.tasks, newTask],
      };

    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload ? { ...task, completed: !task.completed } : task
        ),
      };

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
      };

    case 'TOGGLE_IMPORTANT':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload ? { ...task, important: !task.important } : task
        ),
      };

    case 'SET_SELECTED_LIST':
      return {
        ...state,
        selectedList: action.payload,
      };

    case 'SET_SEARCH_QUERY':
      return {
        ...state,
        searchQuery: action.payload,
      };

    case 'UPDATE_TASK_TEXT':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? { ...task, text: action.payload.text } : task
        ),
      };

    case 'SET_TASKS':
      return {
        ...state,
        tasks: action.payload,
      };

    default:
      return state;
  }
};

export const TodoProvider = ({ children }) => {
  const [savedTasks, setSavedTasks] = useLocalStorage('microsoft-todo-tasks', []);
  const [state, dispatch] = useReducer(todoReducer, {
    ...initialState,
    tasks: savedTasks,
  });

  React.useEffect(() => {
    setSavedTasks(state.tasks);
  }, [state.tasks, setSavedTasks]);

  const value = {
    ...state,
    dispatch,
  };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  return context;
};