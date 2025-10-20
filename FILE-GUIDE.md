# 📁 Struktur File Project

```
d:\cek-ewallet\
│
├── 📄 index.html              # ⭐ Website utama (BUKA INI)
├── 🎨 style.css               # Styling CSS
├── ⚙️  script.js              # Logic JavaScript & API
│
├── 🧪 test-api.html           # Tool untuk test koneksi API
├── 🎭 demo.html               # Demo UI tanpa koneksi API
│
├── 📚 README.md               # Dokumentasi lengkap
├── 🚀 START.md                # ⭐ Panduan quick start (BACA INI)
├── 🔧 TROUBLESHOOTING.md      # Panduan troubleshooting
│
├── 📦 package.json            # Config npm (untuk npm start)
│
└── 📁 .vscode/
    └── settings.json          # Config VS Code Live Server
```

---

## 🎯 File yang Harus Dibuka

### 1. Untuk Penggunaan Normal:

```
✅ START.md          → Baca panduan singkat
✅ index.html        → Buka dengan Live Server
```

### 2. Jika Ada Error:

```
✅ test-api.html     → Test koneksi ke API
✅ TROUBLESHOOTING.md → Baca solusi lengkap
```

### 3. Untuk Demo UI (tanpa API):

```
✅ demo.html         → Lihat tampilan UI
```

---

## 🚀 Cara Tercepat Memulai

### Menggunakan VS Code:

1. **Install Extension Live Server**

   - Buka VS Code
   - Tekan `Ctrl+Shift+X`
   - Cari "Live Server"
   - Klik Install

2. **Jalankan Website**
   - Buka file `index.html`
   - Klik kanan → "Open with Live Server"
   - ✅ Done!

### Menggunakan Command Line:

```powershell
# Menggunakan Node.js (paling mudah)
npx http-server -p 8000 -o

# Atau menggunakan npm
npm start

# Atau Python
python -m http.server 8000

# Atau PHP
php -S localhost:8000
```

---

## ❓ FAQ

### Q: Kenapa muncul error "Tidak dapat terhubung ke server"?

**A:** Buka file `TROUBLESHOOTING.md` untuk solusi lengkap. Singkatnya:

- Jangan buka file langsung (double click)
- Gunakan Live Server atau http-server
- Test API dulu dengan `test-api.html`

### Q: Mana file yang harus dibuka?

**A:** `index.html` - tapi HARUS dengan Live Server, bukan double click!

### Q: Bagaimana cara test tanpa koneksi API?

**A:** Buka `demo.html` untuk melihat UI demo

### Q: Saya tidak punya Node.js, Python, atau PHP

**A:**

1. Install VS Code (gratis)
2. Install extension "Live Server" (gratis)
3. Buka `index.html` dengan Live Server
4. Selesai!

---

## 📊 Status File

| File             | Status   | Fungsi          |
| ---------------- | -------- | --------------- |
| ✅ index.html    | Ready    | Website utama   |
| ✅ style.css     | Ready    | Styling         |
| ✅ script.js     | Ready    | Logic + API     |
| ✅ test-api.html | Ready    | Test API        |
| ✅ demo.html     | Ready    | Demo UI         |
| ✅ Dokumentasi   | Complete | 3 file markdown |

---

## 🎨 Preview Website

### Desktop View:

- Layout card center dengan gradient background
- Form lengkap dengan validasi
- Animasi smooth
- Icon Font Awesome

### Mobile View:

- Fully responsive
- Touch-friendly
- Optimized layout

### Fitur:

- ✅ Loading state
- ✅ Success notification
- ✅ Error handling
- ✅ Input validation
- ✅ 11 e-wallet support

---

## 🛠️ Tech Stack

- HTML5
- CSS3 (Variables, Animations, Grid, Flexbox)
- JavaScript ES6+ (Fetch API, Async/Await)
- Font Awesome 6.4.0
- REST API Integration

---

## 📞 Butuh Bantuan?

1. Baca `START.md` - Panduan singkat
2. Baca `TROUBLESHOOTING.md` - Solusi lengkap
3. Buka `test-api.html` - Test koneksi
4. Cek Console Browser (F12) - Lihat error detail

---

**Happy Coding! 🎉**
