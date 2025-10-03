/**
 * Logika JavaScript untuk rendering Chart.js di Dashboard Utama (dashboard.html).
 */

document.addEventListener('DOMContentLoaded', () => {
    // Pastikan Chart.js sudah dimuat
    // renderServiceChart() hanya dipanggil setelah DOM content dan admin_core.js dimuat
    if (typeof Chart !== 'undefined') {
        renderServiceChart();
    }
});

function renderServiceChart() {
    const ctx = document.getElementById('serviceChart').getContext('2d');
    
    // Data mock untuk simulasi layanan yang sering diajukan
    const serviceData = {
        labels: ['SKTM', 'E-KTP Baru', 'Surat Izin Usaha', 'KK Baru', 'Surat Pengantar Nikah'],
        counts: [150, 95, 75, 50, 30] // Jumlah pengajuan
    };

    const chart = new Chart(ctx, {
        type: 'bar', // Bar horizontal
        data: {
            labels: serviceData.labels,
            datasets: [{
                label: 'Jumlah Pengajuan',
                data: serviceData.counts,
                backgroundColor: [
                    '#2563EB', // Biru
                    '#34D399', // Hijau
                    '#FCD34D', // Kuning
                    '#FB7185', // Merah Muda
                    '#A78BFA'  // Ungu
                ],
                borderColor: '#E5E7EB',
                borderWidth: 1,
                borderRadius: 8,
                hoverBackgroundColor: '#1D4ED8'
            }]
        },
        options: {
            indexAxis: 'y', // Set indexAxis ke 'y' untuk membuat grafik horizontal
            responsive: true,
            maintainAspectRatio: false, 
            
            layout: {
                padding: {
                    left: 0,
                    right: 10,
                    top: 10,
                    bottom: 10
                }
            },
            plugins: {
                legend: {
                    display: false,
                },
                title: {
                    display: false,
                }
            },
            scales: {
                y: {
                    grid: {
                        display: false 
                    },
                },
                x: {
                    beginAtZero: true,
                    grid: {
                        display: true
                    },
                    ticks: {
                        stepSize: 50
                    }
                }
            }
        }
    });
}
