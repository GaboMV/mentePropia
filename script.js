// ==========================================================================
// ARQELA - CORE APPLICATION SCRIPT
// ==========================================================================

// ==========================================================================
// CONFIGURACIÓN DE CATEGORÍAS DE PROYECTOS
// NOTA: Modifica aquí "FUTURISTICOS_LABEL" cuando este nombre cambie más adelante;
// tanto el menú desplegable del header como los filtros de Proyectos lo leen de aquí.
// ==========================================================================
const PROJECT_CATEGORIES_CONFIG = {
    FUTURISTICOS_LABEL: 'Futurísticos',
    FUTURISTICOS_SLUG: 'futuristicos',
    ITEMS: [
        { label: 'Viviendas', slug: 'viviendas' },
        { label: 'Edificios', slug: 'edificios' },
        { label: 'Futurísticos', slug: 'futuristicos', isConfigurableRename: true },
        {
            label: 'Diseño Industrial',
            slug: 'diseno-industrial',
            children: [
                { label: 'Mobiliario', slug: 'mobiliario' },
                { label: 'Tecnología', slug: 'tecnologia' }
            ]
        }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    // Sync configurable category label ("Futurísticos") across dropdowns & chips
    document.querySelectorAll('[data-config-futuristicos]').forEach(el => {
        el.textContent = PROJECT_CATEGORIES_CONFIG.FUTURISTICOS_LABEL;
    });

    // Sub-dropdown toggle support for "Diseño Industrial" on click/touch
    document.querySelectorAll('.nav-subdropdown-container').forEach(container => {
        const trigger = container.querySelector('.nav-subdropdown-trigger');
        if (trigger) {
            trigger.addEventListener('click', (e) => {
                if (e.target.closest('.nav-subdropdown')) return;
                // Allow click to toggle sub-menu on touch devices if not already open
                if (window.matchMedia('(hover: none)').matches && !container.classList.contains('is-open')) {
                    e.preventDefault();
                    container.classList.add('is-open');
                }
            });
        }
    });
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-subdropdown-container')) {
            document.querySelectorAll('.nav-subdropdown-container.is-open').forEach(c => c.classList.remove('is-open'));
        }
    });

    // --- Navbar Behavior & Fade on Scroll ---
    let lastScrollY = window.scrollY;
    const navbar = document.getElementById('main-nav');
    
    if(navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > lastScrollY && window.scrollY > 100) {
                navbar.classList.add('hidden');
            } else {
                navbar.classList.remove('hidden');
            }
            lastScrollY = window.scrollY;
        });

        // Home navbar touch / click toggle support (desktop only; mobile uses hamburger menu directly)
        if (navbar.classList.contains('navbar-home')) {
            navbar.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) return;
                if (!e.target.closest('.nav-links a') && !e.target.closest('.nav-search-input') && !e.target.closest('#menuToggle')) {
                    navbar.classList.toggle('header-revealed');
                }
            });
            document.addEventListener('click', (e) => {
                if (!navbar.contains(e.target)) {
                    navbar.classList.remove('header-revealed');
                }
            });
        }
    }

    // --- Unified Projects Filtering Logic (Desktop & Mobile Chips) ---
    const filterChips = document.querySelectorAll('.filter-chip');
    const filterBtns = document.querySelectorAll('.nav-dropdown .filter-btn');
    const galleryItems = document.querySelectorAll('.main-projects-grid .gallery-item, .gallery-grid .gallery-item');

    const filterAliases = {
        casas: 'viviendas',
        futuristico: PROJECT_CATEGORIES_CONFIG.FUTURISTICOS_SLUG
    };

    function applyFilter(rawFilter) {
        if (!galleryItems.length) return;
        const filterValue = filterAliases[rawFilter] || rawFilter || 'all';

        filterChips.forEach(chip => {
            if (chip.getAttribute('data-filter') === filterValue) {
                chip.classList.add('active');
            } else {
                chip.classList.remove('active');
            }
        });

        galleryItems.forEach(item => {
            const matches =
                filterValue === 'all' ||
                item.classList.contains(filterValue) ||
                (filterValue === 'diseno-industrial' && (item.classList.contains('mobiliario') || item.classList.contains('tecnologia')));
            item.style.display = matches ? 'block' : 'none';
        });
    }

    if (window.location.hash && galleryItems.length > 0) {
        const hashFilter = window.location.hash.replace('#', '');
        applyFilter(hashFilter);
    }

    filterChips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            e.preventDefault();
            const filterValue = chip.getAttribute('data-filter');
            applyFilter(filterValue);
            history.replaceState(null, null, '#' + filterValue);
        });
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const filterValue = btn.getAttribute('data-filter');
            if (window.location.pathname.includes('proyectos.html')) {
                e.preventDefault();
                applyFilter(filterValue);
                history.replaceState(null, null, '#' + filterValue);
            }
        });
    });
});

