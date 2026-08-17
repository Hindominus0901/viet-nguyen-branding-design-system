# Viet Nguyen Branding — Design System & Sales Page

Toàn bộ hệ thống thiết kế và trang bán "Định hướng hình ảnh thương hiệu" của Việt Nguyễn Hữu. Repo này dùng để **chuyển giao** — mọi file nguồn, token, asset và nội dung đều nằm ở đây.

## Mở xem nhanh

Trang được đóng gói tự chứa (self-contained), không cần build, không cần cài gì:

```
exports/sales-page-full/ui_kits/sales-page/index.html
```

Mở file đó bằng trình duyệt là chạy được ngay. Nút **Phiên bản test** ở góc trên bên trái cho phép đổi hook, độ dài, bảng giá, bảo chứng, vị trí ảnh feedback (lưu vào localStorage).

Ba biến thể tách riêng: `variant-a.html`, `variant-b.html`, `variant-c.html`.

Trang bán coaching 1-1 + form đặt lịch (folder mới, tách khỏi khoá 8 buổi):

```
exports/coaching-dat-lich/index.html
```

Ghi chú deploy Worker/D1/Sheet: [exports/coaching-dat-lich/README.md](exports/coaching-dat-lich/README.md).

## Cấu trúc

```
exports/sales-page-full/
├── styles.css              # entry, import toàn bộ token
├── tokens/                 # design tokens tách theo nhóm
│   ├── colors.css          #   màu — trích từ vietnguyenbranding.com
│   ├── fonts.css           #   font face
│   ├── typography.css      #   thang chữ (Montserrat ~99%, serif chỉ 1–2 từ nhấn)
│   ├── spacing.css         #   khoảng cách
│   ├── editorial.css       #   token hệ editorial
│   └── base.css            #   reset + nền
├── assets/
│   ├── logo-mark.png, logo-vnb-trang.png
│   └── img/                # ảnh case study, bonus, about, ads, feedback
└── ui_kits/sales-page/
    ├── index.html          # shell + bộ chuyển phiên bản + lắp trang
    ├── variant-a|b|c.html  # ba biến thể đóng gói sẵn
    ├── content.js          # TOÀN BỘ copy (verbatim)
    ├── content-short.js    # bản rút gọn
    ├── cases.js            # dữ liệu case study
    ├── sales-top.jsx       # khối 1–8 + nguyên thể dùng chung
    ├── sales-bottom.jsx    # khối 9–13 + sticky bar
    ├── variant-parts.jsx   # thành phần riêng của từng biến thể
    ├── image-slot.js       # component ảnh
    ├── motion.js           # hiệu ứng cuộn
    ├── about.html          # trang giới thiệu
    ├── shared.css
    └── legal/              # điều khoản, bảo mật, hoàn tiền, cookie
```

Ghi chú chi tiết về nội dung và bộ chuyển phiên bản: [ui_kits/sales-page/README.md](exports/sales-page-full/ui_kits/sales-page/README.md)

## Thông tin đã chốt

15.900.000đ · khai giảng 25/8 · 8 buổi · 10 năm kinh nghiệm · giữ chính sách nâng cấp Foundation → Professional.

## Còn thiếu (bàn giao lưu ý)

- **Ảnh before/after thật** — hiện dùng ảnh case-study ngang làm chỗ giữ. Cần 8–10 bộ so sánh feed (Fonci, Nami Space, Thiên Mộc Hương, KLJ, Kronos, Lencis, Thưởng Trà).
- **Ảnh feedback tin nhắn** — mới có một tấm, đang lặp ba lần làm chỗ giữ.
- **Video thật** — lưới video đang dùng ảnh case làm thumbnail; cần link YouTube và thumbnail thật.

## Nguyên tắc khi sửa

- Copy trong `content.js` là verbatim từ bản gốc. Chỉ sửa lỗi gõ hiển nhiên, không viết lại câu.
- Khi A/B test thật thì **chỉ đổi một biến mỗi lần**, nếu không sẽ không đọc được kết quả.
- Màu và chữ luôn lấy từ `tokens/`, không hard-code giá trị vào component.
