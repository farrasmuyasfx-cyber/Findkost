/* Render & filter katalog kost di index.html */

function renderGrid(list){
  const grid = document.getElementById("kostGrid");
  const count = document.getElementById("resultCount");
  count.textContent = list.length + " kost ditemukan";

  if(list.length === 0){
    grid.innerHTML = `<div class="empty-state">
      <p><strong>Belum ada kost yang cocok.</strong><br>Coba ubah kata kunci atau filter pencarianmu.</p>
    </div>`;
    return;
  }

  grid.innerHTML = list.map(k => `
    <a class="card" href="kost.html?id=${k.id}">
      <div class="card-media" ${k.gambar ? `style="background-image:url('${k.gambar}'); background-size:cover; background-position:center;"` : ""}>
        ${k.gambar ? "" : `<div class="roof-mark"></div>`}
        <span class="badge">${k.tipe}</span>
        <span class="distance">${k.jarakKampus} km dari Unimal</span>
      </div>
      <div class="card-body">
        <h3>${k.nama}</h3>
        <div class="card-loc">📍 ${k.lokasi}</div>
        <div class="tags">
          ${k.fasilitas.slice(0,3).map(f => `<span class="tag">${f}</span>`).join("")}
        </div>
        <div class="card-foot">
          <div class="price">${formatRupiah(k.harga)}<span> /bulan</span></div>
          <div class="rating">★ ${k.rating}</div>
        </div>
      </div>
    </a>
  `).join("");
}

function applyFilters(){
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const tipe = document.getElementById("filterTipe").value;
  const harga = document.getElementById("filterHarga").value;
  const urut = document.getElementById("filterUrut").value;

  let list = KOST_DATA.filter(k => {
    const matchQuery = !q || k.nama.toLowerCase().includes(q) || k.lokasi.toLowerCase().includes(q);
    const matchTipe = !tipe || k.tipe === tipe;
    let matchHarga = true;
    if(harga === "under400") matchHarga = k.harga < 400000;
    if(harga === "400to500") matchHarga = k.harga >= 400000 && k.harga <= 500000;
    if(harga === "over500") matchHarga = k.harga > 500000;
    return matchQuery && matchTipe && matchHarga;
  });

  if(urut === "termurah") list.sort((a,b) => a.harga - b.harga);
  if(urut === "termahal") list.sort((a,b) => b.harga - a.harga);
  if(urut === "terdekat") list.sort((a,b) => a.jarakKampus - b.jarakKampus);
  if(urut === "rating") list.sort((a,b) => b.rating - a.rating);

  renderGrid(list);
}

document.addEventListener("DOMContentLoaded", () => {
  renderGrid(KOST_DATA);
  const statEl = document.getElementById("statKostCount");
  if(statEl) statEl.textContent = KOST_DATA.length;

  document.getElementById("searchInput").addEventListener("input", applyFilters);
  document.getElementById("filterTipe").addEventListener("change", applyFilters);
  document.getElementById("filterHarga").addEventListener("change", applyFilters);
  document.getElementById("filterUrut").addEventListener("change", applyFilters);

  const heroForm = document.getElementById("heroSearchForm");
  if(heroForm){
    heroForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const kata = document.getElementById("heroSearchInput").value;
      const tipe = document.getElementById("heroTipe").value;
      const urut = document.getElementById("heroUrut").value;
      const paramsUrl = new URLSearchParams();
      if(kata) paramsUrl.set("q", kata);
      if(tipe) paramsUrl.set("tipe", tipe);
      if(urut) paramsUrl.set("urut", urut);
      window.location.href = "index.html?" + paramsUrl.toString() + "#katalog";
    });
  }

  const params = new URLSearchParams(window.location.search);
  let adaFilterDariHero = false;
  if(params.get("q")){
    document.getElementById("searchInput").value = params.get("q");
    adaFilterDariHero = true;
  }
  if(params.get("tipe")){
    document.getElementById("filterTipe").value = params.get("tipe");
    adaFilterDariHero = true;
  }
  if(params.get("urut")){
    document.getElementById("filterUrut").value = params.get("urut");
    adaFilterDariHero = true;
  }
  if(adaFilterDariHero) applyFilters();
});
