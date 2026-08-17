import React from 'react';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import '../components/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Fashion Store</h3>
          <p>Thương hiệu quần áo hàng đầu với chất lượng tốt nhất</p>
          <div className="social-links">
            <a href="https://www.facebook.com/phuong.tu.758005"><Facebook size={20} /></a>
            <a href="https://www.instagram.com/jasminephuong_/"><Instagram size={20} /></a>
            
          </div>
        </div>

        <div className="footer-section">
          <h4>Menu</h4>
          <ul>
            <li><a href="/">Trang chủ</a></li>
            <li><a href="/">Sản phẩm</a></li>
            <li><a href="/">Về chúng tôi</a></li>
            <li><a href="/">Liên hệ</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Hỗ trợ</h4>
          <ul>
            <li><a href="/">Chính sách bảo hành</a></li>
            <li><a href="/">Hướng dẫn mua hàng</a></li>
            <li><a href="/">Điều khoản sử dụng</a></li>
            <li><a href="/">Chính sách bảo mật</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Liên hệ</h4>
          <div className="contact-info">
            <p><MapPin size={16} /> 123 Đường ABC, TP HCM</p>
            <p><Phone size={16} /> 0123-456-789</p>
            <p><Mail size={16} /> info@fashionstore.com</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Fashion Store. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
