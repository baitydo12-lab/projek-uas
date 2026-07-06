// JavaScript Document
/*
TemplateMo 599 Noir Fashion
https://templatemo.com/tm-599-noir-fashion
*/
// Catatan: file JS ini TIDAK diubah sama sekali dari versi asli template.
// Semua fitur di bawah tetap berfungsi persis seperti template original.

// ================= 1. HERO CAROUSEL =================
// Mengambil semua elemen slide gambar & titik indikator di hero section
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.indicator');
let currentSlide = 0;       // Menyimpan index slide yang sedang aktif
let slideInterval;          // Menyimpan referensi setInterval agar bisa dihentikan (clearInterval)

// Fungsi: menampilkan 1 slide tertentu berdasarkan index, sembunyikan yang lain
function showSlide(index) {
    // Hapus class 'active' dari semua slide & indikator (reset dulu)
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // Tambahkan class 'active' hanya ke slide & indikator sesuai index yang diminta
    slides[index].classList.add('active');
    indicators[index].classList.add('active');
    
    currentSlide = index; // Update state index slide aktif
}

// Fungsi: pindah ke slide berikutnya secara berurutan (looping balik ke 0 jika sudah slide terakhir)
function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length; // operator modulo (%) bikin index balik ke 0 otomatis
    showSlide(currentSlide);
}

// Fungsi: memulai slideshow otomatis, ganti slide tiap 4000ms (4 detik)
function startSlideShow() {
    slideInterval = setInterval(nextSlide, 4000); // Change slide every 4 seconds
}

// Fungsi: menghentikan slideshow otomatis (dipanggil saat hover / klik manual)
function stopSlideShow() {
    clearInterval(slideInterval);
}

// Hanya jalankan logic carousel jika memang ada elemen slide di halaman (jaga-jaga/defensive check)
if (slides.length > 0) {
    startSlideShow(); // Mulai slideshow otomatis saat halaman dimuat
    
    // Navigasi manual: klik salah satu titik indikator langsung pindah ke slide itu
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            stopSlideShow();        // Hentikan dulu auto-slide
            showSlide(index);       // Tampilkan slide sesuai titik yang diklik
            startSlideShow();       // Restart auto-slide dari awal (reset timer 4 detik)
        });
    });

    // Pause otomatis saat mouse di atas carousel (supaya user nyaman melihat gambar tanpa ganti tiba-tiba)
    const carousel = document.querySelector('.hero-carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', stopSlideShow); // mouse masuk area -> berhenti
        carousel.addEventListener('mouseleave', startSlideShow); // mouse keluar area -> jalan lagi
    }
}

// ================= 2. MOBILE MENU TOGGLE =================
// Ambil elemen ikon hamburger, panel menu mobile, dan semua link di dalamnya
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

// Klik ikon hamburger -> toggle (buka/tutup) menu mobile & ubah ikon jadi silang (X) via CSS class 'active'
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    mobileNav.classList.toggle('active');
});

// Klik salah satu link di menu mobile -> otomatis tutup menu (supaya tidak menghalangi konten)
mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mobileNav.classList.remove('active');
    });
});



// ================= 3. NAVBAR SCROLL EFFECT & SCROLL SPY =================
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]'); // Semua section yang punya id (home, collections, dst)
const navLinks = document.querySelectorAll('.nav-link');   // Semua link menu di navbar

// Fungsi ini dipanggil berulang kali setiap kali user scroll atau resize window
function updateActiveNav() {
    const scrollY = window.pageYOffset;       // Posisi scroll vertikal saat ini
    const navHeight = navbar.offsetHeight;    // Tinggi navbar (dipakai untuk offset perhitungan)
    
    // --- Bagian A: ubah tampilan navbar saat discroll melewati 100px ---
    if (scrollY > 100) {
        navbar.classList.add('scrolled');     // Navbar jadi lebih gelap/padding mengecil (diatur di CSS)
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // --- Bagian B: scroll spy, menandai menu mana yang "aktif" sesuai section yang sedang dilihat ---
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - navHeight - 10; // Batas atas section (dikurangi tinggi navbar biar pas)
        const sectionId = section.getAttribute('id');
        
        // Jika posisi scroll saat ini berada di dalam rentang section ini...
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active'); // reset semua dulu
                // ...tandai link navbar yang href-nya cocok dengan id section ini
                if (link.getAttribute('href') === '#' + sectionId) {
                    link.classList.add('active');
                }
            });
        }
    });
    
    // --- Bagian C: kasus khusus, saat halaman masih di paling atas (belum discroll) ---
    // Pastikan menu "Home" yang aktif meski section 'home' terdeteksi berbeda dari logic di atas
    if (scrollY < 100) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#home') {
                link.classList.add('active');
            }
        });
    }
}

// Jalankan fungsi updateActiveNav() setiap kali event scroll & resize terjadi
window.addEventListener('scroll', updateActiveNav);
window.addEventListener('resize', updateActiveNav); // Update on resize (misal orientasi HP berubah)
updateActiveNav(); // Panggil sekali saat halaman pertama kali dimuat (biar langsung sesuai posisi awal)

