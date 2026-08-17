import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../api';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalOrders: 0, totalRevenue: 0, pendingOrders: 0, shippedOrders: 0, deliveredOrders: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    const loadStats = async () => {
      try {
        const response = await orderAPI.getAllAdmin();
        setStats(response.data.stats);
      } catch (err) {
        console.error('Load stats error:', err);
      }
    };

    loadStats();
  }, [user, navigate]);

  if (!user || user.role !== 'admin') return null;

  return (
    <div>
      <Header />
      <div className="container" style={{ padding: '40px 20px', minHeight: '60vh' }}>
        <BackButton to="/" />
        <h2 style={{ marginBottom: '20px' }}>Bảng điều khiển quản trị</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ background: '#f8f9fa', border: '1px solid #ddd', borderRadius: '12px', padding: '24px' }}>
            <h3>Tổng đơn hàng</h3>
            <p style={{ fontSize: '32px', margin: 0 }}>{stats.totalOrders}</p>
          </div>
          <div style={{ background: '#f8f9fa', border: '1px solid #ddd', borderRadius: '12px', padding: '24px' }}>
            <h3>Doanh thu</h3>
            <p style={{ fontSize: '32px', margin: 0 }}>{Number(stats.totalRevenue || 0).toLocaleString('vi-VN')}đ</p>
          </div>
          <div style={{ background: '#f8f9fa', border: '1px solid #ddd', borderRadius: '12px', padding: '24px' }}>
            <h3>Đang chờ</h3>
            <p style={{ fontSize: '32px', margin: 0 }}>{stats.pendingOrders}</p>
          </div>
          <div style={{ background: '#f8f9fa', border: '1px solid #ddd', borderRadius: '12px', padding: '24px' }}>
            <h3>Đã giao</h3>
            <p style={{ fontSize: '32px', margin: 0 }}>{stats.deliveredOrders}</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
          <Link to="/admin/products" style={{ background: '#f8f9fa', padding: '24px', borderRadius: '12px', textDecoration: 'none', color: '#333', border: '1px solid #ddd' }}>
            <h3>Quản lý sản phẩm</h3>
            <p>Thêm, sửa, xóa sản phẩm thương hiệu.</p>
          </Link>
          <Link to="/admin/users" style={{ background: '#f8f9fa', padding: '24px', borderRadius: '12px', textDecoration: 'none', color: '#333', border: '1px solid #ddd' }}>
            <h3>Quản lý người dùng</h3>
            <p>Xem danh sách khách hàng và quyền admin.</p>
          </Link>
          <Link to="/orders" style={{ background: '#f8f9fa', padding: '24px', borderRadius: '12px', textDecoration: 'none', color: '#333', border: '1px solid #ddd' }}>
            <h3>Đơn hàng</h3>
            <p>Xem và cập nhật trạng thái đơn hàng.</p>
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AdminDashboard;
