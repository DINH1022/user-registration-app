# HƯỚNG DẪN DEPLOY VERCEL + MONGODB ATLAS

## Bước 1: Setup MongoDB Atlas
1. Đăng ký MongoDB Atlas: https://www.mongodb.com/cloud/atlas
2. Tạo cluster miễn phí (chọn AWS, region gần Việt Nam)
3. Tạo database user: 
   - Username: your_username
   - Password: your_password (lưu lại)
4. Network Access: Add IP 0.0.0.0/0 (allow all)
5. Copy connection string: mongodb+srv://username:password@cluster.mongodb.net/your_database

## Bước 2: Deploy Backend lên Vercel
1. Push code lên GitHub
2. Đăng ký Vercel: https://vercel.com
3. Import project từ GitHub (chọn thư mục backend)
4. Cấu hình Environment Variables:
   - MONGODB_URI: mongodb+srv://username:password@cluster.mongodb.net/your_database
   - NODE_ENV: production
   - PORT: 3000
5. Deploy!

## Bước 3: Deploy Frontend lên Vercel  
1. Import project từ GitHub (chọn thư mục frontend)
2. Cấu hình Environment Variables:
   - VITE_API_URL: https://your-backend-url.vercel.app
3. Deploy!

## Bước 4: Cập nhật CORS
1. Lấy URL frontend từ Vercel
2. Cập nhật CORS trong backend main.ts
3. Redeploy backend

## Test
- Frontend: https://your-frontend.vercel.app
- Backend: https://your-backend.vercel.app

## Chi phí: 100% MIỄN PHÍ! 🎉