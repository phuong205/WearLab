// src/components/LoginModal.jsx

import React, { useState } from 'react';
import './Modal.css'; // Giả sử có file CSS để tạo style cho modal

const LoginModal = ({ onClose, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // 1. Gửi yêu cầu đăng nhập đến API Backend
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      // 2. Kiểm tra phản hồi từ API
      if (response.ok) {
        // Đăng nhập thành công, data chứa { name: "...", token: "..." }
        onLoginSuccess(data.name, data.token); // Gọi hàm từ Home.jsx để lưu trạng thái
      } else {
        // Đăng nhập thất bại (sai email/mật khẩu, v.v.)
        setError(data.message || 'Đăng nhập thất bại. Vui lòng thử lại.');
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
        <h2>Đăng nhập</h2>
        <button className="close-button" onClick={onClose}>&times;</button>
        
        <form onSubmit={handleSubmit}>
          {error && <p className="error-message" style={{ color: 'red' }}>{error}</p>}
          
          <div className="form-group">
            <label htmlFor="login-email">Email:</label>
            <input
              type="email"
              id="login-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="login-password">Mật khẩu:</label>
            <input
              type="password"
              id="login-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;