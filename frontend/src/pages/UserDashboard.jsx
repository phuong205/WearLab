import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';

const UserDashboard = () => {
  return (
    <div>
      <Header />
      <div className="container" style={{ padding: '40px 20px', minHeight: '60vh' }}>
        <BackButton to="/" />
        <h2 style={{ marginBottom: '20px' }}>Trang khách hàng</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
          <Link to="/" style={{ background: '#f8f9fa', padding: '24px', borderRadius: '12px', textDecoration: 'none', color: '#333', border: '1px solid #ddd' }}>
            <h3>Mua hàng</h3>
            <p>Tiếp tục mua sắm sản phẩm thời trang.</p>
          </Link>
          <Link to="/cart" style={{ background: '#f8f9fa', padding: '24px', borderRadius: '12px', textDecoration: 'none', color: '#333', border: '1px solid #ddd' }}>
            <h3>Giỏ hàng</h3>
            <p>Xem và chỉnh sửa đơn hàng hiện tại.</p>
          </Link>
          <Link to="/orders" style={{ background: '#f8f9fa', padding: '24px', borderRadius: '12px', textDecoration: 'none', color: '#333', border: '1px solid #ddd' }}>
            <h3>Đơn hàng</h3>
            <p>Theo dõi lịch sử mua hàng của bạn.</p>
          </Link>
          <Link to="/profile" style={{ background: '#f8f9fa', padding: '24px', borderRadius: '12px', textDecoration: 'none', color: '#333', border: '1px solid #ddd' }}>
            <h3>Hồ sơ</h3>
            <p>Cập nhật thông tin cá nhân và địa chỉ giao hàng.</p>
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default UserDashboard;
