# User Registration App

Ứng dụng đăng ký người dùng với NestJS backend và React frontend.

## 🚀 Chạy Local

### Prerequisites
- Node.js 18+
- MongoDB Atlas account hoặc MongoDB local

### Backend Setup

```bash
cd backend
npm install
```

Tạo file `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
PORT=3000
NODE_ENV=development
```

Chạy backend:
```bash
npm run start:dev
```

Backend sẽ chạy tại: http://localhost:3000

### Frontend Setup

```bash
cd frontend
npm install
```

Tạo file `.env.local`:
```env
VITE_API_URL=http://localhost:3000
```

Chạy frontend:
```bash
npm run dev
```

Frontend sẽ chạy tại: http://localhost:5173

## 📁 Cấu trúc Project

```
├── backend/           # NestJS API
│   ├── src/
│   │   ├── user/     # User module
│   │   └── main.ts   # Entry point
│   └── package.json
├── frontend/          # React App
│   ├── src/
│   │   ├── pages/    # Login, SignUp, Home
│   │   ├── components/
│   │   └── api/      # API client
│   └── package.json
└── README.md
```

## 🔧 API Endpoints

- `POST /user/register` - Đăng ký user mới
- Backend chạy với CORS enabled cho localhost

## 🌐 Production

✅ **Live App**: https://userapp-13epcn4g8-vinhs-projects-373b8979.vercel.app

- **Backend**: https://user-registration-app-8gwq.onrender.com (Render)
- **Frontend**: https://userapp-13epcn4g8-vinhs-projects-373b8979.vercel.app (Vercel)
- **Database**: MongoDB Atlas

Ứng dụng đã được deploy và hoạt động hoàn toàn!