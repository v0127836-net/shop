import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function Header({ onSearch }) {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(searchVal);
    navigate('/');
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">Gadjet Shop</span>
        </Link>

        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Поиск гаджетов..."
            value={searchVal}
            onChange={(e) => {
              setSearchVal(e.target.value);
              if (onSearch) onSearch(e.target.value);
            }}
            className="search-input"
          />
          <button type="submit" className="search-btn">🔍</button>
        </form>

        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>Главная</Link>
          <Link to="/cart" className="nav-link cart-link" onClick={() => setMenuOpen(false)}>
            🛒 Корзина
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </Link>
          {user && (
            <Link to="/orders" className="nav-link" onClick={() => setMenuOpen(false)}>Мои заказы</Link>
          )}
        </nav>

        <div className="header-actions">
          {user ? (
            <div className="user-menu">
              <img
                src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || 'U')}`}
                alt={user.displayName}
                className="avatar"
                title={user.displayName}
              />
              <span className="user-name">{user.displayName?.split(' ')[0]}</span>
              <button className="btn btn-outline" onClick={handleLogout}>Выйти</button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary">Войти</Link>
          )}
          <button className="burger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}
