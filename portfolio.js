/* ==========================================================================
   PORTFOLIO DATA LIST
   ========================================================================== */
const projects = [
    {
        id: 'sagara',
        title: 'SAGARA',
        categories: ['uiux'],
        type: 'Web UI/UX Design',
        status: 'Aplikasi Kelola Data Gudang',
        images: ['assets/images/SAGARA.webp'],
        description: 'Perancangan desain antarmuka berbasis web untuk sistem pengelolaan stok barang, pemantauan transaksi gudang secara real-time, dan visualisasi data inventaris.',
        links: {}
    },
    {
        id: 'nirmata',
        title: 'NIRMATA STUDIO',
        categories: ['uiux', 'webdev'],
        type: 'Web Design & Development',
        status: 'Client Freelance Project',
        images: [], // CSS Mockup Fallback
        description: 'Desain visual elegan bersanding dengan pengembangan website yang interaktif, responsif, dan teroptimasi untuk memamerkan karya visual Nirmata Studio.',
        links: {
            live: 'https://nirmata.vercel.app/'
        }
    },
    {
        id: 'rebahan',
        title: 'REBAHAN',
        categories: ['uiux', 'webdev'],
        type: 'Web Design & Development',
        status: 'Client Freelance Project',
        images: ['assets/images/REBAHAN.webp'],
        description: 'Pengembangan situs web profil perusahaan yang terintegrasi dengan katalog produk digital yang dinamis dan berfokus pada kemudahan navigasi pengguna.',
        links: {
            live: 'https://rebahan.co.id/'
        }
    },
    {
        id: 'potion',
        title: 'POTION MENU ASSETS',
        categories: ['uiux'],
        type: 'Game UI/UX Design',
        status: 'Aset Menu Game Fantasi',
        images: ['assets/images/Potion 1.webp', 'assets/images/Potion 2.webp'],
        description: 'Perancangan elemen antarmuka game (UI Assets) bertema ramuan ajaib fantasi, mencakup tata letak menu utama, tombol interaktif, dan status panel.',
        links: {
            figma: 'https://www.figma.com/proto/NvC6zBOnCyZwdcRlyfUOBq/Potion?node-id=1-2&p=f&t=FmkBhH7ls9FZ8Kuy-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
            game: 'https://nameless253.itch.io/postion-panic'
        }
    },
    {
        id: 'pstore',
        title: 'P STORE',
        categories: ['uiux'],
        type: 'Web UI/UX Design',
        status: 'E-Commerce Platform',
        images: [], // CSS Mockup Fallback
        description: 'Konsep desain web e-commerce ritel gadget modern, menekankan alur checkout yang ringkas, filtrasi produk instan, dan visual minimalis.',
        links: {
            figma: 'https://www.figma.com/proto/q5UkWay3DtSJlCGO38k9xg/P-store?node-id=39-1106&p=f&t=i9n0BFawkTtxiz6A-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1'
        }
    },
    {
        id: 'miva',
        title: 'MIVA PHARMACY APP',
        categories: ['uiux'],
        type: 'Mobile UI/UX Design',
        status: 'Aplikasi Apotek Digital',
        images: ['assets/images/MIVA 1.webp', 'assets/images/MIVA 2.webp', 'assets/images/MIVA 3.webp'],
        description: 'Desain prototipe aplikasi mobile farmasi online untuk pemesanan obat resep, konsultasi apoteker, dan pelacakan pengiriman obat secara berkala.',
        links: {}
    },
    {
        id: 'ar4n',
        title: 'AR4N GROUP',
        categories: ['uiux'],
        type: 'Web UI/UX Design',
        status: 'Corporate Client Project',
        images: ['assets/images/AR4N.webp'],
        description: 'Desain antarmuka website company profile yang berkelas untuk AR4N Group, berfokus pada visual korporasi yang profesional dan alur navigasi yang bersih.',
        links: {
            figma: 'https://www.figma.com/proto/hC7iYyIjOaO8jIJnFAYVMV/AR4AN-Company-Profile?node-id=1-132&p=f&t=OnesjcTH1cSIIzg0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A132'
        }
    },
    {
        id: 'frieren',
        title: 'FRIEREN CHARACTER MENU',
        categories: ['uiux'],
        type: 'Game UI/UX Design',
        status: 'RPG Fan Project',
        images: ['assets/images/FRIEREN.webp'],
        description: 'Eksplorasi desain antarmuka menu karakter game RPG bertema anime Frieren: Beyond Journey\'s End, memadukan estetika klasik magis dan navigasi bersih.',
        links: {}
    },
    {
        id: 'bwa',
        title: 'BuildWithAngga Class Info',
        categories: ['uiux'],
        type: 'Graphic Design',
        status: 'Instagram Social Media Post',
        images: ['assets/images/BWA.webp'],
        description: 'Desain grid postingan sosial media Instagram kreatif untuk informasi kelas online BuildWithAngga, mengedepankan keterbacaan info promosi.',
        links: {}
    },
    {
        id: 'kelolahatese',
        title: 'KelolaHatese - LPK HATESE',
        categories: ['webdev'],
        type: 'Web Application Development',
        status: 'Internal Enterprise Project',
        images: [],
        description: 'Aplikasi internal perusahaan untuk pengelolaan database siswa, rekam jejak pelatihan, absensi digital, dan rekap penilaian instruktur secara terpusat.',
        isConfidential: true,
        caseStudy: {
            client: 'LPK HATESE (Sistem Kelola Data)',
            objective: 'Merancang dan mengembangkan aplikasi database internal guna mendigitalisasi pengelolaan administrasi pelatihan siswa.',
            problem: 'Proses pendataan manual menggunakan lembar kerja terpisah menyebabkan data tidak sinkron, sulit dilacak kesejarahannya, serta memakan waktu lama saat penyusunan laporan bulanan.',
            solution: 'Sistem dashboard admin terpadu dengan hak akses bertingkat (Role-Based Access). Dilengkapi dashboard analitik siswa aktif, filter pencarian tingkat lanjut, serta generator laporan PDF instan.',
            features: [
                'Manajemen Data Siswa & Instruktur Real-Time',
                'Sistem Absensi & Kelas Terintegrasi',
                'Otomatisasi Laporan Hasil Studi (PDF)',
                'Role-Based Authentication (Admin, Staff, Instruktur)'
            ],
            techStack: ['PHP', 'Tailwind CSS', 'Modern JavaScript', 'Database SQL', 'Secure Dashboard Architecture']
        }
    },
    {
        id: 'myhatese',
        title: 'MyHatese - LPK HATESE',
        categories: ['webdev'],
        type: 'LMS Platform Development',
        status: 'Internal Enterprise Project',
        images: [],
        description: 'Platform Learning Management System (LMS) mandiri untuk siswa LPK HATESE, menyediakan materi video tutorial, ujian kuis, dan tracking kelulusan.',
        isConfidential: true,
        caseStudy: {
            client: 'LPK HATESE (Portal Pembelajaran)',
            objective: 'Membangun platform sistem manajemen pembelajaran (LMS) responsif untuk mempermudah siswa belajar secara daring di luar jam tatap muka.',
            problem: 'Materi belajar yang tidak terpusat membuat siswa kesulitan mengulang pelajaran di rumah, dan staf pengajar kesulitan melacak sejauh mana pemahaman materi siswa.',
            solution: 'MyHatese menyediakan antarmuka portal siswa dengan navigasi modul video yang terstruktur, modul pengerjaan kuis pilihan ganda interaktif, serta rekap skor ujian otomatis.',
            features: [
                'Video Streaming Player Modul Belajar',
                'Interactive Quiz & Assessment Engine',
                'Dashboard Progres Belajar Siswa',
                'Responsive Interface untuk Mobile & Desktop'
            ],
            techStack: ['PHP', 'Tailwind CSS', 'JavaScript Video Logic', 'State Management Kuis', 'Database SQL Schema']
        }
    }
];