// ==========================================================================
// 1. HEADER GLOBAL PROJECT SEARCH BAR (SHOWS ALL PROJECTS & INSTANT SEARCH)
// ==========================================================================
function initHeaderSearch() {
    const searchInputs = document.querySelectorAll('.nav-search-input, .mobile-search-input');
    const resultsContainers = document.querySelectorAll('.nav-search-results');
    
    // Complete catalog of all projects in the portal
    const projectsCatalog = [
        {
            title: 'PARQUE URBANO NUBE',
            shortTitle: 'PARQUE URBANO',
            meta: '2025 | SC',
            category: 'futuristicos',
            categoryLabel: PROJECT_CATEGORIES_CONFIG.FUTURISTICOS_LABEL,
            img: 'assets/PROJECT2.png',
            desc: 'Propuesta paisajística contemporánea y pabellones de sombra bioclimáticos en Santa Cruz.'
        },
        {
            title: 'TORRE CAMILA',
            shortTitle: 'TORRE CAMILA',
            meta: '2024 | LP',
            category: 'edificios',
            categoryLabel: 'Edificios',
            img: 'assets/PROJECT2.png',
            desc: 'Torre corporativa y residencial vanguardista en San Pedro, La Paz.'
        },
        {
            title: 'Zdenka',
            shortTitle: 'Zdenka',
            meta: '2025 | LP',
            category: 'edificios',
            categoryLabel: 'Edificios',
            img: 'assets/PROJECT1.png',
            desc: 'Edificio residencial contemporáneo con interiores de alto confort e iluminación natural en La Paz.'
        },
        {
            title: 'EDIFICIO QUARTIER',
            shortTitle: 'EDIFICIO QUARTIER',
            meta: '2023 | SC',
            category: 'futuristicos',
            categoryLabel: PROJECT_CATEGORIES_CONFIG.FUTURISTICOS_LABEL,
            img: 'assets/PROJECT1.png',
            desc: 'Complejo residencial y comercial con diseño arquitectónico contemporáneo en Santa Cruz.'
        },
        {
            title: 'CENTRO CULTURAL ILLIMANI',
            shortTitle: 'CENTRO CULTURAL',
            meta: '2024 | LP',
            category: 'futuristicos',
            categoryLabel: PROJECT_CATEGORIES_CONFIG.FUTURISTICOS_LABEL,
            img: 'assets/PROJECT2.png',
            desc: 'Espacio multifuncional para difusión artística y auditorio acústico en La Paz.'
        },
        {
            title: 'CASA JACARANDÁ',
            shortTitle: 'CASA JACARANDÁ',
            meta: '2023 | CBBA',
            category: 'viviendas',
            categoryLabel: 'Viviendas',
            img: 'assets/PROJECT1.png',
            desc: 'Vivienda sostenible con integración de patios interiores y vegetación en Cochabamba.'
        },
        {
            title: 'COLECCIÓN KALA',
            shortTitle: 'COLECCIÓN KALA',
            meta: '2025 | LP',
            category: 'mobiliario',
            categoryLabel: 'Diseño Industrial · Mobiliario',
            img: 'assets/ESDENKA/7.jpg',
            desc: 'Línea de mobiliario arquitectónico en madera maciza y piedra natural.'
        },
        {
            title: 'PABELLÓN SOLAR',
            shortTitle: 'PABELLÓN SOLAR',
            meta: '2025 | LP',
            category: 'tecnologia',
            categoryLabel: 'Diseño Industrial · Tecnología',
            img: 'assets/PROJECT2.png',
            desc: 'Prototipo modular con envolvente fotovoltaica y control térmico pasivo.'
        },
        {
            title: 'EDIFICIO LOS PINOS',
            shortTitle: 'EDIFICIO LOS PINOS',
            meta: '2023 | LP',
            category: 'edificios',
            categoryLabel: 'Edificios',
            img: 'assets/PROJECT1.png',
            desc: 'Edificio residencial con terrazas escalonadas y confort térmico en La Paz.'
        },
        {
            title: 'CONDOMINIO LAS PALMAS',
            shortTitle: 'CONDOMINIO LAS PALMAS',
            meta: '2024 | SC',
            category: 'viviendas',
            categoryLabel: 'Viviendas',
            img: 'assets/PROJECT1.png',
            desc: 'Complejo residencial horizontal con enfoque biofílico en Santa Cruz.'
        },
        {
            title: 'CASA MIRADOR LOS ANDES',
            shortTitle: 'MIRADOR LOS ANDES',
            meta: '2023 | CHILE',
            category: 'viviendas',
            categoryLabel: 'Viviendas · Chile',
            img: 'assets/PROJECT2.png',
            desc: 'Residencia en ladera con vistas panorámicas a la cordillera de Los Andes, Santiago.'
        },
        {
            title: 'RESIDENCIA LAGUNA BRAVA',
            shortTitle: 'LAGUNA BRAVA',
            meta: '2024 | URUGUAY',
            category: 'viviendas',
            categoryLabel: 'Viviendas · Uruguay',
            img: 'assets/PROJECT1.png',
            desc: 'Vivienda minimalista con integración lacustre en Punta del Este, Uruguay.'
        }
    ];

    if (!searchInputs.length) return;

    function normalizeText(str) {
        if (!str) return '';
        return str.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
    }

    function renderResults(matches, targetBox, queryStr) {
        if (!targetBox) return;

        if (matches.length === 0) {
            targetBox.innerHTML = `
                <div class="search-no-results">
                    <i class="fas fa-search"></i>
                    <span>No se encontraron proyectos para "${queryStr}"</span>
                </div>
            `;
        } else {
            let html = '';
            matches.forEach(p => {
                const detailUrl = `proyecto-detalle.html?img=${encodeURIComponent(p.img)}&title=${encodeURIComponent(p.title)}&meta=${encodeURIComponent(p.meta)}`;
                html += `
                    <a href="${detailUrl}" class="search-result-item">
                        <img src="${p.img}" alt="${p.title}" class="search-result-thumb" onerror="this.src='assets/fondo.jpg'">
                        <div class="search-result-meta">
                            <span class="search-result-title">${p.title}</span>
                            <span class="search-result-sub">${p.meta} · ${p.categoryLabel}</span>
                        </div>
                        <span class="search-result-badge"><i class="fas fa-arrow-right"></i></span>
                    </a>
                `;
            });
            targetBox.innerHTML = html;
        }
        targetBox.classList.add('show');
    }

    searchInputs.forEach(input => {
        const wrap = input.closest('.nav-search-wrap');
        let resultsBox = wrap ? wrap.querySelector('.nav-search-results') : null;

        // Support live search results inside mobile overlay menu
        if (!resultsBox && input.classList.contains('mobile-search-input')) {
            const mobileBox = input.closest('.mobile-search-box');
            if (mobileBox && mobileBox.parentElement) {
                resultsBox = mobileBox.parentElement.querySelector('.mobile-search-results');
                if (!resultsBox) {
                    resultsBox = document.createElement('div');
                    resultsBox.className = 'mobile-search-results';
                    mobileBox.insertAdjacentElement('afterend', resultsBox);
                }
            }
        }

        // Show all projects on focus/click
        input.addEventListener('focus', () => {
            const rawVal = input.value.trim();
            const normVal = normalizeText(rawVal);
            if (!normVal) {
                renderResults(projectsCatalog, resultsBox, '');
            } else {
                const matches = projectsCatalog.filter(p => {
                    const haystack = normalizeText(`${p.title} ${p.shortTitle || ''} ${p.meta} ${p.category} ${p.categoryLabel} ${p.desc}`);
                    return haystack.includes(normVal);
                });
                renderResults(matches, resultsBox, rawVal);
            }
        });

        input.addEventListener('click', (e) => {
            e.stopPropagation();
            if (resultsBox && !resultsBox.classList.contains('show')) {
                const rawVal = input.value.trim();
                const normVal = normalizeText(rawVal);
                const matches = !normVal ? projectsCatalog : projectsCatalog.filter(p => {
                    const haystack = normalizeText(`${p.title} ${p.shortTitle || ''} ${p.meta} ${p.category} ${p.categoryLabel} ${p.desc}`);
                    return haystack.includes(normVal);
                });
                renderResults(matches, resultsBox, rawVal);
            }
        });

        input.addEventListener('input', (e) => {
            const rawVal = e.target.value.trim();
            const query = normalizeText(rawVal);
            
            // If on proyectos.html, filter grid cards live
            const galleryItems = document.querySelectorAll('.main-projects-grid .gallery-item, .gallery-grid .gallery-item');
            if (galleryItems.length > 0 && window.location.pathname.includes('proyectos.html')) {
                galleryItems.forEach(item => {
                    const titleEl = item.querySelector('.project-title');
                    const metaEl = item.querySelector('.project-meta');
                    const itemText = normalizeText(((titleEl ? titleEl.textContent : '') + ' ' + (metaEl ? metaEl.textContent : '') + ' ' + item.className));
                    if (!query || itemText.includes(query)) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            }

            if (!resultsBox) return;

            if (!query) {
                renderResults(projectsCatalog, resultsBox, '');
                return;
            }

            const matches = projectsCatalog.filter(p => {
                const haystack = normalizeText(`${p.title} ${p.shortTitle || ''} ${p.meta} ${p.category} ${p.categoryLabel} ${p.desc}`);
                return haystack.includes(query);
            });

            renderResults(matches, resultsBox, rawVal);
        });

        // Enter key navigation
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const query = normalizeText(input.value.trim());
                if (!query) return;
                const match = projectsCatalog.find(p => {
                    const haystack = normalizeText(`${p.title} ${p.shortTitle || ''} ${p.meta} ${p.category} ${p.categoryLabel}`);
                    return haystack.includes(query);
                });
                if (match) {
                    window.location.href = `proyecto-detalle.html?img=${encodeURIComponent(match.img)}&title=${encodeURIComponent(match.title)}&meta=${encodeURIComponent(match.meta)}`;
                } else if (!window.location.pathname.includes('proyectos.html')) {
                    window.location.href = `proyectos.html`;
                }
            } else if (e.key === 'Escape') {
                if (resultsBox) resultsBox.classList.remove('show');
            }
        });
    });

    // Close results dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-search-wrap') && !e.target.closest('.mobile-search-box') && !e.target.closest('.mobile-search-results')) {
            document.querySelectorAll('.nav-search-results, .mobile-search-results').forEach(box => box.classList.remove('show'));
        }
    });
}
document.addEventListener('DOMContentLoaded', initHeaderSearch);

// ==========================================================================
// 2. MAP MODULE: SOUTH AMERICA (BOLIVIA, CHILE, URUGUAY) - SOBER & JITTER-FREE
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    // Projects in South America: Bolivia, Chile, Uruguay
    const mapData = {
        'bolivia': [
            { title: 'Torre Camila PB', city: 'La Paz, Bolivia', year: '2024' },
            { title: 'Zdenka', city: 'La Paz, Bolivia', year: '2025' },
            { title: 'Casa Jacarandá', city: 'Cochabamba, Bolivia', year: '2023' },
            { title: 'Edificio Quartier', city: 'Santa Cruz, Bolivia', year: '2023' },
            { title: 'Parque Urbano Nube', city: 'Santa Cruz, Bolivia', year: '2025' }
        ],
        'chile': [
            { title: 'Casa Mirador Los Andes', city: 'Santiago, Chile', year: '2023' },
            { title: 'Pabellón Vitacura', city: 'Santiago, Chile', year: '2024' },
            { title: 'Refugio Costero Zapallar', city: 'Valparaíso, Chile', year: '2022' }
        ],
        'uruguay': [
            { title: 'Residencia Laguna Brava', city: 'Punta del Este, Uruguay', year: '2024' },
            { title: 'Pabellón Carrasco', city: 'Montevideo, Uruguay', year: '2023' },
            { title: 'Casa Médano', city: 'José Ignacio, Uruguay', year: '2022' }
        ]
    };

    // Default transform centers strictly on South America in the 950x620 SVG viewBox
    const defaultTransform = 'translate(5px, -358px) scale(1.65)';

    const zoomConfig = {
        'bolivia': { tx: -260, ty: -700, scale: 2.7, countryIds: ['bolivia'] },
        'chile': { tx: -245, ty: -850, scale: 2.8, countryIds: ['chile'] },
        'uruguay': { tx: -370, ty: -880, scale: 2.9, countryIds: ['uruguay'] }
    };

    const countryBtns = document.querySelectorAll('.country-btn[data-country]');
    const resetBtns = document.querySelectorAll('#btn-reset-map, #floating-reset-btn');
    const mapMarkers = document.querySelectorAll('.map-marker');
    const resultsContainer = document.getElementById('map-results');
    const mapContainer = document.querySelector('.map-container');
    const mapViewport = document.getElementById('map-viewport');
    const bgHitbox = document.querySelector('.map-bg-hitbox');

    let currentSelection = 'bolivia';

    if (mapViewport && resultsContainer) {
        // Set default view centered strictly on South America
        mapViewport.style.transform = defaultTransform;

        function renderProjects(key) {
            const projects = mapData[key] || mapData['bolivia'] || [];
            let htmlContent = '';
            projects.forEach(p => {
                htmlContent += `
                    <div class="project-card">
                        <h4>${p.title}</h4>
                        <p>${p.city} · Año: ${p.year}</p>
                    </div>
                `;
            });
            resultsContainer.innerHTML = htmlContent;
            void resultsContainer.offsetWidth;
            resultsContainer.classList.add('show');
        }

        // Initial render with Bolivia projects
        renderProjects('bolivia');

        function selectLocation(locKey) {
            const config = zoomConfig[locKey];
            if (!config) return;

            currentSelection = locKey;

            // 1. Smooth zoom & pan to selected South American location
            mapViewport.style.transform = `translate(${config.tx}px, ${config.ty}px) scale(${config.scale})`;
            if (mapContainer) mapContainer.classList.add('zoomed');

            // 2. Turn highlighted country to sober architectural charcoal
            document.querySelectorAll('.map-viewport path').forEach(p => {
                p.classList.remove('country-active');
            });
            config.countryIds.forEach(id => {
                const countryEl = document.getElementById(id);
                if (countryEl) countryEl.classList.add('country-active');
            });

            // 3. Update markers state (sober, clean, no position displacement)
            mapMarkers.forEach(marker => {
                marker.classList.remove('active');
                marker.classList.add('dimmed');
            });
            const activeMarker = document.getElementById('marker-' + locKey) || document.getElementById('marker-bolivia');
            if (activeMarker) {
                activeMarker.classList.remove('dimmed');
                activeMarker.classList.add('active');
            }

            // 4. Update controls buttons
            document.querySelectorAll('.country-btn').forEach(b => b.classList.remove('active'));
            const activeBtn = document.querySelector(`.country-btn[data-country="${locKey}"]`);
            if (activeBtn) activeBtn.classList.add('active');

            // 5. Update project results
            resultsContainer.classList.remove('show');
            setTimeout(() => {
                renderProjects(locKey);
            }, 250);
        }

        function resetMap() {
            currentSelection = null;

            // 1. Reset zoom & pan to South America center
            mapViewport.style.transform = defaultTransform;
            if (mapContainer) mapContainer.classList.remove('zoomed');

            // 2. Remove country highlights
            document.querySelectorAll('.map-viewport path.country-active').forEach(p => {
                p.classList.remove('country-active');
            });

            // 3. Reset markers to default state
            mapMarkers.forEach(marker => {
                marker.classList.remove('active');
                marker.classList.remove('dimmed');
            });
            const boliviaMarker = document.getElementById('marker-bolivia');
            if (boliviaMarker) boliviaMarker.classList.add('active');

            // 4. Reset buttons
            document.querySelectorAll('.country-btn').forEach(b => b.classList.remove('active'));
            const boliviaBtn = document.querySelector('.country-btn[data-country="bolivia"]');
            if (boliviaBtn) boliviaBtn.classList.add('active');

            // 5. Render default projects
            resultsContainer.classList.remove('show');
            setTimeout(() => {
                renderProjects('bolivia');
            }, 200);
        }

        // Attach listeners to Country Buttons
        countryBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                selectLocation(btn.dataset.country);
            });
        });

        // Attach listeners to Reset Buttons
        resetBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                resetMap();
            });
        });

        // Attach listeners to Markers
        mapMarkers.forEach(marker => {
            marker.addEventListener('click', (e) => {
                e.stopPropagation();
                const locKey = marker.dataset.country || marker.id.replace('marker-', '');
                selectLocation(locKey);
            });
        });

        // Click directly on interactive country paths (Bolivia, Chile, Uruguay)
        document.querySelectorAll('.interactive-country').forEach(path => {
            path.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = path.id;
                if (id === 'bolivia' || id === 'chile' || id === 'uruguay') {
                    selectLocation(id);
                }
            });
        });

        // Clicking background hitbox resets zoom when zoomed
        if (bgHitbox) {
            bgHitbox.addEventListener('click', () => {
                resetMap();
            });
        }
    }
});

