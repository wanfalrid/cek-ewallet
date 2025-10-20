# 🚀 Panduan Deploy ke Vercel - Cek E-Wallet

## ✅ Source Code Sudah Siap!

**TIDAK ADA yang perlu diubah di source code Anda!** 🎉

Semua file sudah compatible dengan Vercel:

- ✅ `index.html` - OK
- ✅ `style.css` - OK
- ✅ `script.js` - OK
- ✅ `vercel.json` - SUDAH DIBUAT ✨

---

## 🎯 3 Cara Deploy ke Vercel

### 🥇 Cara 1: Deploy via GitHub (RECOMMENDED)

#### Step 1: Push ke GitHub

```bash
# Buka terminal di folder project (d:\cek-ewallet)
cd d:\cek-ewallet

# Initialize git
git init

# Add semua file
git add .

# Commit
git commit -m "Initial commit - E-Wallet Checker ready for Vercel"

# Buat repository di GitHub dulu, lalu:
git branch -M main
git remote add origin https://github.com/USERNAME/cek-ewallet.git
git push -u origin main
```

> **Tips:** Ganti `USERNAME` dengan username GitHub Anda

#### Step 2: Deploy di Vercel

1. Buka https://vercel.com
2. Klik **"Sign up"** atau **"Login"** dengan GitHub
3. Klik **"Add New Project"**
4. Klik **"Import Git Repository"**
5. Pilih repository **"cek-ewallet"**
6. **Import** (jangan ubah setting apapun, biarkan default)
7. Klik **"Deploy"**
8. Tunggu ± 30 detik
9. ✅ **Done!** Website langsung live!

**URL Anda akan seperti:** `https://cek-ewallet.vercel.app`

---

### 🥈 Cara 2: Deploy via Vercel CLI (CEPAT!)

#### Install Vercel CLI

```bash
npm install -g vercel
```

#### Deploy

```bash
# Di folder project
cd d:\cek-ewallet

# Login ke Vercel
vercel login

# Deploy (preview)
vercel

# Deploy ke production
vercel --prod
```

**Selesai!** URL akan muncul di terminal 🎉

---

### 🥉 Cara 3: Drag & Drop (PALING MUDAH!)

1. Buka https://vercel.com/new
2. Login dengan GitHub/Email
3. **Drag & drop folder** `d:\cek-ewallet` ke kotak yang ada
4. Tunggu upload selesai
5. ✅ **Website langsung live!**

> ⚠️ **Catatan:** Dengan cara ini, auto-deploy dari GitHub tidak aktif.

---

## 🎯 Setelah Deploy

### ✅ Langkah Selanjutnya:

1. **Tes Website:**

   - Buka URL Vercel Anda
   - Test semua fitur
   - Test di mobile & desktop

2. **Custom Domain (Opsional):**

   - Dashboard Vercel → Project Anda → Settings → Domains
   - Tambahkan domain custom (contoh: `cek-ewallet.com`)
   - Ikuti instruksi DNS

3. **Ubah Nama Project:**

   - Settings → General → Project Name
   - Ganti dari random name ke `cek-ewallet`
   - URL jadi: `https://cek-ewallet.vercel.app`

4. **Auto Deploy Setup:**
   - Setiap push ke GitHub = auto deploy! 🚀
   - Tidak perlu deploy manual lagi

---

## 📊 Monitoring & Analytics

### Dashboard Vercel:

- **Deployments:** Lihat history deploy
- **Analytics:** Lihat traffic (gratis!)
- **Logs:** Debug error real-time
- **Speed Insights:** Performance metrics

**Akses:** https://vercel.com/dashboard

---

## 🔧 Troubleshooting

### Problem: Deploy Failed

```
Error: Build failed
```

**Solusi:**

- Cek apakah semua file ada
- Pastikan `index.html` ada di root
- Cek syntax `vercel.json`

### Problem: Website 404

```
404: NOT_FOUND
```

**Solusi:**

- Clear cache browser (Ctrl+Shift+Delete)
- Tunggu 1-2 menit untuk propagation
- Cek deployment status di dashboard

### Problem: API CORS Error

```
CORS policy: No 'Access-Control-Allow-Origin'
```

**Solusi:**

- File `vercel.json` sudah handle CORS
- Kalau masih error, cek API endpoint-nya
- Pastikan API server mengizinkan CORS

### Problem: CSS/JS Tidak Load

```
Failed to load resource
```

**Solusi:**

- Pastikan path file benar (case-sensitive)
- Cek di Network tab browser (F12)
- Redeploy: `vercel --prod --force`

---

## 🎨 Optimasi (Opsional)

### 1. Custom 404 Page

Buat file `404.html`:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>404 - Halaman Tidak Ditemukan</title>
    <style>
      body {
        font-family: Arial;
        text-align: center;
        padding: 50px;
      }
    </style>
  </head>
  <body>
    <h1>404</h1>
    <p>Halaman tidak ditemukan</p>
    <a href="/">Kembali ke Beranda</a>
  </body>
</html>
```

### 2. Favicon

Tambahkan di `index.html`:

```html
<link rel="icon" type="image/png" href="/favicon.png" />
```

### 3. Meta Tags untuk SEO

Tambahkan di `<head>`:

```html
<meta
  name="description"
  content="Cek ketersediaan akun e-wallet (GoPay, DANA, OVO, dll) secara cepat dan mudah"
/>
<meta name="keywords" content="cek ewallet, gopay, dana, ovo, shopeepay" />
```

---

## 💰 Pricing - FREE!

Vercel Free Plan:

- ✅ Unlimited projects
- ✅ 100GB bandwidth/bulan
- ✅ HTTPS otomatis
- ✅ CDN global
- ✅ Serverless functions
- ✅ Web Analytics
- ✅ Custom domains

**Cukup untuk ribuan visitor per bulan!**

---

## 📱 Sharing Website

Setelah deploy, share URL Anda:

```
Website Cek E-Wallet
https://cek-ewallet.vercel.app

✅ Cek akun GoPay, DANA, OVO, dll
✅ Gratis & Aman
✅ Tanpa login
```

---

## 🎉 Selesai!

Website Anda sekarang:

- ✅ Live 24/7 di internet
- ✅ HTTPS secure (gembok hijau)
- ✅ Loading super cepat (CDN global)
- ✅ Auto deploy dari GitHub
- ✅ Gratis selamanya

**Selamat! Anda berhasil deploy ke Vercel! 🚀**

---

## 📞 Support

- **Dokumentasi:** https://vercel.com/docs
- **Community:** https://github.com/vercel/vercel/discussions
- **Status:** https://vercel-status.com

---

## 🔄 Update Website (Setelah Deploy)

Jika mau update website:

```bash
# Edit file yang mau diubah
# Lalu commit & push ke GitHub
git add .
git commit -m "Update fitur X"
git push

# Vercel akan auto deploy dalam 30 detik! 🎉
```

---

**Good luck! 🍀**