/* ==========================================================================
   INITIALIZATION & SETUP
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    initPortfolioGrid();
    initContactForm();
    initMobileMenu();
});

/* ==========================================================================
   1. PORTFOLIO GRID GENERATOR, FILTERING & LAZY LOADING
   ========================================================================== */
function initPortfolioGrid() {
    const grid = document.getElementById('projects-grid');
    const filters = document.querySelectorAll('.filter-btn');

    if (!grid) return;

    // Render cards initially
    renderCards('all');

    // Filter click handlers
    filters.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filters.forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            
            const filterValue = e.currentTarget.getAttribute('data-filter');
            renderCards(filterValue);
        });
    });

    function renderCards(filter) {
        grid.innerHTML = '';
        
        const filteredProjects = projects.filter(p => {
            if (filter === 'all') return true;
            return p.categories.includes(filter);
        });

        filteredProjects.forEach(proj => {
            const card = document.createElement('div');
            card.className = `project-card`;
            card.setAttribute('data-id', proj.id);
            
            // Detect Visual Type (Native lazy loading is used on all img tags)
            let visualHTML = '';
            if (proj.images && proj.images.length > 0) {
                visualHTML = `
                    <div class="project-image-wrapper">
                        <img src="${proj.images[0]}" alt="${proj.title}" loading="lazy" decoding="async">
                    </div>
                `;
            } else {
                let placeholderIcon = 'fa-window-maximize';
                if (proj.id === 'nirmata') placeholderIcon = 'fa-compass-drafting';
                if (proj.id === 'pstore') placeholderIcon = 'fa-basket-shopping';
                if (proj.id === 'kelolahatese') placeholderIcon = 'fa-database';
                if (proj.id === 'myhatese') placeholderIcon = 'fa-graduation-cap';
                
                visualHTML = `
                    <div class="project-placeholder-visual">
                        <i class="fa-solid ${placeholderIcon}"></i>
                        <span>${proj.type}</span>
                    </div>
                `;
            }

            // Tags labels
            const tagsHTML = proj.categories.map(cat => {
                const text = cat === 'uiux' ? 'UI/UX Design' : 'Development';
                return `<span class="project-tag">${text}</span>`;
            }).join('');

            // Action labels
            let footerActionHTML = '';
            if (proj.isConfidential) {
                footerActionHTML = `<span class="project-btn">Studi Kasus <i class="fa-solid fa-arrow-right"></i></span>`;
            } else if (proj.images && proj.images.length > 1) {
                footerActionHTML = `<span class="project-btn">Lihat Galeri <i class="fa-solid fa-arrow-right"></i></span>`;
            } else {
                footerActionHTML = `<span class="project-btn">Detail Proyek <i class="fa-solid fa-arrow-right"></i></span>`;
            }

            card.innerHTML = `
                ${visualHTML}
                <div class="project-overlay">
                    <div class="project-tags">
                        ${tagsHTML}
                    </div>
                    <h3 class="project-title">${proj.title}</h3>
                    <p class="project-desc">${proj.description}</p>
                    <div class="project-footer">
                        <span class="project-status">${proj.status}</span>
                        ${footerActionHTML}
                    </div>
                </div>
            `;

            card.addEventListener('click', () => openProjectModal(proj));
            grid.appendChild(card);
        });

        // Apply Intersection Observer scroll reveal to card elements
        initScrollReveal();
    }
}

