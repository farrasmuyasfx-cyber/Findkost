/* =========================================================
   Data kost dummy — sekitar Kampus Unimal (Universitas
   Malikussaleh), Reuleut, Muara Batu, Aceh Utara.
   Ganti / tambah data di sini sesuai kebutuhan aslimu.
   ========================================================= */

const KOST_DATA = [
  {
    id: "k1",
    nama: "Kost Melati Reuleut",
    tipe: "Putri",
    gambar: "assets/kost-melati-reuleut.jpg",
    lokasi: "Jl. Cempaka, Reuleut Timur",
    jarakKampus: 0.4,
    harga: 450000,
    rating: 4.8,
    stok: 2,
    fasilitas: ["Kamar mandi dalam", "WiFi", "Kasur + lemari", "Dapur bersama", "Parkir motor", "Keamanan 24 jam"],
    deskripsi: "Kost putri nyaman 5 menit jalan kaki ke gerbang utama Unimal. Lingkungan tenang, cocok untuk mahasiswa yang butuh fokus belajar. Air lancar, listrik token terpisah per kamar.",
    pemilik: { nama: "Ibu Rosmawati", telp: "6285270011223" },
    ulasan: [
      { nama: "Rani", rating: 5, komentar: "Bersih dan pemiliknya ramah, deket kampus banget.", tanggal: "12 Jul 2026" },
      { nama: "Sinta", rating: 4, komentar: "WiFi kadang lemot pas malam, tapi overall oke.", tanggal: "02 Jul 2026" }
    ]
  },
  {
    id: "k2",
    nama: "Kost Putra Cot Trueng",
    tipe: "Putra",
    gambar: "assets/kost-putra-cot-trueng.jpg",
    lokasi: "Jl. Pendidikan, Cot Trueng",
    jarakKampus: 0.8,
    harga: 350000,
    rating: 4.5,
    stok: 4,
    fasilitas: ["Kamar mandi luar", "WiFi", "Kasur + meja belajar", "Parkir motor", "Dekat warung makan"],
    deskripsi: "Kost ekonomis untuk mahasiswa putra, banyak pilihan warung dan fotokopian di sekitar. Bisa bayar bulanan atau per semester.",
    pemilik: { nama: "Bapak Zulkifli", telp: "6285370044556" },
    ulasan: [
      { nama: "Fadli", rating: 4, komentar: "Murah dan strategis, cocok buat anak kos hemat.", tanggal: "20 Jun 2026" }
    ]
  },
  {
    id: "k3",
    nama: "Kost Griya Blang Naleung",
    tipe: "Campur",
    gambar: "assets/kost-griya-blang-naleung.jpg",
    lokasi: "Jl. Utama, Blang Naleung Mameh",
    jarakKampus: 1.2,
    harga: 500000,
    rating: 4.6,
    stok: 3,
    fasilitas: ["Kamar mandi dalam", "WiFi", "AC opsional", "Dapur bersama", "Parkir luas", "CCTV"],
    deskripsi: "Bangunan 2 lantai dengan area parkir luas, cocok untuk mahasiswa yang bawa motor sendiri. Ada opsi tambah AC dengan biaya tambahan.",
    pemilik: { nama: "Ibu Yusniar", telp: "6285270077889" },
    ulasan: [
      { nama: "Dedek", rating: 5, komentar: "Parkirannya luas, aman buat motor.", tanggal: "15 Jul 2026" },
      { nama: "Wildan", rating: 4, komentar: "Kamar lumayan luas, cuma kadang rame karena campur.", tanggal: "01 Jul 2026" }
    ]
  },
  {
    id: "k4",
    nama: "Kost Bukit Indah Asri",
    tipe: "Putri",
    gambar: "assets/kost-bukit-indah-asri.jpg",
    lokasi: "Bukit Indah, dekat gerbang belakang Unimal",
    jarakKampus: 0.3,
    harga: 550000,
    rating: 4.9,
    stok: 1,
    fasilitas: ["Kamar mandi dalam", "WiFi cepat", "Kasur + lemari + meja", "Dapur bersama", "Laundry", "Keamanan 24 jam"],
    deskripsi: "Paling dekat dengan gerbang belakang kampus, tinggal jalan kaki 3 menit. Fasilitas lengkap dengan layanan laundry mingguan.",
    pemilik: { nama: "Ibu Nurjannah", telp: "6285270099001" },
    ulasan: [
      { nama: "Mira", rating: 5, komentar: "Paling deket kampus, gak pernah telat kuliah lagi.", tanggal: "18 Jul 2026" }
    ]
  },
  {
    id: "k5",
    nama: "Kost Sederhana Muara Batu",
    tipe: "Putra",
    gambar: "assets/kost-sederhana-muara-batu.jpg",
    lokasi: "Jl. Lintas Muara Batu",
    jarakKampus: 2.1,
    harga: 280000,
    rating: 4.2,
    stok: 5,
    fasilitas: ["Kamar mandi luar", "Kasur + lemari", "Parkir motor", "Dekat pasar"],
    deskripsi: "Pilihan paling hemat untuk mahasiswa dengan budget terbatas. Sedikit lebih jauh dari kampus, tapi dekat pasar dan warung murah.",
    pemilik: { nama: "Bapak Ridwan", telp: "6285370033445" },
    ulasan: [
      { nama: "Agus", rating: 4, komentar: "Murah meriah, tinggal naik motor 5 menit ke kampus.", tanggal: "10 Jun 2026" }
    ]
  },
  {
    id: "k6",
    nama: "Kost Serambi Reuleut",
    tipe: "Campur",
    gambar: "assets/kost-serambi-reuleut.jpg",
    lokasi: "Jl. Serambi Mekkah, Reuleut Barat",
    jarakKampus: 0.6,
    harga: 480000,
    rating: 4.7,
    stok: 2,
    fasilitas: ["Kamar mandi dalam", "WiFi", "AC", "Dapur bersama", "Ruang tamu bersama", "Parkir motor"],
    deskripsi: "Suasana kekeluargaan dengan ruang tamu bersama untuk ngobrol atau belajar kelompok. Dekat dengan fotokopian dan printing kampus.",
    pemilik: { nama: "Ibu Salamah", telp: "6285270055667" },
    ulasan: [
      { nama: "Putri", rating: 5, komentar: "Enak buat belajar kelompok di ruang tamu.", tanggal: "22 Jul 2026" },
      { nama: "Reza", rating: 4, komentar: "AC-nya dingin banget, tidur jadi nyenyak.", tanggal: "05 Jul 2026" }
    ]
  }
];

/* Ulasan tambahan dari pengguna disimpan terpisah di localStorage
   supaya data dummy di atas tidak perlu diubah. */
function getUlasanTambahan(kostId){
  const raw = localStorage.getItem("findkost_ulasan_" + kostId);
  return raw ? JSON.parse(raw) : [];
}
function tambahUlasan(kostId, ulasan){
  const list = getUlasanTambahan(kostId);
  list.unshift(ulasan);
  localStorage.setItem("findkost_ulasan_" + kostId, JSON.stringify(list));
}
function formatRupiah(angka){
  return "Rp " + angka.toLocaleString("id-ID");
}
