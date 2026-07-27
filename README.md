# FindKost 🏠

FindKost adalah website untuk membantu mahasiswa **Universitas Malikussaleh (Unimal)** menemukan kost di sekitar kampus — lengkap dengan jarak ke kampus, harga, fasilitas, dan ulasan dari penghuni.

Dibangun dengan **HTML, CSS, dan JavaScript murni** (tanpa framework/backend), jadi bisa langsung dibuka di browser tanpa proses build.

## ✨ Fitur

- Katalog kost dengan pencarian & filter (tipe kost, rentang harga, urutkan berdasarkan jarak/harga/rating)
- Halaman detail kost: fasilitas, deskripsi, info pemilik, tombol hubungi via WhatsApp
- Sistem ulasan — pengunjung bisa menambahkan ulasan (tersimpan di `localStorage`)
- Halaman Masuk & Daftar (autentikasi sederhana berbasis `localStorage`, cocok untuk demo/prototipe)
- Desain responsif, terinspirasi arsitektur rumoh Aceh & suasana kampus Unimal

## 📁 Struktur Folder

```
findkost/
├── index.html          # Beranda + katalog kost
├── kost.html            # Detail kost (?id=...)
├── login.html            # Halaman masuk
├── register.html         # Halaman daftar
├── css/
│   └── style.css         # Semua styling
├── js/
│   ├── data.js            # Data kost (dummy) — edit di sini untuk data asli
│   ├── app.js              # Logika katalog & filter
│   ├── detail.js            # Logika halaman detail & ulasan
│   └── auth.js               # Logika login/daftar (mock)
└── README.md
```

## 🚀 Cara Menjalankan di VSCode

1. Buka folder `findkost` di VSCode.
2. Install ekstensi **Live Server** (opsional tapi disarankan).
3. Klik kanan pada `index.html` → **Open with Live Server**.
   - Atau cukup buka `index.html` langsung di browser.

## ✏️ Mengganti Data Kost

Edit array `KOST_DATA` di `js/data.js`. Setiap kost punya field:

```js
{
  id, nama, tipe, lokasi, jarakKampus, harga, rating, stok,
  fasilitas: [...], deskripsi, pemilik: { nama, telp }, ulasan: [...]
}
```

Nomor `telp` pemilik dipakai untuk tombol "Hubungi via WhatsApp", format: `62xxxxxxxxxxx` (tanpa tanda `+`).

## ⬆️ Cara Push ke GitHub

Repo git lokal sudah disiapkan dan commit pertama sudah dibuat. Tinggal hubungkan ke GitHub:

1. Buat repository baru (kosong, **tanpa** README) di [github.com/new](https://github.com/new), misal beri nama `findkost`.
2. Di terminal VSCode, dari dalam folder `findkost`, jalankan:

```bash
git remote add origin https://github.com/USERNAME/findkost.git
git branch -M main
git push -u origin main
```

Ganti `USERNAME` dengan username GitHub kamu. Setelah itu project sudah tayang di GitHub dan bisa diaktifkan **GitHub Pages** (Settings → Pages → Deploy from branch `main`) supaya bisa diakses online.

## ⚠️ Catatan

Ini adalah prototipe front-end. Data kost bersifat dummy dan sistem login/daftar hanya tersimpan di browser (`localStorage`), belum terhubung ke database sungguhan. Untuk versi produksi, sambungkan ke backend (misalnya Node.js + database) agar data tersimpan permanen dan bisa diakses banyak pengguna sekaligus.

---
Dibuat untuk mahasiswa Unimal, Reuleut — Aceh Utara.
