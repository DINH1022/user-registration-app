@echo off
REM SCRIPT DEPLOY TỰ ĐỘNG - VERCEL + MONGODB ATLAS (Windows)
echo 🚀 Bắt đầu quá trình deploy...

REM Kiểm tra git status
echo 📋 Kiểm tra git status...
git status

REM Build và test local trước khi deploy
echo 🔨 Build backend...
cd backend
call npm run build
if %errorlevel% neq 0 (
    echo ❌ Backend build failed!
    exit /b 1
)

echo 🔨 Build frontend...
cd ..\frontend
call npm run build
if %errorlevel% neq 0 (
    echo ❌ Frontend build failed!
    exit /b 1
)

cd ..

echo ✅ Build thành công! Bắt đầu deploy...

REM Deploy backend trước
echo 🚀 Deploy backend...
cd backend
call vercel --prod

echo 🚀 Deploy frontend...
cd ..\frontend
call vercel --prod

echo 🎉 Deploy hoàn thành!
echo 📝 Nhớ cập nhật environment variables trên Vercel dashboard