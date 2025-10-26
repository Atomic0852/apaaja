# 🚀 Web Manajemen Organisasi - Setup Instructions

## 📋 Yang Sudah Dibuat

✅ **Project Next.js 14** dengan TypeScript  
✅ **Sistem Login Admin** dengan NextAuth.js  
✅ **Database Schema** untuk anggota dan kegiatan  
✅ **Dashboard Admin** dengan navigasi sidebar  
✅ **Manajemen Anggota** - CRUD lengkap  
✅ **Manajemen Kegiatan** - CRUD lengkap  
✅ **UI Modern** dengan Tailwind CSS  
✅ **Konfigurasi Vercel** untuk deployment  

## 🛠️ Cara Menjalankan

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
```bash
# Generate Prisma client
npx prisma generate

# Push schema ke database
npm run db:push

# Seed database dengan data sample
npm run db:seed
```

### 3. Setup Environment Variables
Buat file `.env.local`:
```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
DATABASE_URL="file:./dev.db"
```

### 4. Run Development Server
```bash
npm run dev
```

### 5. Akses Aplikasi
Buka browser ke `http://localhost:3000`

## 🔐 Login Admin

**Email**: `admin@organization.com`  
**Password**: `admin123`

## 📱 Fitur yang Tersedia

### Dashboard Admin
- Statistik total anggota, kegiatan, dan kegiatan mendatang
- Quick actions untuk navigasi cepat

### Manajemen Anggota
- ✅ Tambah anggota baru
- ✅ Edit data anggota
- ✅ Hapus anggota
- ✅ Ubah status anggota (aktif/tidak aktif)
- ✅ Pencarian dan filter
- ✅ Tampilan tabel responsive

### Manajemen Kegiatan
- ✅ Tambah kegiatan baru
- ✅ Edit kegiatan
- ✅ Hapus kegiatan
- ✅ Ubah status kegiatan (mendatang/berlangsung/selesai/dibatalkan)
- ✅ Pencarian dan filter
- ✅ Tampilan card grid responsive

## 🌐 Deploy ke Vercel

### 1. Push ke GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo>
git push -u origin main
```

### 2. Connect ke Vercel
1. Buka [Vercel Dashboard](https://vercel.com/dashboard)
2. Import project dari GitHub
3. Set environment variables:
   - `NEXTAUTH_URL`: URL domain Vercel Anda
   - `NEXTAUTH_SECRET`: Generate secret key (bisa pakai `openssl rand -base64 32`)
   - `DATABASE_URL`: URL database production

### 3. Setup Database Production
Untuk production, gunakan PostgreSQL:

1. **Pilih provider database**:
   - [PlanetScale](https://planetscale.com/) (gratis)
   - [Supabase](https://supabase.com/) (gratis)
   - [Neon](https://neon.tech/) (gratis)

2. **Update schema untuk PostgreSQL**:
   Edit `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

3. **Deploy schema**:
   ```bash
   npx prisma db push
   ```

### 4. Deploy
Vercel akan otomatis deploy aplikasi Anda!

## 📁 Struktur Project

```
├── app/
│   ├── admin/              # Halaman admin
│   │   ├── layout.tsx      # Layout admin dengan sidebar
│   │   ├── page.tsx        # Dashboard
│   │   ├── members/        # Manajemen anggota
│   │   └── activities/     # Manajemen kegiatan
│   ├── api/                # API routes
│   │   ├── auth/           # NextAuth endpoints
│   │   ├── members/        # CRUD anggota
│   │   ├── activities/     # CRUD kegiatan
│   │   └── stats/          # Statistik dashboard
│   ├── login/              # Halaman login
│   ├── providers.tsx       # SessionProvider
│   └── layout.tsx          # Root layout
├── lib/
│   ├── auth.ts             # Konfigurasi NextAuth
│   └── prisma.ts           # Prisma client
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Sample data
├── types/
│   └── next-auth.d.ts      # Type definitions
└── middleware.ts            # Next.js middleware
```

## 🎨 UI Components

- **Modern Design** dengan Tailwind CSS
- **Responsive Layout** untuk mobile dan desktop
- **Interactive Elements** dengan hover effects
- **Loading States** dan error handling
- **Toast Notifications** untuk feedback user
- **Modal Forms** untuk CRUD operations

## 🔧 Customization

### Mengubah Warna Theme
Edit `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      primary: {
        // Ubah warna primary sesuai kebutuhan
        500: '#your-color',
        600: '#your-color',
        // dst...
      }
    }
  }
}
```

### Menambah Field Baru
1. Update `prisma/schema.prisma`
2. Run `npx prisma db push`
3. Update form dan tabel di halaman admin

### Mengubah Credentials Admin
Edit `lib/auth.ts`:
```ts
const adminEmail = "your-email@domain.com"
const adminPassword = "your-password"
```

## 🐛 Troubleshooting

### Database Error
```bash
# Reset database
rm prisma/dev.db
npx prisma db push
npm run db:seed
```

### Build Error
```bash
# Clear cache
rm -rf .next
npm run build
```

### Login Error
- Pastikan `NEXTAUTH_SECRET` sudah di-set
- Check `NEXTAUTH_URL` sesuai environment

## 📞 Support

Jika ada masalah atau pertanyaan, silakan buat issue di repository atau hubungi developer.

---

**Selamat menggunakan Web Manajemen Organisasi! 🎉**
