import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../api';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';
import '../pages/Cart.css';
import { Trash2 } from 'lucide-react';

const Cart = () => {
  const { cart, removeFromCart, updateCartItem, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [checkoutStep, setCheckoutStep] = useState('cart'); // cart, shipping, payment
  const [shippingData, setShippingData] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || '',
    postalCode: user?.postalCode || ''
  });
  const [paymentMethod, setPaymentMethod] = useState('credit_card');
  const [loading, setLoading] = useState(false);

  if (!user) {
    return (
      <div className="cart-page">
        <Header />
        <div className="cart-container">
          <div className="empty-cart">
            <h2>Vui lòng đăng nhập để xem giỏ hàng</h2>
            <button onClick={() => navigate('/')} className="btn-primary">
              Quay lại trang chủ
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const handleUpdateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) {
      await removeFromCart(itemId);
    } else {
      await updateCartItem(itemId, newQuantity);
    }
  };

  const handleCheckout = async () => {
    try {
      setLoading(true);
      const orderData = {
        shippingAddress: shippingData,
        paymentMethod
      };
      await orderAPI.create(orderData);
      alert('Đặt hàng thành công!');
      await clearCart();
      navigate('/orders');
    } catch (err) {
      alert('Lỗi: ' + (err.response?.data?.message || 'Không thể đặt hàng'));
    } finally {
      setLoading(false);
    }
  };

  if (!cart || cart.items.length === 0) {
    return (
      <div className="cart-page">
        <Header />
        <div className="cart-container">
          <div className="empty-cart">
            <h2>Giỏ hàng trống</h2>
            <button onClick={() => navigate('/')} className="btn-primary">
              Tiếp tục mua sắm
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="cart-page">
      <Header />
      <div className="cart-container">
        <BackButton to="/" />
        <h1>Giỏ hàng ({cart.items.length} sản phẩm)</h1>

        <div className="checkout-steps">
          <div className={`step ${checkoutStep === 'cart' ? 'active' : ''}`}>
            1. Giỏ hàng
          </div>
          <div className={`step ${checkoutStep === 'shipping' ? 'active' : ''}`}>
            2. Địa chỉ giao hàng
          </div>
          <div className={`step ${checkoutStep === 'payment' ? 'active' : ''}`}>
            3. Thanh toán
          </div>
        </div>

        {checkoutStep === 'cart' && (
          <div className="cart-content">
            <div className="cart-items">
              {cart.items.map(item => (
                <div key={item._id} className="cart-item">
                  <img src={item.productId.image} alt={item.productId.name} />
                  <div className="item-details">
                    <h3>{item.productId.name}</h3>
                    <p>Size: {item.size} | Màu: {item.color}</p>
                    <p className="price">{item.productId.price.toLocaleString('vi-VN')}đ</p>
                  </div>
                  <div className="item-quantity">
                    <button onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}>
                      +
                    </button>
                  </div>
                  <div className="item-total">
                    {(item.productId.price * item.quantity).toLocaleString('vi-VN')}đ
                  </div>
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="btn-remove"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h3>Tóm tắt</h3>
              <div className="summary-row">
                <span>Tạm tính:</span>
                <span>{cart.totalPrice.toLocaleString('vi-VN')}đ</span>
              </div>
              <div className="summary-row">
                <span>Phí vận chuyển:</span>
                <span>0đ</span>
              </div>
              <div className="summary-row total">
                <span>Tổng:</span>
                <span>{cart.totalPrice.toLocaleString('vi-VN')}đ</span>
              </div>
              <button
                onClick={() => setCheckoutStep('shipping')}
                className="btn-checkout"
              >
                Tiếp tục thanh toán
              </button>
            </div>
          </div>
        )}

        {checkoutStep === 'shipping' && (
          <div className="shipping-content">
            <h2>Địa chỉ giao hàng</h2>
            <form>
              <input
                type="text"
                placeholder="Họ và tên"
                value={shippingData.fullName}
                onChange={(e) => setShippingData({ ...shippingData, fullName: e.target.value })}
                required
              />
              <input
                type="tel"
                placeholder="Số điện thoại"
                value={shippingData.phone}
                onChange={(e) => setShippingData({ ...shippingData, phone: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Địa chỉ"
                value={shippingData.address}
                onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Thành phố"
                value={shippingData.city}
                onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Mã bưu điện"
                value={shippingData.postalCode}
                onChange={(e) => setShippingData({ ...shippingData, postalCode: e.target.value })}
                required
              />
            </form>
            <div className="checkout-buttons">
              <button onClick={() => setCheckoutStep('cart')} className="btn-back">
                Quay lại
              </button>
              <button onClick={() => setCheckoutStep('payment')} className="btn-next">
                Tiếp tục
              </button>
            </div>
          </div>
        )}

        {checkoutStep === 'payment' && (
          <div className="payment-content">
            <h2>Phương thức thanh toán</h2>
            <div className="payment-methods">
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="credit_card"
                  checked={paymentMethod === 'credit_card'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Thẻ tín dụng
              </label>
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="debit_card"
                  checked={paymentMethod === 'debit_card'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Thẻ ghi nợ
              </label>
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="paypal"
                  checked={paymentMethod === 'paypal'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                PayPal
              </label>
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="bank_transfer"
                  checked={paymentMethod === 'bank_transfer'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Chuyển khoản ngân hàng
              </label>
            </div>
            <div className="checkout-buttons">
              <button onClick={() => setCheckoutStep('shipping')} className="btn-back">
                Quay lại
              </button>
              <button
                onClick={handleCheckout}
                disabled={loading}
                className="btn-order"
              >
                {loading ? 'Đang xử lý...' : 'Xác nhận đặt hàng'}
              </button>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Cart;
