// ======================
// NAVBAR ANIMASI & WARNA
// ======================
const menuItems = document.querySelectorAll('#navbar ul li a');
const indicator = document.querySelector('.indicator');

// Warna default tiap link
const colors = ["#f996ba", "#3aaada", "#7373ed", "#fe8c89", "#72d266"];

// Set awal warna default
menuItems.forEach((item, i) => {
  item.style.color = colors[i];
});

// Fungsi update indicator & warna link
function setActive(item) {
  menuItems.forEach((i2, j) => {
    i2.classList.remove('active');
    i2.style.color = colors[j]; // kembali ke warna default
  });

  item.classList.add('active');
  item.style.color = 'white'; // link aktif putih

  indicator.style.left = item.offsetLeft + 'px';
  indicator.style.width = item.offsetWidth + 'px';
}

// Klik menu
menuItems.forEach(item => {
  item.addEventListener('click', (e) => {
    setActive(item);
  });
});

// Inisialisasi saat load
window.addEventListener('load', () => {
  const activeItem = document.querySelector('#navbar ul li a.active') || menuItems[0];
  setActive(activeItem);
});


// ======================
// BAGIAN JADWAL KULIAH
// ======================

// Ambil semua tombol hari dan area jadwal
const hariButtons = document.querySelectorAll('.hari'); // 7 kotak hari
const jadwalBox = document.querySelector('#jadwal-detail'); // tempat muncul jadwal di bawah

// Data jadwal contoh
const jadwalData = {
  Senin: "10:30 - 12:10 Desain Interaksi<br>13:00 - 14:40 Basic Listening",
  Selasa: "08:50 - 10:30 IELTS Preparation  ",
  Rabu: "10:30 - 13:00 Basis Data<br>13:50 - 15:30 Wirausaha Digital",
  Kamis: "08:00 - 10:30 Struktur Data<br>12:10 - 14:40 Pemrograman Web<br>13:00 - 15:30 Kecerdasan Buatan",
  Jumat: "Libur dong😎",
  Sabtu: "Masih Libur",
  Minggu: "Waktunya istirahat 💤"
};

// Saat tombol hari diklik
hariButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Hapus highlight sebelumnya
    hariButtons.forEach(b => b.classList.remove('active-day'));
    // Kasih highlight ke tombol aktif
    btn.classList.add('active-day');

    // Ambil teks hari dan tampilkan jadwal
    const hari = btn.textContent.trim();
    jadwalBox.innerHTML = `<h3>Jadwal Hari ${hari}</h3><p>${jadwalData[hari] || "Belum ada jadwal"}</p>`;
  });
});
const slides = document.querySelectorAll('.slide');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
let current = 0;

function updateSlides() {
  slides.forEach((s, i) => {
    s.classList.remove('active', 'prev', 'next');
    if (i === current) s.classList.add('active');
    else if (i === (current - 1 + slides.length) % slides.length) s.classList.add('prev');
    else if (i === (current + 1) % slides.length) s.classList.add('next');
  });
}

nextBtn.addEventListener('click', () => {
  current = (current + 1) % slides.length;
  updateSlides();
});

prevBtn.addEventListener('click', () => {
  current = (current - 1 + slides.length) % slides.length;
  updateSlides();
});

updateSlides();

