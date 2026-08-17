import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import { productAPI } from '../api';
import '../pages/Home.css';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    loadProducts();
  }, [category, search, page]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAll({
        category: category || undefined,
        search: search || undefined,
        page,
        limit: 12
      });
      setProducts(response.data.products);
      setTotalPages(response.data.totalPages);
    } catch (err) {
      console.error('Lỗi tải sản phẩm:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setPage(1);
  };

  const handleSearch = (term) => {
    setSearch(term);
    setPage(1);
  };

  const handleViewDetails = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className="home">
      <Header onSearch={handleSearch} />
      <Navbar onCategoryChange={handleCategoryChange} />
      
      <div className="home-container">
        <section className="banner">
          <div className="banner-content">
            <h1>Fashion Store</h1>
            <p>Những bộ sưu tập quần áo thời trang mới nhất 2024</p>
            <button onClick={() => handleCategoryChange('')} className="banner-btn">
              Mua Ngay
            </button>
          </div>
        </section>

        <section className="filters">
          <div className="filter-container">
            <h3>Lọc sản phẩm</h3>
            <div className="filter-group">
              <label>
                <input
                  type="radio"
                  name="category"
                  value=""
                  checked={category === ''}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                />
                Tất cả
              </label>
              <label>
                <input
                  type="radio"
                  name="category"
                  value="Nam"
                  checked={category === 'Nam'}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                />
                Nam
              </label>
              <label>
                <input
                  type="radio"
                  name="category"
                  value="Nữ"
                  checked={category === 'Nữ'}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                />
                Nữ
              </label>
              <label>
                <input
                  type="radio"
                  name="category"
                  value="Trẻ em"
                  checked={category === 'Trẻ em'}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                />
                Trẻ em
              </label>
            </div>
          </div>
        </section>

        <section className="products">
          {loading ? (
            <div className="loading">Đang tải sản phẩm...</div>
          ) : products.length === 0 ? (
            <div className="no-products">Không tìm thấy sản phẩm nào</div>
          ) : (
            <div className="products-grid">
              {products.map(product => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          )}
        </section>

        {totalPages > 1 && (
          <div className="pagination">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="page-btn"
            >
              Trước
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`page-btn ${p === page ? 'active' : ''}`}
              >
                {p}
              </button>
            ))}
            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="page-btn"
            >
              Tiếp
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Home;
