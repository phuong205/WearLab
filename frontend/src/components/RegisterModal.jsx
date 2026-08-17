// src/components/RegisterModal.jsx

import React, { useState } from 'react';
import './Modal.css'; // Giả sử có file CSS để tạo style cho modal

const RegisterModal = ({ onClose, onRegisterSuccess }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // 1. Gửi yêu cầu đăng ký đến API Backend
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      // 2. Kiểm tra phản hồi từ API
      if (response.ok) {
        // Đăng ký thành công
        alert('Đăng ký thành công! Vui lòng đăng nhập.');
        onRegisterSuccess(); // Gọi hàm từ Home.jsx để đóng Register và mở Login
      } else {
        // Đăng ký thất bại (email đã tồn tại, lỗi validation, v.v.)
        setError(data.message || 'Đăng ký thất bại. Vui lòng kiểm tra lại thông tin.');
      }
    } catch (err) {
      // Lỗi kết nối mạng hoặc lỗi server
      setError('Lỗi kết nối đến server. Vui lòng kiểm tra lại.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Đăng ký tài khoản</h2>
        <button className="close-button" onClick={onClose}>&times;</button>
        
        <form onSubmit={handleSubmit}>
          {error && <p className="error-message" style={{ color: 'red' }}>{error}</p>}
          
          <div className="form-group">
            <label htmlFor="register-name">Tên của bạn:</label>
            <input
              type="text"
              id="register-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="register-email">Email:</label>
            <input
              type="email"
              id="register-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="register-password">Mật khẩu:</label>
            <input
              type="password"
              id="register-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength="6" // Yêu cầu mật khẩu ít nhất 6 ký tự
            />
          </div>
          
          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Đang xử lý...' : 'Đăng ký'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterModal;