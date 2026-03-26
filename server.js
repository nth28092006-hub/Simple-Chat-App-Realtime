const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// 1. Kết nối MongoDB
mongoose.connect('mongodb://localhost:27017/chat_db')
    .then(() => console.log("Đã kết nối Database"))
    .catch(err => console.error("Lỗi kết nối:", err));

// Schema tin nhắn
const MessageSchema = new mongoose.Schema({
    sender: String,
    receiver: String,
    content: String,
    time: { type: Date, default: Date.now }
});
const Message = mongoose.model('Message', MessageSchema);

app.use(express.static('public'));
app.use(express.json());

// 2. API Tìm kiếm tin nhắn (Yêu cầu: Tìm kiếm)
app.get('/search', async (req, res) => {
    const query = req.query.q;
    const results = await Message.find({ content: new RegExp(query, 'i') });
    res.json(results);
});

// 3. Logic Real-time (Socket.io)
const users = {}; 

io.on('connection', (socket) => {
    socket.on('join', (username) => {
        users[socket.id] = username;
        io.emit('updateUserList', Object.values(users));
    });

    // Gửi tin nhắn (Yêu cầu: Thêm)
    socket.on('privateMessage', async (data) => {
        const newMessage = new Message({
            sender: users[socket.id],
            receiver: data.to,
            content: data.msg
        });
        await newMessage.save(); // Lưu vào DB

        const targetId = Object.keys(users).find(id => users[id] === data.to);
        if (targetId) {
            io.to(targetId).emit('chatMessage', { ...data, from: users[socket.id], _id: newMessage._id });
        }
        socket.emit('chatMessage', { ...data, from: users[socket.id], _id: newMessage._id });
    });

    // Xóa tin nhắn (Yêu cầu: Xóa)
    socket.on('deleteMessage', async (msgId) => {
        await Message.findByIdAndDelete(msgId);
        io.emit('messageDeleted', msgId);
    });

    socket.on('typing', (isTyping) => {
        socket.broadcast.emit('displayTyping', { user: users[socket.id], status: isTyping });
    });

    socket.on('disconnect', () => {
        delete users[socket.id];
        io.emit('updateUserList', Object.values(users));
    });
});

server.listen(3000, () => console.log('Server chạy tại http://localhost:3000'));