// ==========================================================================
// 3. GLOBAL FLOATING AUDIO CONTROLLER (Bottom Right)
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('bg-audio');
    if (!audio) return;

    let audioBtn = document.getElementById('floating-audio-toggle') || document.querySelector('.floating-audio-btn');
    
    // Auto-create floating button if not present in the DOM
    if (!audioBtn) {
        audioBtn = document.createElement('button');
        audioBtn.id = 'floating-audio-toggle';
        audioBtn.className = 'floating-audio-btn';
        audioBtn.title = 'Activar / Desactivar Música';
        audioBtn.setAttribute('aria-label', 'Control de audio');
        audioBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        document.body.appendChild(audioBtn);
    }
    
    const icon = audioBtn.querySelector('i');
    
    function setPlayingState(playing) {
        if (playing) {
            audioBtn.classList.add('is-playing');
            if (icon) icon.className = 'fas fa-volume-up';
        } else {
            audioBtn.classList.remove('is-playing');
            if (icon) icon.className = 'fas fa-volume-mute';
        }
    }

    const isPlaying = localStorage.getItem('siteAudioPlaying') === 'true';
    const savedTime = localStorage.getItem('siteAudioTime');
    if (savedTime) { audio.currentTime = parseFloat(savedTime); }
    setInterval(() => { if (!audio.paused) localStorage.setItem('siteAudioTime', audio.currentTime); }, 500);
    
    if (isPlaying) {
        audio.play().then(() => {
            setPlayingState(true);
        }).catch(e => {
            console.log("Autoplay blocked by browser policy, awaiting interaction.");
            localStorage.setItem('siteAudioPlaying', 'false');
            setPlayingState(false);
        });
    } else {
        setPlayingState(false);
    }
    
    audioBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().then(() => {
                setPlayingState(true);
                localStorage.setItem('siteAudioPlaying', 'true');
            }).catch(err => console.log('Audio playback failed:', err));
        } else {
            audio.pause();
            setPlayingState(false);
            localStorage.setItem('siteAudioPlaying', 'false');
        }
    });
});

// ==========================================================================
// 4. FULLSCREEN MOBILE OVERLAY MENU LOGIC
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const menuClose = document.getElementById('menuClose');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuLinks = document.querySelectorAll('.overlay-menu-links a');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileMenu.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        });
    }

    function closeMenu() {
        if (mobileMenu) {
            mobileMenu.classList.remove('is-open');
            document.body.style.overflow = '';
            const mobileResults = mobileMenu.querySelector('.mobile-search-results');
            if (mobileResults) mobileResults.classList.remove('show');
        }
    }

    if (menuClose) {
        menuClose.addEventListener('click', closeMenu);
    }

    if (mobileMenu) {
        mobileMenu.addEventListener('click', (e) => {
            if (e.target.closest('.search-result-item')) {
                closeMenu();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('is-open')) {
            closeMenu();
        }
    });

    menuLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
});

// ==========================================================================
// 5. DYNAMIC PROJECT DETAIL CONTROLLER & SELECTION PERSISTENCE
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('click', (e) => {
        const item = e.target.closest('.gallery-item');
        if (item) {
            const imgEl = item.querySelector('img');
            const titleEl = item.querySelector('.project-title');
            const metaEl = item.querySelector('.project-meta');
            const imgSrc = (imgEl && (imgEl.getAttribute('src') || imgEl.src)) || item.dataset.img;
            const titleText = (titleEl && titleEl.textContent.trim()) || item.dataset.title;
            const metaText = (metaEl && metaEl.textContent.trim()) || item.dataset.meta;

            if (imgSrc) sessionStorage.setItem('currentProjectImg', imgSrc);
            if (titleText) sessionStorage.setItem('currentProjectTitle', titleText);
            if (metaText) sessionStorage.setItem('currentProjectMeta', metaText);
        }
    });

    const deepNav = document.querySelector('.project-deep-nav');
    if (deepNav) {
        const baseImg = deepNav.querySelector('.project-base-img');
        const params = new URLSearchParams(window.location.search);

        const imgSrc = params.get('img') || sessionStorage.getItem('currentProjectImg') || 'assets/PROJECT1.png';
        let title = params.get('title') || sessionStorage.getItem('currentProjectTitle') || 'Zdenka';
        if (['CASA VB', 'ESDENKA'].includes(title.trim().toUpperCase())) {
            title = 'Zdenka';
            sessionStorage.setItem('currentProjectTitle', 'Zdenka');
        }
        const meta = params.get('meta') || sessionStorage.getItem('currentProjectMeta');

        if (title) {
            document.title = `MENTE PROPIA | ${title}`;
        }

        if (baseImg) {
            if (imgSrc) {
                baseImg.src = imgSrc;
            }

            const syncImageProps = () => {
                const activeSrc = baseImg.currentSrc || baseImg.getAttribute('src') || baseImg.src || imgSrc;
                if (activeSrc) {
                    deepNav.style.setProperty('--bg-img', `url('${activeSrc}')`);
                }

                if (baseImg.naturalHeight && baseImg.naturalWidth) {
                    if (baseImg.naturalHeight > baseImg.naturalWidth) {
                        deepNav.classList.add('is-vertical');
                    } else {
                        deepNav.classList.remove('is-vertical');
                    }
                }
            };

            if (baseImg.complete && baseImg.naturalWidth) {
                syncImageProps();
            } else {
                baseImg.addEventListener('load', syncImageProps);
            }

            document.querySelectorAll('.deep-nav-item').forEach(link => {
                const href = link.getAttribute('href');
                if (href && !href.startsWith('#') && !href.includes('?')) {
                    const activeSrc = baseImg.getAttribute('src') || imgSrc;
                    link.setAttribute('href', `${href}?img=${encodeURIComponent(activeSrc)}&title=${encodeURIComponent(title || '')}`);
                }
            });
        }
    }

    const backToProject = document.querySelector('a[href*="proyecto-detalle.html"]');
    if (backToProject && !backToProject.closest('.gallery-grid')) {
        const params = new URLSearchParams(window.location.search);
        const savedImg = params.get('img') || sessionStorage.getItem('currentProjectImg');
        const savedTitle = params.get('title') || sessionStorage.getItem('currentProjectTitle');
        if (savedImg && !backToProject.getAttribute('href').includes('?')) {
            backToProject.setAttribute('href', `proyecto-detalle.html?img=${encodeURIComponent(savedImg)}&title=${encodeURIComponent(savedTitle || '')}`);
        }
    }
});

// ==========================================================================
// 6. DAY / NIGHT BACKGROUND VIDEO SWITCHER (index.html)
// ==========================================================================
function initDayNightVideo() {
    const heroVideo = document.getElementById('hero-video') || document.querySelector('.hero-video');
    const ambientVideo = document.getElementById('hero-video-ambient') || document.querySelector('.hero-video-ambient');
    if (!heroVideo) return;

    if (ambientVideo) {
        heroVideo.addEventListener('play', () => {
            if (ambientVideo.paused) ambientVideo.play().catch(() => {});
        });
        heroVideo.addEventListener('pause', () => {
            ambientVideo.pause();
        });
        heroVideo.addEventListener('seeked', () => {
            ambientVideo.currentTime = heroVideo.currentTime;
        });
        heroVideo.addEventListener('timeupdate', () => {
            if (Math.abs(heroVideo.currentTime - ambientVideo.currentTime) > 0.35) {
                ambientVideo.currentTime = heroVideo.currentTime;
            }
        });
    }

    function applyVideoForTime(hourOverride) {
        const urlParams = new URLSearchParams(window.location.search);
        const themeParam = urlParams.get('theme');
        let isDay = true;

        if (themeParam === 'night') {
            isDay = false;
        } else if (themeParam === 'day') {
            isDay = true;
        } else {
            const hour = (typeof hourOverride === 'number') ? hourOverride : new Date().getHours();
            isDay = hour >= 6 && hour < 19;
        }

        const targetSrc = isDay ? 'assets/video.mp4' : 'assets/fondo noche.mp4';

        const source = heroVideo.querySelector('source') || document.getElementById('hero-video-source');
        if (source) {
            const currentSrc = decodeURIComponent(source.getAttribute('src') || '');
            if (currentSrc !== targetSrc) {
                source.setAttribute('src', targetSrc);
                heroVideo.load();
                heroVideo.play().catch(e => console.log('Background video autoplay handled:', e));
            }
        }

        if (ambientVideo) {
            const ambientSource = ambientVideo.querySelector('source') || document.getElementById('hero-video-ambient-source');
            if (ambientSource) {
                const currentAmbientSrc = decodeURIComponent(ambientSource.getAttribute('src') || '');
                if (currentAmbientSrc !== targetSrc) {
                    ambientSource.setAttribute('src', targetSrc);
                    ambientVideo.load();
                    ambientVideo.play().catch(() => {});
                }
            }
        }
    }

    applyVideoForTime();

    window.setThemeVideo = (modeOrHour) => {
        if (modeOrHour === 'day') applyVideoForTime(12);
        else if (modeOrHour === 'night') applyVideoForTime(22);
        else if (typeof modeOrHour === 'number') applyVideoForTime(modeOrHour);
    };
}
document.addEventListener('DOMContentLoaded', initDayNightVideo);

