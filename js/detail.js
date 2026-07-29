/* Render halaman detail kost berdasarkan ?id= di URL */

function currentUser(){
  const raw = localStorage.getItem("findkost_user");
  return raw ? JSON.parse(raw) : null;
}

function renderDetail(){
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const kost = KOST_DATA.find(k => k.id === id);
  const wrap = document.getElementById("detailWrap");

  if(!kost){
    wrap.innerHTML = `<div class="empty-state">
      <p><strong>Kost tidak ditemukan.</strong></p>
      <a class="btn btn-primary" href="index.html" style="margin-top:14px;">Kembali ke Katalog</a>
    </div>`;
    return;
  }

  document.title = kost.nama + " — FindKost";
  document.getElementById("breadcrumbNama").textContent = kost.nama;

  const semuaUlasan = [...getUlasanTambahan(kost.id), ...kost.ulasan];
  const initial = kost.pemilik.nama.trim().charAt(0).toUpperCase();
  const waLink = `https://wa.me/${kost.pemilik.telp}?text=${encodeURIComponent(
    "Halo " + kost.pemilik.nama + ", saya lihat " + kost.nama + " di FindKost, apakah masih ada kamar kosong?"
  )}`;

  wrap.innerHTML = `
    <div class="detail-grid">
      <div>
        <div class="detail-media" ${kost.gambar ? `style="background-image:url('${kost.gambar}'); background-size:cover; background-position:center;"` : ""}>${kost.gambar ? "" : `<div class="roof-mark"></div>`}</div>
        <div class="detail-gallery"><div></div><div></div><div></div><div></div></div>

        <div class="panel" style="margin-top:20px;">
          <h2>Deskripsi</h2>
          <p>${kost.deskripsi}</p>
        </div>

        <div class="panel">
          <h2>Fasilitas</h2>
          <ul class="facility-list">
            ${kost.fasilitas.map(f => `<li>${f}</li>`).join("")}
          </ul>
        </div>

        <div class="panel">
          <h2>Ulasan Penghuni (${semuaUlasan.length})</h2>
          <div id="reviewList">
            ${semuaUlasan.map(u => `
              <div class="review">
                <div class="review-head">
                  <span class="review-name">${u.nama}</span>
                  <span>★ ${u.rating} · ${u.tanggal}</span>
                </div>
                <p style="margin:6px 0 0;">${u.komentar}</p>
              </div>
            `).join("") || "<p>Belum ada ulasan.</p>"}
          </div>

          <form id="reviewForm" style="margin-top:18px; border-top:1px solid var(--line); padding-top:16px;">
            <div class="field-group">
              <label>Nama kamu</label>
              <input type="text" id="reviewNama" required placeholder="Contoh: Aulia">
            </div>
            <div class="field-group">
              <label>Rating</label>
              <select id="reviewRating">
                <option value="5">★★★★★ (5)</option>
                <option value="4">★★★★ (4)</option>
                <option value="3">★★★ (3)</option>
                <option value="2">★★ (2)</option>
                <option value="1">★ (1)</option>
              </select>
            </div>
            <div class="field-group">
              <label>Komentar</label>
              <textarea id="reviewKomentar" required placeholder="Ceritakan pengalamanmu tinggal di sini..."></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Kirim Ulasan</button>
          </form>
        </div>
      </div>

      <div>
        <div class="panel">
          <span class="tag">${kost.tipe}</span>
          <h1 class="detail-title">${kost.nama}</h1>
          <div class="card-loc">📍 ${kost.lokasi} · ${kost.jarakKampus} km dari Kampus Unimal</div>

          <div class="stat-row">
            <div><strong>${formatRupiah(kost.harga)}</strong>per bulan</div>
            <div><strong>★ ${kost.rating}</strong>rating</div>
            <div><strong>${kost.stok}</strong>kamar tersisa</div>
          </div>

          <a class="btn btn-primary btn-block" href="${waLink}" target="_blank" rel="noopener">Hubungi via WhatsApp</a>
          <a class="btn btn-ghost btn-block" style="margin-top:10px;" href="tel:+${kost.pemilik.telp}">Telepon Pemilik</a>
        </div>

        <div class="panel">
          <h2 style="font-size:1.1rem;">Bayar via QRIS (DANA)</h2>
          <p style="font-size:.88rem; color:var(--ink-soft); margin-top:0;">Scan kode QRIS di bawah pakai aplikasi DANA / e-wallet lain, lalu konfirmasi pembayaranmu ke Admin lewat WhatsApp.</p>
          <div style="display:flex; justify-content:center; padding:14px; background:#fff; border:1px solid var(--line); border-radius:10px;">
            <img src="assets/qris-dana.jpg" alt="QRIS DANA FindKost" style="max-width:220px; width:100%;" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
            <p style="display:none; font-size:.85rem; color:var(--ink-soft); text-align:center;">Gambar QRIS belum tersedia. Hubungi admin untuk info pembayaran.</p>
          </div>
          <a class="btn btn-gold btn-block" style="margin-top:12px;"
             href="${buatLinkWA('Halo Admin FindKost, saya sudah transfer via QRIS DANA untuk ' + kost.nama + ' seharga ' + formatRupiah(kost.harga) + '. Berikut saya lampirkan bukti transfernya.')}"
             target="_blank" rel="noopener">Konfirmasi Pembayaran via WhatsApp</a>
        </div>

        <div class="panel">
          <h2 style="font-size:1.1rem;">Informasi Pemilik</h2>
          <div class="owner-card">
            <div class="owner-avatar">${initial}</div>
            <div>
              <div style="font-weight:700;">${kost.pemilik.nama}</div>
              <div style="font-size:.85rem; color:var(--ink-soft);">Pemilik Kost · Terverifikasi</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById("reviewForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = document.getElementById("reviewNama").value.trim();
    const rating = document.getElementById("reviewRating").value;
    const komentar = document.getElementById("reviewKomentar").value.trim();
    if(!nama || !komentar) return;

    tambahUlasan(kost.id, {
      nama, rating, komentar,
      tanggal: new Date().toLocaleDateString("id-ID", { day:"2-digit", month:"short", year:"numeric" })
    });
    renderDetail();
  });
}

document.addEventListener("DOMContentLoaded", renderDetail);
