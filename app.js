// Mock Data for the next 7 days
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const temperatures = [22, 24, 27, 23, 19, 21, 25];
const precipitationChance = [10, 5, 0, 40, 80, 60, 20];

// Global Chart.js defaults for modern premium theme
Chart.defaults.color = '#94a3b8';
Chart.defaults.borderColor = 'rgba(51, 65, 85, 0.4)';
Chart.defaults.font.family = "'Outfit', sans-serif";

// Shared Animation config for premium feel
const animationConfig = {
    y: {
        easing: 'easeOutElastic',
        duration: 1500,
        from: (ctx) => {
            if (ctx.type === 'data') {
                if (ctx.mode === 'default' && !ctx.dropped) {
                    ctx.dropped = true;
                    return 0;
                }
            }
        }
    }
};

// 1. Initialize Temperature Line Chart
const ctxTemp = document.getElementById('tempChart').getContext('2d');

const gradientTemp = ctxTemp.createLinearGradient(0, 0, 0, 350);
gradientTemp.addColorStop(0, 'rgba(56, 189, 248, 0.8)'); // Light blue transparent
gradientTemp.addColorStop(1, 'rgba(56, 189, 248, 0.0)'); // Fade to transparent

new Chart(ctxTemp, {
    type: 'line',
    data: {
        labels: days,
        datasets: [{
            label: 'High Temp (°C)',
            data: temperatures,
            borderColor: '#38bdf8', // Accent blue
            backgroundColor: gradientTemp,
            borderWidth: 4,
            pointBackgroundColor: '#0f172a',
            pointBorderColor: '#38bdf8',
            pointBorderWidth: 3,
            pointRadius: 6,
            pointHoverRadius: 9,
            pointHoverBackgroundColor: '#38bdf8',
            pointHoverBorderColor: '#fff',
            fill: true,
            tension: 0.4 // Smooth curved line
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: animationConfig,
        interaction: {
            mode: 'index',
            intersect: false,
        },
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                titleFont: { size: 14, family: "'Outfit', sans-serif" },
                bodyFont: { size: 14, family: "'Outfit', sans-serif" },
                padding: 12,
                displayColors: false,
                borderColor: 'rgba(56, 189, 248, 0.3)',
                borderWidth: 1,
                cornerRadius: 8
            }
        },
        scales: {
            y: {
                beginAtZero: false,
                suggestedMin: 15,
                suggestedMax: 30,
                grid: { borderDash: [5, 5], color: 'rgba(148, 163, 184, 0.1)' }
            },
            x: {
                grid: { display: false }
            }
        }
    }
});

// 2. Initialize Precipitation Bar Chart
const ctxPrecip = document.getElementById('precipChart').getContext('2d');

const gradientBar = ctxPrecip.createLinearGradient(0, 0, 0, 350);
gradientBar.addColorStop(0, '#818cf8'); // Primary indigo
gradientBar.addColorStop(1, 'rgba(129, 140, 248, 0.2)');

new Chart(ctxPrecip, {
    type: 'bar',
    data: {
        labels: days,
        datasets: [{
            label: 'Rain Chance (%)',
            data: precipitationChance,
            backgroundColor: gradientBar,
            borderRadius: 8,
            borderSkipped: false,
            hoverBackgroundColor: '#6366f1' // Darker indigo on hover
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 1500,
            easing: 'easeOutQuart'
        },
        interaction: {
            mode: 'index',
            intersect: false,
        },
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                titleFont: { size: 14, family: "'Outfit', sans-serif" },
                bodyFont: { size: 14, family: "'Outfit', sans-serif" },
                padding: 12,
                borderColor: 'rgba(129, 140, 248, 0.3)',
                borderWidth: 1,
                cornerRadius: 8,
                callbacks: {
                    label: function (context) {
                        return context.parsed.y + '% Precipitation Chance';
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100,
                grid: { borderDash: [5, 5], color: 'rgba(148, 163, 184, 0.1)' }
            },
            x: {
                grid: { display: false }
            }
        }
    }
});