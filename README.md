# Alpha Capital - Personal Finance Management

Aplikasi manajemen keuangan pribadi fullstack dengan fitur lengkap.

## Fitur

### Sistem Autentikasi
- ✅ Register dengan email dan password
- ✅ Login / Logout
- ✅ Password di-hash (bcrypt)
- ✅ Sistem session aman dengan JWT
- ✅ Reset password via email

### Fitur Utama
- **Dashboard**
  - Total saldo saat ini (Rp)
  - Total pemasukan bulan berjalan
  - Total pengeluaran bulan berjalan
  - Grafik pemasukan vs pengeluaran
  - Ringkasan 7 hari terakhir

- **Pencatatan Keuangan**
  - Field input: Tanggal, Jenis, Kategori, Nominal, Deskripsi
  - Tambah, edit, hapus transaksi
  - Filter harian / bulanan / tahunan
  - Sorting dan pencarian data
  - Format mata uang otomatis Rupiah (Rp)

- **Kalender Interaktif**
  - Tampilan bulanan
  - Klik tanggal menampilkan transaksi
  - Indikator warna: Hijau = pemasukan, Merah = pengeluaran

- **Laporan**
  - Rekap harian, bulanan, tahunan
  - Grafik statistik
  - Export CSV

### Desain UI
- ✅ Tema Modern Warm Minimalis
- ✅ Mode Siang & Malam (Dark/Light mode)
- ✅ Toggle dark/light mode dengan local storage
- ✅ Desain responsif (mobile & desktop)

## Teknologi

### Frontend
- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- Recharts untuk grafik
- date-fns untuk manipulasi tanggal
- axios untuk HTTP client

### Backend
- Node.js + Express
- PostgreSQL (database)
- bcryptjs (password hashing)
- JWT (authentication)
- nodemailer (email service)

## Struktur Database

### Users
- id (UUID)
- email (VARCHAR)
- password_hash (VARCHAR)
- reset_token (VARCHAR)
- reset_token_expires (TIMESTAMP)
- created_at (TIMESTAMP)

### Transactions
- id (UUID)
- user_id (UUID) - Foreign Key
- type (VARCHAR) - income/expense
- category (VARCHAR)
- amount (DECIMAL)
- description (TEXT)
- date (DATE)
- created_at (TIMESTAMP)

### Categories
- id (UUID)
- user_id (UUID) - Foreign Key
- name (VARCHAR)
- type (VARCHAR) - income/expense
- color (VARCHAR)
- created_at (TIMESTAMP)

## Instalasi

### Prerequisites
- Node.js 18+
- PostgreSQL 14+

### Setup Database
```sql
CREATE DATABASE alpha_capital;
```

### Setup Backend
```bash
cd backend-js
npm install

# Edit .env file dengan konfigurasi database Anda
cp .env.example .env

# Jalankan server
npm start
```

### Setup Frontend
```bash
cd app
npm install

# Edit .env file dengan URL backend
cp .env.example .env

# Jalankan development server
npm run dev

# Build untuk production
npm run build
```

## Environment Variables

### Backend (.env)
```
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=alpha_capital
DB_USER=postgres
DB_PASSWORD=password
JWT_SECRET=your_secret_key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## API Endpoints

### Auth
- POST `/api/auth/register` - Register user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user
- POST `/api/auth/forgot-password` - Request password reset
- POST `/api/auth/reset-password` - Reset password

### Transactions
- GET `/api/transactions` - Get all transactions
- POST `/api/transactions` - Create transaction
- GET `/api/transactions/:id` - Get transaction by ID
- PUT `/api/transactions/:id` - Update transaction
- DELETE `/api/transactions/:id` - Delete transaction
- GET `/api/transactions/dashboard/stats` - Get dashboard stats
- GET `/api/transactions/calendar/data` - Get calendar data
- GET `/api/transactions/date/:date` - Get transactions by date

### Categories
- GET `/api/categories` - Get all categories
- POST `/api/categories` - Create category
- PUT `/api/categories/:id` - Update category
- DELETE `/api/categories/:id` - Delete category

## Keamanan
- ✅ Password hashing dengan bcrypt
- ✅ JWT untuk autentikasi
- ✅ Validasi input dengan express-validator
- ✅ Protected routes
- ✅ SQL injection prevention dengan parameterized queries

## Identitas Brand
- **Nama**: Alpha Capital
- **Logo**: Monogram huruf "A" modern dengan warna emas kecoklatan
- **Gaya**: Elegan, clean, fintech style

## Media Sosial
- X: https://x.com/rinzx
- GitHub: https://github.com/Rangger0
- Email: mailto:allgazali011@gmail.com
- TikTok: https://tiktok.com/@rinzzx0

---

Alpha Capital &copy; 2026 - Powered by Rose Alpha
