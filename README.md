# 🏍️ Hệ thống ôn thi bằng lái xe máy

Ứng dụng React giúp ôn tập và luyện thi bằng lái xe máy A1 và A2.

## 🚀 Cài đặt

Các package đã được cài đặt:
- React 19.1.1
- React Bootstrap 2.10.10
- Bootstrap 5.3.8
- Axios 1.13.2
- JSON Server

## 📦 Chạy ứng dụng

### 1. Chạy JSON Server (Terminal 1)
```bash
cd testride2
npm run server
```
JSON Server sẽ chạy tại `http://localhost:9999`

### 2. Chạy React App (Terminal 2)
```bash
cd testride2
npm run dev
```
React app sẽ chạy tại `http://localhost:5173`

## 👥 Tài khoản demo

### Admin
- Username: `admin`
- Password: `admin123`

### User
- Username: `user1` đến `user5`
- Password: `user123`

## ✨ Tính năng

### Dành cho User
- ✅ Đăng ký / Đăng nhập
- ✅ Chọn loại bằng lái (A1/A2)
- ✅ Thi thử với đề ngẫu nhiên
- ✅ Thi với đề cố định
- ✅ Xem kết quả chi tiết sau thi
- ✅ Xem lịch sử thi và điểm số
- ✅ Bộ đếm thời gian 19 phút
- ✅ Hiển thị câu điểm liệt

### Dành cho Admin
- ✅ Dashboard thống kê
- ✅ Quản lý câu hỏi (CRUD)
- ✅ Quản lý người dùng (CRUD)
- ✅ Xem tất cả kết quả thi

## 📊 Quy tắc thi

### Bằng A1
- Tổng số câu: 25
- Điểm đạt: 21/25
- Thời gian: 19 phút
- Sai câu điểm liệt: **TRƯỢT**

### Bằng A2
- Tổng số câu: 25
- Điểm đạt: 23/25
- Thời gian: 19 phút
- Sai câu điểm liệt: **TRƯỢT**

## 🗂️ Cấu trúc database

File `database.json` gồm:
- **users**: Thông tin người dùng (6 users)
- **licenseTypes**: Loại bằng lái (A1, A2)
- **questions**: 100 câu hỏi (~50 A1, ~50 A2)
- **fixedExams**: 6 đề thi cố định
- **examResults**: Lịch sử thi
- **examSettings**: Cài đặt thi

## 📁 Cấu trúc dự án

```
testride2/
├── src/
│   ├── components/
│   │   ├── Login.jsx           # Đăng nhập
│   │   ├── Register.jsx        # Đăng ký
│   │   ├── NavBar.jsx          # Navigation
│   │   ├── ExamSelector.jsx    # Chọn đề thi
│   │   ├── ExamPage.jsx        # Trang thi
│   │   ├── Results.jsx         # Kết quả thi
│   │   ├── History.jsx         # Lịch sử thi
│   │   ├── AdminDashboard.jsx  # Admin dashboard
│   │   ├── QuestionManager.jsx # Quản lý câu hỏi
│   │   └── UserManager.jsx     # Quản lý user
│   ├── services/
│   │   └── api.js              # API calls (Axios)
│   ├── App.jsx                 # Main app
│   └── main.jsx                # Entry point
├── database.json               # JSON Server DB
└── package.json
```

## 🔧 API Endpoints

- `GET /users` - Danh sách users
- `GET /licenseTypes` - Loại bằng lái
- `GET /questions?licenseType=a1` - Câu hỏi theo loại bằng
- `GET /fixedExams?licenseType=a1` - Đề thi cố định
- `GET /examResults?userId=1` - Lịch sử thi của user
- `POST /examResults` - Lưu kết quả thi
- `POST /questions` - Thêm câu hỏi (Admin)
- `PUT /questions/:id` - Sửa câu hỏi (Admin)
- `DELETE /questions/:id` - Xóa câu hỏi (Admin)

## 📝 Lưu ý

- Không sử dụng react-router-dom (theo yêu cầu)
- Sử dụng state-based navigation
- LocalStorage lưu thông tin đăng nhập
- Mật khẩu lưu dạng plain text (demo only)
- ID là string, không phải number

## 🛠️ Technologies

- React 19.1.1
- React Bootstrap
- Axios
- JSON Server
- Vite

---

Made with ❤️ for motorcycle license exam preparation

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
