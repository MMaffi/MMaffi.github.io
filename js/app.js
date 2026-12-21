/* ==========================================================================
   MMaffi Portfolio — Unified High-Performance Application Controller
   - Single passive rAF scroll handler (cached metrics, pure GPU transforms)
   - IntersectionObserver nav spy & reveal animations (zero layout thrashing)
   - Bilingual i18n engine (PT-BR / EN-US) with localStorage persistence
   - Deep links for Technical Case Study Modals (#projeto=<id> / #project=<id>)
   - Cached GitHub stats, accessible mobile drawer, IDE code tabs, project
     filters, contact helpers, async form, PWA Service Worker & Easter Egg
   ========================================================================== */

(() => {
    'use strict';

    const RING_CIRCUMFERENCE = 2 * Math.PI * 22; // r=22 => 138.23
    const MOBILE_DRAWER_BREAKPOINT = 1040;
    const GH_CACHE_KEY = 'mmaffi_gh_profile_v1';
    const GH_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

    // Shared state
    let currentLang = 'pt';
    let scrollLockCount = 0;
    let refreshProjectCount = () => {};
    let refreshOpenModal = () => {};
    let openModalByKey = () => {};

    function setBodyScrollLock(locked) {
        if (locked) {
            scrollLockCount++;
            document.body.style.overflow = 'hidden';
        } else {
            scrollLockCount = Math.max(0, scrollLockCount - 1);
            if (scrollLockCount === 0) {
                document.body.style.overflow = '';
            }
        }
    }

    function t(path) {
        const dict = window.PORTFOLIO_I18N && window.PORTFOLIO_I18N[currentLang];
        if (!dict) return '';
        return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : ''), dict);
    }

    document.addEventListener('DOMContentLoaded', () => {
        initTheme();
        initScrollController();
        initNavSpy();
        initRevealAnimations();
        initMobileMenu();
        initCodeShowcase();
        initProjectsSection();
        initProjectModal();
        initI18n();
        initDeepLinks();
        initGitHubStats();
        initContactHelpers();
        initFooterExtras();
        initServiceWorker();
    });

    /* ----------------------------------------------------------------------
       Toast & Clipboard Helpers
       ---------------------------------------------------------------------- */
    let toastTimer = null;
    function showToast(message) {
        const toast = document.getElementById('toast-notification');
        if (!toast) return;
        const textEl = toast.querySelector('.toast-text');
        if (textEl) textEl.textContent = message;

        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('is-visible');
        }, 3200);
    }

    async function copyToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    }

    function bindTablistKeyboard(buttons) {
        const list = Array.from(buttons);
        if (list.length < 2) return;

        list.forEach((btn, idx) => {
            btn.addEventListener('keydown', (e) => {
                let nextIdx = -1;
                if (e.key === 'ArrowRight') nextIdx = (idx + 1) % list.length;
                else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + list.length) % list.length;
                else if (e.key === 'Home') nextIdx = 0;
                else if (e.key === 'End') nextIdx = list.length - 1;

                if (nextIdx !== -1) {
                    e.preventDefault();
                    list[nextIdx].focus();
                    list[nextIdx].click();
                }
            });
        });
    }

    /* ----------------------------------------------------------------------
       0. Bilingual i18n Engine (PT-BR / EN-US)
       ---------------------------------------------------------------------- */
    function initI18n() {
        const langButtons = document.querySelectorAll('[data-lang-switch]');
        if (!window.PORTFOLIO_I18N) return;

        const detectInitialLang = () => {
            try {
                const params = new URLSearchParams(window.location.search);
                const qLang = params.get('lang');
                if (qLang === 'en' || qLang === 'pt') return qLang;

                const saved = localStorage.getItem('lang');
                if (saved === 'en' || saved === 'pt') return saved;
            } catch (_) {}
            return document.documentElement.lang === 'en-US' ? 'en' : 'pt';
        };

        const applyLanguage = (lang, announce) => {
            currentLang = lang === 'en' ? 'en' : 'pt';
            document.documentElement.lang = currentLang === 'en' ? 'en-US' : 'pt-BR';

            try {
                localStorage.setItem('lang', currentLang);
            } catch (_) {}

            // Page metadata
            const metaTitle = t('meta.title');
            if (metaTitle) document.title = metaTitle;
            const metaDesc = document.querySelector('meta[name="description"]');
            const descVal = t('meta.description');
            if (metaDesc && descVal) metaDesc.setAttribute('content', descVal);

            // Text-only bindings
            document.querySelectorAll('[data-i18n]').forEach((el) => {
                const val = t(el.getAttribute('data-i18n'));
                if (val) el.textContent = val;
            });

            // Controlled HTML bindings (bold/gradient/inline-link tags)
            document.querySelectorAll('[data-i18n-html]').forEach((el) => {
                const val = t(el.getAttribute('data-i18n-html'));
                if (val) el.innerHTML = val;
            });

            // Placeholders
            document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
                const val = t(el.getAttribute('data-i18n-placeholder'));
                if (val) el.setAttribute('placeholder', val);
            });

            // Aria labels
            document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
                const val = t(el.getAttribute('data-i18n-aria'));
                if (val) el.setAttribute('aria-label', val);
            });

            // Contact subject pills localized payloads
            document.querySelectorAll('.subject-pill[data-i18n-subject]').forEach((pill) => {
                const subVal = t(pill.getAttribute('data-i18n-subject'));
                const phVal = t(pill.getAttribute('data-i18n-ph'));
                if (subVal) pill.setAttribute('data-subject', subVal);
                if (phVal) pill.setAttribute('data-placeholder', phVal);
            });

            // Hero CV button automatic PDF language matching
            const heroCv = document.getElementById('hero-cv-btn');
            const cvHref = t('hero.cvHref');
            if (heroCv && cvHref) heroCv.setAttribute('href', cvHref);

            // Sync toggle UI active states
            langButtons.forEach((btn) => {
                const active = btn.getAttribute('data-lang-switch') === currentLang;
                btn.classList.toggle('is-active', active);
                btn.setAttribute('aria-pressed', String(active));
            });

            // Sync theme button aria-label
            const themeBtn = document.getElementById('theme-toggle');
            if (themeBtn) {
                const isLight = document.documentElement.classList.contains('light-mode');
                themeBtn.setAttribute('aria-label', isLight ? t('nav.themeDark') : t('nav.themeLight'));
            }

            // Refresh dynamic counters & open modal if active
            refreshProjectCount();
            refreshOpenModal();

            if (announce) {
                showToast(t('toast.langSwitched'));
            }
        };

        langButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const nextLang = btn.getAttribute('data-lang-switch');
                if (nextLang && nextLang !== currentLang) {
                    applyLanguage(nextLang, true);
                }
            });
        });

        applyLanguage(detectInitialLang(), false);
    }

    /* ----------------------------------------------------------------------
       1. Theme Manager (synced on <html> to prevent FOUC)
       ---------------------------------------------------------------------- */
    function initTheme() {
        const root = document.documentElement;
        const toggleBtn = document.getElementById('theme-toggle');
        const metaTheme = document.querySelector('meta[name="theme-color"]');

        const syncUI = (isLight) => {
            root.classList.toggle('light-mode', isLight);
            if (metaTheme) {
                metaTheme.setAttribute('content', isLight ? '#f8fafc' : '#07080d');
            }
            if (toggleBtn) {
                toggleBtn.innerHTML = isLight
                    ? '<i class="fas fa-sun" aria-hidden="true"></i>'
                    : '<i class="fas fa-moon" aria-hidden="true"></i>';
                const label = isLight
                    ? (t('nav.themeDark') || 'Ativar modo escuro')
                    : (t('nav.themeLight') || 'Ativar modo claro');
                toggleBtn.setAttribute('aria-label', label);
            }
        };

        syncUI(root.classList.contains('light-mode'));

        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                document.body.classList.add('theme-transitioning');
                const nextLight = !root.classList.contains('light-mode');
                syncUI(nextLight);
                try {
                    localStorage.setItem('theme', nextLight ? 'light-mode' : 'dark-mode');
                } catch (_) {}
                window.setTimeout(() => {
                    document.body.classList.remove('theme-transitioning');
                }, 300);
            });
        }
    }

    /* ----------------------------------------------------------------------
       2. Single Passive rAF Scroll Controller (Zero Layout Thrashing)
       ---------------------------------------------------------------------- */
    function initScrollController() {
        const header = document.getElementById('site-header');
        const progressBar = document.getElementById('scroll-progress');
        const backToTopBtn = document.getElementById('back-to-top');
        const backToTopRing = document.getElementById('back-to-top-ring');

        let maxScroll = 1;
        let rafPending = false;
        let lastScrolledState = false;
        let lastTopVisibleState = false;

        const measureMaxScroll = () => {
            maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        };

        const updateFrame = () => {
            rafPending = false;
            const y = window.scrollY;
            const ratio = Math.min(1, Math.max(0, y / maxScroll));

            if (progressBar) {
                progressBar.style.transform = `scaleX(${ratio})`;
            }

            const isScrolled = y > 40;
            if (header && isScrolled !== lastScrolledState) {
                header.classList.toggle('is-scrolled', isScrolled);
                lastScrolledState = isScrolled;
            }

            const showTopBtn = y > 360;
            if (backToTopBtn && showTopBtn !== lastTopVisibleState) {
                backToTopBtn.classList.toggle('is-visible', showTopBtn);
                lastTopVisibleState = showTopBtn;
            }

            if (backToTopRing && showTopBtn) {
                const offset = RING_CIRCUMFERENCE * (1 - ratio);
                backToTopRing.style.strokeDashoffset = offset.toFixed(2);
            }
        };

        const scheduleUpdate = () => {
            if (!rafPending) {
                rafPending = true;
                window.requestAnimationFrame(updateFrame);
            }
        };

        measureMaxScroll();
        updateFrame();

        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener(
            'resize',
            () => {
                measureMaxScroll();
                scheduleUpdate();
            },
            { passive: true }
        );

        if ('ResizeObserver' in window) {
            const ro = new ResizeObserver(() => {
                measureMaxScroll();
                scheduleUpdate();
            });
            ro.observe(document.body);
        }

        if (backToTopBtn) {
            backToTopBtn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

    /* ----------------------------------------------------------------------
       3. Active Navigation Highlight via IntersectionObserver
       ---------------------------------------------------------------------- */
    function initNavSpy() {
        const sections = document.querySelectorAll('main section[id]');
        const navLinks = Array.from(document.querySelectorAll('.nav-menu .nav-link[href^="#"]'));
        if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

        const linkMap = new Map();
        navLinks.forEach((link) => {
            const id = link.getAttribute('href').slice(1);
            linkMap.set(id, link);
        });

        const sectionAlias = {
            services: 'cta',
            partners: 'contact'
        };

        let activeId = 'home';
        const setActive = (rawId) => {
            const id = linkMap.has(rawId) ? rawId : sectionAlias[rawId];
            if (!id || id === activeId || !linkMap.has(id)) return;
            activeId = id;
            navLinks.forEach((link) => link.classList.remove('active'));
            linkMap.get(id).classList.add('active');
        };

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActive(entry.target.id);
                    }
                });
            },
            {
                rootMargin: '-28% 0px -58% 0px',
                threshold: 0
            }
        );

        sections.forEach((sec) => observer.observe(sec));
    }

    /* ----------------------------------------------------------------------
       4. Performant Scroll Reveal Animations
       ---------------------------------------------------------------------- */
    function initRevealAnimations() {
        const elements = document.querySelectorAll('.reveal:not(.is-visible)');
        if (!elements.length) return;

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced || !('IntersectionObserver' in window)) {
            elements.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.06,
                rootMargin: '0px 0px -28px 0px'
            }
        );

        elements.forEach((el) => observer.observe(el));
    }

    /* ----------------------------------------------------------------------
       5. Accessible Mobile Drawer Menu
       ---------------------------------------------------------------------- */
    function initMobileMenu() {
        const btn = document.getElementById('mobile-menu-btn');
        const closeBtn = document.getElementById('mobile-menu-close');
        const menu = document.getElementById('nav-menu');
        const backdrop = document.getElementById('mobile-backdrop');
        if (!btn || !menu) return;

        let isOpen = false;

        const setOpen = (open) => {
            if (open === isOpen) return;
            isOpen = open;
            menu.classList.toggle('is-open', open);
            if (backdrop) backdrop.classList.toggle('is-open', open);
            btn.setAttribute('aria-expanded', String(open));
            btn.setAttribute(
                'aria-label',
                open ? (t('nav.closeMenu') || 'Fechar menu') : (t('nav.openMenu') || 'Abrir menu')
            );
            btn.innerHTML = open
                ? '<i class="fas fa-times" aria-hidden="true"></i>'
                : '<i class="fas fa-bars" aria-hidden="true"></i>';
            setBodyScrollLock(open);

            if (open && closeBtn) {
                closeBtn.focus();
            }
        };

        btn.addEventListener('click', () => setOpen(!isOpen));

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                setOpen(false);
                btn.focus();
            });
        }

        if (backdrop) {
            backdrop.addEventListener('click', () => setOpen(false));
        }

        menu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setOpen(false));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isOpen) {
                setOpen(false);
                btn.focus();
            }
        });

        window.addEventListener(
            'resize',
            () => {
                if (isOpen && window.innerWidth > MOBILE_DRAWER_BREAKPOINT) {
                    setOpen(false);
                }
            },
            { passive: true }
        );
    }

    /* ----------------------------------------------------------------------
       6. Hero Interactive Code Showcase
       ---------------------------------------------------------------------- */
    function initCodeShowcase() {
        const tabs = document.querySelectorAll('.code-tab');
        const panels = document.querySelectorAll('.code-panel');
        const copyBtn = document.getElementById('copy-code-btn');

        bindTablistKeyboard(tabs);

        tabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const target = tab.getAttribute('data-code-tab');
                tabs.forEach((tEl) => {
                    tEl.classList.remove('active');
                    tEl.setAttribute('aria-selected', 'false');
                });
                panels.forEach((p) => p.classList.remove('active'));

                tab.classList.add('active');
                tab.setAttribute('aria-selected', 'true');
                if (typeof tab.scrollIntoView === 'function') {
                    tab.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
                }

                const activePanel = document.getElementById(`code-panel-${target}`);
                if (activePanel) activePanel.classList.add('active');
            });
        });

        if (copyBtn) {
            copyBtn.addEventListener('click', async () => {
                const activePanel = document.querySelector('.code-panel.active');
                if (!activePanel) return;

                const lines = Array.from(activePanel.querySelectorAll('.code-text')).map((el) => {
                    const prefix = el.classList.contains('indent-2')
                        ? '    '
                        : el.classList.contains('indent-1')
                            ? '  '
                            : '';
                    return prefix + el.textContent.trim();
                });

                try {
                    await copyToClipboard(lines.join('\n'));
                    copyBtn.innerHTML = '<i class="fas fa-check" style="color: #34d399;" aria-hidden="true"></i>';
                    showToast(t('toast.codeCopied') || 'Trecho de código copiado!');
                    setTimeout(() => {
                        copyBtn.innerHTML = '<i class="fas fa-copy" aria-hidden="true"></i>';
                    }, 1800);
                } catch (_) {
                    showToast(t('toast.codeFailed') || 'Não foi possível copiar o trecho.');
                }
            });
        }
    }

    /* ----------------------------------------------------------------------
       7. Projects Category Filter + Debounced Instant Search
       ---------------------------------------------------------------------- */
    function initProjectsSection() {
        const tabButtons = document.querySelectorAll('.filter-tabs .tab-btn');
        const cards = Array.from(document.querySelectorAll('#projects-grid .project-card'));
        const searchInput = document.getElementById('project-search-input');
        const searchClear = document.getElementById('project-search-clear');
        const emptyState = document.getElementById('projects-empty-state');
        const resetBtn = document.getElementById('reset-project-filters');
        const countLabel = document.getElementById('projects-count-label');

        if (!cards.length) return;

        bindTablistKeyboard(tabButtons);

        const counts = { all: cards.length };
        cards.forEach((card) => {
            const cat = card.getAttribute('data-category') || 'web';
            counts[cat] = (counts[cat] || 0) + 1;
        });
        tabButtons.forEach((btn) => {
            const filter = btn.getAttribute('data-filter');
            const badge = btn.querySelector('.tab-count');
            if (badge) badge.textContent = String(counts[filter] || 0);
        });

        let currentCategory = 'all';
        let currentQuery = '';
        let lastVisibleCount = cards.length;

        const updateCountText = () => {
            if (!countLabel) return;
            const prefix = t('proj.countPrefix') || 'Exibindo';
            const ofWord = t('proj.countOf') || 'de';
            const suffix = t('proj.countSuffix') || 'projetos';
            countLabel.textContent = `${prefix} ${lastVisibleCount} ${ofWord} ${cards.length} ${suffix}`;
        };

        refreshProjectCount = updateCountText;

        const applyFilters = () => {
            const q = currentQuery.trim().toLowerCase();
            let visible = 0;

            cards.forEach((el) => {
                const category = el.getAttribute('data-category') || 'web';
                const matchCat = currentCategory === 'all' || category === currentCategory;
                const matchQuery = !q || el.textContent.toLowerCase().includes(q);
                const show = matchCat && matchQuery;
                el.classList.toggle('is-hidden', !show);
                if (show) {
                    el.classList.add('is-visible');
                    visible++;
                }
            });

            lastVisibleCount = visible;
            updateCountText();

            if (emptyState) {
                emptyState.classList.toggle('is-visible', visible === 0);
            }
        };

        tabButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const next = btn.getAttribute('data-filter');
                if (next === currentCategory) return;
                currentCategory = next;
                tabButtons.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle('active', active);
                    b.setAttribute('aria-selected', String(active));
                });
                applyFilters();
            });
        });

        if (searchInput) {
            let debounceTimer = null;
            searchInput.addEventListener('input', (e) => {
                currentQuery = e.target.value;
                if (searchClear) {
                    searchClear.classList.toggle('is-visible', currentQuery.length > 0);
                }
                clearTimeout(debounceTimer);
                debounceTimer = setTimeout(applyFilters, 110);
            });
        }

        if (searchClear && searchInput) {
            searchClear.addEventListener('click', () => {
                searchInput.value = '';
                currentQuery = '';
                searchClear.classList.remove('is-visible');
                searchInput.focus();
                applyFilters();
            });
        }

        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                currentCategory = 'all';
                currentQuery = '';
                if (searchInput) searchInput.value = '';
                if (searchClear) searchClear.classList.remove('is-visible');
                tabButtons.forEach((b) => {
                    const isAll = b.getAttribute('data-filter') === 'all';
                    b.classList.toggle('active', isAll);
                    b.setAttribute('aria-selected', String(isAll));
                });
                applyFilters();
            });
        }
    }

    /* ----------------------------------------------------------------------
       8. Technical Case Study Modal (Bilingual + Deep Link Share)
       ---------------------------------------------------------------------- */
    function initProjectModal() {
        const overlay = document.getElementById('project-modal');
        const dialog = overlay ? overlay.querySelector('.modal-dialog') : null;
        const scrollBody = document.getElementById('modal-scroll-area');
        const closeBtn = document.getElementById('project-modal-close');
        const imgEl = document.getElementById('modal-project-image');
        const badgeEl = document.getElementById('modal-project-badge');
        const titleEl = document.getElementById('modal-project-title');
        const taglineEl = document.getElementById('modal-project-tagline');
        const metaEl = document.getElementById('modal-project-meta');
        const descEl = document.getElementById('modal-project-desc');
        const highlightsEl = document.getElementById('modal-project-highlights');
        const techEl = document.getElementById('modal-project-tech');
        const linksEl = document.getElementById('modal-project-links');

        if (!overlay || !dialog) return;

        let lastFocusedTrigger = null;
        let isModalOpen = false;
        let activeKey = null;

        const buildDeepLinkUrl = (key) => {
            const hashPrefix = currentLang === 'en' ? '#project=' : '#projeto=';
            const base =
                window.location.origin && window.location.origin !== 'null'
                    ? `${window.location.origin}${window.location.pathname}`
                    : 'https://mmaffi.github.io/';
            return `${base}${hashPrefix}${encodeURIComponent(key)}`;
        };

        const renderModalContent = (key) => {
            const data =
                typeof window.getPortfolioProject === 'function'
                    ? window.getPortfolioProject(key, currentLang)
                    : null;
            if (!data) return false;

            imgEl.src = data.image;
            imgEl.alt = data.title;

            if (data.isCorporate) {
                badgeEl.className = 'modal-badge is-corporate';
                badgeEl.innerHTML = `<i class="fas fa-building" aria-hidden="true"></i> ${data.badge}`;
            } else if (data.isOffline) {
                badgeEl.className = 'modal-badge is-offline';
                badgeEl.innerHTML = `<i class="fas fa-archive" aria-hidden="true"></i> ${data.badge}`;
            } else {
                badgeEl.className = 'modal-badge';
                badgeEl.innerHTML = `<i class="fas fa-layer-group" aria-hidden="true"></i> ${data.badge}`;
            }

            titleEl.textContent = data.title;
            taglineEl.textContent = data.tagline;

            if (metaEl) {
                if (Array.isArray(data.meta) && data.meta.length > 0) {
                    metaEl.innerHTML = data.meta
                        .map(
                            (m) => `
                            <div class="modal-meta-item">
                                <i class="fas ${m.icon}" aria-hidden="true"></i>
                                <div>
                                    <span class="modal-meta-label">${m.label}</span>
                                    <strong class="modal-meta-value">${m.value}</strong>
                                </div>
                            </div>`
                        )
                        .join('');
                    metaEl.classList.remove('is-hidden');
                } else {
                    metaEl.innerHTML = '';
                    metaEl.classList.add('is-hidden');
                }
            }

            descEl.textContent = data.description;

            highlightsEl.innerHTML = data.highlights
                .map((item) => `<li><i class="fas fa-check-circle" aria-hidden="true"></i><span>${item}</span></li>`)
                .join('');

            techEl.innerHTML = data.tech
                .map((tag) => `<span class="tech-tag">${tag}</span>`)
                .join('');

            const shareLabel = t('modal.shareLink') || 'Copiar Link Direto';
            const shareBtnHtml = `
                <button type="button" class="project-btn project-btn-secondary modal-share-btn" id="modal-share-btn" data-share-key="${key}">
                    <i class="fas fa-link" aria-hidden="true"></i> ${shareLabel}
                </button>
            `;

            let noticeHtml = '';
            let actionsHtml = '';

            if (data.isCorporate) {
                noticeHtml = `
                    <div class="modal-status-notice is-corporate">
                        <i class="fas fa-shield-alt" aria-hidden="true"></i>
                        <span>${data.corporateNotice}</span>
                    </div>
                `;
                actionsHtml = `<div class="modal-footer-actions">${shareBtnHtml}</div>`;
            } else if (data.isOffline) {
                noticeHtml = `
                    <div class="modal-status-notice">
                        <i class="fas fa-info-circle" aria-hidden="true"></i>
                        <span>${data.offlineNotice}</span>
                    </div>
                `;
                actionsHtml = `<div class="modal-footer-actions">${shareBtnHtml}</div>`;
            } else {
                let btns = '';
                if (Array.isArray(data.downloads) && data.downloads.length > 0) {
                    btns += data.downloads
                        .map(
                            (dl) => `
                        <a href="${dl.url}" target="_blank" rel="noopener noreferrer"
                           class="project-btn ${dl.primary ? 'project-btn-primary' : 'project-btn-secondary'}">
                            <i class="${dl.icon || 'fas fa-download'}" aria-hidden="true"></i> ${dl.label}
                        </a>
                    `
                        )
                        .join('');
                } else if (data.demoUrl) {
                    btns += `
                        <a href="${data.demoUrl}" target="_blank" rel="noopener noreferrer"
                           class="project-btn project-btn-primary">
                            <i class="fas fa-external-link-alt" aria-hidden="true"></i> ${data.demoLabel || 'Demo'}
                        </a>
                    `;
                }
                if (data.repoUrl) {
                    const repoLabel = data.repoLabel || t('modal.repoLabel') || 'Repositório GitHub';
                    btns += `
                        <a href="${data.repoUrl}" target="_blank" rel="noopener noreferrer"
                           class="project-btn project-btn-secondary">
                            <i class="fab fa-github" aria-hidden="true"></i> ${repoLabel}
                        </a>
                    `;
                }
                actionsHtml = `<div class="modal-footer-actions">${btns}${shareBtnHtml}</div>`;
            }

            linksEl.innerHTML = `${noticeHtml}${actionsHtml}`;

            const shareBtn = document.getElementById('modal-share-btn');
            if (shareBtn) {
                shareBtn.addEventListener('click', async () => {
                    const url = buildDeepLinkUrl(key);
                    try {
                        await copyToClipboard(url);
                        shareBtn.innerHTML = `<i class="fas fa-check" aria-hidden="true"></i> ${t('modal.shareCopied') || 'Link Copiado!'}`;
                        showToast(t('toast.linkCopied') || 'Link direto do projeto copiado!');
                        setTimeout(() => {
                            if (document.body.contains(shareBtn)) {
                                shareBtn.innerHTML = `<i class="fas fa-link" aria-hidden="true"></i> ${t('modal.shareLink') || 'Copiar Link Direto'}`;
                            }
                        }, 2000);
                    } catch (_) {
                        showToast(url);
                    }
                });
            }

            return true;
        };

        const openModal = (key, triggerEl, options) => {
            const opts = options || {};
            if (!renderModalContent(key)) return;

            activeKey = key;
            lastFocusedTrigger = triggerEl || null;
            if (scrollBody) scrollBody.scrollTop = 0;

            if (!isModalOpen) {
                isModalOpen = true;
                setBodyScrollLock(true);
            }

            // Sync URL deep-link hash cleanly without polluting history stack
            if (!opts.skipHashSync && window.history && typeof window.history.replaceState === 'function') {
                const hashPrefix = currentLang === 'en' ? '#project=' : '#projeto=';
                try {
                    window.history.replaceState(null, '', `${hashPrefix}${encodeURIComponent(key)}`);
                } catch (_) {}
            }

            overlay.classList.add('is-open');
            overlay.setAttribute('aria-hidden', 'false');
            if (closeBtn) closeBtn.focus();
        };

        const closeModal = () => {
            if (!isModalOpen) return;
            isModalOpen = false;
            activeKey = null;
            overlay.classList.remove('is-open');
            overlay.setAttribute('aria-hidden', 'true');
            setBodyScrollLock(false);

            // Clean project deep-link hash so reloads don't re-open the closed modal
            if (
                /^#(projeto|project)=/i.test(window.location.hash) &&
                window.history &&
                typeof window.history.replaceState === 'function'
            ) {
                try {
                    window.history.replaceState(null, '', window.location.pathname + window.location.search);
                } catch (_) {}
            }

            if (lastFocusedTrigger) {
                lastFocusedTrigger.focus();
                lastFocusedTrigger = null;
            }
        };

        openModalByKey = (key, opts) => openModal(key, null, opts);
        refreshOpenModal = () => {
            if (isModalOpen && activeKey) {
                renderModalContent(activeKey);
            }
        };

        document.querySelectorAll('[data-project-modal]').forEach((btn) => {
            btn.addEventListener('click', () => {
                openModal(btn.getAttribute('data-project-modal'), btn);
            });
        });

        if (closeBtn) closeBtn.addEventListener('click', closeModal);

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });

        document.addEventListener('keydown', (e) => {
            if (!isModalOpen) return;

            if (e.key === 'Escape') {
                closeModal();
                return;
            }

            if (e.key === 'Tab') {
                const focusables = dialog.querySelectorAll(
                    'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
                );
                if (!focusables.length) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];

                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });
    }

    /* ----------------------------------------------------------------------
       8.5. Deep Link Router (#projeto=<id>, #project=<id>, ?projeto=<id>)
       ---------------------------------------------------------------------- */
    function initDeepLinks() {
        const extractProjectKey = () => {
            const hash = window.location.hash || '';
            const hashMatch = hash.match(/^#(?:projeto|project)=([a-z0-9_-]+)$/i);
            if (hashMatch) return hashMatch[1].toLowerCase();

            try {
                const params = new URLSearchParams(window.location.search);
                const qp = params.get('projeto') || params.get('project');
                if (qp && /^[a-z0-9_-]+$/i.test(qp)) return qp.toLowerCase();
            } catch (_) {}

            return null;
        };

        const handleRoute = () => {
            const key = extractProjectKey();
            if (!key || !window.PORTFOLIO_PROJECTS || !window.PORTFOLIO_PROJECTS[key]) return;

            const sectionId = window.PORTFOLIO_PROJECTS[key].section || 'projects';
            const sectionEl = document.getElementById(sectionId);
            if (sectionEl) {
                sectionEl.scrollIntoView({ behavior: 'auto', block: 'start' });
            }
            openModalByKey(key, { skipHashSync: true });
        };

        handleRoute();
        window.addEventListener('hashchange', handleRoute);
    }

    /* ----------------------------------------------------------------------
       8.8. GitHub Public Activity Card (Static Instant + 6h Cached Refresh)
       ---------------------------------------------------------------------- */
    function initGitHubStats() {
        const reposEl = document.getElementById('gh-repos-count');
        if (!reposEl) return;

        const applyStats = (data) => {
            if (data && typeof data.public_repos === 'number' && data.public_repos > 0) {
                reposEl.textContent = `${data.public_repos}+`;
            }
        };

        // Check localStorage cache first
        try {
            const raw = localStorage.getItem(GH_CACHE_KEY);
            if (raw) {
                const cached = JSON.parse(raw);
                if (cached && cached.data) {
                    applyStats(cached.data);
                    if (Date.now() - cached.ts < GH_CACHE_TTL_MS) {
                        return;
                    }
                }
            }
        } catch (_) {}

        // Non-blocking background refresh (gracefully ignored offline or rate-limited)
        if (typeof window.fetch !== 'function') return;
        fetch('https://api.github.com/users/MMaffi', {
            headers: { Accept: 'application/vnd.github+json' }
        })
            .then((res) => (res.ok ? res.json() : null))
            .then((json) => {
                if (!json || typeof json.public_repos !== 'number') return;
                const payload = { public_repos: json.public_repos };
                applyStats(payload);
                try {
                    localStorage.setItem(GH_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: payload }));
                } catch (_) {}
            })
            .catch(() => {});
    }

    /* ----------------------------------------------------------------------
       9. Contact Helpers (Copy Email, Subject Pills, Async FormSubmit)
       ---------------------------------------------------------------------- */
    function initContactHelpers() {
        const copyEmailBtn = document.getElementById('copy-email-btn');
        if (copyEmailBtn) {
            copyEmailBtn.addEventListener('click', async () => {
                try {
                    await copyToClipboard('mm.maffi@outlook.com');
                    showToast(t('toast.emailCopied') || 'E-mail copiado com sucesso!');
                    copyEmailBtn.innerHTML = `<i class="fas fa-check" aria-hidden="true"></i> ${t('contact.copied') || 'Copiado!'}`;
                    setTimeout(() => {
                        copyEmailBtn.innerHTML = `<i class="fas fa-copy" aria-hidden="true"></i> <span data-i18n="contact.copyEmail">${t('contact.copyEmail') || 'Copiar E-mail'}</span>`;
                    }, 2000);
                } catch (_) {
                    showToast(t('toast.emailManual') || 'Copie manualmente: mm.maffi@outlook.com');
                }
            });
        }

        const pills = document.querySelectorAll('.subject-pill');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');

        pills.forEach((pill) => {
            pill.addEventListener('click', () => {
                pills.forEach((p) => p.classList.remove('active'));
                pill.classList.add('active');
                if (subjectInput) {
                    subjectInput.value = pill.getAttribute('data-subject') || '';
                    subjectInput.focus();
                }
                if (messageInput && !messageInput.value.trim()) {
                    const hint = pill.getAttribute('data-placeholder');
                    if (hint) messageInput.placeholder = hint;
                }
            });
        });

        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const submitBtn = contactForm.querySelector('button[type="submit"]');

                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.innerHTML = `<i class="fas fa-circle-notch fa-spin" aria-hidden="true"></i> ${t('contact.btnSending') || 'Enviando...'}`;
                }

                try {
                    const response = await fetch(contactForm.action, {
                        method: 'POST',
                        body: new FormData(contactForm),
                        headers: { Accept: 'application/json' }
                    });
                    if (response.ok) {
                        showToast(t('toast.msgSent') || 'Mensagem enviada com sucesso!');
                    } else {
                        showToast(t('toast.msgReceived') || 'Mensagem recebida!');
                    }
                    contactForm.reset();
                    pills.forEach((p) => p.classList.remove('active'));
                } catch (_) {
                    showToast(t('toast.msgError') || 'Conexão instável. Envie para mm.maffi@outlook.com');
                } finally {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = `<i class="fas fa-paper-plane" aria-hidden="true"></i> <span data-i18n="contact.btnSend">${t('contact.btnSend') || 'Enviar Mensagem'}</span>`;
                    }
                }
            });
        }
    }

    /* ----------------------------------------------------------------------
       10. Dynamic Year & Footer 5-Click Easter Egg
       ---------------------------------------------------------------------- */
    function initFooterExtras() {
        const yearSpan = document.getElementById('current-year');
        if (yearSpan) {
            yearSpan.textContent = String(new Date().getFullYear());
        }

        const footerLogo = document.getElementById('footer-logo');
        const easterEgg = document.getElementById('easter-egg-animation');
        if (!footerLogo || !easterEgg) return;

        let clickCount = 0;
        let clickTimer = null;

        footerLogo.addEventListener('click', () => {
            clickCount++;
            clearTimeout(clickTimer);
            clickTimer = setTimeout(() => {
                clickCount = 0;
            }, 2000);

            if (clickCount === 5) {
                clickCount = 0;
                easterEgg.classList.remove('is-hidden');
                easterEgg.setAttribute('aria-hidden', 'false');
                setTimeout(() => {
                    window.location.href = 'https://mmaffi.github.io/OLD_PORTFOLIO/index.html';
                }, 5600);
            }
        });
    }

    /* ----------------------------------------------------------------------
       11. Safe Network-First PWA Service Worker Registration
       ---------------------------------------------------------------------- */
    function initServiceWorker() {
        if (
            'serviceWorker' in navigator &&
            (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
        ) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('./sw.js').catch(() => {});
            });
        }
    }
})();
