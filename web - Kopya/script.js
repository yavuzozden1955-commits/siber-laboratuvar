// 1. Kartların detaylı içerik veritabanı (Buraya dilediğin kadar detay ekleyebilirsin)
const projectData = {
    "Design Lab": {
        title: "Design Lab",
        subtitle: "Arayüz & Kullanıcı Deneyimi Tasarımı",
        icon: "🎨",
        description: "Figma kullanarak modern web standartlarına uygun, minimalist ve keskin kontrastlı arayüz tasarımları geliştiriyorum. Renk teorisi, grid sistemleri ve tipografi hiyerarşisi üzerine odaklanarak kullanıcıların sitede en rahat şekilde gezinmesini amaçlıyorum.",
        techs: ["Figma", "UI/UX", "Renk Teorisi", "Wireframing"]
    },
    "Motion Lab": {
        title: "Motion Lab",
        subtitle: "After Effects & Hareketli Grafikler",
        icon: "🎬",
        description: "After Effects kullanarak mikro etkileşimler, buton animasyonları ve sitemizde de sıkça kullandığımız dinamik neon geçiş efektleri hazırlıyorum. Çizgi film ve karakter animasyonları üzerinde çalışarak statik tasarımlara hayat veriyorum.",
        techs: ["After Effects", "Lottie Files", "Neon FX", "Keyframing"]
    },
    "Code Lab": {
        title: "Code Lab",
        subtitle: "Ön Yüz (Frontend) Geliştirme",
        icon: "⚡",
        description: "HTML5, CSS3 ve JavaScript kullanarak tasarlanan arayüzleri tarayıcıda hayat bulacak şekilde kodluyorum. CSS Grid ve Flexbox kullanarak her cihaza (mobil, tablet, masaüstü) tam uyumlu, responsive ve hızlı yüklenen web siteleri inşa ediyorum.",
        techs: ["HTML5", "CSS3", "JavaScript", "Responsive Design"]
    },
    "Hardware Lab": {
        title: "Hardware Lab",
        subtitle: "Sistem Performans & Oyun Testleri",
        icon: "💻",
        description: "Lenovo i5-10210U işlemci ve 20 GB RAM donanımına sahip sistemimiz üzerinde popüler PC oyunlarının performanslarını ölçümlüyorum. League of Legends ve Euro Truck Simulator 2 gibi oyunlarda sistem kaynaklarının kullanımını analiz ederek en yüksek FPS değerini alacak konfigürasyonları araştırıyorum.",
        techs: ["Sistem Analizi", "FPS Optimize", "ETS 2", "LoL"]
    },
    "Yavuz Motors": {
        title: "Yavuz Motors",
        subtitle: "Motosiklet Dijital Showroom",
        icon: "🏍️",
        description: "Motosiklet tutkunları için kurguladığım bu konsept projede, kullanıcıların diledikleri yarış motorunu inceleyebileceği, neon efektlerle süslenmiş interaktif bir sanal showroom tasarlıyorum.",
        techs: ["Grafik Tasarım", "Konsept Geliştirme", "CSS Variables"]
    },
    "Learning Log": {
        title: "Learning Log",
        subtitle: "Yazılım Öğrenme Yolculuğu Notları",
        icon: "📚",
        description: "Gelişim sürecimde karşılaştığım hataları, çözümlerini ve yeni öğrendiğim teknolojileri burada kayıt altında tutuyorum. Özellikle Git versiyon kontrol sistemi kullanımı ve veritabanı (ER diyagramları) tasarımları konusundaki çalışma disiplinimi bu günlükte belgeliyorum.",
        techs: ["Git & GitHub", "Belgelendirme", "ER Diyagramları", "SQL"]
    }
};

// 2. HTML Elemanlarını JavaScript ile Seçiyoruz
const modal = document.getElementById('custom-modal');
const modalBody = document.getElementById('modal-body-content');
const closeBtn = document.querySelector('.modal-close');
const cardButtons = document.querySelectorAll('.card-btn');

// 3. Her "İncele" butonuna tıklama olayı (Event Listener) ekliyoruz
cardButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Tıklanan butonun üstündeki kartın başlığını (H3) alıyoruz
        const cardTitle = button.parentElement.querySelector('h3').innerText;
        
        // Veritabanımızdan bu başlığa ait bilgileri çekiyoruz
        const data = projectData[cardTitle];
        
        if (data) {
            // Modal içeriğini dinamik olarak oluşturuyoruz
            modalBody.innerHTML = `
                <div class="modal-details">
                    <h2><span>${data.icon}</span> ${data.title}</h2>
                    <h4>${data.subtitle}</h4>
                    <p>${data.description}</p>
                    <strong style="display: block; margin-bottom: 10px;">Kullanılan Teknolojiler:</strong>
                    <div class="modal-tech-list">
                        ${data.techs.map(tech => `<span class="modal-tech-item">${tech}</span>`).join('')}
                    </div>
                </div>
            `;
            
            // Modalı görünür yapıyoruz
            modal.classList.add('active');
        }
    });
});

// 4. Kapatma butonuna basıldığında modalı gizle
closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
});

// 5. Pencere dışında boş bir yere tıklandığında da kapat
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});