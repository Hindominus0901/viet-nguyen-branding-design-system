# Coaching đặt lịch

Trang bán coaching 1-1 + form đăng ký từng câu một. Mở file HTML là xem được — không cần build.

```
exports/coaching-dat-lich/index.html
```

Token và ảnh lấy từ `exports/sales-page-full/` (không copy asset).

## Chỉnh copy

| File | Việc |
|---|---|
| `content.js` | Headline, số slot/tuần, `apiUrl`, câu form, case mentor |
| `cases.js` | 8 brand + tên file ảnh |

Dán URL Worker vào `window.COACHING.apiUrl` (origin, không cần `/book`). Chưa dán thì đi hết 9 câu sẽ ra màn “đăng ký online đang được gắn” + nút Messenger — không giả là đã giữ chỗ.

## Form → D1 → Sheet

1. Cài [Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/).
2. Trong `worker/`:

```bash
npx wrangler login
npx wrangler d1 create coaching-leads
```

Dán `database_id` vào `worker/wrangler.toml`, rồi:

```bash
npx wrangler d1 execute coaching-leads --file=schema.sql --remote
npx wrangler deploy
```

3. (Tuỳ chọn) Sheet: tạo Google Sheet, dán `worker/sheet-apps-script.js` vào Apps Script, deploy Web app, rồi:

```bash
npx wrangler secret put SHEET_WEBHOOK
```

Lead luôn ghi D1 trước. Sheet lỗi không làm mất lead.

4. Local:

```bash
npx wrangler dev
```

Trỏ `apiUrl` tới `http://127.0.0.1:8787`.

## Cấu trúc

```
exports/coaching-dat-lich/
├── index.html
├── content.js
├── cases.js
├── page.jsx
├── form.jsx
├── coaching.css
├── motion.js
└── worker/
    ├── wrangler.toml
    ├── schema.sql
    ├── src/index.js
    └── sheet-apps-script.js
```