// ==========================================================================
// 7. REUSABLE SQUARE + MOSAIC GALLERY COMPONENT & 3-BLOCK PROJECT DETAIL
// ==========================================================================

/**
 * Componente reutilizable de galería:
 * Un bloque cuadrado grande a la izquierda (imagen destacada con flechas de navegación)
 * y una cuadrícula de mosaicos a la derecha con las demás imágenes.
 */
function renderSquareMosaicGallery({ container, images, onOpenLightbox }) {
    if (!container) return;
    container.innerHTML = '';
    if (!images || !images.length) return;

    let activeIndex = 0;
    const isSingle = images.length === 1;
    container.classList.toggle('single-item', isSingle);

    // Bloque cuadrado grande a la izquierda
    const featured = document.createElement('div');
    featured.className = 'mosaic-featured';
    featured.innerHTML = `
        <img src="${images[0].src}" alt="Imagen destacada" onerror="this.src='assets/fondo.jpg'">
        ${images.length > 1 ? `
            <button type="button" class="mosaic-nav-btn mosaic-prev" aria-label="Imagen anterior"><i class="fas fa-chevron-left"></i></button>
            <button type="button" class="mosaic-nav-btn mosaic-next" aria-label="Imagen siguiente"><i class="fas fa-chevron-right"></i></button>
        ` : ''}
        <button type="button" class="mosaic-expand-btn" aria-label="Ampliar galería"><i class="fas fa-expand"></i></button>
    `;

    const featuredImg = featured.querySelector('img');
    const prevBtn = featured.querySelector('.mosaic-prev');
    const nextBtn = featured.querySelector('.mosaic-next');
    const expandBtn = featured.querySelector('.mosaic-expand-btn');

    let tilesContainer = null;
    if (!isSingle) {
        tilesContainer = document.createElement('div');
        tilesContainer.className = 'mosaic-tiles' + (images.length > 5 ? ' mosaic-dense' : '');
    }

    function setActive(index) {
        activeIndex = (index + images.length) % images.length;
        featuredImg.src = images[activeIndex].src;
        if (tilesContainer) {
            tilesContainer.querySelectorAll('.mosaic-tile').forEach(tile => {
                const tileIdx = parseInt(tile.getAttribute('data-index'), 10);
                tile.classList.toggle('active', tileIdx === activeIndex);
            });
        }
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            setActive(activeIndex - 1);
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            setActive(activeIndex + 1);
        });
    }
    if (expandBtn) {
        expandBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (onOpenLightbox) onOpenLightbox(images, activeIndex);
        });
    }
    featured.addEventListener('click', () => {
        if (onOpenLightbox) onOpenLightbox(images, activeIndex);
    });

    container.appendChild(featured);

    if (tilesContainer) {
        images.forEach((item, idx) => {
            if (idx === 0 && images.length > 5) return; // keep featured slot + clean 3x4 or 3x3 mosaic of remaining
            const tile = document.createElement('div');
            tile.className = 'mosaic-tile' + (idx === activeIndex ? ' active' : '');
            tile.setAttribute('data-index', String(idx));
            tile.innerHTML = `<img src="${item.src}" alt="Mosaico de galería" loading="lazy" onerror="this.src='assets/fondo.jpg'">`;
            tile.addEventListener('click', () => {
                if (idx === activeIndex && onOpenLightbox) {
                    onOpenLightbox(images, idx);
                } else {
                    setActive(idx);
                }
            });
            tilesContainer.appendChild(tile);
        });
        container.appendChild(tilesContainer);
    }
}

/**
 * Controlador reutilizable de Lightbox (flechas, teclado y swipe táctil).
 */
