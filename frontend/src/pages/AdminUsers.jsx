import React, { useEffect, useState } from 'react';
import { authAPI } from '../api';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const res = await authAPI.getUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChangeRole = async (id, role) => {
    await authAPI.updateUserRole(id, role);
    loadUsers();
  };

  return (
    <div>
      <Header />
      <div className="container" style={{ padding: '40px 20px', minHeight: '60vh' }}>
        <BackButton to="/admin" />
        <h2>Quản lý người dùng</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', border: '1px solid #ddd' }}>
          <thead>
            <tr style={{ background: '#f1f1f1' }}>
              <th style={{ padding: '12px', border: '1px solid #ddd' }}>Tên</th>
              <th style={{ padding: '12px', border: '1px solid #ddd' }}>Email</th>
              <th style={{ padding: '12px', border: '1px solid #ddd' }}>Vai trò</th>
              <th style={{ padding: '12px', border: '1px solid #ddd' }}>Thay đổi</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user._id}>
                <td style={{ padding: '12px', border: '1px solid #ddd' }}>{user.name}</td>
                <td style={{ padding: '12px', border: '1px solid #ddd' }}>{user.email}</td>
                <td style={{ padding: '12px', border: '1px solid #ddd' }}>{user.role}</td>
                <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                  <select value={user.role} onChange={(e) => handleChangeRole(user._id, e.target.value)}>
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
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

export default AdminUsers;
