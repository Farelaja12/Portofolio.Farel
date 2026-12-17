// ===== ANIMASI PORTOFOLIO =====

// 1. Elemen muncul perlahan saat di-scroll
const pengamat = new IntersectionObserver((daftar) => {
  daftar.forEach((d) => {
    if (d.isIntersecting) {
      d.target.classList.add("tampil");
      pengamat.unobserve(d.target);
    }
  });
});
document.querySelectorAll("h2, .kartu, .bidang a, .waktu li, .galeri figure, .ajakan").forEach((el) => {
  el.classList.add("muncul");
  pengamat.observe(el);
});

// 2. Garis progres di atas dan tombol kembali ke atas
const garis = document.createElement("div");
garis.className = "progres";
const naik = document.createElement("button");
naik.className = "naik";
naik.textContent = "↑";
naik.setAttribute("aria-label", "Kembali ke atas");
naik.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
document.body.append(garis, naik);

window.addEventListener("scroll", () => {
  const tinggi = document.documentElement.scrollHeight - window.innerHeight;
  garis.style.width = (tinggi > 0 ? (window.scrollY / tinggi) * 100 : 0) + "%";
  naik.classList.toggle("tampil", window.scrollY > 400);
});
