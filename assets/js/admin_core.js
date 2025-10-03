/**
 * Logika JavaScript untuk Halaman Publik (index.html)
 * Mengontrol Mobile Menu Overlay.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Inisialisasi Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Inisialisasi Mobile Menu
    initMobileMenu();
});

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('mobile-menu-overlay');

    if (menu && overlay) {
        // Toggle visibility via transformation and display property
        const isOpen = menu.classList.toggle('translate-x-0');
        menu.classList.toggle('translate-x-full');
        
        overlay.classList.toggle('hidden', !isOpen);
        
        // Atur overflow body untuk mencegah scrolling pada konten utama saat menu terbuka
        document.body.classList.toggle('overflow-hidden', isOpen);
    }
}

function initMobileMenu() {
    const toggleButton = document.getElementById('menu-toggle');
    const closeButton = document.getElementById('menu-close');
    const overlay = document.getElementById('mobile-menu-overlay');
    const navLinks = document.querySelectorAll('#mobile-menu a');

    if (toggleButton) {
        toggleButton.addEventListener('click', toggleMobileMenu);
    }
    if (closeButton) {
        closeButton.addEventListener('click', toggleMobileMenu);
    }
    if (overlay) {
        overlay.addEventListener('click', toggleMobileMenu);
    }

    // Tutup menu saat link navigasi di klik
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (document.getElementById('mobile-menu').classList.contains('translate-x-0')) {
                toggleMobileMenu();
            }
        });
    });
}
