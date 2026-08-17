import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import '../components/ProductCard.css';
import { Star } from 'lucide-react';

const ProductCard = ({ product, onViewDetails }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [selectedSize, setSelectedSize] = useState(product.size?.[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.color?.[0] || 'Đen');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    
    if (!user) {
      alert('Vui lòng đăng nhập để thêm vào giỏ');
      return;
    }

    try {
      setLoading(true);
      await addToCart(product._id, quantity, selectedSize, selectedColor);
      alert('Thêm vào giỏ hàng thành công!');
    } catch (err) {
      alert('Lỗi: ' + (err.response?.data?.message || 'Không thể thêm vào giỏ'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="product-card" onClick={() => onViewDetails(product._id)}>
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        <div className="product-badge">{product.category}</div>
        {product.stock <= 0 && <div className="out-of-stock">Hết hàng</div>}
      </div>
      
      <div className="product-content">
        <h3 className="product-name">{product.name}</h3>
        
        <div className="product-rating">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              className={i < Math.round(product.rating) ? 'star-filled' : 'star-empty'}
            />
          ))}
          <span className="rating-text">({product.reviews?.length || 0})</span>
        </div>

        <p className="product-description">{product.description.slice(0, 50)}...</p>

        <div className="product-options">
          <div className="option-group">
            <label>Size:</label>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="option-select"
            >
              {product.size?.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="option-group">
            <label>Màu:</label>
            <select
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="option-select"
            >
              {product.color?.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="product-footer">
          <div className="price-quantity">
            <span className="product-price">{product.price.toLocaleString('vi-VN')}đ</span>
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))}
              onClick={(e) => e.stopPropagation()}
              className="quantity-input"
            />
          </div>
          
          <button
            onClick={handleAddToCart}
            disabled={loading || product.stock <= 0}
            className="add-to-cart-btn"
          >
            {loading ? 'Đang thêm...' : 'Thêm giỏ'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
