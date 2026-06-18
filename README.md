# Vanthu App

Ứng dụng Quản lý Văn thư (Document Management Web App) được phát triển bằng Next.js. Ứng dụng cung cấp các tính năng giúp quản lý, tìm kiếm và xử lý các biểu mẫu, văn bản một cách dễ dàng và trực quan.

## Công nghệ sử dụng

- **Framework**: [Next.js](https://nextjs.org/) (React)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Xử lý ngày tháng**: [date-fns](https://date-fns.org/)
- **Xử lý file Excel**: [xlsx](https://sheetjs.com/)

## Hướng dẫn cài đặt và chạy dự án

### 1. Yêu cầu hệ thống

- Đảm bảo bạn đã cài đặt [Node.js](https://nodejs.org/) (phiên bản 18.x trở lên).
- Trình quản lý gói: `npm`, `yarn`, `pnpm`, hoặc `bun`.

### 2. Cài đặt thư viện

Mở terminal tại thư mục gốc của dự án (`vanthu-app`) và chạy:

```bash
npm install
```

### 3. Chạy môi trường phát triển (Development)

Sau khi cài đặt xong, khởi động server phát triển bằng lệnh:

```bash
npm run dev
```

Mở trình duyệt và truy cập vào [http://localhost:3000](http://localhost:3000) để sử dụng ứng dụng.

## Tính năng chính

- **Quản lý biểu mẫu văn bản**: Cho phép tải lên, chỉnh sửa và tải xuống các template văn bản.
- **Xử lý dữ liệu Excel**: Hỗ trợ đọc và trích xuất dữ liệu từ các file `.xlsx` (như `WebVanthu.xlsx`).
- **Giao diện hiện đại**: Sử dụng Tailwind CSS và các icon từ Lucide để mang lại trải nghiệm người dùng tối ưu.

## Build dự án (Production)

Để build ứng dụng cho môi trường production:

```bash
npm run build
```

Sau khi build xong, bạn có thể khởi chạy server production:

```bash
npm run start
```
