document.addEventListener("DOMContentLoaded", () => {

    // =========================================================================
    // 📸 KONTROL GALERI FOTO & SLIDER HERO (EDIT PATH GAMBAR ANDA DI SINI)
    // =========================================================================
    // Petunjuk: Simpan foto Anda di dalam folder "images/" dan ganti nama filenya di bawah ini.
    
    const galleryData = {
        fashion: [
            { 
                image: "images/fashion-1.jpg", // <-- EDIT GAMBAR FASHION 1
                title: "Kaos & Streetwear", 
                desc: "Cetak SmartQR pada label/sablon kaos untuk link katalog eksklusif.", 
                icon: "fa-shirt" 
            },
            { 
                image: "images/fashion-2.jpg", // <-- EDIT GAMBAR FASHION 2
                title: "Jaket & Outerwear", 
                desc: "QR Dinamis pada hangtag jaket yang bisa dihubungkan ke promo musiman.", 
                icon: "fa-vest" 
            },
            { 
                image: "images/fashion-3.jpg", // <-- EDIT GAMBAR FASHION 3
                title: "Topi & Aksesoris", 
                desc: "Sematkan QR pada aksesoris fashion untuk direct link media sosial.", 
                icon: "fa-hat-cowboy" 
            },
            { 
                image: "images/fashion-4.jpg", // <-- EDIT GAMBAR FASHION 4
                title: "Tote Bag Custom", 
                desc: "Cetak QR pada tas kain untuk portofolio brand atau merchandise.", 
                icon: "fa-bag-shopping" 
            }
        ],
        souvenir: [
            { 
                image: "images/souvenir-1.jpg", // <-- EDIT GAMBAR SOUVENIR 1
                title: "Gantungan Kunci Akrilik", 
                desc: "Souvenir akrilik timbul dengan QR yang langsung menuju chat WA.", 
                icon: "fa-key" 
            },
            { 
                image: "images/souvenir-2.jpg", // <-- EDIT GAMBAR SOUVENIR 2
                title: "Mug & Tumbler", 
                desc: "Merchandise kantor dengan QR Code dinamis berisi profil perusahaan.", 
                icon: "fa-glass-water" 
            },
            { 
                image: "images/souvenir-3.jpg", // <-- EDIT GAMBAR SOUVENIR 3
                title: "Plakat & Throphy", 
                desc: "Plakat acara dengan QR menuju galeri dokumentasi foto/video.", 
                icon: "fa-award" 
            },
            { 
                image: "images/souvenir-4.jpg", // <-- EDIT GAMBAR SOUVENIR 4
                title: "Stiker & Decal", 
                desc: "Stiker custom anti air dengan QR dinamis yang mudah ditempel.", 
                icon: "fa-note-sticky" 
            }
        ],
        bisnis: [
            { 
                image: "images/bisnis-1.jpg", // <-- EDIT GAMBAR BISNIS 1
                title: "Meja Resto & Cafe", 
                desc: "Standee meja akrilik untuk daftar menu digital tanpa ubah fisik.", 
                icon: "fa-utensils" 
            },
            { 
                image: "images/bisnis-2.jpg", // <-- EDIT GAMBAR BISNIS 2
                title: "Brosur & Banner", 
                desc: "Alat promosi cetak yang selalu terhubung ke halaman promo terbaru.", 
                icon: "fa-scroll" 
            },
            { 
                image: "images/bisnis-3.jpg", // <-- EDIT GAMBAR BISNIS 3
                title: "Kartu Nama Digital", 
                desc: "Kartu nama eksklusif yang menyimpan kontak langsung ke smartphone.", 
                icon: "fa-address-card" 
            },
            { 
                image: "images/bisnis-4.jpg", // <-- EDIT GAMBAR BISNIS 4
                title: "Kemasan Produk", 
                desc: "Packaging makanan/barang dengan QR panduan atau autentikasi produk.", 
                icon: "fa-box" 
            }
        ]
    };

    // Fallback Image jika file di folder images belum ada/rusak
    const fallbackImage = "https://images.unsplash.com/photo-1595079672139-cee4c06caf0a?w=500&auto=format&fit=crop&q=60";

    // =========================================================================
    // 🎠 SLIDER OTOMATIS HERO SECTION (MENGAMBIL SEMUA FOTO DARI GALERI)
    // =========================================================================
    const allGalleryImages = [
        ...galleryData.fashion,
        ...galleryData.souvenir,
        ...galleryData.bisnis
    ];

    let currentSlideIndex = 0;
    const heroSlideImage = document.getElementById("heroSlideImage");
    const heroSlideCaption = document.getElementById("heroSlideCaption");
    const sliderDots = document.getElementById("sliderDots");

    // Generate Dots Indicator
    if (sliderDots && allGalleryImages.length > 0) {
        sliderDots.innerHTML = allGalleryImages.map((_, idx) => `
            <span class="dot-item w-2 h-2 rounded-full transition-all duration-300 ${idx === 0 ? 'bg-indigo-500 w-5' : 'bg-slate-700'}"></span>
        `).join("");
    }

    function updateHeroSlider() {
        if (!heroSlideImage) return;

        const currentData = allGalleryImages[currentSlideIndex];
        
        // Efek Fade Out & Fade In
        heroSlideImage.style.opacity = '0.3';
        
        setTimeout(() => {
            heroSlideImage.src = currentData.image;
            heroSlideImage.onerror = () => { heroSlideImage.src = fallbackImage; };
            if (heroSlideCaption) heroSlideCaption.textContent = currentData.title;
            heroSlideImage.style.opacity = '1';

            // Update Active Dot
            const dots = sliderDots ? sliderDots.querySelectorAll(".dot-item") : [];
            dots.forEach((dot, idx) => {
                if (idx === currentSlideIndex) {
                    dot.className = "dot-item h-2 rounded-full transition-all duration-300 bg-indigo-500 w-5";
                } else {
                    dot.className = "dot-item h-2 rounded-full transition-all duration-300 bg-slate-700 w-2";
                }
            });
        }, 300);

        currentSlideIndex = (currentSlideIndex + 1) % allGalleryImages.length;
    }

    // Jalankan Slider Setiap 3.5 Detik
    if (heroSlideImage) {
        updateHeroSlider();
        setInterval(updateHeroSlider, 3500);
    }

    // =========================================================================
    // 🖼️ RENDER TAB GALERI SEGMENTASI PENGGUNAAN
    // =========================================================================
    window.switchTab = function(category) {
        document.querySelectorAll(".tab-btn").forEach(btn => {
            btn.className = "tab-btn px-6 py-2.5 rounded-full text-sm font-semibold border transition-all duration-300 bg-slate-900 border-slate-800 text-slate-400 hover:text-white";
        });

        const activeBtn = document.getElementById(`tab-${category}`);
        if (activeBtn) {
            activeBtn.className = "tab-btn px-6 py-2.5 rounded-full text-sm font-semibold border transition-all duration-300 bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/30";
        }

        const container = document.getElementById("galleryContainer");
        if (container && galleryData[category]) {
            container.innerHTML = galleryData[category].map(item => `
                <div class="glass-card rounded-2xl border border-slate-800/80 overflow-hidden hover:border-indigo-500/40 transition flex flex-col group">
                    <!-- Area Foto Galeri -->
                    <div class="relative w-full h-48 bg-slate-950 overflow-hidden">
                        <img src="${item.image}" 
                             onerror="this.src='${fallbackImage}'" 
                             alt="${item.title}" 
                             class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
                        <div class="absolute top-3 left-3 w-9 h-9 rounded-xl bg-slate-950/80 backdrop-blur-md border border-slate-800 text-indigo-400 flex items-center justify-center text-sm">
                            <i class="fa-solid ${item.icon}"></i>
                        </div>
                    </div>
                    <!-- Deskripsi Teks -->
                    <div class="p-5 flex flex-col flex-grow">
                        <h3 class="text-base font-bold text-white mb-2">${item.title}</h3>
                        <p class="text-slate-400 text-xs leading-relaxed flex-grow">${item.desc}</p>
                    </div>
                </div>
            `).join("");
        }
    };

    // Load Default Tab
    switchTab('fashion');

    // =========================================================================
    // 📱 MOBILE MENU TOGGLE
    // =========================================================================
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const mobileLinks = document.querySelectorAll(".mobile-link");

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });

        mobileLinks.forEach(link => {
            link.addEventListener("click", () => {
                mobileMenu.classList.add("hidden");
            });
        });
    }

    // =========================================================================
    // ⏱️ DEMO TIMER COUNTDOWN
    // =========================================================================
    const timerElem = document.getElementById("demoTimer");
    if (timerElem) {
        let duration = 300; // 5 menit
        setInterval(() => {
            let minutes = Math.floor(duration / 60);
            let seconds = duration % 60;
            minutes = minutes < 10 ? "0" + minutes : minutes;
            seconds = seconds < 10 ? "0" + seconds : seconds;
            timerElem.textContent = `${minutes}:${seconds}`;
            if (--duration < 0) {
                duration = 300;
            }
        }, 1000);
    }

    // =========================================================================
    // 📊 ANALYTICS CHARTS (Chart.js)
    // =========================================================================
    const trendCtx = document.getElementById('scanTrendChart');
    if (trendCtx) {
        new Chart(trendCtx.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Ming'],
                datasets: [{
                    label: 'Jumlah Scan',
                    data: [120, 190, 300, 250, 420, 550, 480],
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } },
                    y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } }
                }
            }
        });
    }

    const deviceCtx = document.getElementById('deviceChart');
    if (deviceCtx) {
        new Chart(deviceCtx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Android', 'iOS', 'Desktop/Lainnya'],
                datasets: [{
                    data: [55, 35, 10],
                    backgroundColor: ['#6366f1', '#a855f7', '#14b8a6'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } }
            }
        });
    }

    // Stat Counter Dummy
    const totalScanElem = document.getElementById("statTotalScan");
    const iosElem = document.getElementById("statIos");
    const androidElem = document.getElementById("statAndroid");
    const desktopElem = document.getElementById("statDesktop");

    if (totalScanElem) totalScanElem.textContent = "2,310";
    if (iosElem) iosElem.textContent = "808";
    if (androidElem) androidElem.textContent = "1,270";
    if (desktopElem) desktopElem.textContent = "232";

    // =========================================================================
    // 💬 WHATSAPP FORM LEAD HANDLING
    // =========================================================================
    const leadForm = document.getElementById("leadForm");
    if (leadForm) {
        leadForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const formData = new FormData(leadForm);
            const nama = formData.get("nama");
            const whatsapp = formData.get("whatsapp");
            const bisnis = formData.get("bisnis");
            const kebutuhan = formData.get("kebutuhan");
            const pesan = formData.get("pesan") || "-";

            const text = `Halo Admin SmartQR, saya ingin konsultasi/pemesanan:%0A%0A` +
                         `*Nama:* ${nama}%0A` +
                         `*No. WA:* ${whatsapp}%0A` +
                         `*Jenis Pelanggan:* ${bisnis}%0A` +
                         `*Kebutuhan:* ${kebutuhan}%0A` +
                         `*Catatan:* ${pesan}`;

            const targetWaNumber = "6281234567890"; 
            window.open(`https://wa.me/${targetWaNumber}?text=${text}`, '_blank');
        });
    }
});