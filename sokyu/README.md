# 🌸 Sokyu Fiction Blog

Một fiction blog responsive với phong cách minimalist, thơ mộng, chủ đề bầu trời trong xanh mùa xuân + hoa anh đào với hiệu ứng glassmorphism.

---

## 🚀 DEPLOY MIỄN PHÍ (Vercel + Turso + Cloudinary)

### Bước 1: Setup Cloudinary (Upload Ảnh Miễn Phí - 25GB)

1. Đăng ký tại [cloudinary.com](https://cloudinary.com)
2. Vào **Settings > Upload > Upload presets** > **Add upload preset**:
   - Signing Mode: **Unsigned**  
   - Folder: `sokyu`
   - Click Save
   - Copy tên preset (vd: `ml_default` hoặc tự đặt `sokyu_upload`)
3. Copy **Cloud Name** từ Dashboard (góc trên bên phải)

### Bước 2: Setup Database Cloud (Chọn 1 trong 2)

#### Option A: Neon PostgreSQL (Khuyên dùng - Dễ nhất)

1. Đăng ký tại [neon.tech](https://neon.tech) (miễn phí 0.5GB)
2. **Create Project** > đặt tên `sokyu`
3. Copy **Connection string** (dạng `postgresql://...@...neon.tech/...?sslmode=require`)
4. **Cập nhật `prisma/schema.prisma`:**
   ```prisma
   datasource db {
     provider = "postgresql"  // Đổi từ "sqlite" sang "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

#### Option B: Turso SQLite Cloud (9GB miễn phí, phức tạp hơn)

1. Đăng ký tại [turso.tech](https://turso.tech)
2. Tạo database và lấy URL + Token
3. Xem hướng dẫn chi tiết tại [Prisma + Turso docs](https://www.prisma.io/docs/orm/overview/databases/turso)

### Bước 3: Push Code lên GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/sokyu.git
git push -u origin main
```

### Bước 4: Deploy lên Vercel

1. Vào [vercel.com](https://vercel.com) > **Add New Project**
2. Import repo từ GitHub
3. Thêm **Environment Variables**:

| Key | Value |
|-----|-------|
| `DATABASE_URL` | `postgresql://user:pass@...neon.tech/sokyu?sslmode=require` |
| `NEXTAUTH_SECRET` | Random string 32+ ký tự (tạo tại [generate-secret.vercel.app](https://generate-secret.vercel.app/32)) |
| `NEXTAUTH_URL` | `https://your-app.vercel.app` (sau khi deploy sẽ có) |
| `ADMIN_EMAIL` | `admin@sokyu.blog` |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloud name từ Cloudinary |
| `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` | Upload preset name |

4. Click **Deploy**!

### Bước 5: Setup Database Schema

Sau khi deploy, cần push schema lên Turso:

**Cách 1: Local (khuyên dùng)**
```bash
# Cập nhật .env.local với Turso URL
DATABASE_URL="libsql://sokyu-db-xxx.turso.io?authToken=YOUR_TOKEN"

# Push schema
pnpm db:push

# (Optional) Seed data mẫu
pnpm db:seed
```

**Cách 2: Vercel CLI**
```bash
vercel env pull .env.local
pnpm db:push
```

### 🎉 Done! 

Truy cập:
- **https://your-app.vercel.app** - Website
- **https://your-app.vercel.app/admin** - Admin (login: `admin@sokyu.blog` / `admin123`)

---

## ✨ Tính năng

### Public Site
- 🏠 **Trang chủ** với hero section và các section nội dung mới nhất
- 📖 **Stories/Chapters** - đọc truyện với reader preferences (font size, line height, glass/paper mode)
- 👥 **Characters** - profiles nhân vật với relationships
- 📝 **Notes** - trivia, author notes, lore
- 🌓 **Dark/Light mode**
- 📱 **Responsive design** hoàn toàn

### Admin Dashboard
- 🔐 **Đăng nhập bảo mật** với NextAuth
- 📊 **Dashboard** tổng quan
- ✏️ **CRUD** cho Chapters, Characters, Notes
- 🖊️ **MDX Editor** với toolbar đầy đủ
- 👁️ **Live Preview** khi viết
- 🏷️ **Tags system** (chips input)
- 📋 **Auto-slug, auto-excerpt** 
- 🔄 **Draft/Published status**

### Tech Stack
- ⚡ **Next.js 14** (App Router)
- 📝 **TypeScript**
- 🎨 **TailwindCSS** với custom theme
- 🗃️ **SQLite + Prisma** (mặc định)
- 🔐 **NextAuth.js** (Credentials)
- 📦 **React Hook Form + Zod** validation

## 🚀 Cài đặt

### 1. Clone và cài đặt dependencies

```bash
cd sokyu
pnpm install
```

### 2. Tạo file `.env.local`

```env
# Database
DATABASE_URL="file:./dev.db"

# Content Mode: 'db' (default) or 'fs'
CONTENT_MODE="db"

# Admin Credentials
ADMIN_EMAIL="admin@sokyu.blog"
# Generate hash: node -e "console.log(require('bcryptjs').hashSync('your-password', 10))"
# Default password: admin123
ADMIN_PASSWORD_HASH="$2a$10$K7L1OJ45/4Y2nIvhRVpCe.FSmhDdWoXehVzJptJ/op0lSsvqNu/1u"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key-change-this-in-production"
```

### 3. Khởi tạo database

```bash
# Generate Prisma client
pnpm db:generate

# Push schema to database
pnpm db:push

# (Optional) Seed sample data
pnpm db:seed
```

### 4. Chạy development server

```bash
pnpm dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem public site.

Truy cập [http://localhost:3000/admin](http://localhost:3000/admin) để vào admin (đăng nhập với credentials trong `.env.local`).

## 📁 Cấu trúc dự án

```
sokyu/
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Sample data
├── src/
│   ├── app/
│   │   ├── (public)/       # Public pages
│   │   │   ├── page.tsx    # Home
│   │   │   ├── stories/    # Stories list & detail
│   │   │   ├── characters/ # Characters list & detail
│   │   │   ├── notes/      # Notes list & detail
│   │   │   └── about/      # About page
│   │   ├── admin/          # Admin dashboard
│   │   │   ├── login/      # Login page
│   │   │   ├── chapters/   # Chapters CRUD
│   │   │   ├── characters/ # Characters CRUD
│   │   │   └── notes/      # Notes CRUD
│   │   └── api/
│   │       └── auth/       # NextAuth API
│   ├── components/
│   │   ├── ui/             # Reusable UI components
│   │   ├── admin/          # Admin-specific components
│   │   ├── public/         # Public-specific components
│   │   └── decorations/    # Decorative elements
│   ├── lib/
│   │   ├── prisma.ts       # Prisma client
│   │   ├── auth.ts         # NextAuth config
│   │   ├── utils.ts        # Utility functions
│   │   └── actions/        # Server actions
│   └── middleware.ts       # Route protection
├── public/
│   └── uploads/            # Uploaded images
└── content/                # (FS mode) MDX files
```

## 🎨 Theme & Design

### Color Palette
- **Sky Blue** - Primary color, represents spring sky
- **Sakura Pink** - Accent color, cherry blossom theme
- **Mint Green** - Secondary accent

### Design Features
- Glassmorphism effects (blur, transparency)
- Spring gradient backgrounds
- Animated sakura petals (respects `prefers-reduced-motion`)
- Smooth transitions and animations
- Custom fonts: Nunito (body), Crimson Pro (reading), Playfair Display (headings)

## 🔧 Scripts

```bash
pnpm dev           # Start development server
pnpm build         # Build for production
pnpm start         # Start production server
pnpm lint          # Run ESLint
pnpm db:generate   # Generate Prisma client
pnpm db:push       # Push schema to database
pnpm db:migrate    # Run migrations
pnpm db:seed       # Seed sample data
pnpm db:studio     # Open Prisma Studio
```

## 📝 Content Management

### Tạo Admin Password Hash

```bash
node -e "console.log(require('bcryptjs').hashSync('your-password', 10))"
```

Copy kết quả vào `ADMIN_PASSWORD_HASH` trong `.env.local`.

### MDX Content

Editor hỗ trợ:
- Headers (H1, H2, H3)
- Bold, Italic
- Blockquotes
- Lists (ordered/unordered)
- Links, Images
- Horizontal rules
- Custom callout blocks: `:::callout ... :::`

## 🚀 Deployment

### Vercel (Recommended)

1. Push code lên GitHub
2. Import project vào Vercel
3. Thêm environment variables
4. Deploy!

**Lưu ý:** Với SQLite, bạn cần sử dụng Vercel Postgres hoặc PlanetScale thay thế cho production.

### Self-hosted

```bash
pnpm build
pnpm start
```

## 📄 License

MIT

---

Made with 💖 and lots of ☕

