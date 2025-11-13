# 🚀 HƯỚNG DẪN CHẠY ỨNG DỤNG

## Bước 1: Mở 2 Terminal

Bạn cần mở 2 terminal riêng biệt trong VS Code:
- Terminal 1: Chạy JSON Server (Backend API)
- Terminal 2: Chạy React App (Frontend)

### Cách mở terminal mới trong VS Code:
- Nhấn `Ctrl + Shift + ` ` (backtick)
- Hoặc vào menu Terminal → New Terminal
- Click vào icon "+" để mở thêm terminal mới

## Bước 2: Terminal 1 - Chạy JSON Server

```powershell
cd testride2
npm run server
```

✅ Thành công khi thấy:
```
JSON Server started on PORT :9999
```

⚠️ **LƯU Ý**: Giữ terminal này chạy, KHÔNG tắt!

## Bước 3: Terminal 2 - Chạy React App

Mở terminal thứ 2, chạy lệnh:

```powershell
cd testride2
npm run dev
```

✅ Thành công khi thấy:
```
VITE v7.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

## Bước 4: Mở trình duyệt

Truy cập: **http://localhost:5173/**

## 🔐 Đăng nhập

### Tài khoản Admin:
- Username: `admin`
- Password: `admin123`

### Tài khoản User:
- Username: `user1` (hoặc user2, user3, user4, user5)
- Password: `user123`

## ❌ Xử lý lỗi

### Lỗi: Port 9999 đã được sử dụng
```powershell
# Tìm process đang dùng port 9999
netstat -ano | findstr :9999

# Kết thúc process (thay PID bằng số tìm được)
taskkill /PID <PID> /F
```

### Lỗi: Port 5173 đã được sử dụng
Vite sẽ tự động chọn port khác (5174, 5175...). Kiểm tra terminal để xem port mới.

### Lỗi: Cannot GET /
Đảm bảo JSON Server đang chạy trên Terminal 1.

## 🎯 Luồng sử dụng

### User:
1. Đăng nhập → Chọn loại bằng (A1/A2)
2. Chọn đề thi (ngẫu nhiên hoặc cố định)
3. Làm bài thi (19 phút)
4. Xem kết quả chi tiết
5. Xem lịch sử thi

### Admin:
1. Đăng nhập admin
2. Dashboard: Xem thống kê
3. Quản lý câu hỏi: Thêm/Sửa/Xóa
4. Quản lý người dùng: Xem/Sửa/Xóa

## 📊 Dữ liệu

Database: `database.json` ở thư mục cha (`d:\Ki5\FER\assignment\`)
- 100 câu hỏi (~50 A1 + ~50 A2)
- 6 users (1 admin + 5 users)
- 6 đề thi cố định
- 12 kết quả thi mẫu

## 🛑 Dừng ứng dụng

1. Nhấn `Ctrl + C` trong Terminal 1 (JSON Server)
2. Nhấn `Ctrl + C` trong Terminal 2 (React App)
3. Chọn `Y` để xác nhận

---

💡 **Mẹo**: Luôn chạy JSON Server trước, sau đó mới chạy React App!
