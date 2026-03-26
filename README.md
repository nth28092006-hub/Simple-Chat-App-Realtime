# 💬 Real-time Chat Online Application

Ứng dụng Chat Online đơn giản được xây dựng với Node.js, Socket.io và MongoDB. Đây là đồ án thực hiện trong khuôn khổ học phần **Lập trình hoàn thiện phần mềm (2026)**.

## 🌟 Tính năng chính
* **Real-time Communication:** Gửi và nhận tin nhắn tức thời thông qua WebSockets (Socket.io).
* **User Management:** Hiển thị danh sách người dùng đang online.
* **Database Integration:** Lưu trữ lịch sử chat vào MongoDB.
* **CRUD Basics:** Hỗ trợ gửi tin nhắn (Thêm), xóa tin nhắn (Xóa) và tìm kiếm nội dung (Tìm kiếm).
* **Responsive UI:** Giao diện tối giản, tương thích trên cả Mobile và Desktop.

## 🛠 Công nghệ sử dụng
* **Frontend:** HTML5, CSS3, JavaScript (ES6).
* **Backend:** Node.js, Express.
* **Real-time:** Socket.io.
* **Database:** MongoDB & Mongoose.

## 🚀 Hướng dẫn cài đặt

### 1. Yêu cầu hệ thống
* Node.js đã được cài đặt.
* MongoDB đang chạy tại `localhost:27017`.

### 2. Cài đặt
Mở Terminal và chạy các lệnh sau:
```bash
# Di chuyển vào thư mục dự án
cd chat-app

# Cài đặt các thư viện cần thiết
npm install express socket.io mongoose
