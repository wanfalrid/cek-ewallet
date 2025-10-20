# Website Cek Akun E-Wallet

Website responsive untuk mengecek ketersediaan akun e-wallet menggunakan API.

## Fitur

✅ **Design Responsive** - Tampil sempurna di semua perangkat (Desktop, Tablet, Mobile)
✅ **UI Modern** - Desain yang clean dan user-friendly
✅ **Validasi Input** - Input hanya menerima angka untuk User ID
✅ **Loading State** - Indikator loading saat proses pengecekan
✅ **Error Handling** - Penanganan error yang baik
✅ **Multi E-Wallet** - Support berbagai e-wallet populer

## E-Wallet yang Didukung

- GoPay
- DANA
- OVO
- ShopeePay
- LinkAja
- BCA Mobile
- BRImo
- BNI Mobile
- Livin' by Mandiri
- PermataMobile X
- D-Mobile (Danamon)

## Cara Menjalankan

### Opsi 1: Menggunakan Live Server (Recommended)

**Menggunakan VS Code:**

1. Install extension "Live Server" di VS Code
2. Buka `index.html`
3. Klik kanan → "Open with Live Server"
4. Website akan terbuka di browser

**Menggunakan Node.js:**

```bash
npm start
# atau
npx http-server -p 8000 -o
```

**Menggunakan Python:**

```bash
# Python 3
python -m http.server 8000
# Buka browser: http://localhost:8000
```

**Menggunakan PHP:**

```bash
php -S localhost:8000
# Buka browser: http://localhost:8000
```

### Opsi 2: Buka Langsung (Mungkin Ada Masalah CORS)

1. Buka file `index.html` di browser
2. Jika ada error CORS, gunakan Opsi 1

> ⚠️ **Catatan:** Membuka file HTML langsung (`file://`) mungkin menyebabkan error CORS. Sebaiknya gunakan web server lokal.

## Cara Menggunakan Website

1. Pilih e-wallet yang ingin dicek
2. Masukkan nomor telepon / User ID
3. (Opsional) Masukkan Zone ID jika diperlukan
4. Klik tombol "Cek Akun"
5. Tunggu hasil verifikasi

## 🐛 Troubleshooting

Jika mengalami error, lihat file `TROUBLESHOOTING.md` atau:

1. **Test API dulu:** Buka `test-api.html` untuk mengecek koneksi API
2. **Cek Console:** Tekan F12 → lihat tab Console untuk error detail
3. **Gunakan Web Server:** Jangan buka file langsung, gunakan live server
4. **Cek Internet:** Pastikan koneksi internet stabil

## Teknologi yang Digunakan

- HTML5
- CSS3 (dengan CSS Variables & Animations)
- Vanilla JavaScript (ES6+)
- Font Awesome Icons
- Fetch API untuk REST API calls

## API Endpoint

```
POST https://api.minzzcodex.cloud/api/cek-nickname
Content-Type: application/json

{
  "user_id": "08985242120",
  "zone_id": "",
  "code": "OVO"
}
```

## Screenshot

Website ini memiliki:

- Header dengan icon wallet yang animated
- Form input yang clean
- Hasil pengecekan dengan warna berbeda (hijau untuk sukses, merah untuk error)
- Footer dengan informasi keamanan data

## Catatan

- Website ini tidak menyimpan data pengguna
- Semua data dikirim langsung ke API
- Pastikan koneksi internet aktif saat menggunakan

## Browser Support

- Chrome (Recommended)
- Firefox
- Safari
- Edge
- Opera

---

Dibuat dengan ❤️ untuk kemudahan pengecekan akun e-wallet