// ================= 4. FILTER KATEGORI PRODUK =================
const tabButtons = document.querySelectorAll('.tab-btn');           // Tombol-tombol filter (Semua/Wanita/Pria/dst)
const collectionCards = document.querySelectorAll('.collection-card'); // Semua kartu produk

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const category = btn.dataset.category; // Ambil nilai data-category dari tombol yang diklik
        
        // Highlight tombol yang sedang aktif, hapus 'active' dari tombol lain
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Filter tiap kartu produk: tampilkan jika kategorinya cocok (atau tombol "Semua" dipilih)
        collectionCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';          // Munculkan kartu dulu (dari display:none)
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.animation = 'fadeInUp 0.6s ease forwards'; // Animasi muncul halus
                }, 100);
            } else {
                card.style.opacity = '0';               // Fade out dulu
                setTimeout(() => {
                    card.style.display = 'none';         // Baru disembunyikan total setelah animasi selesai
                }, 300);
            }
        });
    });
});

// ================= 5. SMOOTH SCROLL =================
// Ambil semua link yang href-nya diawali tanda pagar (anchor link internal, misal href="#collections")
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();                         // Cegah lompatan langsung (default browser)
        const targetId = this.getAttribute('href'); // Misal "#collections"
        const target = document.querySelector(targetId); // Cari elemen section tujuan
        
        if (target) {
            // Ambil tinggi navbar secara dinamis (karena tingginya bisa berubah di layar medium)
            const navHeight = navbar.offsetHeight;
            let offsetTop;
            
            // Kasus khusus: kalau tujuannya "Home", scroll ke paling atas halaman
            if (targetId === '#home') {
                offsetTop = 0;
            } else {
                // Section lain: posisikan tepat di bawah navbar (supaya tidak ketutupan navbar fixed)
                offsetTop = target.offsetTop - navHeight;
            }
            
            // Scroll halus (animasi) ke posisi yang dihitung, bukan lompat langsung
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ================= 6. PARALLAX EFFECT =================
// Efek konten hero bergerak dengan kecepatan berbeda dari scroll biasa (ilusi kedalaman)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero-content');
    if (parallax) {
        // Geser posisi elemen secara vertikal, setengah (0.5x) dari kecepatan scroll asli
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ================= 7. NOTIFICATION (TOAST) =================
// Fungsi untuk menampilkan notifikasi popup kecil di pojok layar.
// Dipanggil dari bagian lain script, misalnya saat form berhasil dikirim.
// Parameter:
//   message : teks yang ditampilkan
//   type    : 'success' | 'error' | 'info' (menentukan warna & ikon)
//   duration: berapa lama (ms) notifikasi tampil sebelum hilang otomatis
function showNotification(message, type = 'info', duration = 4000) {
    // Buat container notifikasi kalau belum ada di halaman
    let container = document.querySelector('.notification-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'notification-container';
        document.body.appendChild(container);
    }
 
    // Ikon berbeda tergantung jenis notifikasi
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ'
    };
 
    // Buat elemen notifikasi
    const notif = document.createElement('div');
    notif.className = `notification notification-${type}`;
    notif.innerHTML = `
        <span class="notification-icon">${icons[type] || icons.info}</span>
        <span class="notification-message">${message}</span>
        <button type="button" class="notification-close" aria-label="Tutup notifikasi">&times;</button>
    `;
 
    container.appendChild(notif);
 
    // Trigger animasi masuk (delay dikit biar transition CSS jalan)
    requestAnimationFrame(() => notif.classList.add('show'));
 
    // Fungsi untuk menghapus notifikasi dengan animasi keluar
    const removeNotif = () => {
        notif.classList.remove('show');
        notif.classList.add('hide');
        setTimeout(() => notif.remove(), 300); // Tunggu animasi selesai baru dihapus dari DOM
    };
 
    // Tombol close manual
    notif.querySelector('.notification-close').addEventListener('click', removeNotif);
 
    // Auto-hide setelah durasi tertentu
    setTimeout(removeNotif, duration);
}

// ================= 7. CONTACT FORM HANDLING =================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Cegah form reload halaman (karena belum terhubung ke backend/API asli)
        
        // Ambil semua data yang diisi user di form, ubah jadi object JS biasa
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Ubah tampilan tombol submit jadi status "sedang mengirim"
        const submitBtn = contactForm.querySelector('.form-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.style.opacity = '0.7';
        submitBtn.disabled = true; // Cegah user klik berkali-kali saat proses "kirim"
        
        // Simulasi proses pengiriman (delay 1.5 detik) -- di real project, ganti dengan fetch()/API call
        setTimeout(() => {
            submitBtn.textContent = 'Message Sent! ✓';
            submitBtn.style.background = '#4CAF50'; // Warna hijau tanda sukses
            
            contactForm.reset(); // Kosongkan kembali semua input form
            
			 // Tampilkan notifikasi toast sukses ke pojok layar
            showNotification(`Terima kasih, ${data.firstName}! Pesan kamu sudah terkirim.`, 'success');
			
            // Setelah 3 detik, kembalikan tombol ke kondisi semula (siap dipakai lagi)
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.style.opacity = '';
                submitBtn.disabled = false;
            }, 3000);
        }, 1500);
    });
}

