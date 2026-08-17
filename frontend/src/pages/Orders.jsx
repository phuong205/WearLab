import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../api';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';
import '../pages/Orders.css';
import { Package, Truck, CheckCircle, Clock, Eye } from 'lucide-react';

const Orders = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    loadOrders();
  }, [user, navigate]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const response = await orderAPI.getAll();
      setOrders(response.data);
    } catch (err) {
      console.error('Lỗi tải đơn hàng:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusInfo = (status) => {
    const statusMap = {
      pending: { label: 'Chờ xác nhận', icon: Clock, color: 'warning' },
      confirmed: { label: 'Đã xác nhận', icon: CheckCircle, color: 'info' },
      shipped: { label: 'Đang giao', icon: Truck, color: 'primary' },
      delivered: { label: 'Đã giao', icon: CheckCircle, color: 'success' },
      cancelled: { label: 'Đã hủy', icon: Clock, color: 'danger' }
    };
    return statusMap[status] || statusMap.pending;
  };

  if (!user) return null;

  if (loading) {
    return (
      <div className="orders-page">
        <Header />
        <div className="loading">Đang tải đơn hàng...</div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="orders-page">
      <Header />
      <div className="orders-container">
        <BackButton to="/" />
        <h1>Đơn hàng của tôi</h1>

        {orders.length === 0 ? (
          <div className="empty-orders">
            <Package size={48} />
            <h2>Chưa có đơn hàng</h2>
            <p>Bạn chưa đặt đơn hàng nào. Hãy bắt đầu mua sắm ngay!</p>
            <button onClick={() => navigate('/')} className="btn-primary">
              Tiếp tục mua sắm
            </button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => {
              const statusInfo = getStatusInfo(order.status);
              const StatusIcon = statusInfo.icon;

              return (
                <div key={order._id} className="order-item">
                  <div className="order-header">
                    <div className="order-id">
                      <h3>Đơn #{ order._id.slice(-8).toUpperCase()}</h3>
                      <p className="order-date">
                        {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                      </p>
                    </div>
                    <div className={`order-status ${statusInfo.color}`}>
                      <StatusIcon size={20} />
                      <span>{statusInfo.label}</span>
                    </div>
                  </div>

                  <div className="order-items">
                    {order.items.map((item, i) => (
                      <div key={i} className="order-item-detail">
                        {item.productId.image && (
                          <img src={item.productId.image} alt={item.productName} />
                        )}
                        <div className="item-info">
                          <h4>{item.productName}</h4>
                          <p>Size: {item.size} | Màu: {item.color}</p>
                          <p>Số lượng: {item.quantity}</p>
                        </div>
                        <div className="item-price">
                          {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="order-footer">
                    <div className="order-total">
                      <span>Tổng tiền:</span>
                      <span className="total-amount">
                        {order.totalPrice.toLocaleString('vi-VN')}đ
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="btn-details"
                    >
                      <Eye size={16} />
                      Chi tiết
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Chi tiết đơn hàng</h2>
            
            <div className="modal-section">
              <h3>Thông tin giao hàng</h3>
              <p><strong>Người nhận:</strong> {selectedOrder.shippingAddress.fullName}</p>
              <p><strong>Số điện thoại:</strong> {selectedOrder.shippingAddress.phone}</p>
              <p><strong>Địa chỉ:</strong> {selectedOrder.shippingAddress.address}</p>
              <p><strong>Thành phố:</strong> {selectedOrder.shippingAddress.city}</p>
              <p><strong>Mã bưu điện:</strong> {selectedOrder.shippingAddress.postalCode}</p>
            </div>

            <div className="modal-section">
              <h3>Phương thức thanh toán</h3>
              <p>{selectedOrder.paymentMethod}</p>
              <p className={`payment-status ${selectedOrder.paymentStatus}`}>
                {selectedOrder.paymentStatus === 'paid' ? '✓ Đã thanh toán' : '○ Chờ thanh toán'}
              </p>
            </div>

            <div className="modal-section">
              <h3>Sản phẩm</h3>
              {selectedOrder.items.map((item, i) => (
                <div key={i} className="modal-item">
                  <h4>{item.productName}</h4>
                  <p>Size: {item.size} | Màu: {item.color} | Số lượng: {item.quantity}</p>
                  <p className="price">{(item.price * item.quantity).toLocaleString('vi-VN')}đ</p>
                </div>
              ))}
            </div>

            <div className="modal-total">
              <span>Tổng cộng:</span>
              <span>{selectedOrder.totalPrice.toLocaleString('vi-VN')}đ</span>
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="btn-close"
            >
              Đóng
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Orders;
