/* ==========================================
   LAB // GLOBAL CONTROLLER (TEMA & SES MOTORU)
   ========================================== */

let isAudioMuted = localStorage.getItem('audioMuted') === 'true';
let audioCtx = null;

// Tarayıcı Ses Bağlamını Başlat
function getAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

// 1. Whoosh Süzülme Sesi (Hover Etkisi)
function playWhooshSound() {
    if (isAudioMuted) return;
    try {
        const ctx = getAudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(100, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(350, ctx.currentTime + 0.15);
        
        gain.gain.setValueAtTime(0.01, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start();
        osc.stop(ctx.currentTime + 0.18);
    } catch (e) {
        console.log("Audio Context henüz başlatılmadı.");
    }
}

// 2. Siber Click Sesi (Tıklama Etkisi)
function playClickSound() {
    if (isAudioMuted) return;
    try {
        const ctx = getAudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1200, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.04);
        
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
    } catch (e) {
        console.log("Audio Context başlatılamadı.");
    }
}

// Ses Durumunu Değiştir ve Kaydet
window.toggleAudio = function() {
    isAudioMuted = !isAudioMuted;
    localStorage.setItem('audioMuted', isAudioMuted);
    updateAudioButton();
}

function updateAudioButton() {
    const btnIcon = document.getElementById('audio-btn-icon');
    const btnText = document.getElementById('audio-btn-text');
    if (!btnIcon || !btnText) return;

    if (isAudioMuted) {
        btnIcon.innerText = '🔇';
        btnText.innerText = 'Ses Kapalı';
    } else {
        btnIcon.innerText = '🔊';
        btnText.innerText = 'Ses Açık';
    }
}

// ================= TEMA MOTORU =================
window.toggleTheme = function() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeButton(newTheme);
    playClickSound();
}

function updateThemeButton(theme) {
    const btnIcon = document.getElementById('theme-btn-icon');
    const btnText = document.getElementById('theme-btn-text');
    if (!btnIcon || !btnText) return;

    if (theme === 'dark') {
        btnIcon.innerText = '☀️';
        btnText.innerText = 'Açık Tema';
    } else {
        btnIcon.innerText = '🌙';
        btnText.innerText = 'Koyu Tema';
    }
}

// ================= GLOBAL BAĞLANTILARI ETKİNLEŞTİR =================
document.addEventListener('DOMContentLoaded', () => {
    // Sayfa yüklendiğinde tema durumunu çek
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeButton(savedTheme);
    updateAudioButton();

    // Bento kartlarına hover ve mouse takip olaylarını bağla
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });

        card.addEventListener('mouseenter', () => {
            playWhooshSound();
        });
    });

    // Sitedeki tüm tıklanabilir elementlere ses bağla
    const clickables = document.querySelectorAll('a, button, .timeline-item, .action-btn, .demo-btn, .db-btn');
    clickables.forEach(elem => {
        elem.addEventListener('click', () => {
            playClickSound();
        });
    });
});