import { useTodo } from '../../contexts/TodoContext';
import './Sidebar.css';

const Sidebar = () => {
  const { lists, selectedList, tasks, dispatch } = useTodo();

  const getTaskCount = (listId) => {
    if (listId === 'my-day') {
      return tasks.filter(task => !task.completed).length;
    }
    if (listId === 'important') {
      return tasks.filter(task => task.important && !task.completed).length;
    }
    if (listId === 'planned') {
      return tasks.filter(task => task.dueDate && !task.completed).length;
    }
    return tasks.filter(task => task.listId === listId && !task.completed).length;
  };

  const handleListSelect = (listId) => {
    dispatch({ type: 'SET_SELECTED_LIST', payload: listId });
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>To Do</h2>
      </div>
      <nav className="sidebar-nav">
        <ul className="nav-list">
          {lists.map(list => (
            <li key={list.id} className="nav-item">
              <button
                className={`nav-button ${selectedList === list.id ? 'active' : ''}`}
                onClick={() => handleListSelect(list.id)}
              >
                <span className="nav-icon">{list.icon}</span>
                <span className="nav-text">{list.name}</span>
                {getTaskCount(list.id) > 0 && (
                  <span className="nav-count">{getTaskCount(list.id)}</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="sidebar-footer">
        <button className="new-list-button">+ New list</button>
      </div>
    </aside>
  );
};

export default Sidebar;