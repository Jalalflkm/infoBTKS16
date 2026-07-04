// InfoBTKS16 - Main JavaScript (Theme Fixed)
// Konfigurasi Utama InfoBTKS16
const InfoBtks = {
    // Inisialisasi Tema
    initTheme: () => {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
    },

    // Toggle Tema & Toast
    toggleTheme: () => {
        const current = document.documentElement.getAttribute('data-theme');
        const newTheme = current === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        InfoBtks.showToast(`Mode ${newTheme === 'dark' ? 'Gelap 🌙' : 'Terang ☀️'} aktif`, 'info');
    },

    // Sistem Notifikasi Toast
    showToast: (message, type = 'success') => {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed; 
            bottom: 20px; 
            right: 20px; 
            background: ${type === 'success' ? '#10b981' : '#3b82f6'};
            color: white; 
            padding: 14px 22px; 
            border-radius: 16px; 
            box-shadow: 0 10px 20px rgba(0,0,0,0.2); 
            z-index: 99999;
            font-weight: 500;
            font-family: sans-serif;
        `;
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2800);
    }
};

// Event Listener saat halaman dimuat
document.addEventListener('DOMContentLoaded', InfoBtks.initTheme);

// Pastikan fungsi bisa diakses global
window.InfoBtks = InfoBtks;