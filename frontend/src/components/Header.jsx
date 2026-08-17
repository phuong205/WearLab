import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Search, LogOut, User } from 'lucide-react';
import '../components/Header.css';

const Header = ({ onSearch }) => {
  const { user, logout } = useAuth();
  const { cartItemCount } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm);
      setSearchTerm('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">👗</span>
          Fashion Store
        </Link>

        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">
            <Search size={20} />
          </button>
        </form>

        <div className="header-right">
          {user ? (
            <div className="user-menu">
              {user.role === 'admin' && (
                <Link to="/admin" className="user-info">
                  <span>Admin</span>
                </Link>
              )}
              {!user.role || user.role !== 'admin' ? (
                <Link to="/user" className="user-info">
                  <span>Tài khoản</span>
                </Link>
              ) : null}
              <Link to="/profile" className="user-info">
                <User size={20} />
                <span>{user.name}</span>
              </Link>
              <Link to="/cart" className="cart-link">
                <ShoppingCart size={20} />
                {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
              </Link>
              <button onClick={handleLogout} className="logout-btn">
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="login-btn">Đăng nhập</Link>
              <Link to="/register" className="register-btn">Đăng ký</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
