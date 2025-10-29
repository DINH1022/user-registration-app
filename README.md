# IA03 - User Registration API with React Frontend

Hệ thống đăng ký người dùng hoàn chỉnh sử dụng NestJS backend với MongoDB Atlas và React frontend với Tailwind CSS.

## 🚀 Tính năng

### Backend (NestJS + MongoDB Atlas)
- ✅ API endpoint `/user/register` để đăng ký người dùng
- ✅ Xác thực email và password với class-validator
- ✅ Mã hóa password bằng bcrypt
- ✅ Kết nối MongoDB Atlas
- ✅ Xử lý lỗi chi tiết và response codes
- ✅ CORS được cấu hình cho frontend

### Frontend (React + Tailwind CSS)
- ✅ Routing với React Router DOM (Home, Login, Sign Up)
- ✅ Form validation với React Hook Form
- ✅ State management với React Query
- ✅ Responsive UI với Tailwind CSS
- ✅ Tích hợp API với axios
- ✅ Loading states và error handling

## 📋 Yêu cầu hệ thống

- Node.js 18+ 
- npm hoặc yarn
- MongoDB Atlas account
- Git

## 🛠️ Cài đặt và chạy

### 1. Clone repository

\`\`\`bash
git clone <repository-url>
cd user-registration-app
\`\`\`

### 2. Cài đặt Backend

\`\`\`bash
cd backend
npm install
\`\`\`

### 3. Cấu hình môi trường Backend

Tạo file `.env` trong thư mục `backend`:

\`\`\`env
MONGODB_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/user-registration?retryWrites=true&w=majority
PORT=3000
\`\`\`

**Lưu ý:** Thay thế `your-username`, `your-password`, và `your-cluster` bằng thông tin MongoDB Atlas của bạn.

### 4. Chạy Backend

\`\`\`bash
cd backend
npm run start:dev
\`\`\`

Backend sẽ chạy tại: http://localhost:3000

### 5. Cài đặt Frontend

Mở terminal mới:

\`\`\`bash
cd frontend
npm install
\`\`\`

### 6. Chạy Frontend

\`\`\`bash
cd frontend
npm run dev
\`\`\`

Frontend sẽ chạy tại: http://localhost:5173

## 🏗️ Cấu trúc Project

\`\`\`
user-registration-app/
├── backend/
│   ├── src/
│   │   ├── user/
│   │   │   ├── dto/
│   │   │   │   └── create-user.dto.ts
│   │   │   ├── schemas/
│   │   │   │   └── user.schema.ts
│   │   │   ├── user.controller.ts
│   │   │   ├── user.service.ts
│   │   │   └── user.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── api.ts
    │   ├── components/
    │   │   └── Layout.tsx
    │   ├── pages/
    │   │   ├── Home.tsx
    │   │   ├── Login.tsx
    │   │   └── SignUp.tsx
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── index.css
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.ts
\`\`\`

## 🧪 API Documentation

### POST /user/register

Đăng ký người dùng mới.

**Request Body:**
\`\`\`json
{
  "email": "user@example.com",
  "password": "securepassword"
}
\`\`\`

**Success Response (201):**
\`\`\`json
{
  "statusCode": 201,
  "message": "User registered successfully",
  "user": {
    "email": "user@example.com",
    "createdAt": "2023-10-28T10:30:00.000Z"
  }
}
\`\`\`

**Error Response (409 - Email exists):**
\`\`\`json
{
  "statusCode": 409,
  "message": "Email already exists"
}
\`\`\`

**Error Response (400 - Validation error):**
\`\`\`json
{
  "statusCode": 400,
  "message": [
    "Email must be a valid email address",
    "Password must be at least 6 characters long"
  ]
}
\`\`\`

## 🎨 Frontend Pages

### 1. Home Page (`/`)
- Landing page với thông tin về ứng dụng
- Navigation links đến Login và Sign Up

### 2. Login Page (`/login`)
- Form đăng nhập với email và password
- Mock validation (chỉ UI demo)
- Responsive design

### 3. Sign Up Page (`/signup`)
- Form đăng ký với email, password, confirm password
- Tích hợp với backend API
- Real-time validation
- Success/error messages

## 🔧 Công nghệ sử dụng

### Backend
- **NestJS** - Node.js framework
- **MongoDB** - Database
- **Mongoose** - ODM cho MongoDB
- **bcrypt** - Mã hóa password
- **class-validator** - Validation
- **dotenv** - Environment variables

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router DOM** - Routing
- **React Hook Form** - Form handling
- **React Query** - Data fetching
- **Axios** - HTTP client

## 🚀 Deployment

### Backend Deployment (Render/Railway)

1. Push code lên GitHub
2. Tạo account trên Render hoặc Railway
3. Connect GitHub repository
4. Set environment variables:
   - `MONGODB_URI`: MongoDB Atlas connection string
   - `PORT`: 3000
5. Deploy

### Frontend Deployment (Vercel/Netlify)

1. Build production:
   \`\`\`bash
   cd frontend
   npm run build
   \`\`\`

2. Deploy trên Vercel:
   - Connect GitHub repository
   - Set build command: `npm run build`
   - Set output directory: `dist`

3. Cập nhật API URL trong `frontend/src/api/api.ts`

## 🐛 Troubleshooting

### Backend không kết nối được MongoDB
- Kiểm tra MONGODB_URI trong file .env
- Đảm bảo IP được whitelist trong MongoDB Atlas
- Kiểm tra username/password chính xác

### CORS Error khi gọi API
- Kiểm tra CORS configuration trong `main.ts`
- Đảm bảo frontend URL được thêm vào allowedOrigins

### Frontend không build được
- Chạy `npm install` để cài đặt dependencies
- Kiểm tra Node.js version (cần 18+)

## 📝 Notes

- Backend sử dụng port 3000 mặc định
- Frontend sử dụng port 5173 mặc định (Vite)
- MongoDB Atlas cần cấu hình network access cho IP hiện tại
- File .env chứa thông tin nhạy cảm - không commit lên Git

## 👥 Đóng góp

1. Fork repository
2. Tạo feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push branch: `git push origin feature/new-feature`
5. Tạo Pull Request

## 📄 License

MIT License - xem file LICENSE để biết thêm chi tiết.