/* ==========================================================================
   2. SCROLL REVEAL (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollReveal() {
    const cards = document.querySelectorAll('.project-card');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        observer.observe(card);
    });
}

/* ==========================================================================
   3. OVERLAY MODAL CAROUSEL & CONTENT HANDLERS
   ========================================================================== */
let activeSlideIndex = 0;
let modalSlides = [];

function openProjectModal(proj) {
    const modal = document.getElementById('portfolio-modal');
    const content = document.getElementById('modal-body-content');
    
    if (!modal || !content) return;

    activeSlideIndex = 0;
    
    // Check project layout type
    if (proj.isConfidential) {
        // Confidential Enterprise Web App Case Study Template
        const tagsHTML = proj.categories.map(c => `<span class="project-tag">${c === 'uiux' ? 'UI/UX' : 'Development'}</span>`).join('');
        const featuresHTML = proj.caseStudy.features.map(f => `<li><i class="fa-solid fa-check" style="color:var(--accent-terracotta); margin-right:8px;"></i>${f}</li>`).join('');
        const techHTML = proj.caseStudy.techStack.map(t => `<span class="skill-tag">${t}</span>`).join('');

        // Clean CSS Mockup of enterprise application matching Earth-tone minimalist look
        let dynamicMockupHTML = '';
        if (proj.id === 'kelolahatese') {
            dynamicMockupHTML = `
                <div class="enterprise-mockup">
                    <div style="display:flex; justify-content:space-between; border-bottom:1px solid var(--border-color); padding-bottom:8px; margin-bottom:12px; font-size:0.75rem; font-weight:600;">
                        <span style="color:var(--accent-terracotta);"><i class="fa-solid fa-server"></i> KelolaHatese Database Panel</span>
                        <span style="color:var(--accent-sage);"><i class="fa-solid fa-circle-check"></i> Sistem Sinkron</span>
                    </div>
                    <div style="display:grid; grid-template-columns: 1fr 2fr; gap:16px; font-size:0.7rem;">
                        <div style="border-right:1px solid var(--border-color); padding-right:10px; display:flex; flex-direction:column; gap:6px;">
                            <span style="font-weight:600; color:var(--text-primary);">Menu Utama</span>
                            <span>Dashboard</span>
                            <span>Data Siswa (148)</span>
                            <span>Absensi Bulanan</span>
                            <span>Laporan Hasil</span>
                        </div>
                        <div>
                            <span style="font-weight:600; color:var(--text-primary); display:block; margin-bottom:6px;">Statistik Singkat</span>
                            <div style="display:flex; gap:8px; margin-bottom:10px;">
                                <div style="background:var(--bg-primary); border:1px solid var(--border-color); padding:6px; border-radius:4px; flex:1;">Total: 148 Siswa</div>
                                <div style="background:var(--bg-primary); border:1px solid var(--border-color); padding:6px; border-radius:4px; flex:1;">Aktif: 8 Kelas</div>
                            </div>
                            <div style="background:rgba(88, 108, 93, 0.08); border:1px solid var(--accent-sage); padding:8px; border-radius:4px; font-size:0.65rem;">
                                <i class="fa-solid fa-check-circle" style="color:var(--accent-sage)"></i> Semua data absensi instruktur telah terverifikasi.
                            </div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            dynamicMockupHTML = `
                <div class="enterprise-mockup">
                    <div style="display:flex; justify-content:space-between; border-bottom:1px solid var(--border-color); padding-bottom:8px; margin-bottom:12px; font-size:0.75rem; font-weight:600;">
                        <span style="color:var(--accent-terracotta);"><i class="fa-solid fa-graduation-cap"></i> Portal LMS MyHatese</span>
                        <span style="color:var(--accent-sage);"><i class="fa-solid fa-wifi"></i> Media Online</span>
                    </div>
                    <div style="display:grid; grid-template-columns: 1.8fr 1.2fr; gap:16px; font-size:0.7rem;">
                        <div>
                            <div style="background:var(--bg-primary); height:90px; border-radius:4px; display:flex; justify-content:center; align-items:center; border:1px solid var(--border-color);">
                                <i class="fa-solid fa-circle-play" style="font-size:1.8rem; color:var(--accent-terracotta);"></i>
                            </div>
                            <div style="margin-top:6px; font-weight:500;">Modul 3: Pengenalan Skema Relasional</div>
                        </div>
                        <div>
                            <span style="font-weight:600; color:var(--text-primary); display:block; margin-bottom:6px;">Evaluasi Mandiri</span>
                            <div style="display:flex; flex-direction:column; gap:4px; font-size:0.65rem;">
                                <span style="color:var(--accent-sage)">✔ Kuis 1 (Lulus - 90)</span>
                                <span style="color:var(--accent-sage)">✔ Kuis 2 (Lulus - 100)</span>
                                <span style="color:var(--text-secondary)">⏱ Kuis 3 (Belum Mulai)</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        content.innerHTML = `
            <div class="modal-header-info">
                <div class="modal-tags">${tagsHTML}</div>
                <h2 class="modal-title">${proj.title}</h2>
                <div class="modal-meta">
                    <span><i class="fa-solid fa-building"></i> ${proj.caseStudy.client}</span>
                    <span><i class="fa-solid fa-lock"></i> Sistem Internal Terproteksi</span>
                </div>
            </div>
            
            ${dynamicMockupHTML}
            
            <h3 class="modal-desc-title">Tujuan Proyek</h3>
            <p class="modal-desc-content">${proj.caseStudy.objective}</p>
            
            <h3 class="modal-desc-title">Kendala Pengelolaan</h3>
            <p class="modal-desc-content">${proj.caseStudy.problem}</p>
            
            <h3 class="modal-desc-title">Solusi & Sistem</h3>
            <p class="modal-desc-content">${proj.caseStudy.solution}</p>
            
            <h3 class="modal-desc-title">Fitur Administrasi Utama</h3>
            <ul class="modal-features-list">${featuresHTML}</ul>
            
            <h3 class="modal-desc-title">Teknologi & Pendekatan</h3>
            <div class="skills-list" style="margin-top:10px;">${techHTML}</div>
            
            <div style="margin-top:32px; border-top:1px solid var(--border-color); padding-top:20px; font-size:0.85rem; color:var(--text-secondary); display:flex; align-items:center; gap:8px;">
                <i class="fa-solid fa-shield-halved" style="color:var(--accent-sage)"></i> Kode sumber dan dokumentasi rahasia untuk mematuhi kesepakatan internal LPK HATESE.
            </div>
        `;
    } else {
        // Standard Project Details
        const tagsHTML = proj.categories.map(c => `<span class="project-tag">${c === 'uiux' ? 'UI/UX' : 'Development'}</span>`).join('');
        
        let visualContainerHTML = '';
        if (proj.images && proj.images.length > 0) {
            if (proj.images.length > 1) {
                // Image slider carousel (includes loading="lazy" for sub slides)
                const slides = proj.images.map((img, idx) => `
                    <div class="modal-slide ${idx === 0 ? 'active' : ''}">
                        <img src="${img}" alt="${proj.title} slide ${idx + 1}" loading="lazy" decoding="async">
                    </div>
                `).join('');
                
                const dots = proj.images.map((_, idx) => `
                    <span class="gallery-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}"></span>
                `).join('');

                visualContainerHTML = `
                    <div class="modal-gallery-container">
                        <button class="gallery-nav gallery-nav-prev" id="gallery-prev"><i class="fa-solid fa-chevron-left"></i></button>
                        ${slides}
                        <button class="gallery-nav gallery-nav-next" id="gallery-next"><i class="fa-solid fa-chevron-right"></i></button>
                    </div>
                    <div class="gallery-dots">${dots}</div>
                `;
            } else {
                // Single Image (with loading="lazy")
                visualContainerHTML = `
                    <div class="modal-gallery-container">
                        <div class="modal-slide active">
                            <img src="${proj.images[0]}" alt="${proj.title}" loading="lazy" decoding="async">
                        </div>
                    </div>
                `;
            }
        } else {
            // CSS Mockup Fallbacks for image-less items (Nirmata / P Store)
            let mockupStyling = '';
            if (proj.id === 'nirmata') {
                mockupStyling = `
                    <div style="width:100%; height:100%; display:flex; flex-direction:column; background:var(--bg-secondary); align-items:center; justify-content:center; padding:20px; border-radius:8px; border:1px solid var(--border-color); text-align:center;">
                        <i class="fa-solid fa-compass-drafting" style="font-size:2.5rem; color:var(--accent-terracotta); margin-bottom:10px;"></i>
                        <span style="font-family:var(--font-heading); font-size:1.15rem; font-weight:600; color:var(--text-primary)">NIRMATA STUDIO</span>
                        <span style="font-size:0.8rem; color:var(--text-secondary); margin-top:4px;">Company Profile & Portofolio Freelance</span>
                    </div>
                `;
            } else {
                mockupStyling = `
                    <div style="width:100%; height:100%; display:flex; flex-direction:column; background:var(--bg-secondary); align-items:center; justify-content:center; padding:20px; border-radius:8px; border:1px solid var(--border-color); text-align:center;">
                        <i class="fa-solid fa-basket-shopping" style="font-size:2.5rem; color:var(--accent-terracotta); margin-bottom:10px;"></i>
                        <span style="font-family:var(--font-heading); font-size:1.15rem; font-weight:600; color:var(--text-primary)">P STORE E-COMMERCE</span>
                        <span style="font-size:0.8rem; color:var(--text-secondary); margin-top:4px;">Desain Antarmuka Ritel Gadget & checkout flow</span>
                    </div>
                `;
            }
            visualContainerHTML = `
                <div class="modal-gallery-container">
                    ${mockupStyling}
                </div>
            `;
        }

        // Link buttons
        let actionsHTML = '';
        if (proj.links.live) {
            actionsHTML += `<a href="${proj.links.live}" target="_blank" class="btn-primary"><i class="fa-solid fa-arrow-up-right-from-square"></i> Kunjungi Website</a>`;
        }
        if (proj.links.figma) {
            actionsHTML += `<a href="${proj.links.figma}" target="_blank" class="btn-secondary"><i class="fa-brands fa-figma"></i> Prototipe Figma</a>`;
        }
        if (proj.links.game) {
            actionsHTML += `<a href="${proj.links.game}" target="_blank" class="btn-primary"><i class="fa-solid fa-gamepad"></i> Coba Game</a>`;
        }

        content.innerHTML = `
            <div class="modal-header-info">
                <div class="modal-tags">${tagsHTML}</div>
                <h2 class="modal-title">${proj.title}</h2>
                <div class="modal-meta">
                    <span><i class="fa-solid fa-tag"></i> ${proj.status}</span>
                </div>
            </div>
            
            ${visualContainerHTML}
            
            <h3 class="modal-desc-title">Deskripsi Proyek</h3>
            <p class="modal-desc-content">${proj.description}</p>
            
            <div class="modal-actions">
                ${actionsHTML}
            </div>
        `;

        // Register slide control listeners if multi-image
        if (proj.images && proj.images.length > 1) {
            modalSlides = document.querySelectorAll('.modal-slide');
            const dots = document.querySelectorAll('.gallery-dot');
            const prevBtn = document.getElementById('gallery-prev');
            const nextBtn = document.getElementById('gallery-next');

            if (prevBtn && nextBtn) {
                prevBtn.addEventListener('click', () => shiftSlide(-1));
                nextBtn.addEventListener('click', () => shiftSlide(1));
            }

            dots.forEach(dot => {
                dot.addEventListener('click', (e) => {
                    const idx = parseInt(e.currentTarget.getAttribute('data-index'));
                    showSlide(idx);
                });
            });
        }
    }

    // Toggle active state
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Closing event triggers
    const closeBtn = document.getElementById('modal-close-btn');
    const overlay = document.getElementById('portfolio-modal');
    
    closeBtn.onclick = closeModal;
    overlay.onclick = (e) => {
        if (e.target === overlay) closeModal();
    };

    document.onkeydown = (e) => {
        if (e.key === 'Escape') closeModal();
    };
}

function shiftSlide(dir) {
    let nextIdx = activeSlideIndex + dir;
    if (nextIdx >= modalSlides.length) nextIdx = 0;
    if (nextIdx < 0) nextIdx = modalSlides.length - 1;
    showSlide(nextIdx);
}

function showSlide(index) {
    if (index === activeSlideIndex) return;
    
    modalSlides[activeSlideIndex].classList.remove('active');
    modalSlides[index].classList.add('active');
    
    const dots = document.querySelectorAll('.gallery-dot');
    if (dots.length > 0) {
        dots[activeSlideIndex].classList.remove('active');
        dots[index].classList.add('active');
    }
    
    activeSlideIndex = index;
}

function closeModal() {
    const modal = document.getElementById('portfolio-modal');
    if (!modal) return;
    
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    modal.scrollTop = 0; // Reset scroll position to top
    
    document.onkeydown = null;
}

/* ==========================================================================
   4. CONTACT FORM & SIMULATION
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = document.getElementById('btn-submit');
        const text = submitBtn.innerHTML;
        
        submitBtn.innerHTML = `Mengirim... <i class="fa-solid fa-spinner fa-spin"></i>`;
        submitBtn.disabled = true;

        setTimeout(() => {
            alert('Terima kasih! Pesan Anda telah terkirim (Simulasi).');
            form.reset();
            submitBtn.innerHTML = text;
            submitBtn.disabled = false;
        }, 1200);
    });
}

/* ==========================================================================
   5. MOBILE RESPONSIVE HAMBURGER MENU
   ========================================================================== */
function initMobileMenu() {
    const trigger = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('nav-menu');
    const links = document.querySelectorAll('.nav-link');

    if (!trigger || !menu) return;

    trigger.addEventListener('click', () => {
        menu.classList.toggle('active');
        trigger.querySelector('i').classList.toggle('fa-bars');
        trigger.querySelector('i').classList.toggle('fa-xmark');
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active');
            trigger.querySelector('i').className = 'fa-solid fa-bars';
        });
    });
}
