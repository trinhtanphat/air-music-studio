# Air Music Studio
Web nhạc cụ AR tiếng Việt, dùng webcam và MediaPipe Hands (hai tay). Chạy tĩnh trên GitHub Pages, không cần tài khoản hoặc backend.

## Sử dụng
- Mở https://trinhtanphat.github.io/air-music-studio/ trên Chrome/Edge, bấm Bật camera và cho phép quyền camera.
- Di chuyển ngón trỏ cắt qua dây sáng, hoặc bật chế độ chụm ngón.
- Không có camera: rê chuột khi giữ, chạm dây, nhấn phím 1–9 hoặc các nút nốt.
- Chọn đàn tranh, guitar, harp, piano, synth; chọn tông, gam, số dây, âm lượng.
- Chọn nhạc nền từ tệp cá nhân; ghi nốt, phát lại và tải JSON.
- Âm thanh tổng hợp Web Audio, không phải bản sample thu từ nhạc cụ thật. Nhạc nền không tự chuyển thành nốt.
- Không ghi hình, không yêu cầu microphone, không gửi khung hình tới server. Mô hình MediaPipe tải từ jsDelivr (phiên bản cố định).

## Phát triển
Node.js: chạy `node test.mjs`; kiểm tra cú pháp `node --check app.mjs`. Chạy server tĩnh bằng `python -m http.server 8000` và mở http://localhost:8000.
Triển khai Pages: Settings > Pages > Deploy from a branch > main > / (root). Không cần workflow CI tùy chỉnh.

## V1.1
Chơi bằng cả 10 ngón, năm màu theo loại ngón. Mọi ngón gảy mọi dây mặc định; tùy chọn giới hạn theo màu. Chế độ Vẽ dây mới: kéo từ đầu đến cuối, tối đa 64 dây. Chọn / kéo chỉnh: chọn dây, kéo thân hoặc hai đầu, đổi nốt/màu, xóa. Bố cục lưu trong localStorage; tạo bộ mẫu sẽ thay bố cục (có xác nhận).