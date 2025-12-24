# OpsVault 🔐

**OpsVault** adalah aplikasi web sederhana untuk menyimpan dan mengelola snippet kode, SQL query, dan Linux commands yang sering digunakan dalam pekerjaan technical support. Aplikasi ini membantu Anda mengorganisir solusi-solusi teknis yang sering dibutuhkan agar mudah dicari dan digunakan kembali.

## 📋 Daftar Isi

- [Fitur Utama](#-fitur-utama)
- [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
- [Struktur Project](#-struktur-project)
- [Prasyarat](#-prasyarat)
- [Instalasi](#-instalasi)
- [Konfigurasi Database](#-konfigurasi-database)
- [Menjalankan Aplikasi](#-menjalankan-aplikasi)
- [API Endpoints](#-api-endpoints)
- [Cara Penggunaan](#-cara-penggunaan)
- [Troubleshooting](#-troubleshooting)
- [Pengembangan Lebih Lanjut](#-pengembangan-lebih-lanjut)
- [Lisensi](#-lisensi)

## ✨ Fitur Utama

- ✅ **CRUD Operations** - Create, Read, Update, Delete snippet dengan mudah
- 🔍 **Pencarian Real-time** - Cari snippet berdasarkan judul, deskripsi, kode, atau bahasa
- 📝 **Multi-Language Support** - Mendukung berbagai bahasa pemrograman (SQL, Bash, JavaScript, Python, dll)
- 📋 **Copy to Clipboard** - Salin kode dengan satu klik
- 🎨 **UI Modern** - Interface yang clean dan responsive menggunakan Tailwind CSS
- 🔒 **XSS Protection** - Keamanan dasar untuk mencegah serangan XSS
- 🚀 **RESTful API** - Backend API yang terstruktur dengan Express.js

## 🛠 Teknologi yang Digunakan

### Backend
- **Node.js** - Runtime environment untuk JavaScript
- **Express.js v5.2.1** - Web framework untuk Node.js
- **MySQL2 v3.16.0** - Database driver untuk MySQL
- **CORS v2.8.5** - Middleware untuk Cross-Origin Resource Sharing
- **dotenv v17.2.3** - Manajemen environment variables

### Frontend
- **HTML5** - Struktur halaman web
- **Vanilla JavaScript** - Logic aplikasi tanpa framework
- **Tailwind CSS** - Utility-first CSS framework (via CDN)
- **Google Fonts** - Typography (Inter & JetBrains Mono)

### Database
- **MySQL** - Relational database management system

## 📁 Struktur Project

```
opsvault/
├── node_modules/          # Dependencies (auto-generated)
├── .env                   # Environment variables (database config)
├── .gitignore            # File yang diabaikan Git
├── index.html            # Frontend - Halaman utama aplikasi
├── script.js             # Frontend - Logic JavaScript
├── server.js             # Backend - Express.js server & API
├── package.json          # Project metadata & dependencies
├── package-lock.json     # Lock file untuk dependencies
└── README.md             # Dokumentasi project (file ini)
```

## 📦 Prasyarat

Sebelum menjalankan aplikasi ini, pastikan Anda sudah menginstall:

1. **Node.js** (versi 14 atau lebih baru)
   - Download dari: https://nodejs.org/
   - Cek versi: `node --version`

2. **MySQL Server** (versi 5.7 atau lebih baru)
   - Download dari: https://dev.mysql.com/downloads/mysql/
   - Atau gunakan XAMPP/WAMP/MAMP

3. **npm** (biasanya sudah terinstall bersama Node.js)
   - Cek versi: `npm --version`

## 🚀 Instalasi

### 1. Clone atau Download Project

```bash
# Jika menggunakan Git
git clone <repository-url>
cd opsvault

# Atau download ZIP dan extract
```

### 2. Install Dependencies

```bash
npm install
```

Perintah ini akan menginstall semua package yang dibutuhkan:
- express
- mysql2
- cors
- dotenv

## 🗄 Konfigurasi Database

### 1. Buat Database MySQL

Buka MySQL client (phpMyAdmin, MySQL Workbench, atau terminal) dan jalankan:

```sql
CREATE DATABASE opsvault;
USE opsvault;
```

### 2. Buat Tabel `snippets`

```sql
CREATE TABLE snippets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    code_content TEXT NOT NULL,
    language VARCHAR(50) DEFAULT 'text',
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 3. Konfigurasi File `.env`

Buat file `.env` di root folder project dengan isi:

```env
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=opsvault
PORT=3000
```

**Sesuaikan dengan konfigurasi MySQL Anda:**
- `DB_HOST` - Hostname database (biasanya `localhost`)
- `DB_USER` - Username MySQL Anda
- `DB_PASS` - Password MySQL Anda (kosongkan jika tidak ada password)
- `DB_NAME` - Nama database (`opsvault`)
- `PORT` - Port untuk server Express (default: 3000)

## ▶️ Menjalankan Aplikasi

### 1. Jalankan Backend Server

```bash
node server.js
```

Jika berhasil, Anda akan melihat:
```
Server is running on port 3000
Menunggu koneksi database...
Connected to the database.
```

### 2. Buka Frontend

Buka file `index.html` di browser Anda dengan salah satu cara:

- **Cara 1**: Double-click file `index.html`
- **Cara 2**: Gunakan Live Server (VS Code extension)
- **Cara 3**: Buka di browser: `file:///path/to/opsvault/index.html`

**Catatan**: Pastikan server backend tetap berjalan saat menggunakan aplikasi.

## 🔌 API Endpoints

Backend menyediakan RESTful API dengan endpoints berikut:

### 1. Get All Snippets
```http
GET /api/snippets
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "Reset Password Root MySQL",
    "code_content": "ALTER USER 'root'@'localhost' IDENTIFIED BY 'new_password';",
    "language": "sql",
    "description": "Command untuk reset password root",
    "created_at": "2024-01-01T10:00:00.000Z",
    "updated_at": "2024-01-01T10:00:00.000Z"
  }
]
```

### 2. Create New Snippet
```http
POST /api/snippets
Content-Type: application/json

{
  "title": "Judul Snippet",
  "code_content": "Isi kode",
  "language": "sql",
  "description": "Deskripsi opsional"
}
```

**Response:**
```json
{
  "message": "Snippet added successfully",
  "snippetId": 1
}
```

### 3. Update Snippet
```http
PUT /api/snippets/:id
Content-Type: application/json

{
  "title": "Judul Updated",
  "code_content": "Kode updated",
  "language": "bash",
  "description": "Deskripsi baru"
}
```

**Response:**
```json
{
  "message": "Snippet updated successfully"
}
```

### 4. Delete Snippet
```http
DELETE /api/snippets/:id
```

**Response:**
```json
{
  "message": "Snippet deleted successfully"
}
```

### Error Responses

**400 Bad Request:**
```json
{
  "error": "Title dan code content wajib diisi"
}
```

**404 Not Found:**
```json
{
  "error": "Snippet not found"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Internal Server Error"
}
```

## 💡 Cara Penggunaan

### Menambah Snippet Baru

1. Klik tombol **"Tambah Snippet"** di navbar
2. Isi form:
   - **Judul**: Nama masalah atau snippet (contoh: "Reset Password Root")
   - **Bahasa/Tipe**: Pilih jenis kode (SQL, Bash, JavaScript, dll)
   - **Isi Kode**: Tulis kode atau command
   - **Deskripsi**: Tambahkan keterangan (opsional)
3. Klik **"Simpan"**

### Mencari Snippet

1. Gunakan search bar di bagian atas
2. Ketik kata kunci (judul, deskripsi, kode, atau bahasa)
3. Hasil akan difilter secara real-time

### Menyalin Kode

1. Hover mouse ke area kode snippet
2. Klik tombol **"Copy"** yang muncul di pojok kanan atas
3. Kode akan tersalin ke clipboard

### Mengedit Snippet

1. Klik icon **pensil** (✏️) di pojok kanan atas card snippet
2. Form akan terbuka dengan data yang sudah terisi
3. Edit data yang diperlukan
4. Klik **"Update"**

### Menghapus Snippet

1. Klik icon **trash** (🗑️) di pojok kanan atas card snippet
2. Konfirmasi penghapusan di modal yang muncul
3. Klik **"Ya, Hapus"**

**⚠️ Peringatan**: Data yang dihapus tidak bisa dikembalikan!

## 🔧 Troubleshooting

### Error: "Gagal konek ke Server!"

**Penyebab**: Backend server tidak berjalan atau port salah

**Solusi**:
1. Pastikan server berjalan: `node server.js`
2. Cek console untuk error
3. Pastikan port di `.env` sesuai dengan `API_URL` di `script.js`

### Error: "Database connection failed"

**Penyebab**: Konfigurasi database salah atau MySQL tidak berjalan

**Solusi**:
1. Cek MySQL service sudah berjalan
2. Verifikasi kredensial di file `.env`
3. Pastikan database `opsvault` sudah dibuat
4. Test koneksi manual ke MySQL

### Error: "Cannot find module 'express'"

**Penyebab**: Dependencies belum terinstall

**Solusi**:
```bash
npm install
```

### CORS Error di Browser

**Penyebab**: Frontend dan backend berjalan di origin berbeda

**Solusi**: Sudah ditangani dengan middleware `cors()` di `server.js`. Jika masih error, pastikan:
- Server backend berjalan
- URL di `script.js` benar (`http://localhost:3000`)

### Snippet tidak muncul setelah ditambahkan

**Solusi**:
1. Buka Developer Tools (F12) → Console
2. Cek error yang muncul
3. Refresh halaman (F5)
4. Cek data di database langsung

## 🚀 Pengembangan Lebih Lanjut

Beberapa ide untuk mengembangkan aplikasi ini:

### Fitur Backend
- [ ] Authentication & Authorization (JWT)
- [ ] Pagination untuk data banyak
- [ ] Filter berdasarkan kategori/tag
- [ ] Export/Import data (JSON/CSV)
- [ ] Rate limiting untuk API
- [ ] Logging system

### Fitur Frontend
- [ ] Syntax highlighting untuk kode
- [ ] Dark mode toggle
- [ ] Kategori/folder untuk snippet
- [ ] Favorite/bookmark snippet
- [ ] Sorting (by date, title, language)
- [ ] Bulk operations (delete multiple)

### Database
- [ ] Tambah tabel `users` untuk multi-user
- [ ] Tambah tabel `categories` atau `tags`
- [ ] Full-text search indexing
- [ ] Backup automation

### Deployment
- [ ] Dockerize aplikasi
- [ ] Deploy backend ke Heroku/Railway/Render
- [ ] Deploy frontend ke Netlify/Vercel
- [ ] Setup CI/CD pipeline

## 📝 Catatan Penting

1. **Keamanan**: Aplikasi ini masih sangat sederhana dan belum memiliki authentication. Jangan deploy ke production tanpa menambahkan security layer.

2. **Environment Variables**: Jangan commit file `.env` ke Git! File ini sudah ada di `.gitignore`.

3. **Database**: Backup database secara berkala jika data penting.

4. **Port**: Jika port 3000 sudah digunakan, ubah di file `.env` dan sesuaikan `API_URL` di `script.js`.

## 📄 Lisensi

ISC License - Free to use and modify

---

## 👨‍💻 Author

**sanfazra**

---

## 🙏 Acknowledgments

Aplikasi ini dibuat untuk membantu pekerjaan sehari-hari di bidang technical support, khususnya untuk menyimpan dan mengelola:
- SQL queries yang sering digunakan
- Linux commands untuk troubleshooting
- Script automation
- Solusi masalah yang berulang

**Happy Coding! 🚀**
