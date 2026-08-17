import React from 'react';
import '../components/Navbar.css';

const Navbar = ({ onCategoryChange }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <button 
          className="nav-link"
          onClick={() => onCategoryChange('')}
        >
          Tất cả
        </button>
        <button 
          className="nav-link"
          onClick={() => onCategoryChange('Nam')}
        >
          👔 Nam
        </button>
        <button 
          className="nav-link"
          onClick={() => onCategoryChange('Nữ')}
        >
          👗 Nữ
        </button>
        <button 
          className="nav-link"
          onClick={() => onCategoryChange('Trẻ em')}
        >
          👶 Trẻ em
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