function createLightboxController() {
    const lightboxModal = document.getElementById('galeriaLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    let lightboxImages = [];
    let currentLightboxIndex = 0;
    let touchStartX = 0;

    function updateSlide() {
        if (!lightboxImg || !lightboxImages.length) return;
        const current = lightboxImages[currentLightboxIndex];
        lightboxImg.src = current.src;
        lightboxImg.alt = 'Vista ampliada';
        if (lightboxCaption) lightboxCaption.textContent = '';
        if (lightboxCounter) {
            lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${lightboxImages.length}`;
        }
        const showNav = lightboxImages.length > 1;
        if (lightboxPrev) lightboxPrev.style.display = showNav ? 'flex' : 'none';
        if (lightboxNext) lightboxNext.style.display = showNav ? 'flex' : 'none';
    }

    function open(images, startIndex = 0) {
        if (!lightboxModal || !lightboxImg || !images || !images.length) return;
        lightboxImages = images;
        currentLightboxIndex = Math.max(0, Math.min(startIndex, images.length - 1));
        updateSlide();
        lightboxModal.classList.add('active');
        lightboxModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function show(nextIndex) {
        if (!lightboxImages.length) return;
        currentLightboxIndex = (nextIndex + lightboxImages.length) % lightboxImages.length;
        updateSlide();
    }

    function close() {
        if (!lightboxModal) return;
        lightboxModal.classList.remove('active');
        lightboxModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (lightboxClose) lightboxClose.addEventListener('click', close);
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            show(currentLightboxIndex - 1);
        });
    }
    if (lightboxNext) {
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            show(currentLightboxIndex + 1);
        });
    }
    if (lightboxImg) lightboxImg.addEventListener('click', (e) => e.stopPropagation());
    if (lightboxModal) {
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) close();
        });
        lightboxModal.addEventListener('touchstart', (e) => {
            if (e.changedTouches && e.changedTouches.length) {
                touchStartX = e.changedTouches[0].screenX;
            }
        }, { passive: true });
        lightboxModal.addEventListener('touchend', (e) => {
            if (!lightboxModal.classList.contains('active') || !e.changedTouches || !e.changedTouches.length) return;
            const deltaX = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(deltaX) > 45) {
                if (deltaX < 0) show(currentLightboxIndex + 1);
                else show(currentLightboxIndex - 1);
            }
        }, { passive: true });
    }
    document.addEventListener('keydown', (e) => {
        if (lightboxModal && lightboxModal.classList.contains('active')) {
            if (e.key === 'Escape') close();
            else if (e.key === 'ArrowLeft') show(currentLightboxIndex - 1);
            else if (e.key === 'ArrowRight') show(currentLightboxIndex + 1);
        }
    });

    return { open, close };
}

function initStageDetailSection() {
    const stageSection = document.getElementById('stage-detail-section');
    if (!stageSection) return;

    const params = new URLSearchParams(window.location.search);
    const currentProjectImg = params.get('img') || sessionStorage.getItem('currentProjectImg') || 'assets/PROJECT1.png';
    let currentProjectTitle = params.get('title') || sessionStorage.getItem('currentProjectTitle') || 'Zdenka';
    if (['CASA VB', 'ESDENKA'].includes(currentProjectTitle.trim().toUpperCase())) {
        currentProjectTitle = 'Zdenka';
        sessionStorage.setItem('currentProjectTitle', 'Zdenka');
    }
    const altProjectImg = currentProjectImg.includes('PROJECT1') ? 'assets/PROJECT2.png' : 'assets/PROJECT1.png';
    const ambientImg = 'assets/fondo.jpg';
    const isZdenka = currentProjectTitle.trim().toUpperCase().includes('ZDENKA');

    const zdenkaInteriorImages = [
        { src: 'assets/ESDENKA/3.jpg', label: 'Galería Cubierta y Parrillero' },
        { src: 'assets/ESDENKA/4.jpg', label: 'Área Social, Comedor y Barra Integrada' },
        { src: 'assets/ESDENKA/5.jpg', label: 'Sala de Estar y Área de Entretenimiento' },
        { src: 'assets/ESDENKA/6.jpg', label: 'Comedor Principal e Iluminación Natural' },
        { src: 'assets/ESDENKA/7.jpg', label: 'Isla de Cocina y Barra de Desayuno' },
        { src: 'assets/ESDENKA/8.jpg', label: 'Baño Social con Revestimiento Cálido' },
        { src: 'assets/ESDENKA/9.jpg', label: 'Cocina Contemporánea y Mobiliario en Madera' },
        { src: 'assets/ESDENKA/10.jpg', label: 'Barra Social y Cava Integrada' },
        { src: 'assets/ESDENKA/11.jpg', label: 'Detalle de Barra en Granito y Comedor' },
        { src: 'assets/ESDENKA/12.jpg', label: 'Dormitorio Principal y Cabecera en Madera' }
    ];

    const unifiedRenders = isZdenka
        ? [
            { src: currentProjectImg, label: 'Zdenka · Fachada Principal' },
            ...zdenkaInteriorImages,
            { src: ambientImg, label: 'Entorno y Visuales' }
        ]
        : [
            { src: currentProjectImg, label: 'Vista Principal' },
            { src: altProjectImg, label: 'Perspectiva Arquitectónica' },
            { src: ambientImg, label: 'Espacialidad y Materialidad' }
        ];

    // 3 Bloques del Proyecto: Idea Fuerza, Área Técnica, El Proyecto
    const stageDataMap = {
        'idea-fuerza': {
            name: 'Idea Fuerza',
            badge: 'IDEA FUERZA · BOCETOS Y CONCEPTUALIZACIÓN',
            description: 'Síntesis conceptual del partido arquitectónico: trazos primarios, dibujos de intención espacial e ideas de planos que estructuran la luz, la proporción y la relación con el entorno.',
            images: [
                { src: currentProjectImg, label: 'Boceto e Idea Volumétrica' },
                { src: altProjectImg, label: 'Dibujo de Ejes y Luz' },
                { src: ambientImg, label: 'Idea de Implantación y Entorno' },
                { src: isZdenka ? 'assets/ESDENKA/4.jpg' : currentProjectImg, label: 'Esquema Espacial Interior' }
            ]
        },
        'area-tecnica': {
            name: 'Área Técnica',
            badge: 'ÁREA TÉCNICA · PLANOS, LUGAR Y VISTAS',
            description: 'Desarrollo técnico integral que articula planimetría arquitectónica, estudio de implantación en el lugar, orientación solar, visuales estratégicas y especificaciones constructivas.',
            lugar: currentProjectTitle.toUpperCase().includes('JACARANDÁ') ? 'Cochabamba, Bolivia' : 'La Paz, Bolivia',
            vistas: 'Visuales panorámicas e iluminación natural controlada',
            planosResumen: 'Plantas arquitectónicas, cortes bioclimáticos y elevaciones',
            images: [
                { src: altProjectImg, label: 'Planta y Elevación Técnica' },
                { src: currentProjectImg, label: 'Emplazamiento y Lugar' },
                { src: ambientImg, label: 'Vistas y Orientación Solar' },
                { src: isZdenka ? 'assets/ESDENKA/3.jpg' : altProjectImg, label: 'Corte Constructivo y Terrazas' }
            ]
        },
        'el-proyecto': {
            name: 'El Proyecto',
            badge: 'EL PROYECTO · RENDERS',
            description: 'La arquitectura como silencio habitable: volúmenes que dialogan con la luz de la altura, materialidad cálida que acoge el paso del tiempo y espacios pensados para permanecer.',
            images: unifiedRenders
        }
    };

    // Update Project Title in Stage Narrative Header
    const projectTitleEl = document.getElementById('stageProjectTitle');
    if (projectTitleEl) projectTitleEl.textContent = currentProjectTitle;

    // Adaptive technical sheet data based on selected project
    if (currentProjectTitle.toUpperCase().includes('TORRE CAMILA')) {
        const premiosEl = document.getElementById('stagePremiosText');
        if (premiosEl) premiosEl.textContent = 'Mención de Honor Bienal de Arquitectura Boliviana - 2024';
        const tTerreno = document.getElementById('techTerreno');
        if (tTerreno) tTerreno.textContent = '2400 m2';
        const tConstruida = document.getElementById('techConstruida');
        if (tConstruida) tConstruida.textContent = '14.250 m2';
        const tCubierta = document.getElementById('techCubierta');
        if (tCubierta) tCubierta.textContent = '1.850 m2';
        const tInicio = document.getElementById('techInicio');
        if (tInicio) tInicio.textContent = '2021';
        const tConclusion = document.getElementById('techConclusion');
        if (tConclusion) tConclusion.textContent = '2024';
    }

    let activeStageKey = 'el-proyecto';

    const badgeLabel = document.getElementById('stageBadgeLabel');
    const narrativeDesc = document.getElementById('stageNarrativeDesc');
    const techHighlights = document.getElementById('stageTechHighlights');
    const techLugar = document.getElementById('techLugar');
    const techVistas = document.getElementById('techVistas');
    const techPlanosResumen = document.getElementById('techPlanosResumen');
    const fichaTecnicaPanel = document.getElementById('stageFichaTecnicaPanel');
    const galleryCountEl = document.getElementById('stageGalleryCount');
    const tabBtns = document.querySelectorAll('.stage-tab-btn');
    const deepNavItems = document.querySelectorAll('.deep-nav-item[data-stage]');
    const galleryContainer = document.getElementById('stageSquareMosaicGallery');
    const lightbox = createLightboxController();

    function selectStage(stageKey, scrollToSection = false) {
        if (!stageDataMap[stageKey]) return;
        activeStageKey = stageKey;
        const stageData = stageDataMap[stageKey];

        if (badgeLabel) badgeLabel.textContent = stageData.badge;
        if (narrativeDesc) narrativeDesc.textContent = stageData.description;
        if (galleryCountEl) galleryCountEl.textContent = `${stageData.images.length} IMÁGENES`;

        // Área Técnica: mostrar Lugar, Vistas, Planos y Ficha Técnica conservada
        const isTech = stageKey === 'area-tecnica';
        if (techHighlights) techHighlights.style.display = isTech ? 'flex' : 'none';
        if (isTech) {
            if (techLugar) techLugar.textContent = stageData.lugar || 'La Paz, Bolivia';
            if (techVistas) techVistas.textContent = stageData.vistas || '';
            if (techPlanosResumen) techPlanosResumen.textContent = stageData.planosResumen || '';
        }
        if (fichaTecnicaPanel) fichaTecnicaPanel.classList.toggle('show', isTech);

        tabBtns.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-stage') === stageKey);
        });

        // Todas las 3 vistas usan exactamente el mismo componente de galería (cuadrado + mosaico)
        renderSquareMosaicGallery({
            container: galleryContainer,
            images: stageData.images,
            onOpenLightbox: lightbox.open
        });

        if (scrollToSection) {
            stageSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            selectStage(btn.getAttribute('data-stage'), false);
        });
    });

    deepNavItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            selectStage(item.getAttribute('data-stage'), true);
        });
    });

    const hashStage = window.location.hash ? window.location.hash.replace('#', '').toLowerCase() : '';
    const initialStage = stageDataMap[hashStage] ? hashStage : 'el-proyecto';
    selectStage(initialStage, !!window.location.hash);
}
document.addEventListener('DOMContentLoaded', initStageDetailSection);

// ==========================================================================
// 8. SECCIÓN OBRAS: LISTADO ESTILO REVISTA + DIARIO DE OBRA FORMATO LIBRO
// ==========================================================================
// Fases estándar del modelo de datos:
// 1) 'obra-gruesa-1' -> Obra gruesa - Subfase 1 (25%)
// 2) 'obra-gruesa-2' -> Obra gruesa - Subfase 2 (50%)
// 3) 'obra-fina'     -> Obra fina (75%)
// 4) 'conclusion'    -> Conclusión / Fase final (100%)
const OBRAS_PHASES_META = [
    { key: 'obra-gruesa-1', label: 'Obra gruesa · Subfase 1', pct: 25 },
    { key: 'obra-gruesa-2', label: 'Obra gruesa · Subfase 2', pct: 50 },
    { key: 'obra-fina', label: 'Obra fina', pct: 75 },
    { key: 'conclusion', label: 'Conclusión · Fase final', pct: 100 }
];

// Datos mock bien estructurados (reemplazables fácilmente por datos reales / API)
const OBRAS_DATA = [
    {
        id: 'zdenka',
        issue: 'NO. 01',
        nombre: 'Zdenka',
        ubicacion: 'La Paz, Bolivia · 2025',
        imagenPrincipal: 'assets/PROJECT1.png',
        descripcionBreve: 'Edificio residencial contemporáneo concebido desde la precisión estructural, terrazas habitables y acabados cálidos adaptados a la altura paceña.',
        estadoActual: 'Concluida · 100%',
        completada: true,
        fases: [
            {
                key: 'obra-gruesa-1',
                fecha: '12 de Febrero, 2024',
                titulo: 'Cimentación, Excavación y Muros de Contención',
                descripcion: 'Movimiento de tierras, estabilización de talud y vaciado de zapatas armadas. Se completó la estructura subterránea y el arranque de columnas portantes según cálculo sísmico.',
                fotos: ['assets/PROJECT1.png', 'assets/fondo.jpg']
            },
            {
                key: 'obra-gruesa-2',
                fecha: '28 de Junio, 2024',
                titulo: 'Estructura Portante, Losas y Cerramientos',
                descripcion: 'Ejecución de losas alivianadas en todos los niveles superiores, tabiquería de ladrillo y conformación de los voladizos frontales que definen la fachada.',
                fotos: ['assets/PROJECT2.png', 'assets/PROJECT1.png']
            },
            {
                key: 'obra-fina',
                fecha: '19 de Noviembre, 2024',
                titulo: 'Revestimientos, Carpintería y Acabados Interiores',
                descripcion: 'Instalación de carpintería metálica termopanel, pisos de madera de ingeniería, revestimientos pétreos en baños y mobiliario de cocina integrado.',
                fotos: ['assets/ESDENKA/4.jpg', 'assets/ESDENKA/7.jpg', 'assets/ESDENKA/9.jpg']
            },
            {
                key: 'conclusion',
                fecha: '15 de Marzo, 2025',
                titulo: 'Entrega Final y Puesta en Valor',
                descripcion: 'Pruebas finales de iluminación arquitectónica, paisajismo en terraza social y recepción definitiva de obra con el 100% de especificaciones aprobadas.',
                fotos: ['assets/PROJECT1.png', 'assets/ESDENKA/3.jpg', 'assets/ESDENKA/12.jpg']
            }
        ]
    },
    {
        id: 'residencia-altavista',
        issue: 'NO. 02',
        nombre: 'Residencia Altavista',
        ubicacion: 'Cochabamba, Bolivia · En curso',
        imagenPrincipal: 'assets/PROJECT2.png',
        descripcionBreve: 'Vivienda unifamiliar escalonada con patios bioclimáticos y celosías de hormigón visto en proceso activo de construcción.',
        estadoActual: 'En ejecución · 50%',
        completada: false,
        fases: [
            {
                key: 'obra-gruesa-1',
                fecha: '14 de Agosto, 2025',
                titulo: 'Replanteo Topográfico y Fundaciones',
                descripcion: 'Nivelación escalonada respetando la pendiente natural del terreno, excavación de zanjas de cimentación y armado de vigas de equilibrio.',
                fotos: ['assets/fondo.jpg', 'assets/PROJECT2.png']
            },
            {
                key: 'obra-gruesa-2',
                fecha: '04 de Noviembre, 2025',
                titulo: 'Levantamiento de Muros y Losa de Cubierta',
                descripcion: 'Encofrado y vaciado de la losa principal en doble altura junto con los muros estructurales del bloque social.',
                fotos: ['assets/PROJECT2.png', 'assets/PROJECT1.png']
            }
        ]
    },
    {
        id: 'mirador-sur',
        issue: 'NO. 03',
        nombre: 'Edificio Mirador Sur',
        ubicacion: 'La Paz, Bolivia · En curso',
        imagenPrincipal: 'assets/fondo.jpg',
        descripcionBreve: 'Torre mixta de departamentos y galería comercial enfocada en eficiencia térmica e integración urbana.',
        estadoActual: 'En ejecución · 75%',
        completada: false,
        fases: [
            {
                key: 'obra-gruesa-1',
                fecha: '09 de Enero, 2025',
                titulo: 'Subestructura y Núcleo de Circulación',
                descripcion: 'Excavación profunda de subsuelo de parqueos y hormigonado del núcleo rígido de ascensores.',
                fotos: ['assets/fondo.jpg', 'assets/PROJECT1.png']
            },
            {
                key: 'obra-gruesa-2',
                fecha: '22 de Mayo, 2025',
                titulo: 'Estructura Completa y Fachada Bruta',
                descripcion: 'Conclusión de la obra gruesa en los 9 niveles y trazado de ductos principales de instalaciones.',
                fotos: ['assets/PROJECT2.png', 'assets/fondo.jpg']
            },
            {
                key: 'obra-fina',
                fecha: '18 de Octubre, 2025',
                titulo: 'Fachada Acristalada y Terminaciones',
                descripcion: 'Colocación de perfilería negra de piso a techo, revoques interiores y preparación de áreas sociales.',
                fotos: ['assets/ESDENKA/5.jpg', 'assets/ESDENKA/6.jpg']
            }
        ]
    }
];

function initObrasJournal() {
    const listEl = document.getElementById('obrasMagazineList');
    const modalEl = document.getElementById('obraBookModal');
    if (!listEl || !modalEl) return;

    const spreadEl = document.getElementById('obraBookSpread');
    const pageLeftEl = document.getElementById('bookPageLeft');
    const pageRightEl = document.getElementById('bookPageRight');
    const bookTitleEl = document.getElementById('bookObraTitle');
    const bookStatusEl = document.getElementById('bookObraStatus');
    const paginationEl = document.getElementById('bookPagination');
    const prevBtn = document.getElementById('bookPrevBtn');
    const nextBtn = document.getElementById('bookNextBtn');
    const spreadPrevBtn = document.getElementById('bookSpreadPrev');
    const spreadNextBtn = document.getElementById('bookSpreadNext');
    const closeBtn = document.getElementById('obraBookClose');

    let currentObra = null;
    let currentPages = [];
    let currentPageIdx = 0;
    let touchStartX = 0;
    let turnTimer = null;

    function getPhaseMeta(key) {
        return OBRAS_PHASES_META.find(p => p.key === key) || OBRAS_PHASES_META[0];
    }

    function buildObraPages(obra) {
        const pages = (obra.fases || []).map((fase, idx) => {
            const meta = getPhaseMeta(fase.key);
            return {
                type: 'phase',
                pageNum: idx + 1,
                label: meta.label,
                pct: meta.pct,
                fecha: fase.fecha,
                titulo: fase.titulo,
                descripcion: fase.descripcion,
                fotos: fase.fotos || [obra.imagenPrincipal]
            };
        });

        // Regla de obra en progreso: si no está al 100%, agregar página "Continuará..." después de la última registrada
        const lastPct = pages.length ? pages[pages.length - 1].pct : 0;
        if (!obra.completada && lastPct < 100) {
            const nextMeta = OBRAS_PHASES_META[pages.length] || OBRAS_PHASES_META[OBRAS_PHASES_META.length - 1];
            pages.push({
                type: 'continuara',
                pageNum: pages.length + 1,
                pct: lastPct,
                completedCount: pages.length,
                nextLabel: nextMeta ? nextMeta.label : 'Próxima fase'
            });
        }
        return pages;
    }

    function renderProgressEmblem(pct, label) {
        const radius = 26;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (pct / 100) * circumference;
        return `
            <div class="obra-progress-emblem" title="Progreso de obra: ${pct}%">
                <div class="emblem-ring-wrap">
                    <svg class="emblem-ring-svg" viewBox="0 0 62 62">
                        <circle class="emblem-ring-bg" cx="31" cy="31" r="${radius}"></circle>
                        <circle class="emblem-ring-fill" cx="31" cy="31" r="${radius}"
                            stroke-dasharray="${circumference.toFixed(2)}"
                            stroke-dashoffset="${offset.toFixed(2)}"></circle>
                    </svg>
                    <div class="emblem-logo-box">
                        <img src="assets/MARCA CORPORATIVA/a2.png" alt="ARQELA" class="emblem-logo-img">
                    </div>
                </div>
                <div class="emblem-pct-text">
                    <span class="emblem-pct-num">${pct}%</span>
                    <span class="emblem-pct-sub">${label || 'Avance'}</span>
                </div>
            </div>
        `;
    }

    function renderBookPage(direction = null) {
        if (!currentObra || !currentPages.length) return;

        if (direction && spreadEl) {
            if (turnTimer) clearTimeout(turnTimer);
            spreadEl.classList.remove('turning-next', 'turning-prev');
            const turnClass = direction === 'next' ? 'turning-next' : 'turning-prev';
            spreadEl.classList.add(turnClass);
            turnTimer = setTimeout(() => {
                spreadEl.classList.remove('turning-next', 'turning-prev');
            }, 220);
        }

        if (pageLeftEl) pageLeftEl.scrollTop = 0;
        if (pageRightEl) pageRightEl.scrollTop = 0;
        if (spreadEl) spreadEl.scrollTop = 0;

        const page = currentPages[currentPageIdx];
        const total = currentPages.length;

        if (page.type === 'continuara') {
            const roadmapHtml = OBRAS_PHASES_META.map((m, i) => {
                const done = i < page.completedCount;
                return `<div class="roadmap-step ${done ? '' : 'is-pending'}">
                    <span>${m.label}</span>
                    <span>${done ? `${m.pct}%` : 'Pendiente'}</span>
                </div>`;
            }).join('');

            pageLeftEl.innerHTML = `
                <div class="book-continuara-left">
                    <span class="book-entry-label">Línea de Avance · ${currentObra.nombre}</span>
                    <div class="book-continuara-roadmap">${roadmapHtml}</div>
                </div>
            `;
            pageRightEl.innerHTML = `
                <div class="book-entry-header">
                    <div class="book-entry-date-wrap">
                        <span class="book-entry-label">Estado del Registro</span>
                        <span class="book-entry-date">Obra en curso</span>
                    </div>
                    ${renderProgressEmblem(page.pct, 'Completado')}
                </div>
                <div class="book-continuara-right">
                    <h4 class="book-continuara-title">Continuará...</h4>
                    <p class="book-continuara-sub">Esta obra se encuentra actualmente en ejecución. Próxima etapa por documentar: <strong>${page.nextLabel}</strong>.</p>
                </div>
                <div class="book-entry-footer">
                    <span>${currentObra.nombre}</span>
                    <span>Pág. ${String(currentPageIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}</span>
                </div>
            `;
        } else {
            const fotos = page.fotos.length ? page.fotos : [currentObra.imagenPrincipal];
            pageLeftEl.innerHTML = `
                <div class="book-main-photo">
                    <img id="bookActivePhoto" src="${fotos[0]}" alt="${page.titulo}" onerror="this.src='assets/fondo.jpg'">
                </div>
                ${fotos.length > 1 ? `
                    <div class="book-photo-thumbs">
                        ${fotos.map((src, i) => `
                            <div class="book-photo-thumb ${i === 0 ? 'active' : ''}" data-photo="${src}">
                                <img src="${src}" alt="Registro ${i + 1}" onerror="this.src='assets/fondo.jpg'">
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            `;

            const activePhotoEl = pageLeftEl.querySelector('#bookActivePhoto');
            pageLeftEl.querySelectorAll('.book-photo-thumb').forEach(thumb => {
                thumb.addEventListener('click', () => {
                    if (activePhotoEl) activePhotoEl.src = thumb.getAttribute('data-photo');
                    pageLeftEl.querySelectorAll('.book-photo-thumb').forEach(t => t.classList.remove('active'));
                    thumb.classList.add('active');
                });
            });

            pageRightEl.innerHTML = `
                <div class="book-entry-header">
                    <div class="book-entry-date-wrap">
                        <span class="book-entry-label">Fecha de Registro</span>
                        <span class="book-entry-date">${page.fecha}</span>
                    </div>
                    ${renderProgressEmblem(page.pct, 'Progreso')}
                </div>
                <div class="book-entry-body">
                    <span class="book-phase-kicker">Página ${String(page.pageNum).padStart(2, '0')} · ${page.label}</span>
                    <h4 class="book-phase-title">${page.titulo}</h4>
                    <p class="book-phase-desc">${page.descripcion}</p>
                </div>
                <div class="book-entry-footer">
                    <span>${currentObra.nombre} · ${currentObra.ubicacion}</span>
                    <span>Pág. ${String(currentPageIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}</span>
                </div>
            `;
        }

        const atStart = currentPageIdx === 0;
        const atEnd = currentPageIdx >= total - 1;
        if (prevBtn) prevBtn.disabled = atStart;
        if (nextBtn) nextBtn.disabled = atEnd;
        if (spreadPrevBtn) spreadPrevBtn.disabled = atStart;
        if (spreadNextBtn) spreadNextBtn.disabled = atEnd;

        if (paginationEl) {
            paginationEl.innerHTML = currentPages.map((p, idx) => `
                <button type="button" class="book-page-dot ${idx === currentPageIdx ? 'active' : ''}" data-page="${idx}">
                    ${p.type === 'continuara' ? '···' : idx + 1}
                </button>
            `).join('');
            paginationEl.querySelectorAll('.book-page-dot').forEach(dot => {
                dot.addEventListener('click', () => {
                    const targetIdx = parseInt(dot.getAttribute('data-page'), 10);
                    if (targetIdx !== currentPageIdx) {
                        const dir = targetIdx > currentPageIdx ? 'next' : 'prev';
                        currentPageIdx = targetIdx;
                        renderBookPage(dir);
                    }
                });
            });
        }
    }

    function openObraBook(obra) {
        currentObra = obra;
        currentPages = buildObraPages(obra);
        currentPageIdx = 0;

        if (bookTitleEl) bookTitleEl.textContent = obra.nombre;
        if (bookStatusEl) bookStatusEl.textContent = `${obra.issue} · ${obra.estadoActual}`;

        renderBookPage();
        modalEl.classList.add('active');
        modalEl.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeObraBook() {
        modalEl.classList.remove('active');
        modalEl.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    // Render magazine editorial list
    listEl.innerHTML = '';
    OBRAS_DATA.forEach(obra => {
        const card = document.createElement('article');
        card.className = 'obra-magazine-card';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Abrir diario de obra de ${obra.nombre}`);

        const registeredCount = (obra.fases || []).length;
        const pct = registeredCount ? getPhaseMeta(obra.fases[registeredCount - 1].key).pct : 0;

        card.innerHTML = `
            <div class="obra-mag-media">
                <img src="${obra.imagenPrincipal}" alt="${obra.nombre}" onerror="this.src='assets/fondo.jpg'">
                <span class="obra-mag-issue">${obra.issue}</span>
            </div>
            <div class="obra-mag-body">
                <div class="obra-mag-meta">
                    <span class="obra-mag-location">${obra.ubicacion}</span>
                    <span class="obra-status-pill ${obra.completada ? 'is-done' : 'is-progress'}">${obra.estadoActual}</span>
                </div>
                <h3 class="obra-mag-title">${obra.nombre}</h3>
                <p class="obra-mag-desc">${obra.descripcionBreve}</p>
                <div class="obra-mag-footer">
                    <span class="obra-mag-cta">Abrir diario de obra <i class="fas fa-arrow-right"></i></span>
                    <span class="obra-mag-phase-mini">${pct}% completado · ${registeredCount} de 4 fases</span>
                </div>
            </div>
        `;

        card.addEventListener('click', () => openObraBook(obra));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openObraBook(obra);
            }
        });
        listEl.appendChild(card);
    });

    function stepBookPage(delta) {
        const targetIdx = currentPageIdx + delta;
        if (targetIdx < 0 || targetIdx >= currentPages.length) return;
        currentPageIdx = targetIdx;
        renderBookPage(delta > 0 ? 'next' : 'prev');
    }

    [prevBtn, spreadPrevBtn].forEach(btn => {
        if (btn) btn.addEventListener('click', (e) => {
            e.stopPropagation();
            stepBookPage(-1);
        });
    });
    [nextBtn, spreadNextBtn].forEach(btn => {
        if (btn) btn.addEventListener('click', (e) => {
            e.stopPropagation();
            stepBookPage(1);
        });
    });
    if (closeBtn) closeBtn.addEventListener('click', closeObraBook);
    modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl) closeObraBook();
    });
    modalEl.addEventListener('touchstart', (e) => {
        if (e.changedTouches && e.changedTouches.length) {
            touchStartX = e.changedTouches[0].screenX;
        }
    }, { passive: true });
    modalEl.addEventListener('touchend', (e) => {
        if (!modalEl.classList.contains('active') || !e.changedTouches || !e.changedTouches.length) return;
        const deltaX = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(deltaX) > 50) {
            if (deltaX < 0 && currentPageIdx < currentPages.length - 1) {
                currentPageIdx++;
                renderBookPage('next');
            } else if (deltaX > 0 && currentPageIdx > 0) {
                currentPageIdx--;
                renderBookPage('prev');
            }
        }
    }, { passive: true });
    document.addEventListener('keydown', (e) => {
        if (!modalEl.classList.contains('active')) return;
        if (e.key === 'Escape') closeObraBook();
        else if (e.key === 'ArrowLeft' && currentPageIdx > 0) {
            currentPageIdx--;
            renderBookPage('prev');
        } else if (e.key === 'ArrowRight' && currentPageIdx < currentPages.length - 1) {
            currentPageIdx++;
            renderBookPage('next');
        }
    });
}
document.addEventListener('DOMContentLoaded', initObrasJournal);

