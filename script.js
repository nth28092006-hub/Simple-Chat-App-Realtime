const socket = io();
const username = prompt("Tên đăng nhập của bạn:");
let currentChatWith = "";

socket.emit('join', username);

// Gửi tin nhắn
document.getElementById('send-btn').onclick = () => {
    const msg = document.getElementById('msg-input').value;
    const to = prompt("Gửi cho ai?");
    if(msg && to) {
        socket.emit('privateMessage', { to, msg });
        document.getElementById('msg-input').value = "";
    }
};

// Hiển thị tin nhắn
socket.on('chatMessage', (data) => {
    const div = document.createElement('div');
    div.className = "msg-item";
    div.id = data._id;
    div.innerHTML = `<strong>${data.from}:</strong> ${data.msg} 
                     <span class="del-btn" onclick="deleteMsg('${data._id}')">[Xóa]</span>`;
    document.getElementById('messages').appendChild(div);
});

// Xóa tin nhắn
function deleteMsg(id) {
    if(confirm("Xóa tin nhắn này?")) socket.emit('deleteMessage', id);
}

socket.on('messageDeleted', (id) => {
    const el = document.getElementById(id);
    if(el) el.remove();
});

// Tìm kiếm tin nhắn
async function searchMessages() {
    const q = document.getElementById('search-input').value;
    const res = await fetch(`/search?q=${q}`);
    const data = await res.json();
    alert("Tìm thấy: " + data.map(m => m.content).join(", "));
}

// Cập nhật danh sách online
socket.on('updateUserList', (list) => {
    document.getElementById('users').innerHTML = list.map(u => `<li>${u}</li>`).join('');
});