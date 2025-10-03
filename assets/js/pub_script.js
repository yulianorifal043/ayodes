// assets/js/pub_script.js

// Fungsi untuk mengontrol Mobile Menu
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('mobile-menu-overlay');
    
    // Toggle hidden class pada overlay
    overlay.classList.toggle('hidden');

    // Toggle transform class pada menu utama
    if (menu.classList.contains('translate-x-full')) {
        // Tampilkan menu
        menu.classList.remove('translate-x-full');
        // Tambahkan fungsi untuk menutup menu saat navigasi diklik
        document.querySelectorAll('#mobile-menu a').forEach(link => {
            link.onclick = toggleMobileMenu;
        });
    } else {
        // Sembunyikan menu
        menu.classList.add('translate-x-full');
    }
}

// Inisiasi Lucide Icons dan Listener
document.addEventListener('DOMContentLoaded', () => {
    // Inisiasi Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Listener untuk tombol menu
    document.getElementById('menu-toggle')?.addEventListener('click', toggleMobileMenu);
    document.getElementById('menu-close')?.addEventListener('click', toggleMobileMenu);
    document.getElementById('mobile-menu-overlay')?.addEventListener('click', toggleMobileMenu);
    
    // Memicu animasi fade-in-up pada elemen hero setelah DOM dimuat
    // Memperbaiki opacity setelah loading untuk animasi
    const heroLeft = document.getElementById('hero-left');
    const heroRight = document.getElementById('hero-right');

    if (heroLeft) {
        heroLeft.style.opacity = 1;
    }
    if (heroRight) {
        heroRight.style.opacity = 1;
    }
});