// ==========================================================================
// 9. SECCIÓN ESTUDIO (WORKSHOPS, SEMINARIOS, LIBROS, BLOGS)
// ==========================================================================
const ESTUDIO_DATA = [
    {
        id: 'ws-tectonica',
        category: 'workshops',
        categoryLabel: 'Workshops',
        title: 'Taller de Tectónica Andina y Hormigón',
        fecha: '18 Octubre 2025',
        summary: 'Exploración experimental de encofrados, pigmentos minerales y prefabricación ligera en altura.',
        desc: 'Workshop intensivo de cuatro días enfocado en la experimentación material con hormigón visto, agregados locales y sistemas de encofrado modulares adaptados a la topografía de La Paz.',
        img: 'assets/PROJECT1.png'
    },
    {
        id: 'ws-luz-materia',
        category: 'workshops',
        categoryLabel: 'Workshops',
        title: 'Workshop Luz, Sombra y Atmósfera',
        fecha: '02 Agosto 2025',
        summary: 'Laboratorio de maquetas a escala real y análisis heliodón para vivienda colectiva.',
        desc: 'Jornada práctica de diseño bioclimático donde los participantes ensayan aperturas cenitales, celosías y reflejos indirectos en modelos físicos.',
        img: 'assets/ESDENKA/4.jpg'
    },
    {
        id: 'sem-ciudad-altura',
        category: 'seminarios',
        categoryLabel: 'Seminarios',
        title: 'Seminario Arquitectura en Altura',
        fecha: '14 Junio 2025',
        summary: 'Ciclo de ponencias sobre densidad urbana, infraestructura verde y resiliencia climática.',
        desc: 'Encuentro interdisciplinario con urbanistas e ingenieros estructurales dedicado a repensar la densificación sostenible en ciudades cordilleranas.',
        img: 'assets/PROJECT2.png'
    },
    {
        id: 'sem-patrimonio',
        category: 'seminarios',
        categoryLabel: 'Seminarios',
        title: 'Seminario Materia y Memoria',
        fecha: '22 Marzo 2025',
        summary: 'Diálogos sobre intervención contemporánea en tejidos históricos latinoamericanos.',
        desc: 'Mesa de análisis y conferencias sobre estrategias de acupuntura urbana y diálogo respetuoso entre preexistencias patrimoniales y nueva arquitectura.',
        img: 'assets/fondo.jpg'
    },
    {
        id: 'lib-silencio',
        category: 'libros',
        categoryLabel: 'Libros',
        title: 'Monografía: El Peso de lo Esencial',
        fecha: 'Edición 2025 · 240 págs.',
        summary: 'Compilación de ensayos, dibujos originales y planimetría comentada de 15 años de obra.',
        desc: 'Publicación editorial impresa en papel algodón que reúne bocetos fundacionales, fotografías de proceso constructivo y reflexiones sobre la práctica contemporánea de ARQELA.',
        img: 'assets/ESDENKA/3.jpg'
    },
    {
        id: 'lib-manual',
        category: 'libros',
        categoryLabel: 'Libros',
        title: 'Cuadernos Técnicos de Detalle Constructivo',
        fecha: 'Edición 2024 · Vol. II',
        summary: 'Guía gráfica de encuentros constructivos, carpinterías, impermeabilización y confort térmico.',
        desc: 'Manual de consulta para estudios y dirección de obra con detalles a escala 1:5 y 1:10 probados en proyectos construidos.',
        img: 'assets/ESDENKA/9.jpg'
    },
    {
        id: 'blog-sublime',
        category: 'blogs',
        categoryLabel: 'Blogs',
        title: 'Lo Sublime en la Escala Doméstica',
        fecha: '21 Mayo 2025 · 4 min lectura',
        summary: 'Algunas obras tienen el poder de detenernos y hacernos sentir más allá de lo meramente visual.',
        desc: 'Reflexión sobre cómo el silencio espacial, la proporción exacta de un vano y la honestidad material construyen momentos memorables en la vida cotidiana.',
        img: 'assets/ESDENKA/6.jpg'
    },
    {
        id: 'blog-esencial',
        category: 'blogs',
        categoryLabel: 'Blogs',
        title: 'Arquitectura que Trasciende el Tiempo',
        fecha: '01 Abril 2025 · 3 min lectura',
        summary: 'No es la novedad inmediata, sino la profundidad espacial la que da forma a lo que perdura.',
        desc: 'Apuntes críticos frente a las modas formales efímeras, reivindicando la permanencia, el confort pasivo y la pertinencia cultural de cada proyecto.',
        img: 'assets/ESDENKA/12.jpg'
    }
];

