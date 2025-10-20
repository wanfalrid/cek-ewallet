# 🔧 Troubleshooting Guide - Cek E-Wallet

## ❌ Error: "Tidak dapat terhubung ke server"

Jika Anda melihat error ini, berikut adalah langkah-langkah untuk mengatasi masalahnya:

### 1. 🧪 Tes API Terlebih Dahulu

Buka file `test-api.html` di browser Anda untuk menguji API:

```
d:\cek-ewallet\test-api.html
```

File ini akan memberikan informasi detail tentang:

- Status koneksi ke API
- Response yang diterima
- Error yang terjadi
- Informasi CORS

### 2. 🔍 Kemungkinan Penyebab Error

#### A. Masalah CORS (Cross-Origin Resource Sharing)

**Gejala:** Error "Failed to fetch" atau "CORS policy"

**Solusi:**

- API harus mengizinkan akses dari domain Anda
- Jika testing lokal (file://) mungkin tidak diizinkan
- Coba hosting di web server (bukan buka file langsung)

**Cara hosting lokal sederhana:**

**Python:**

```bash
# Python 3
python -m http.server 8000

# Buka browser: http://localhost:8000
```

**PHP:**

```bash
php -S localhost:8000

# Buka browser: http://localhost:8000
```

**Node.js:**

```bash
npx http-server -p 8000

# Buka browser: http://localhost:8000
```

**VS Code:**

- Install extension "Live Server"
- Klik kanan di index.html
- Pilih "Open with Live Server"

#### B. API Server Sedang Down

**Gejala:** Timeout atau tidak ada response

**Solusi:**

- Cek apakah API masih aktif
- Hubungi penyedia API
- Tunggu beberapa saat dan coba lagi

#### C. Format Request Salah

**Gejala:** Response 400 atau 404

**Solusi:**

- Periksa format request di console browser (F12)
- Pastikan payload sesuai dengan dokumentasi API

#### D. Internet Terputus

**Gejala:** Semua request gagal

**Solusi:**

- Cek koneksi internet Anda
- Coba buka website lain
- Restart router jika perlu

### 3. 🛠️ Cara Debug

1. **Buka Developer Tools:**

   - Tekan `F12` atau `Ctrl+Shift+I` (Windows/Linux)
   - Tekan `Cmd+Option+I` (Mac)

2. **Cek Console Tab:**

   - Lihat error merah
   - Perhatikan pesan error detail
   - Screenshot untuk referensi

3. **Cek Network Tab:**
   - Refresh halaman
   - Lihat request ke API
   - Klik request untuk melihat:
     - Request Headers
     - Request Payload
     - Response Headers
     - Response Body
     - Status Code

### 4. 📋 Informasi yang Dibutuhkan untuk Bantuan

Jika masih error, siapkan informasi berikut:

- Screenshot error di console
- Status code dari Network tab
- Request payload yang dikirim
- Response yang diterima (jika ada)
- Browser yang digunakan
- Cara akses website (file:// atau http://)

### 5. 🔐 Alternatif: Gunakan Proxy/Backend

Jika masalah CORS tidak bisa diatasi, Anda bisa membuat backend sederhana:

#### Node.js (Express) Proxy:

```javascript
// server.js
const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("."));

app.post("/api/cek-nickname", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.minzzcodex.cloud/api/cek-nickname",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body),
      }
    );
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
```

Lalu ubah `API_URL` di `script.js`:

```javascript
const API_URL = "http://localhost:3000/api/cek-nickname";
```

#### PHP Proxy:

```php
<?php
// api-proxy.php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);

    $ch = curl_init('https://api.minzzcodex.cloud/api/cek-nickname');
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($input));
    curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);

    $response = curl_exec($ch);
    curl_close($ch);

    echo $response;
}
?>
```

Lalu ubah `API_URL` di `script.js`:

```javascript
const API_URL = "api-proxy.php";
```

### 6. ✅ Checklist Sebelum Deploy

- [ ] API endpoint benar
- [ ] Format request sesuai dokumentasi
- [ ] CORS diizinkan atau menggunakan proxy
- [ ] Website di-host di web server (bukan file://)
- [ ] Koneksi internet stabil
- [ ] Browser mendukung fetch API (Chrome, Firefox, Edge modern)
- [ ] Console tidak ada error JavaScript lain

---

## 📞 Kontak Support

Jika semua cara di atas tidak berhasil:

1. Screenshot error lengkap dari console
2. Screenshot dari Network tab
3. Hubungi penyedia API untuk verifikasi endpoint dan CORS

---

**Update:** 20 Oktober 2025