// ================= 8. FORM INPUT ANIMATION =================
// Efek kecil: kotak input sedikit "naik" saat difokus (diklik/diketik), kembali normal saat blur
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.style.transform = 'translateY(-2px)';
    });
    input.addEventListener('blur', () => {
        input.parentElement.style.transform = ''; // Reset ke posisi normal
    });
});

// ================= 9. INTERSECTION OBSERVER (ANIMASI SAAT SCROLL) =================
// Opsi observer: elemen dianggap "terlihat" jika minimal 10% bagiannya masuk viewport,
// dengan margin bawah -50px (trigger sedikit lebih awal sebelum elemen benar-benar terlihat penuh)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

// Buat observer baru: setiap kali elemen yang diamati masuk ke layar (viewport), jalankan animasi
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) { // true jika elemen sedang terlihat di layar
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards'; // Munculkan dengan animasi geser dari bawah
            observer.unobserve(entry.target); // Berhenti memantau elemen ini (animasi cukup sekali saja, hemat performa)
        }
    });
}, observerOptions);

// Daftarkan elemen-elemen yang ingin dipantau & dianimasikan saat pertama kali muncul di layar
document.querySelectorAll('.featured-container, .contact-content').forEach(el => {
    observer.observe(el);
});

// ================= 10. DROPDOWN MENU "COLLECTIONS" =================
// Fitur baru: dropdown di navbar (desktop) + submenu expandable (mobile)
// yang berisi shortcut ke tiap kategori produk (Wanita, Pria, Aksesoris, Edisi Terbatas)

// --- 10a. Bantu klik kategori dropdown supaya otomatis mengaktifkan filter tab yang sesuai ---
// Kumpulkan semua link kategori: baik yang ada di dropdown desktop, maupun submenu mobile
const dropdownCategoryLinks = document.querySelectorAll('.dropdown-menu a[data-category], .mobile-submenu a[data-category]');

dropdownCategoryLinks.forEach(link => {
    link.addEventListener('click', () => {
        const category = link.dataset.category; // Ambil kategori yang diklik user, misal "women"

        // Cari tombol filter (.tab-btn) di section Collections yang punya data-category sama
        const matchingTab = document.querySelector(`.tab-btn[data-category="${category}"]`);

        // Beri sedikit delay (menunggu smooth scroll ke #collections selesai dulu),
        // baru "klik" tombol filter tersebut secara terprogram supaya kartu produk ikut ter-filter
        if (matchingTab) {
            setTimeout(() => {
                matchingTab.click();
            }, 600);
        }

        // Tutup menu mobile (jika sedang terbuka) setelah kategori dipilih
        menuToggle.classList.remove('active');
        mobileNav.classList.remove('active');

        // Tutup panel submenu mobile juga (reset class "open")
        const openMobileDropdown = document.querySelector('.mobile-dropdown.open');
        if (openMobileDropdown) {
            openMobileDropdown.classList.remove('open');
        }
    });
});

// --- 10b. Toggle dropdown "Collections" di menu MOBILE (klik tombol panah bulat) ---
// Tombol ini terpisah dari link teks "Collections" supaya link teks tetap bisa langsung scroll ke section,
// sementara tombol panah khusus untuk buka/tutup daftar kategori tanpa pindah halaman
const mobileDropdownToggle = document.querySelector('.mobile-dropdown-toggle');
const mobileDropdownItem = document.querySelector('.mobile-dropdown');

if (mobileDropdownToggle && mobileDropdownItem) {
    mobileDropdownToggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation(); // Cegah klik "bocor" ke elemen lain (misal ikut menutup mobile-nav)
        mobileDropdownItem.classList.toggle('open'); // Buka/tutup submenu (diatur via CSS max-height)
    });
}

// --- 10c. Dropdown desktop: tambahan dukungan KLIK untuk layar sentuh (tablet/laptop touchscreen) ---
// Secara default dropdown desktop muncul via CSS :hover (mouse). Tapi di layar sentuh tidak ada hover,
// jadi kita tambahkan toggle class "open" saat ikon panah di-klik/tap.
const dropdownArrow = document.querySelector('.dropdown-toggle .dropdown-arrow');
const dropdownItem = document.querySelector('.dropdown');

if (dropdownArrow && dropdownItem) {
    dropdownArrow.addEventListener('click', (e) => {
        e.preventDefault();       // Jangan langsung scroll ke #collections saat panahnya yang diklik
        e.stopPropagation();
        dropdownItem.classList.toggle('open');
    });

    // Klik di luar dropdown -> otomatis tutup (supaya tidak nyangkut terbuka terus di touchscreen)
    document.addEventListener('click', (e) => {
        if (!dropdownItem.contains(e.target)) {
            dropdownItem.classList.remove('open');
        }
    });
}