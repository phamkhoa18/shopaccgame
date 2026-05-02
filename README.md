# 🎮 ShopAccGame - Premium Game Account Marketplace

![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Ant Design](https://img.shields.io/badge/Ant_Design-v5-1890FF?style=for-the-badge&logo=ant-design)
![MongoDB](https://img.shields.io/badge/MongoDB-Enabled-47A248?style=for-the-badge&logo=mongodb)

Một nền tảng giao dịch tài khoản Game (Liên Quân, Free Fire, Valorant, Genshin Impact...) chuyên nghiệp, được xây dựng trên nền tảng **Next.js App Router** hiện đại. 

Dự án sở hữu giao diện "Gaming xịn sò", tối ưu hóa UI/UX với các hiệu ứng chuyển động cao cấp và trải nghiệm người dùng mượt mà nhất.

---

## ✨ Tính năng nổi bật (Features)

### 🎨 Giao Diện Đẳng Cấp (Premium UI/UX)
- **Phong cách Gaming Hiện Đại**: Tông màu chủ đạo Đỏ Valorant (`#FF4655`) kết hợp với hiệu ứng thẻ bài nổi 3D, đổ bóng Glow Shadow cực cháy.
- **Micro-Animations**: Hiệu ứng Glitch Cyberpunk, chuyển cảnh mượt mà với thư viện **Framer Motion**.
- **Dark / Light Mode**: Hỗ trợ giao diện nền Tối/Sáng với Glassmorphism đỉnh cao.
- **Reponsive 100%**: Trải nghiệm mượt mà trên cả Desktop, Tablet và Mobile.

### 🛒 Hệ thống Cửa Hàng (Storefront)
- **Thử Vận May & Random**: Hiển thị ảnh thẻ, tỷ lệ trúng và Tag (Bao lỗi, Trúng VIP) sinh động. Tích hợp layout Gacha/Random y như thật.
- **Danh mục linh hoạt**: Hỗ trợ phân loại acc đa dạng (Theo rank, số tướng, tài khoản trắng thông tin...).
- **Tìm kiếm & Lọc**: Công cụ tìm kiếm giá, tìm kiếm thông minh nhanh chóng.

### 🔐 Quản trị & Cá Nhân Hóa (Admin & User Panel)
- **Authentication**: Đăng nhập, đăng ký an toàn qua **NextAuth.js**.
- **User Dashboard**: Bảng điều khiển người dùng, nạp tiền, lịch sử mua hàng, dòng tiền minh bạch.
- **Admin Panel**: Phân quyền Admin quản lý toàn bộ danh mục, tài khoản, đơn hàng và danh sách người dùng.

---

## 🛠 Tech Stack

- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router)
- **Ngôn ngữ**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [TailwindCSS v4](https://tailwindcss.com/) & CSS Modules (với biến CSS Native)
- **UI Components**: [Ant Design v5](https://ant.design/) (ConfigProvider custom theme)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Database**: [MongoDB](https://www.mongodb.com/) (qua Mongoose)
- **Auth**: [NextAuth.js](https://next-auth.js.org/)

---

## 🚀 Hướng dẫn cài đặt (Getting Started)

### Yêu cầu hệ thống:
- Node.js >= 18.17.0
- NPM hoặc Yarn

### Các bước chạy dự án:

1. **Clone repository:**
   ```bash
   git clone https://github.com/your-username/ShopAccGame.git
   cd ShopAccGame
   ```

2. **Cài đặt thư viện:**
   ```bash
   npm install
   # hoặc
   yarn install
   ```

3. **Cấu hình biến môi trường (`.env.local`):**
   Tạo file `.env.local` ở thư mục gốc và cấu hình các thông số sau:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/shopacc
   NEXTAUTH_SECRET=your_super_secret_string_here
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Khởi chạy môi trường Dev:**
   ```bash
   npm run dev
   # hoặc
   yarn dev
   ```

5. Trải nghiệm tại địa chỉ: `http://localhost:3000`

---

## 📸 Một số hình ảnh giao diện

*(Thêm hình chụp màn hình của bạn vào thư mục `/public/screenshots` và chèn link tại đây sau khi public repo).*

- **Trang chủ (Homepage)**
- **Giao diện thẻ bài (Card Hover Effects)**
- **Dark Mode (Chế độ tối)**
- **Admin Dashboard**

---

## 🤝 Đóng góp (Contributing)

Mọi đóng góp, báo cáo lỗi (issues) và pull requests đều được hoan nghênh. Xin vui lòng tuân thủ các nguyên tắc coding đã được thiết lập sẵn trong dự án.

## 📄 Giấy phép (License)

Dự án này được bảo vệ theo giấy phép [MIT](LICENSE). Bạn hoàn toàn có thể sao chép, tùy chỉnh và sử dụng cho mục đích cá nhân hoặc thương mại.

---
*Developed with ❤️ for the Gaming Community.*
