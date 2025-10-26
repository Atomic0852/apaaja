# Web Manajemen Organisasi

Sistem manajemen organisasi modern dengan fitur admin, data anggota, dan daftar kegiatan.

## Fitur

- 🔐 **Login Admin** - Sistem autentikasi dengan NextAuth.js
- 👥 **Manajemen Anggota** - CRUD lengkap untuk data anggota
- 📅 **Manajemen Kegiatan** - CRUD lengkap untuk kegiatan organisasi
- 📊 **Dashboard** - Statistik dan overview organisasi
- 📱 **Responsive Design** - Tampilan optimal di semua device
- 🎨 **Modern UI** - Interface yang clean dan user-friendly

## Teknologi

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **Database**: Prisma dengan SQLite (development) / PostgreSQL (production)
- **Deployment**: Vercel

## Setup Development

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd organization-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Setup environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local` dan isi nilai yang sesuai:
   ```
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-here
   DATABASE_URL="file:./dev.db"
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

6. **Buka browser**
   ```
   http://localhost:3000
   ```

## Login Admin

**Email**: `admin@organization.com`  
**Password**: `admin123`

## Deploy ke Vercel

1. **Push ke GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect ke Vercel**
   - Buka [Vercel Dashboard](https://vercel.com/dashboard)
   - Import project dari GitHub
   - Set environment variables:
     - `NEXTAUTH_URL`: URL domain Vercel Anda
     - `NEXTAUTH_SECRET`: Generate secret key
     - `DATABASE_URL`: URL database production (PostgreSQL)

3. **Setup Database Production**
   - Gunakan PostgreSQL (PlanetScale, Supabase, atau Neon)
   - Update `prisma/schema.prisma`:
     ```prisma
     datasource db {
       provider = "postgresql"
       url      = env("DATABASE_URL")
     }
     ```

4. **Deploy**
   - Vercel akan otomatis deploy
   - Akses aplikasi di URL yang diberikan

## Struktur Project

```
├── app/
│   ├── admin/           # Admin pages
│   ├── api/             # API routes
│   ├── login/           # Login page
│   └── globals.css      # Global styles
├── lib/
│   ├── auth.ts          # NextAuth configuration
│   └── prisma.ts        # Prisma client
├── prisma/
│   └── schema.prisma    # Database schema
├── types/
│   └── next-auth.d.ts   # NextAuth types
└── middleware.ts        # Next.js middleware
```

## API Endpoints

### Authentication
- `POST /api/auth/signin` - Login
- `POST /api/auth/signout` - Logout

### Members
- `GET /api/members` - Get all members
- `POST /api/members` - Create member
- `PUT /api/members/[id]` - Update member
- `DELETE /api/members/[id]` - Delete member

### Activities
- `GET /api/activities` - Get all activities
- `POST /api/activities` - Create activity
- `PUT /api/activities/[id]` - Update activity
- `DELETE /api/activities/[id]` - Delete activity

### Stats
- `GET /api/stats` - Get dashboard statistics

## Contributing

1. Fork repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

MIT License
