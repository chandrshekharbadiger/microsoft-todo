// src/components/Header/Header.js
import { useTodo } from '../../contexts/TodoContext';
import './Header.css';

const Header = () => {
  const { selectedList, lists, searchQuery, dispatch } = useTodo();

  const currentList = lists.find(list => list.id === selectedList);

  const handleSearchChange = (e) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value });
  };

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-button">☰</button>
        <div className="header-title">
          <span className="header-icon">{currentList?.icon}</span>
          <h1>{currentList?.name}</h1>
        </div>
      </div>
      <div className="header-search">
        <input
          type="text"
          placeholder="Search"
          value={searchQuery}
          onChange={handleSearchChange}
          className="search-input"
        />
      </div>
      <div className="header-right">
        <button className="header-button">🔔</button>
        <button className="header-button">⚙️</button>
      </div>
    </header>
  );
};

export default Header;