function initEstudioSection() {
    const gridEl = document.getElementById('estudioGrid');
    if (!gridEl) return;

    const filterBtns = document.querySelectorAll('#estudioCategoryFilters [data-estudio-filter]');
    const modalEl = document.getElementById('estudioModal');
    const modalClose = document.getElementById('estudioModalClose');
    const modalImg = document.getElementById('estudioModalImg');
    const modalTitle = document.getElementById('estudioModalTitle');
    const modalMeta = document.getElementById('estudioModalMeta');
    const modalDesc = document.getElementById('estudioModalDesc');
    const modalDate = document.getElementById('estudioModalDate');

    function openEstudioModal(item) {
        if (!modalEl) return;
        if (modalImg) modalImg.src = item.img;
        if (modalTitle) modalTitle.textContent = item.title;
        if (modalMeta) modalMeta.textContent = item.categoryLabel;
        if (modalDesc) modalDesc.textContent = item.desc;
        if (modalDate) modalDate.textContent = item.fecha;
        modalEl.classList.add('active');
        modalEl.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeEstudioModal() {
        if (!modalEl) return;
        modalEl.classList.remove('active');
        modalEl.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function renderEstudioCards(categoryFilter = 'all') {
        gridEl.innerHTML = '';
        const items = categoryFilter === 'all'
            ? ESTUDIO_DATA
            : ESTUDIO_DATA.filter(i => i.category === categoryFilter);

        items.forEach(item => {
            const card = document.createElement('article');
            card.className = 'estudio-card';
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'button');
            card.innerHTML = `
                <div class="estudio-card-media">
                    <img src="${item.img}" alt="${item.title}" loading="lazy" onerror="this.src='assets/fondo.jpg'">
                    <div class="estudio-hover-header">
                        <div class="estudio-hover-inner">
                            <span class="estudio-hover-cat">${item.categoryLabel}</span>
                            <h4 class="estudio-hover-title">${item.title}</h4>
                            <p class="estudio-hover-meta">${item.summary}</p>
                        </div>
                    </div>
                </div>
                <div class="estudio-card-caption">
                    <span class="estudio-card-cat-tag">${item.categoryLabel}</span>
                    <p class="news-text"><strong>${item.title}:</strong> ${item.summary}</p>
                    <span class="news-date">${item.fecha}</span>
                </div>
            `;
            card.addEventListener('click', () => openEstudioModal(item));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openEstudioModal(item);
                }
            });
            gridEl.appendChild(card);
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderEstudioCards(btn.getAttribute('data-estudio-filter') || 'all');
        });
    });

    if (modalClose) modalClose.addEventListener('click', closeEstudioModal);
    if (modalEl) {
        modalEl.addEventListener('click', (e) => {
            if (e.target === modalEl) closeEstudioModal();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalEl && modalEl.classList.contains('active')) {
            closeEstudioModal();
        }
    });

    renderEstudioCards('all');
}
document.addEventListener('DOMContentLoaded', initEstudioSection);

