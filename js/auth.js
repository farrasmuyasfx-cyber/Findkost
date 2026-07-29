/* Autentikasi front-end sederhana (disimpan di localStorage).
   Catatan: ini BUKAN autentikasi aman untuk produksi — cocoknya
   untuk demo/prototipe. Untuk versi nyata, sambungkan ke backend. */

function showMsg(el, text, ok){
  el.textContent = text;
  el.className = "form-msg show " + (ok ? "ok" : "err");
}

function initRegisterForm(){
  const form = document.getElementById("registerForm");
  if(!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = document.getElementById("regNama").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;
    const msg = document.getElementById("registerMsg");

    if(!nama || !email || password.length < 6){
      showMsg(msg, "Lengkapi semua data. Password minimal 6 karakter.", false);
      return;
    }
    const users = JSON.parse(localStorage.getItem("findkost_users") || "[]");
    if(users.some(u => u.email === email)){
      showMsg(msg, "Email sudah terdaftar. Silakan masuk.", false);
      return;
    }
    users.push({ nama, email, password });
    localStorage.setItem("findkost_users", JSON.stringify(users));
    showMsg(msg, "Akun berhasil dibuat! Mengarahkan ke halaman masuk...", true);
    setTimeout(() => window.location.href = "login.html", 1200);
  });
}

function initLoginForm(){
  const form = document.getElementById("loginForm");
  if(!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const msg = document.getElementById("loginMsg");

    const users = JSON.parse(localStorage.getItem("findkost_users") || "[]");
    const user = users.find(u => u.email === email && u.password === password);
    if(!user){
      showMsg(msg, "Email atau password salah.", false);
      return;
    }
    localStorage.setItem("findkost_user", JSON.stringify({ nama: user.nama, email: user.email }));
    showMsg(msg, "Berhasil masuk! Mengarahkan ke beranda...", true);
    setTimeout(() => window.location.href = "index.html", 1000);
  });
}

function renderAuthNav(){
  const nav = document.getElementById("authNav");
  if(!nav) return;
  const raw = localStorage.getItem("findkost_user");
  if(!raw){
    return; // belum login, biarkan tombol Masuk/Daftar tampil apa adanya
  }
  const user = JSON.parse(raw);
  nav.innerHTML = `
    <span style="font-weight:700; font-size:.9rem; color:var(--ink);">Hai, ${user.nama.split(" ")[0]}</span>
    <button type="button" class="btn btn-ghost btn-sm" id="logoutBtn">Keluar</button>
  `;
  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("findkost_user");
    window.location.href = "index.html";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initRegisterForm();
  initLoginForm();
  renderAuthNav();
});
