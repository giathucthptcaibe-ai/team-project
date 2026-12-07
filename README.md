# Hệ thống Microservices Fullstack với Docker (Lab 8-9)

Dự án xây dựng kiến trúc Microservices kết hợp nhiều dịch vụ chạy trên Docker Compose, kết nối chung cơ sở dữ liệu MySQL 8.0.

## 1. Thông tin sinh viên
- **Họ và tên:** Nguyễn Gia Thức
- **MSSV:** DH52301833
- **Lớp:** D23_TH02 - Trường Đại học Công nghệ Sài Gòn (STU)

## 2. Kiến trúc hệ thống & Cổng dịch vụ
- **Frontend (React + Vite):** `http://localhost:5173`
- **Backend 1 (Laravel 13 API - Quản lý Users):** `http://localhost:8000/api/users`
- **Backend 2 (Node.js 26 + Express API - Quản lý Products):** `http://localhost:3001/api/products`
- **Database:** MySQL 8.0 (tự động khởi tạo dữ liệu qua `mysql-init`)

## 3. Hướng dẫn chạy dự án
```bash
git clone [https://github.com/giathucthptcaibe-ai/team-project.git](https://github.com/giathucthptcaibe-ai/team-project.git)
cd team-project
docker compose up -d
