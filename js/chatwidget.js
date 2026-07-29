/* Live Chat Admin — jendela chat mengambang di semua halaman.
   Bukan chat real-time sungguhan, tapi antarmuka chat yang
   mengarahkan pengunjung ke WhatsApp Admin untuk tanya-tanya
   atau konfirmasi pembayaran. */

const ADMIN_WA_NOMOR = "6282185526775";
const ADMIN_WA_TAMPILAN = "0821-8552-6775";

function buatLinkWA(pesan){
  return `https://wa.me/${ADMIN_WA_NOMOR}?text=${encodeURIComponent(pesan)}`;
}

function renderChatWidget(){
  const style = document.createElement("style");
  style.textContent = `
    #liveChatToggle{
      position:fixed; bottom:22px; right:22px; z-index:999;
      width:58px; height:58px; border-radius:50%;
      background:#1F3A34; color:#fff; border:none; cursor:pointer;
      box-shadow:0 10px 24px -8px rgba(0,0,0,.45);
      display:flex; align-items:center; justify-content:center;
      transition:transform .15s;
    }
    #liveChatToggle:hover{ transform:scale(1.06); }
    #liveChatWindow{
      position:fixed; bottom:92px; right:22px; z-index:999;
      width:300px; max-width:calc(100vw - 40px);
      background:#fff; border-radius:16px; overflow:hidden;
      box-shadow:0 18px 40px -12px rgba(0,0,0,.35);
      display:none; flex-direction:column;
      font-family:'Plus Jakarta Sans', sans-serif;
      border:1px solid #DED4BB;
    }
    #liveChatWindow.open{ display:flex; }
    .chat-head{
      background:#1F3A34; color:#fff; padding:14px 16px;
      display:flex; align-items:center; gap:10px;
    }
    .chat-head .dot{ width:9px; height:9px; border-radius:50%; background:#5CE072; }
    .chat-head strong{ font-size:.92rem; }
    .chat-head span{ font-size:.72rem; color:#C9D6CF; display:block; }
    .chat-body{ padding:16px; background:#F6F1E4; }
    .chat-bubble{
      background:#fff; border-radius:12px; padding:10px 14px;
      font-size:.85rem; color:#21261F; line-height:1.5;
      box-shadow:0 2px 8px -4px rgba(0,0,0,.2); margin-bottom:12px;
    }
    .chat-bubble strong{ color:#C08A28; }
    .chat-actions{ display:flex; flex-direction:column; gap:8px; }
    .chat-actions a{
      text-align:center; padding:10px; border-radius:8px;
      font-size:.85rem; font-weight:700; text-decoration:none;
    }
    .chat-actions .wa-btn{ background:#25D366; color:#fff; }
    .chat-actions .close-btn{ background:transparent; color:#4C5347; cursor:pointer; border:none; font-size:.8rem; }
  `;
  document.head.appendChild(style);

  const wrap = document.createElement("div");
  wrap.innerHTML = `
    <button id="liveChatToggle" aria-label="Buka Live Chat Admin">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M4 4h16v11H7l-3 3V4Z"/></svg>
    </button>
    <div id="liveChatWindow">
      <div class="chat-head">
        <span class="dot"></span>
        <div>
          <strong>Admin FindKost</strong>
          <span>Biasanya membalas dalam beberapa menit</span>
        </div>
      </div>
      <div class="chat-body">
        <div class="chat-bubble">
          Halo! 👋 Ada yang bisa dibantu seputar kost di sekitar Unimal?
          Untuk <strong>tanya-tanya lebih lanjut</strong> atau <strong>konfirmasi pembayaran</strong>,
          silakan hubungi kami langsung di nomor WhatsApp:
          <br><strong>${ADMIN_WA_TAMPILAN}</strong>
        </div>
        <div class="chat-actions">
          <a class="wa-btn" target="_blank" rel="noopener"
             href="${buatLinkWA('Halo Admin FindKost, saya mau tanya-tanya seputar kost dan info pembayaran.')}">
            💬 Chat via WhatsApp
          </a>
          <button class="close-btn" id="liveChatClose" type="button">Tutup</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(wrap);

  const toggleBtn = document.getElementById("liveChatToggle");
  const chatWindow = document.getElementById("liveChatWindow");
  const closeBtn = document.getElementById("liveChatClose");

  toggleBtn.addEventListener("click", () => {
    chatWindow.classList.toggle("open");
  });
  closeBtn.addEventListener("click", () => {
    chatWindow.classList.remove("open");
  });
}

document.addEventListener("DOMContentLoaded", renderChatWidget);
