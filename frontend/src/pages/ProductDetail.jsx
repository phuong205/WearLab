import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import '../pages/ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getById(id);
      setProduct(response.data);
      if (response.data.size?.length > 0) setSelectedSize(response.data.size[0]);
      if (response.data.color?.length > 0) setSelectedColor(response.data.color[0]);
    } catch (err) {
      console.error('Lỗi tải sản phẩm:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setAddingToCart(true);
      await addToCart(product._id, quantity, selectedSize, selectedColor);
      alert('Thêm vào giỏ hàng thành công!');
    } catch (err) {
      alert('Lỗi: ' + (err.response?.data?.message || 'Không thể thêm vào giỏ'));
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="product-detail-page">
        <Header />
        <div className="loading">Đang tải...</div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-page">
        <Header />
        <div className="not-found">Sản phẩm không tìm thấy</div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <Header />
      <div className="product-detail-container">
        <BackButton to="/" style={{ marginLeft: '0' }} />
        <div className="product-image-section">
          <img src={product.image} alt={product.name} className="product-image" />
        </div>

        <div className="product-info-section">
          <h1>{product.name}</h1>
          
          <div className="product-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={i < Math.round(product.rating) ? 'filled' : 'empty'}
                />
              ))}
            </div>
            <span>({product.reviews?.length || 0} đánh giá)</span>
          </div>

          <p className="description">{product.description}</p>

          <div className="price-section">
            <span className="price">{product.price.toLocaleString('vi-VN')}đ</span>
            <span className={`stock ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>
              {product.stock > 0 ? `Còn ${product.stock} sản phẩm` : 'Hết hàng'}
            </span>
          </div>

          <div className="selection-section">
            <div className="selection-group">
              <label>Chọn Size:</label>
              <select value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
                {product.size?.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="selection-group">
              <label>Chọn Màu:</label>
              <select value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)}>
                {product.color?.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="selection-group">
              <label>Số lượng:</label>
              <div className="quantity-control">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <input type="number" value={quantity} readOnly />
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0 || addingToCart}
              className="add-to-cart-btn"
            >
              <ShoppingCart size={20} />
              {addingToCart ? 'Đang thêm...' : 'Thêm vào giỏ'}
            </button>
            <button className="wishlist-btn">
              <Heart size={20} />
            </button>
          </div>

          <div className="info-box">
            <h3>Thông tin sản phẩm</h3>
            <ul>
              <li><strong>Danh mục:</strong> {product.category}</li>
              <li><strong>Tình trạng:</strong> Mới 100%</li>
              <li><strong>Bảo hành:</strong> 1 tháng</li>
              <li><strong>Vận chuyển:</strong> Toàn quốc</li>
            </ul>
          </div>
        </div>
      </div>

      {product.reviews?.length > 0 && (
        <div className="reviews-section">
          <h2>Đánh giá sản phẩm</h2>
          <div className="reviews-list">
            {product.reviews.map((review, i) => (
              <div key={i} className="review-item">
                <div className="review-header">
                  <h4>{review.userName}</h4>
                  <div className="review-rating">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        size={14}
                        className={j < review.rating ? 'filled' : 'empty'}
                      />
                    ))}
                  </div>
                </div>
                <p>{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ProductDetail;
