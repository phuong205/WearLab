import React, { useEffect, useState } from 'react';
import { productAPI } from '../api';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';

const emptyForm = {
  name: '',
  description: '',
  price: '',
  image: '',
  category: 'Nam',
  size: 'S,M,L,XL',
  color: 'Đen,Trắng',
  stock: 10,
};

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadProducts = async () => {
    try {
      const res = await productAPI.getAll({ page: 1, limit: 50 });
      setProducts(res.data.products);
    } catch (err) {
      setError('Lỗi tải sản phẩm: ' + (err.response?.data?.message || err.message));
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const payload = {
        ...form,
        price: Number(form.price),
        size: form.size.split(',').map(s => s.trim()).filter(Boolean),
        color: form.color.split(',').map(c => c.trim()).filter(Boolean),
        stock: Number(form.stock),
      };

      if (editingId) {
        await productAPI.update(editingId, payload);
        setSuccess('Cập nhật sản phẩm thành công!');
      } else {
        await productAPI.create(payload);
        setSuccess('Thêm sản phẩm thành công!');
      }

      setForm(emptyForm);
      setEditingId(null);
      await loadProducts();
    } catch (err) {
      setError('Lỗi: ' + (err.response?.data?.message || err.message));
      console.error('Submit error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setError('');
    setSuccess('');
    if (!window.confirm('Bạn chắc chắn muốn xóa sản phẩm này?')) return;
    
    setLoading(true);
    try {
      await productAPI.delete(id);
      setSuccess('Xóa sản phẩm thành công!');
      await loadProducts();
    } catch (err) {
      setError('Lỗi xóa: ' + (err.response?.data?.message || err.message));
      console.error('Delete error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
      category: product.category,
      size: product.size.join(', '),
      color: product.color.join(', '),
      stock: product.stock,
    });
  };

  return (
    <div>
      <Header />
      <div className="container" style={{ padding: '40px 20px', minHeight: '60vh' }}>
        <BackButton to="/admin" />
        <h2>Quản lý sản phẩm</h2>

        {error && <div style={{ background: '#f8d7da', color: '#721c24', padding: '12px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #f5c6cb' }}>{error}</div>}
        {success && <div style={{ background: '#d4edda', color: '#155724', padding: '12px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #c3e6cb' }}>{success}</div>}

        <form onSubmit={handleSubmit} style={{ background: '#f8f9fa', padding: '20px', borderRadius: '12px', marginBottom: '30px', border: '1px solid #ddd' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '15px' }}>
            <input value={form.name} placeholder="Tên sản phẩm" onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input value={form.price} type="number" placeholder="Giá" onChange={(e) => setForm({ ...form, price: e.target.value })} required />
            <input value={form.stock} type="number" placeholder="Số lượng" onChange={(e) => setForm({ ...form, stock: e.target.value })} required />
            <input value={form.image} placeholder="Link ảnh" onChange={(e) => setForm({ ...form, image: e.target.value })} required />
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option value="Nam">Nam</option>
              <option value="Nữ">Nữ</option>
              <option value="Trẻ em">Trẻ em</option>
            </select>
            <input value={form.size} placeholder="Size: S, M, L" onChange={(e) => setForm({ ...form, size: e.target.value })} required />
            <input value={form.color} placeholder="Màu: Đen, Trắng" onChange={(e) => setForm({ ...form, color: e.target.value })} required />
          </div>
          <textarea value={form.description} placeholder="Mô tả sản phẩm" rows={4} onChange={(e) => setForm({ ...form, description: e.target.value })} style={{ width: '100%', marginTop: '15px' }} required />
          <div style={{ marginTop: '15px' }}>
            <button type="submit" className="btn-primary" disabled={loading}>{loading ? 'Đang xử lý...' : (editingId ? 'Cập nhật' : 'Thêm sản phẩm')}</button>
            {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }} style={{ marginLeft: '10px' }} disabled={loading}>Hủy</button>}
          </div>
        </form>

        <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', border: '1px solid #ddd' }}>
          <thead>
            <tr style={{ background: '#f1f1f1' }}>
              <th style={{ padding: '12px', border: '1px solid #ddd' }}>Tên</th>
              <th style={{ padding: '12px', border: '1px solid #ddd' }}>Giá</th>
              <th style={{ padding: '12px', border: '1px solid #ddd' }}>Danh mục</th>
              <th style={{ padding: '12px', border: '1px solid #ddd' }}>Tồn kho</th>
              <th style={{ padding: '12px', border: '1px solid #ddd' }}>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product._id}>
                <td style={{ padding: '12px', border: '1px solid #ddd' }}>{product.name}</td>
                <td style={{ padding: '12px', border: '1px solid #ddd' }}>{Number(product.price).toLocaleString('vi-VN')}đ</td>
                <td style={{ padding: '12px', border: '1px solid #ddd' }}>{product.category}</td>
                <td style={{ padding: '12px', border: '1px solid #ddd' }}>{product.stock}</td>
                <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                  <button onClick={() => handleEdit(product)} style={{ marginRight: '8px' }}>Sửa</button>
                  <button onClick={() => handleDelete(product._id)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Footer />
    </div>
  );
};

export default AdminProducts;
