# Sales page — Định hướng hình ảnh thương hiệu

Trang bán đầy đủ 13 khối, dựng trên hệ thống editorial nhưng ưu tiên chuyển đổi: mật độ cao hơn, chữ to hơn (body 19px / line-height 1.8), khối rõ ràng, sticky CTA.

## Bộ chuyển phiên bản

Nút **Phiên bản test** ở góc trên bên trái. Năm biến, lưu vào localStorage nên reload không mất:

| Biến | Lựa chọn |
|---|---|
| Hook | A · B · C · H · I (5 hook anh Việt chọn) |
| Độ dài | Đầy đủ 13 khối / Rút gọn (bỏ khối 5, 8b, 11) |
| Bảng giá | Hai cột cạnh nhau / Xếp dọc |
| Bảo chứng | Bản A (2 phần bù + điều kiện) / Bản B (kèm tới khi xong) |
| Ảnh feedback | Cả hai chỗ / Chỉ sau khối 4 / Chỉ trong khối 8 |

Khi chạy test thật thì chỉ đổi **một** biến mỗi lần, nếu không sẽ không đọc được kết quả.

## Nội dung

`content.js` giữ toàn bộ copy verbatim từ bản anh Việt gửi. Chỉ sửa lỗi gõ hiển nhiên: thiếu dấu cách ("Hãy đểmình" → "Hãy để mình"), ký tự thừa cuối câu, dấu chấm thiếu. Không viết lại câu nào, không rút gọn, không thêm câu kết.

Đã chốt theo trả lời của anh Việt: 15.900.000đ · khai giảng 25/8 · 8 buổi · 10 năm · giữ chính sách nâng cấp Foundation → Professional.

## Còn thiếu

- **Ảnh before/after thật** — đang dùng ảnh case-study ngang làm chỗ giữ. Cần 8–10 bộ so sánh feed của case mentor dài hạn (Fonci, Nami Space, Thiên Mộc Hương, KLJ, Kronos) và case dịch vụ (Lencis, Thưởng Trà).
- **Ảnh feedback tin nhắn** — mới có một tấm trong assets, đang lặp lại ba lần làm chỗ giữ.
- **Video thật** — lưới video dùng ảnh case làm thumbnail; cần link YouTube và thumbnail thật.

## Cấu trúc file

- `index.html` — shell, bộ chuyển phiên bản, lắp trang
- `content.js` — toàn bộ copy
- `SalesTop.jsx` — khối 1–8 và các nguyên thể dùng chung
- `SalesBottom.jsx` — khối 9–13, sticky bar
