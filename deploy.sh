#!/bin/bash

# SCRIPT DEPLOY TỰ ĐỘNG - VERCEL + MONGODB ATLAS
echo "🚀 Bắt đầu quá trình deploy..."

# Kiểm tra git status
echo "📋 Kiểm tra git status..."
git status

# Build và test local trước khi deploy
echo "🔨 Build backend..."
cd backend
npm run build
if [ $? -ne 0 ]; then
    echo "❌ Backend build failed!"
    exit 1
fi

echo "🔨 Build frontend..."
cd ../frontend
npm run build
if [ $? -ne 0 ]; then
    echo "❌ Frontend build failed!"
    exit 1
fi

cd ..

echo "✅ Build thành công! Bắt đầu deploy..."

# Deploy backend trước
echo "🚀 Deploy backend..."
cd backend
vercel --prod

echo "🚀 Deploy frontend..."
cd ../frontend
vercel --prod

echo "🎉 Deploy hoàn thành!"
echo "📝 Nhớ cập nhật environment variables trên Vercel dashboard"