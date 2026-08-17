import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../api';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';
import '../pages/Profile.css';
import { User, Mail, Phone, MapPin, Loader } from 'lucide-react';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    postalCode: ''
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    setFormData({
      name: user.name || '',
      phone: user.phone || '',
      address: user.address || '',
      city: user.city || '',
      postalCode: user.postalCode || ''
    });
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await updateProfile(formData);
      setSuccess('Cập nhật thông tin thành công!');
    } catch (err) {
      setError(err.response?.data?.message || 'Cập nhật thất bại');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="profile-page">
      <Header />
      <div className="profile-container">
        <div className="profile-wrapper">
          <BackButton to="/" />
          <h1>Hồ sơ người dùng</h1>

          <div className="profile-header">
            <img src={user.avatar} alt={user.name} className="avatar" />
            <div className="user-basic-info">
              <h2>{user.name}</h2>
              <p className="email">{user.email}</p>
              <p className="role">{user.role === 'admin' ? 'Quản trị viên' : 'Khách hàng'}</p>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <form onSubmit={handleSubmit} className="profile-form">
            <div className="form-section">
              <h3>Thông tin cá nhân</h3>

              <div className="form-group">
                <label htmlFor="name">Họ và tên</label>
                <div className="input-wrapper">
                  <User size={16} />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Nhập họ tên"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <div className="input-wrapper">
                  <Mail size={16} />
                  <input
                    type="email"
                    id="email"
                    value={user.email}
                    disabled
                    placeholder="Email"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Số điện thoại</label>
                <div className="input-wrapper">
                  <Phone size={16} />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Nhập số điện thoại"
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Địa chỉ</h3>

              <div className="form-group">
                <label htmlFor="address">Địa chỉ</label>
                <div className="input-wrapper">
                  <MapPin size={16} />
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Nhập địa chỉ"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city">Thành phố</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Nhập thành phố"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="postalCode">Mã bưu điện</label>
                  <input
                    type="text"
                    id="postalCode"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    placeholder="Nhập mã bưu điện"
                  />
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="submit-btn"
            >
              {loading ? (
                <>
                  <Loader size={18} className="spinner" />
                  Đang cập nhật...
                </>
              ) : (
                'Cập nhật thông tin'
              )}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Profile;
