# Project Setup Guide

## 🚀 Chạy nhanh với Docker (Khuyến cáo)

Chỉ cần 1 lệnh:

```bash
docker-compose up
```

**Thế là xong!** Trình duyệt tự động mở:
- Frontend: http://localhost:5174
- Backend API: http://localhost:5000
- MongoDB: localhost:27017

---

## 📦 Chạy không dùng Docker

### Backend:

```bash
# 1. Cài dependencies
cd backend
npm install

# 2. Khởi động MongoDB (tách terminal khác)
mongod

# 3. Chạy backend
node server.js
```

### Frontend:

```bash
cd frontend
npm install
npm run dev
```

---

## 🛑 Dừng Docker

```bash
docker-compose down
```

Để xóa data MongoDB:
```bash
docker-compose down -v
```

---

## ✅ Kiểm tra kết nối

- Backend chạy OK: `http://localhost:5000` (hoặc error là bình thường nếu không có route `/`)
- Frontend chạy OK: `http://localhost:5174`
- MongoDB OK: Không có error `ECONNREFUSED` ở backend

---

## 📝 Yêu cầu

- **Docker** (nếu dùng docker-compose)
- **Node.js 18+** (nếu chạy local)
- **MongoDB** (nếu chạy local)
