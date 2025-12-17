const NOMOR_WA = "6285741921907";

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".product-card").forEach(card => {
    const id = card.dataset.id;
    const stokAwal = parseInt(card.dataset.stock);

    let stok = parseInt(localStorage.getItem("stok_" + id));

    if (isNaN(stok)) {
      stok = stokAwal;
      localStorage.setItem("stok_" + id, stok);
    }

    update(card, stok);
  });
});

function beliProduk(btn) {
  const card = btn.closest(".product-card");
  const id = card.dataset.id;
  const nama = card.dataset.nama;

  let stok = parseInt(localStorage.getItem("stok_" + id));

  if (stok <= 0) {
    alert("Maaf, stok produk habis.");
    return;
  }

  stok--;
  localStorage.setItem("stok_" + id, stok);
  update(card, stok);

  const pesan = encodeURIComponent(
    `Halo admin, saya ingin membeli ${nama}. Apakah masih tersedia?`
  );

  window.open(`https://wa.me/${NOMOR_WA}?text=${pesan}`, "_blank");
}

function update(card, stok) {
  card.querySelector(".stock").textContent = stok;
  const btn = card.querySelector("button");

  if (stok <= 0) {
    btn.textContent = "Stok Habis";
    btn.disabled = true;
  }
}
