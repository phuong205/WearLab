# 👗 Fashion Store - Web Bán Quần Áo Chuyên Nghiệp

Ứng dụng web bán quần áo đầy đủ chức năng với backend Node.js/Express, MongoDB, frontend React/Vite.

## 🚀 Chạy nhanh với Docker (Khuyến cáo)

Chỉ cần **1 lệnh**:

```bash
docker-compose up
```

**Thế là xong!** 🎉 Tất cả sẽ tự động khởi động:
- Frontend: http://localhost:5174
- Backend API: http://localhost:5000
- MongoDB: localhost:27017

---

## 📦 Chạy không dùng Docker

### 1️⃣ Cài đặt Dependencies

```bash
# Backend
npm --prefix backend install

# Frontend
npm --prefix frontend install
```

### 2️⃣ Khởi động MongoDB

```bash
# Windows
mongod

# Hoặc dùng Docker (nếu không cài MongoDB)
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 3️⃣ Seed dữ liệu mẫu (tùy chọn)

```bash
npm --prefix backend run seed
```

### 4️⃣ Chạy Backend (Terminal 1)

```bash
npm --prefix backend start
```

Backend sẽ chạy trên: `http://localhost:5000`

### 5️⃣ Chạy Frontend (Terminal 2 - mở terminal mới)

```bash
npm --prefix frontend run dev
```

Frontend sẽ chạy trên: `http://localhost:5174`

---

## 🔐 Test Credentials

Sau khi seed dữ liệu:

```
Admin:
- Email: admin@example.com
- Mật khẩu: Admin@123

User:
- Email: user@example.com
- Mật khẩu: User@123
```

---

## 📋 Tính năng

### Backend
- ✅ Xác thực người dùng (Register/Login) với JWT
- ✅ Quản lý sản phẩm (CRUD)
- ✅ Giỏ hàng (Add/Update/Remove)
- ✅ Đơn hàng (Create/View/Manage)
- ✅ Đánh giá sản phẩm
- ✅ Phân quyền Admin/User

### Frontend
- ✅ Trang chủ với lọc sản phẩm
- ✅ Chi tiết sản phẩm
- ✅ Giỏ hàng với checkout
- ✅ Đăng nhập/Đăng ký
- ✅ Hồ sơ người dùng
- ✅ Quản lý đơn hàng
- ✅ Responsive design

---

## 📁 Cấu trúc Dự án

```
project_phuong/
├── backend/
│   ├── models/          # Database models
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Cart.js
│   ├── routes/          # API routes
│   │   ├── auth.js
│   │   ├── product.js
│   │   ├── cart.js
│   │   └── order.js
│   ├── middleware/      # Auth middleware
│   ├── server.js        # Main server
│   └── seed.js          # Sample data
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # Context API
│   │   ├── api.js       # API client
│   │   └── App.jsx      # Main app
│   └── vite.config.js
└── docker-compose.yml
```

---

## 🔗 API Endpoints

### Auth (`/api/auth`)
- `POST /register` - Đăng ký
- `POST /login` - Đăng nhập
- `GET /profile` - Lấy hồ sơ
- `PUT /profile` - Cập nhật hồ sơ

### Products (`/api/product`)
- `GET /` - Danh sách sản phẩm
- `GET /:id` - Chi tiết sản phẩm
- `POST /` - Tạo sản phẩm (Admin)
- `PUT /:id` - Cập nhật (Admin)
- `DELETE /:id` - Xóa (Admin)
- `POST /:id/reviews` - Thêm đánh giá

### Cart (`/api/cart`)
- `GET /` - Lấy giỏ hàng
- `POST /add` - Thêm sản phẩm
- `PUT /update/:id` - Cập nhật số lượng
- `DELETE /remove/:id` - Xóa sản phẩm
- `DELETE /clear` - Xóa toàn bộ

### Orders (`/api/orders`)
- `POST /create` - Tạo đơn hàng
- `GET /` - Danh sách đơn hàng
- `GET /:id` - Chi tiết đơn hàng
- `GET /admin/all` - Tất cả đơn hàng (Admin)
- `PUT /:id/status` - Cập nhật trạng thái (Admin)

---

## 🛑 Dừng Docker

```bash
# Dừng container
docker-compose down

# Xóa data (MongoDB)
docker-compose down -v
```

---

## 🐛 Troubleshooting

### Lỗi: "ECONNREFUSED 127.0.0.1:27017"
→ MongoDB không chạy. Chạy `mongod` hoặc `docker run -d -p 27017:27017 --name mongodb mongo:latest`

### Lỗi: Port đã được sử dụng
→ Thay đổi port trong `vite.config.js` (frontend) hoặc `server.js` (backend)

### Frontend không kết nối Backend
→ Kiểm tra `vite.config.js` proxy setting, đảm bảo backend chạy trên port 5000

### Lỗi: "Cannot find module 'express'"
→ Chưa cài dependencies. Chạy `npm --prefix backend install` và `npm --prefix frontend install`

---

## 📚 Tech Stack

| Backend | Frontend | Database |
|---------|----------|----------|
| Node.js | React 19 | MongoDB |
| Express | Vite | Mongoose |
| JWT | React Router | - |
| bcryptjs | Lucide Icons | - |

---

## 📝 License

MIT License - Tự do sử dụng và phát triển

---

## 👤 Hỗ trợ

Nếu có vấn đề, hãy kiểm tra:
1. MongoDB có chạy không?
2. Ports 5000, 5174, 27017 có trống không?
3. Dependencies đã cài đặt chưa? (`npm --prefix backend install` và `npm --prefix frontend install`)
4. Environment variables có đặt không? (tùy chọn)