// ==========================================================================
// 10. DETALLE DE CONCURSO (2 BLOQUES: IDEA FUERZA | PLANOS + GALERÍA REUTILIZABLE)
// ==========================================================================
function initConcursoDetailSection() {
    const sectionEl = document.getElementById('concurso-detail-section');
    if (!sectionEl) return;

    const params = new URLSearchParams(window.location.search);
    const imgSrc = params.get('img') || 'assets/PROJECT2.png';
    const title = params.get('title') || 'PARQUE URBANO NUBE';
    const altImg = imgSrc.includes('PROJECT2') ? 'assets/PROJECT1.png' : 'assets/PROJECT2.png';

    const titleEl = document.getElementById('concursoTitle');
    const badgeEl = document.getElementById('concursoBadgeLabel');
    const descEl = document.getElementById('concursoDesc');
    const countEl = document.getElementById('concursoGalleryCount');
    const galleryContainer = document.getElementById('concursoSquareMosaicGallery');
    const tabBtns = document.querySelectorAll('[data-concurso-stage]');

    if (titleEl) titleEl.textContent = title;
    document.title = `ARQELA | ${title}`;

    const concursoStages = {
        'idea-fuerza': {
            badge: 'IDEA FUERZA · CONCEPTO DE CONCURSO',
            desc: 'Estrategia conceptual del concurso: respuesta bioclimática al contexto urbano, esquemas de implantación, lectura paisajística y diagramas de intención arquitectónica.',
            images: [
                { src: imgSrc, label: 'Diagrama Principal de Idea Fuerza' },
                { src: altImg, label: 'Esquema Volumétrico y Flujos' },
                { src: 'assets/fondo.jpg', label: 'Relación Urbana y Paisaje' },
                { src: 'assets/ESDENKA/4.jpg', label: 'Atmósfera Espacial Propuesta' }
            ]
        },
        'planos': {
            badge: 'PLANOS · PLANIMETRÍA DE CONCURSO',
            desc: 'Documentación técnica presentada al certamen: plantas de conjunto, zonificación programática, cortes longitudinales, secciones constructivas y láminas de detalle.',
            images: [
                { src: altImg, label: 'Planta General de Concurso' },
                { src: imgSrc, label: 'Corte Bioclimático y Secciones' },
                { src: 'assets/fondo.jpg', label: 'Elevaciones Urbanas' },
                { src: 'assets/ESDENKA/3.jpg', label: 'Detalle de Espacios Públicos' }
            ]
        }
    };

    const lightbox = createLightboxController();

    function selectConcursoStage(stageKey, scroll = false) {
        const data = concursoStages[stageKey] || concursoStages['idea-fuerza'];
        if (badgeEl) badgeEl.textContent = data.badge;
        if (descEl) descEl.textContent = data.desc;
        if (countEl) countEl.textContent = `${data.images.length} IMÁGENES`;

        document.querySelectorAll('.stage-tab-btn[data-concurso-stage]').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-concurso-stage') === stageKey);
        });

        // Reutiliza exactamente el mismo componente de galería cuadrado + mosaico
        renderSquareMosaicGallery({
            container: galleryContainer,
            images: data.images,
            onOpenLightbox: lightbox.open
        });

        if (scroll) {
            sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const isCoverTile = btn.classList.contains('deep-nav-item');
            selectConcursoStage(btn.getAttribute('data-concurso-stage'), isCoverTile);
        });
    });

    selectConcursoStage('idea-fuerza', false);
}
document.addEventListener('DOMContentLoaded', initConcursoDetailSection);

/* --- SOMOS: DATOS Y TARJETAS DEL EQUIPO --- */
// Constante editable para actualizar integrantes, fotografías y enlaces sociales
const EQUIPO_DATA = [
    {
        nombre: 'Arq. Sebastián Fernández de Córdova',
        cargo: 'Director de Arquitectura',
        foto: 'assets/equipo2.png',
        redes: {
            instagram: 'https://www.instagram.com/sebastian_placeholder/',
            linkedin: 'https://www.linkedin.com/in/sebastian-placeholder/',
            facebook: 'https://www.facebook.com/sebastian.placeholder'
        }
    },
    {
        nombre: 'Arq. Erika Peinado Vaca Diez',
        cargo: 'Arquitecta Senior de Diseño',
        foto: 'assets/fondo.jpg',
        redes: {
            instagram: 'https://www.instagram.com/erika_placeholder/',
            linkedin: 'https://www.linkedin.com/in/erika-placeholder/'
        }
    },
    {
        nombre: 'Arq. Mariano Donoso Rea',
        cargo: 'Coordinador de Proyectos',
        foto: 'assets/fondo.jpg',
        redes: {
            instagram: 'https://www.instagram.com/mariano_placeholder/',
            linkedin: 'https://www.linkedin.com/in/mariano-placeholder/',
            tiktok: 'https://www.tiktok.com/@mariano_placeholder'
        }
    },
    {
        nombre: 'Arq. Carolina Souto',
        cargo: 'Arquitectura y Desarrollo Técnico',
        foto: 'assets/fondo.jpg',
        redes: {
            instagram: 'https://www.instagram.com/carolina_placeholder/',
            linkedin: 'https://www.linkedin.com/in/carolina-placeholder/'
        }
    },
    {
        nombre: 'Arq. Estefani Mendoza',
        cargo: 'Diseño Espacial e Interiorismo',
        foto: 'assets/fondo.jpg',
        redes: {
            instagram: 'https://www.instagram.com/estefani_placeholder/',
            tiktok: 'https://www.tiktok.com/@estefani_placeholder'
        }
    },
    {
        nombre: 'Ing. Luis El-Hage',
        cargo: 'Dirección de Ingeniería y Obra',
        foto: 'assets/fondo.jpg',
        redes: {
            linkedin: 'https://www.linkedin.com/in/luis-placeholder/',
            facebook: 'https://www.facebook.com/luis.placeholder'
        }
    }
];

const EQUIPO_SOCIAL_META = {
    instagram: { label: 'Instagram', icon: 'fab fa-instagram' },
    facebook: { label: 'Facebook', icon: 'fab fa-facebook-f' },
    linkedin: { label: 'LinkedIn', icon: 'fab fa-linkedin-in' },
    tiktok: { label: 'TikTok', icon: 'fab fa-tiktok' }
};

function createEquipoCard(member) {
    const card = document.createElement('article');
    card.className = 'equipo-card';

    const socialLinks = Object.entries(member.redes || {})
        .filter(([, url]) => Boolean(url))
        .map(([network, url]) => {
            const meta = EQUIPO_SOCIAL_META[network] || { label: network, icon: 'fas fa-link' };
            return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="equipo-social-link" aria-label="${meta.label} de ${member.nombre}" title="${meta.label}"><i class="${meta.icon}" aria-hidden="true"></i></a>`;
        })
        .join('');

    card.innerHTML = `
        <div class="equipo-card-photo">
            <img src="${member.foto}" alt="${member.nombre}" loading="lazy">
        </div>
        <div class="equipo-card-body">
            <header class="equipo-card-header">
                <h4 class="equipo-card-name">${member.nombre}</h4>
                <span class="equipo-card-role">${member.cargo}</span>
            </header>
            <div class="equipo-card-socials">${socialLinks}</div>
        </div>
    `;
    return card;
}

function initSomosEquipo() {
    const grid = document.getElementById('somosEquipoGrid');
    if (!grid) return;

    grid.innerHTML = '';
    EQUIPO_DATA.forEach(member => {
        grid.appendChild(createEquipoCard(member));
    });
}
document.addEventListener('DOMContentLoaded', initSomosEquipo);

