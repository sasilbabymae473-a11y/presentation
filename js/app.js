/**
 * Thesis Defense Presentation Controller
 * Handles keyboard arrow navigation, slide transitions, URL hash sync,
 * slide overview drawer, touch swipe, and fullscreen toggle.
 */

(() => {
    const slides = Array.from(document.querySelectorAll('.slide'));
    const totalSlides = slides.length;

    const progressFill = document.getElementById('progressFill');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const counterBtn = document.getElementById('counterBtn');
    const currentLabel = document.getElementById('currentSlide');
    const totalLabel = document.getElementById('totalSlides');
    const fullscreenBtn = document.getElementById('fullscreenBtn');
    const zoomOutBtn = document.getElementById('zoomOutBtn');
    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomResetBtn = document.getElementById('zoomResetBtn');
    const presentToast = document.getElementById('presentToast');
    const cardFocusBackdrop = document.getElementById('cardFocusBackdrop');
    let cardFocusLayer = document.getElementById('cardFocusLayer');
    const slideDrawer = document.getElementById('slideDrawer');
    const drawerGrid = document.getElementById('drawerGrid');

    const ZOOM_MIN = 0.7;
    const ZOOM_MAX = 2.0;
    const ZOOM_STEP = 0.15;

    let currentIndex = 0;
    let currentZoom = 1;
    let toastTimer = null;
    let focusedCard = null;
    let focusedSlide = null;
    let focusedPlaceholder = null;
    let focusedScrollArea = null;
    let focusedScrollTop = 0;

    function pad(num) {
        return String(num).padStart(2, '0');
    }

    function buildDrawer() {
        drawerGrid.innerHTML = '';
        slides.forEach((slide, idx) => {
            const title = slide.dataset.title || `Slide ${idx + 1}`;
            const item = document.createElement('button');
            item.type = 'button';
            item.className = 'drawer-item';
            item.dataset.index = String(idx);
            item.innerHTML = `<span class="drawer-num">${pad(idx + 1)}</span><span>${title}</span>`;
            item.addEventListener('click', () => {
                goToSlide(idx);
                toggleDrawer(false);
            });
            drawerGrid.appendChild(item);
        });
    }

    function updateSlideClasses() {
        slides.forEach((slide, idx) => {
            slide.classList.remove('active', 'is-prev', 'is-next');
            if (idx === currentIndex) {
                slide.classList.add('active');
                slide.setAttribute('aria-hidden', 'false');
            } else if (idx < currentIndex) {
                slide.classList.add('is-prev');
                slide.setAttribute('aria-hidden', 'true');
            } else {
                slide.classList.add('is-next');
                slide.setAttribute('aria-hidden', 'true');
            }
        });
    }

    function updateUI() {
        const slideNum = currentIndex + 1;
        currentLabel.textContent = pad(slideNum);
        totalLabel.textContent = pad(totalSlides);
        progressFill.style.width = `${(slideNum / totalSlides) * 100}%`;

        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === totalSlides - 1;

        Array.from(drawerGrid.children).forEach((btn, idx) => {
            btn.classList.toggle('is-current', idx === currentIndex);
        });

        history.replaceState(null, '', `#slide-${slideNum}`);
    }

    function applyZoomToSlides() {
        const rounded = Math.round(currentZoom * 100);
        if (zoomResetBtn) {
            zoomResetBtn.textContent = `${rounded}%`;
        }
        if (zoomOutBtn) zoomOutBtn.disabled = currentZoom <= ZOOM_MIN + 0.001;
        if (zoomInBtn) zoomInBtn.disabled = currentZoom >= ZOOM_MAX - 0.001;

        slides.forEach((slide, idx) => {
            const frame = slide.querySelector('.slide-frame');
            if (!frame) return;

            if (idx !== currentIndex || Math.abs(currentZoom - 1) < 0.001) {
                slide.classList.remove('is-zoomed');
                frame.style.transform = '';
                frame.style.transformOrigin = '';
                frame.style.marginRight = '';
                frame.style.marginBottom = '';
                frame.style.marginLeft = '';
                if (idx !== currentIndex) slide.scrollTo(0, 0);
                return;
            }

            if (currentZoom > 1) {
                slide.classList.add('is-zoomed');
                frame.style.transformOrigin = 'top left';
                frame.style.transform = `scale(${currentZoom})`;
                frame.style.marginLeft = '0';
                frame.style.marginRight = `${Math.round(frame.offsetWidth * (currentZoom - 1))}px`;
                frame.style.marginBottom = `${Math.round(frame.offsetHeight * (currentZoom - 1))}px`;
            } else {
                slide.classList.remove('is-zoomed');
                frame.style.transformOrigin = 'center center';
                frame.style.transform = `scale(${currentZoom})`;
                frame.style.marginLeft = '';
                frame.style.marginRight = '';
                frame.style.marginBottom = '';
            }
        });
    }

    function setZoom(nextZoom, announce = false) {
        const clamped = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, Number(nextZoom.toFixed(2))));
        currentZoom = clamped;
        applyZoomToSlides();
        if (announce) {
            const pct = Math.round(currentZoom * 100);
            showStatusToast(`Zoom: ${pct}% &bull; Press <strong>0</strong> to reset`);
        }
    }

    function zoomIn(announce = true) {
        setZoom(currentZoom + ZOOM_STEP, announce);
    }

    function zoomOut(announce = true) {
        setZoom(currentZoom - ZOOM_STEP, announce);
    }

    function resetZoom(announce = true) {
        setZoom(1, announce);
    }

    function goToSlide(index) {
        closeLightbox();
        closeFocusedCard();
        const clamped = Math.max(0, Math.min(index, totalSlides - 1));
        if (clamped === currentIndex && slides[currentIndex].classList.contains('active')) {
            return;
        }
        currentIndex = clamped;
        updateSlideClasses();
        applyZoomToSlides();
        slides[currentIndex]?.scrollTo(0, 0);
        updateUI();
    }

    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    function prevSlide() {
        goToSlide(currentIndex - 1);
    }

    function toggleDrawer(forceState) {
        const shouldOpen = typeof forceState === 'boolean'
            ? forceState
            : !slideDrawer.classList.contains('open');
        slideDrawer.classList.toggle('open', shouldOpen);
        counterBtn.setAttribute('aria-expanded', String(shouldOpen));
    }

    function showStatusToast(htmlMessage, duration = 2400) {
        if (!presentToast) return;
        presentToast.innerHTML = htmlMessage;
        presentToast.classList.add('visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            presentToast.classList.remove('visible');
        }, duration);
    }

    function showPresentToast() {
        showStatusToast('Use &larr; / &rarr; arrow keys to slide &bull; <strong>+ / -</strong> to zoom &bull; <strong>ESC</strong> to exit', 2800);
    }

    function syncPresentingState() {
        const isFullscreen = Boolean(document.fullscreenElement);
        document.body.classList.toggle('is-presenting', isFullscreen);
        if (isFullscreen) {
            toggleDrawer(false);
            showPresentToast();
        } else if (presentToast) {
            presentToast.classList.remove('visible');
            clearTimeout(toastTimer);
        }
    }

    function toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen?.().catch(() => {
                // Fallback if fullscreen API is restricted by browser policy
                const presenting = document.body.classList.toggle('is-presenting');
                if (presenting) {
                    toggleDrawer(false);
                    showPresentToast();
                }
            });
        } else {
            document.exitFullscreen?.().catch(() => {});
        }
    }

    document.addEventListener('fullscreenchange', syncPresentingState);

    function initFromHash() {
        const match = window.location.hash.match(/^#slide-(\d+)$/);
        if (match) {
            const parsed = parseInt(match[1], 10) - 1;
            if (!Number.isNaN(parsed) && parsed >= 0 && parsed < totalSlides) {
                currentIndex = parsed;
            }
        }
    }

    // Event Listeners
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    counterBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleDrawer();
    });
    fullscreenBtn.addEventListener('click', toggleFullscreen);
    zoomInBtn?.addEventListener('click', () => zoomIn(false));
    zoomOutBtn?.addEventListener('click', () => zoomOut(false));
    zoomResetBtn?.addEventListener('click', () => resetZoom(false));

    window.addEventListener('resize', applyZoomToSlides);

    document.addEventListener('click', (e) => {
        if (!e.target.closest('#slideDrawer') && !e.target.closest('#counterBtn')) {
            toggleDrawer(false);
        }
    });

    document.addEventListener('keydown', (e) => {
        // Do not hijack keys when interacting with inputs or scrollable tables later
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

        if (imageLightbox && !imageLightbox.hidden) {
            switch (e.key) {
                case 'ArrowRight':
                case 'PageDown':
                case ' ':
                    e.preventDefault();
                    showLightboxIndex(lightboxIndex + 1);
                    return;
                case 'ArrowLeft':
                case 'PageUp':
                    e.preventDefault();
                    showLightboxIndex(lightboxIndex - 1);
                    return;
                case 'Home':
                    e.preventDefault();
                    showLightboxIndex(0);
                    return;
                case 'End':
                    e.preventDefault();
                    showLightboxIndex(lightboxItems.length - 1);
                    return;
                case 'Escape':
                    e.preventDefault();
                    closeLightbox();
                    return;
            }
            return;
        }

        // Zoom shortcuts: + / = (or Ctrl +), - / _ (or Ctrl -), 0 (or Ctrl 0)
        if (e.key === '+' || e.key === '=' || e.code === 'NumpadAdd') {
            e.preventDefault();
            zoomIn(true);
            return;
        }
        if (e.key === '-' || e.key === '_' || e.code === 'NumpadSubtract') {
            e.preventDefault();
            zoomOut(true);
            return;
        }
        if (e.key === '0' || e.code === 'Numpad0') {
            e.preventDefault();
            resetZoom(true);
            return;
        }

        switch (e.key) {
            case 'ArrowRight':
            case 'PageDown':
            case ' ':
                e.preventDefault();
                toggleDrawer(false);
                nextSlide();
                break;
            case 'ArrowLeft':
            case 'PageUp':
                e.preventDefault();
                toggleDrawer(false);
                prevSlide();
                break;
            case 'ArrowDown': {
                const activeSlide = slides[currentIndex];
                const activeScroller = activeSlide?.querySelector('.sop-scroll-area');
                if (activeSlide?.classList.contains('is-zoomed')) {
                    e.preventDefault();
                    activeSlide.scrollBy({ top: 140, behavior: 'smooth' });
                } else if (activeScroller) {
                    e.preventDefault();
                    activeScroller.scrollBy({ top: 140, behavior: 'smooth' });
                }
                break;
            }
            case 'ArrowUp': {
                const activeSlide = slides[currentIndex];
                const activeScroller = activeSlide?.querySelector('.sop-scroll-area');
                if (activeSlide?.classList.contains('is-zoomed')) {
                    e.preventDefault();
                    activeSlide.scrollBy({ top: -140, behavior: 'smooth' });
                } else if (activeScroller) {
                    e.preventDefault();
                    activeScroller.scrollBy({ top: -140, behavior: 'smooth' });
                }
                break;
            }
            case 'Home':
                e.preventDefault();
                goToSlide(0);
                break;
            case 'End':
                e.preventDefault();
                goToSlide(totalSlides - 1);
                break;
            case 'f':
            case 'F':
                e.preventDefault();
                toggleFullscreen();
                break;
            case 'Escape':
                if (focusedCard) {
                    e.preventDefault();
                    closeFocusedCard();
                    return;
                }
                toggleDrawer(false);
                if (!document.fullscreenElement && document.body.classList.contains('is-presenting')) {
                    document.body.classList.remove('is-presenting');
                    presentToast?.classList.remove('visible');
                }
                break;
        }
    });

    // Touch swipe support
    let touchStartX = 0;
    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
        if (imageLightbox && !imageLightbox.hidden) return;
        const deltaX = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(deltaX) > 55) {
            if (deltaX < 0) nextSlide();
            else prevSlide();
        }
    }, { passive: true });

    // Scrollable Document Jump Pills & Active Section Sync (Slide 4, Slide 10, etc.)
    document.querySelectorAll('.sop-layout').forEach((layout) => {
        const scrollArea = layout.querySelector('.sop-scroll-area');
        const pills = Array.from(layout.querySelectorAll('.jump-pill'));
        if (!scrollArea || pills.length === 0) return;

        pills.forEach((pill) => {
            pill.addEventListener('click', () => {
                const targetId = pill.dataset.scrollTarget;
                const targetEl = targetId ? document.getElementById(targetId) : null;
                if (targetEl) {
                    const topPos = targetEl.offsetTop - 16;
                    scrollArea.scrollTo({ top: Math.max(0, topPos), behavior: 'smooth' });
                }
            });
        });

        scrollArea.addEventListener('scroll', () => {
            const scrollTop = scrollArea.scrollTop;
            let activeId = pills[0]?.dataset.scrollTarget;
            pills.forEach((pill) => {
                const sec = document.getElementById(pill.dataset.scrollTarget);
                if (sec && scrollTop >= sec.offsetTop - 90) {
                    activeId = pill.dataset.scrollTarget;
                }
            });
            pills.forEach((pill) => {
                pill.classList.toggle('is-active', pill.dataset.scrollTarget === activeId);
            });
        });
    });

    // Expandable Card Focus Mode (click card/pill to expand to full viewport, Esc/Back to return)
    function ensureFocusLayer() {
        if (cardFocusLayer) return cardFocusLayer;
        const layer = document.createElement('div');
        layer.className = 'card-focus-layer';
        layer.id = 'cardFocusLayer';
        layer.hidden = true;
        document.body.appendChild(layer);
        cardFocusLayer = layer;
        return layer;
    }

    function openFocusedCard(card) {
        if (!card) return;
        if (focusedCard && focusedCard !== card) {
            closeFocusedCard();
        }
        if (focusedCard === card) return;

        toggleDrawer(false);

        const layer = ensureFocusLayer();
        const slide = card.closest('.slide');
        const scrollArea = card.closest('.sop-scroll-area');
        focusedScrollArea = scrollArea;
        focusedScrollTop = scrollArea ? scrollArea.scrollTop : 0;
        focusedSlide = slide;

        const cs = window.getComputedStyle(card);
        const placeholder = document.createElement('div');
        placeholder.className = 'card-focus-placeholder';
        placeholder.setAttribute('aria-hidden', 'true');
        placeholder.style.height = `${card.offsetHeight}px`;
        placeholder.style.marginTop = cs.marginTop;
        placeholder.style.flex = cs.flex;
        focusedPlaceholder = placeholder;

        card.parentNode?.insertBefore(placeholder, card);
        layer.appendChild(card);

        focusedCard = card;
        card.classList.add('is-card-focused');
        slide?.classList.add('has-focused-card');
        document.body.classList.add('has-focused-card');
        if (cardFocusBackdrop) cardFocusBackdrop.hidden = false;
        layer.hidden = false;
    }

    function closeFocusedCard() {
        if (!focusedCard) return;
        const card = focusedCard;
        const slide = focusedSlide;
        const placeholder = focusedPlaceholder;
        const scrollArea = focusedScrollArea;
        const savedTop = focusedScrollTop;

        card.classList.remove('is-card-focused');
        slide?.classList.remove('has-focused-card');
        document.body.classList.remove('has-focused-card');

        if (placeholder?.parentNode) {
            placeholder.parentNode.insertBefore(card, placeholder);
            placeholder.remove();
        }
        if (scrollArea) {
            scrollArea.scrollTop = savedTop;
        }

        focusedCard = null;
        focusedSlide = null;
        focusedPlaceholder = null;
        focusedScrollArea = null;
        focusedScrollTop = 0;

        if (cardFocusLayer) cardFocusLayer.hidden = true;
        if (cardFocusBackdrop) cardFocusBackdrop.hidden = true;
    }

    document.querySelectorAll('[data-expandable]').forEach((card) => {
        const btn = card.querySelector('.card-focus-btn');
        btn?.addEventListener('click', (e) => {
            e.stopPropagation();
            if (card.classList.contains('is-card-focused')) {
                closeFocusedCard();
            } else {
                openFocusedCard(card);
            }
        });

        card.addEventListener('click', (e) => {
            if (e.target.closest('button, a, input, select, option, .facet-tile')) return;
            if (!card.classList.contains('is-card-focused')) {
                openFocusedCard(card);
            }
        });
    });

    cardFocusBackdrop?.addEventListener('click', closeFocusedCard);

    // Full-Volume Visual Lightbox (Abstract Workflow Pictures 01-10)
    const imageLightbox = document.getElementById('imageLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
    const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
    const lightboxNextBtn = document.getElementById('lightboxNextBtn');
    const lightboxStrip = document.getElementById('lightboxStrip');
    const abstractThumbButtons = Array.from(document.querySelectorAll('#abstractGalleryGrid [data-lightbox-src]'));
    const lightboxItems = abstractThumbButtons.map((btn, idx) => ({
        index: idx,
        src: btn.dataset.lightboxSrc,
        title: btn.dataset.lightboxTitle || '',
        alt: btn.querySelector('img')?.getAttribute('alt') || `Abstract visual ${idx + 1}`
    }));
    let lightboxIndex = 0;

    if (lightboxStrip && lightboxItems.length > 0) {
        lightboxStrip.innerHTML = lightboxItems.map((item, idx) => `
            <button type="button" class="image-lightbox-strip-btn" data-strip-index="${idx}" aria-label="View picture ${pad(idx + 1)}">
                <img src="${item.src}" alt="" loading="lazy" decoding="async" />
                <span class="image-lightbox-strip-num">${pad(idx + 1)}</span>
            </button>
        `).join('');
    }

    const lightboxStripButtons = lightboxStrip
        ? Array.from(lightboxStrip.querySelectorAll('[data-strip-index]'))
        : [];

    function showLightboxIndex(nextIdx) {
        if (!imageLightbox || lightboxItems.length === 0) return;
        const clamped = Math.max(0, Math.min(nextIdx, lightboxItems.length - 1));
        lightboxIndex = clamped;
        const item = lightboxItems[clamped];

        if (lightboxImg) {
            lightboxImg.src = item.src;
            lightboxImg.alt = item.alt;
        }
        if (lightboxCounter) {
            lightboxCounter.textContent = `${pad(clamped + 1)} / ${pad(lightboxItems.length)}`;
        }
        if (lightboxTitle) {
            lightboxTitle.textContent = item.title;
        }
        if (lightboxPrevBtn) {
            lightboxPrevBtn.disabled = clamped === 0;
        }
        if (lightboxNextBtn) {
            lightboxNextBtn.disabled = clamped === lightboxItems.length - 1;
        }
        lightboxStripButtons.forEach((btn, idx) => {
            btn.classList.toggle('is-active', idx === clamped);
        });
        lightboxStripButtons[clamped]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }

    function openLightbox(idx) {
        if (!imageLightbox || lightboxItems.length === 0) return;
        toggleDrawer(false);
        showLightboxIndex(idx);
        imageLightbox.hidden = false;
        lightboxCloseBtn?.focus();
    }

    function closeLightbox() {
        if (!imageLightbox || imageLightbox.hidden) return;
        imageLightbox.hidden = true;
    }

    abstractThumbButtons.forEach((btn, idx) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const parsed = Number.parseInt(btn.dataset.lightboxIndex, 10);
            openLightbox(Number.isNaN(parsed) ? idx : parsed);
        });
    });

    lightboxStripButtons.forEach((btn, idx) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            showLightboxIndex(idx);
        });
    });

    lightboxPrevBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        showLightboxIndex(lightboxIndex - 1);
    });

    lightboxNextBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        showLightboxIndex(lightboxIndex + 1);
    });

    lightboxCloseBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        closeLightbox();
    });

    imageLightbox?.addEventListener('click', (e) => {
        if (e.target === imageLightbox || e.target.classList.contains('image-lightbox-stage') || e.target.classList.contains('image-lightbox-frame')) {
            closeLightbox();
        }
    });

    // Shared helpers for SOP 1 & SOP 2 Philippine Region Visual Maps
    const PH_SHORT_REG = {
        'BARMM': 'BARMM', 'CAR': 'CAR', 'Region I': 'I', 'Region II': 'II',
        'Region III': 'III', 'CALABARZON': 'IV-A', 'MIMAROPA': 'IV-B',
        'Region V': 'V', 'Region VI': 'VI', 'Region VII': 'VII',
        'Region VIII': 'VIII', 'Region IX': 'IX', 'Region X': 'X',
        'Region XI': 'XI', 'Region XII': 'XII', 'Region XIII': 'XIII'
    };

    function showSharedTooltip(clientX, clientY, html) {
        const tooltip = document.getElementById('sop1ChartTooltip');
        if (!tooltip) return;
        tooltip.innerHTML = html;
        tooltip.hidden = false;
        const pad = 14;
        const rect = tooltip.getBoundingClientRect();
        let left = clientX + pad;
        let top = clientY - rect.height - 10;
        if (left + rect.width > window.innerWidth - 12) left = clientX - rect.width - pad;
        if (left < 12) left = 12;
        if (top < 12) top = clientY + 18;
        tooltip.style.left = `${left}px`;
        tooltip.style.top = `${top}px`;
    }

    function hideSharedTooltip() {
        const tooltip = document.getElementById('sop1ChartTooltip');
        if (tooltip) tooltip.hidden = true;
    }

    function getPathBBox(dStr) {
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        const re = /([+-]?\d+(?:\.\d+)?),([+-]?\d+(?:\.\d+)?)/g;
        let m;
        while ((m = re.exec(dStr)) !== null) {
            const x = parseFloat(m[1]);
            const y = parseFloat(m[2]);
            if (x < minX) minX = x;
            if (y < minY) minY = y;
            if (x > maxX) maxX = x;
            if (y > maxY) maxY = y;
        }
        if (!Number.isFinite(minX)) return { x: 0, y: 0, w: 440, h: 620 };
        const bw = Math.max(maxX - minX, 12);
        const bh = Math.max(maxY - minY, 12);
        const padX = Math.max(bw * 0.16, 8);
        const padY = Math.max(bh * 0.16, 8);
        return { x: minX - padX, y: minY - padY, w: bw + padX * 2, h: bh + padY * 2 };
    }

    // Initialize SOP 1 Tables (Table 1 + Interactive 16-Region Table 2)
    function initSop1() {
        const data = window.SOP1_DATA;
        if (!data) return;

        const t1Body = document.querySelector('#sop1Table1 tbody');
        const t2Head = document.getElementById('sop1Table2Head');
        const t2Body = document.getElementById('sop1Table2Body');
        const t2Caption = document.getElementById('sop1Table2Caption');
        const snapshotRows = document.getElementById('sop1SnapshotRows');
        const t2TableWrap = document.querySelector('[data-role="t2-table-wrap"]');
        const t2GraphStage = document.querySelector('[data-role="t2-graph-stage"]');
        const t2MapStage = document.querySelector('[data-role="t2-map-stage"]');
        const t2ViewButtons = Array.from(document.querySelectorAll('[data-t2-view]'));
        const varButtons = Array.from(document.querySelectorAll('[data-var]'));
        const qButtons = Array.from(document.querySelectorAll('[data-quarter]'));

        if (!t1Body || !t2Head || !t2Body) return;

        const showT2Tooltip = showSharedTooltip;
        const hideT2Tooltip = hideSharedTooltip;

        const PH_TO_SOP1 = {
            'BARMM': 'BARMM',
            'CAR': 'CAR',
            'Region I': 'REGION I',
            'Region II': 'REGION II',
            'Region III': 'REGION III',
            'CALABARZON': 'REGION IV-A CALABARZON',
            'MIMAROPA': 'REGION IV-B MIMAROPA',
            'Region V': 'REGION V',
            'Region VI': 'REGION VI',
            'Region VII': 'REGION VII',
            'Region VIII': 'REGION VIII',
            'Region IX': 'REGION IX',
            'Region X': 'REGION X',
            'Region XI': 'REGION XI',
            'Region XII': 'REGION XII',
            'Region XIII': 'REGION XIII'
        };

        const SHORT_REG = PH_SHORT_REG;

        // Render Table 1 (exact 4-quarter means)
        const maxRain = Math.max(...data.table1.map((r) => parseFloat(r.rainfall)));
        const maxTmax = Math.max(...data.table1.map((r) => parseFloat(r.tmax)));
        const maxTmin = Math.max(...data.table1.map((r) => parseFloat(r.tmin)));

        t1Body.innerHTML = data.table1.map((row) => {
            const rPeak = parseFloat(row.rainfall) === maxRain ? 'cell-peak' : '';
            const txPeak = parseFloat(row.tmax) === maxTmax ? 'cell-peak' : '';
            const tnPeak = parseFloat(row.tmin) === maxTmin ? 'cell-peak' : '';
            return `
                <tr>
                    <td class="cell-region">${row.quarter}</td>
                    <td class="num ${rPeak}">${row.rainfall}</td>
                    <td class="num ${txPeak}">${row.tmax}</td>
                    <td class="num ${tnPeak}">${row.tmin}</td>
                </tr>
            `;
        }).join('');

        let activeT2View = 'table';
        let activeVar = 'rainfall';
        let activeQuarter = 'Q1';
        let selectedGeoRegion = 'ALL';
        let activeT2Sort = 'mean'; // 'mean' | 'region'

        function niceGraphAxis(loVal, hiVal, forceZero, targetTicks = 5) {
            const lo = forceZero ? 0 : loVal;
            const span = Math.max(hiVal - lo, 0.5);
            const rawStep = span / targetTicks;
            const pow = Math.pow(10, Math.floor(Math.log10(rawStep)));
            const frac = rawStep / pow;
            let step = 10 * pow;
            if (frac <= 1.15) step = 1 * pow;
            else if (frac <= 2.2) step = 2 * pow;
            else if (frac <= 3.2) step = 2.5 * pow;
            else if (frac <= 5.5) step = 5 * pow;
            const minX = forceZero ? 0 : Math.floor((lo - span * 0.04) / step) * step;
            const maxX = Math.ceil((hiVal + span * 0.04) / step) * step;
            return { minX, maxX, step };
        }

        function renderT2Graph() {
            if (!t2GraphStage) return;
            const varObj = data.variables[activeVar];
            if (!varObj) return;

            const isRain = activeVar === 'rainfall';
            const accent = isRain ? '#78beff' : activeVar === 'tmax' ? '#ffb074' : '#6ee7b7';
            const fmtTick = (v) => isRain ? (v >= 1000 ? `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k` : `${Math.round(v)}`) : v.toFixed(1);
            const fmtVal = (v) => isRain ? v.toFixed(1) : v.toFixed(2);
            const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];

            const buildSingleQuarterSvg = (qKey, sharedAxis, compact) => {
                const qIdx = quarters.indexOf(qKey);
                const natMean = parseFloat(data.table1[qIdx]?.[activeVar]);
                const items = varObj.regions.map((reg) => {
                    const [mn, mx, mean, med, sd] = reg[qKey].map(parseFloat);
                    return { region: reg.region, min: mn, max: mx, mean, med, sd };
                });
                if (activeT2Sort === 'mean') {
                    items.sort((a, b) => b.mean - a.mean);
                }

                const axis = sharedAxis || niceGraphAxis(
                    Math.min(...items.map((r) => r.min)),
                    Math.max(...items.map((r) => r.max)),
                    isRain,
                    compact ? 4 : 6
                );

                const W = compact ? 470 : 920;
                const H = compact ? 282 : 432;
                const m = compact
                    ? { top: 36, right: 56, bottom: 26, left: 118 }
                    : { top: 42, right: 86, bottom: 32, left: 178 };
                const pw = W - m.left - m.right;
                const ph = H - m.top - m.bottom;
                const rowH = ph / items.length;
                const xAt = (v) => m.left + ((v - axis.minX) / Math.max(axis.maxX - axis.minX, 1e-6)) * pw;

                let grid = '';
                for (let xv = axis.minX; xv <= axis.maxX + 1e-9; xv += axis.step) {
                    const xx = xAt(xv);
                    grid += `<line x1="${xx.toFixed(1)}" y1="${m.top}" x2="${xx.toFixed(1)}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.11)" stroke-width="1"/>`;
                    grid += `<text x="${xx.toFixed(1)}" y="${H - 9}" text-anchor="middle" fill="#b8d0e8" font-size="${compact ? 8.5 : 10}" font-family="Inter,sans-serif">${fmtTick(xv)}</text>`;
                }

                let natLine = '';
                if (Number.isFinite(natMean)) {
                    const nx = xAt(natMean);
                    const nAnchor = nx > W - m.right - 90 ? 'end' : 'start';
                    const nDx = nAnchor === 'end' ? -5 : 5;
                    natLine = `
                        <line x1="${nx.toFixed(1)}" y1="${m.top - 3}" x2="${nx.toFixed(1)}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.55)" stroke-width="1.3" stroke-dasharray="4 3"/>
                        <text x="${(nx + nDx).toFixed(1)}" y="${m.top - 7}" text-anchor="${nAnchor}" fill="#e2eeff" font-size="${compact ? 8.5 : 9.8}" font-weight="700" font-family="Inter,sans-serif">Nat Mean ${fmtVal(natMean)}</text>
                    `;
                }

                let rowsSvg = '';
                items.forEach((r, idx) => {
                    const cy = m.top + (idx + 0.5) * rowH;
                    const xMin = xAt(r.min);
                    const xMax = xAt(r.max);
                    const xSdLo = xAt(Math.max(axis.minX, r.mean - r.sd));
                    const xSdHi = xAt(Math.min(axis.maxX, r.mean + r.sd));
                    const xMean = xAt(r.mean);
                    const xMed = xAt(r.med);
                    const labelText = compact
                        ? r.region.replace('REGION IV-A CALABARZON', 'IV-A CALABARZON').replace('REGION IV-B MIMAROPA', 'IV-B MIMAROPA').replace('REGION ', 'Reg. ')
                        : r.region;
                    const capH = compact ? 3 : 4;
                    const bandH = compact ? 4.5 : 6.5;
                    const dotR = compact ? 3.4 : 4.5;
                    const dm = compact ? 3.2 : 4.2;

                    rowsSvg += `<g class="t2-graph-row" data-reg="${r.region}" data-q="${qKey}" data-mean="${r.mean.toFixed(4)}" data-med="${r.med.toFixed(4)}" data-sd="${r.sd.toFixed(4)}" data-min="${r.min.toFixed(4)}" data-max="${r.max.toFixed(4)}">`;
                    rowsSvg += `<rect class="t2-graph-row-bg" x="0" y="${(cy - rowH / 2).toFixed(1)}" width="${W}" height="${rowH.toFixed(1)}" fill="${idx % 2 === 0 ? 'rgba(255,255,255,0.025)' : 'transparent'}"/>`;
                    rowsSvg += `<text x="${m.left - 8}" y="${(cy + 3.2).toFixed(1)}" text-anchor="end" fill="#e6f0fb" font-size="${compact ? 8.5 : 10.2}" font-weight="600" font-family="Inter,sans-serif">${labelText}</text>`;
                    rowsSvg += `<line x1="${xMin.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${xMax.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="rgba(198,224,255,0.42)" stroke-width="1.3"/>`;
                    rowsSvg += `<line x1="${xMin.toFixed(1)}" y1="${(cy - capH).toFixed(1)}" x2="${xMin.toFixed(1)}" y2="${(cy + capH).toFixed(1)}" stroke="rgba(198,224,255,0.55)" stroke-width="1.2"/>`;
                    rowsSvg += `<line x1="${xMax.toFixed(1)}" y1="${(cy - capH).toFixed(1)}" x2="${xMax.toFixed(1)}" y2="${(cy + capH).toFixed(1)}" stroke="rgba(198,224,255,0.55)" stroke-width="1.2"/>`;
                    rowsSvg += `<rect x="${xSdLo.toFixed(1)}" y="${(cy - bandH / 2).toFixed(1)}" width="${Math.max(xSdHi - xSdLo, 2).toFixed(1)}" height="${bandH}" rx="2.5" fill="${accent}" fill-opacity="0.32"/>`;
                    rowsSvg += `<polygon points="${xMed.toFixed(1)},${(cy - dm).toFixed(1)} ${(xMed + dm).toFixed(1)},${cy.toFixed(1)} ${xMed.toFixed(1)},${(cy + dm).toFixed(1)} ${(xMed - dm).toFixed(1)},${cy.toFixed(1)}" fill="#fbbf24" stroke="#0b1e33" stroke-width="0.8"/>`;
                    rowsSvg += `<circle cx="${xMean.toFixed(1)}" cy="${cy.toFixed(1)}" r="${dotR}" fill="${accent}" stroke="#0b1e33" stroke-width="1.1"/>`;
                    rowsSvg += `<text x="${W - m.right + 8}" y="${(cy + 3.2).toFixed(1)}" fill="${accent}" font-size="${compact ? 8.5 : 10}" font-weight="700" font-family="Inter,sans-serif">${fmtVal(r.mean)}</text>`;
                    rowsSvg += `</g>`;
                });

                const titleHtml = compact
                    ? `<text x="${m.left}" y="16" fill="#ffffff" font-size="11.5" font-weight="700" font-family="Outfit,sans-serif">${qKey} &bull; ${varObj.shortLabel} (${varObj.unit})</text>`
                    : `<text x="${m.left}" y="17" fill="#ffffff" font-size="12.5" font-weight="700" font-family="Outfit,sans-serif">${varObj.label} &bull; ${qKey} Across 16 Regions (N = 20 per region)</text>`;

                return `<svg class="hm-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">${titleHtml}${grid}${rowsSvg}${natLine}</svg>`;
            };

            const buildSummaryProfileSvg = () => {
                const items = varObj.regions.map((reg) => {
                    const qVals = quarters.map((q) => parseFloat(reg[q][2]));
                    const avg = qVals.reduce((s, v) => s + v, 0) / 4;
                    return {
                        region: reg.region,
                        qVals,
                        avg,
                        minQ: Math.min(...qVals),
                        maxQ: Math.max(...qVals)
                    };
                });
                if (activeT2Sort === 'mean') {
                    items.sort((a, b) => b.avg - a.avg);
                }

                const axis = niceGraphAxis(
                    Math.min(...items.map((r) => r.minQ)),
                    Math.max(...items.map((r) => r.maxQ)),
                    isRain,
                    6
                );

                const W = 920;
                const H = 420;
                const m = { top: 30, right: 86, bottom: 32, left: 178 };
                const pw = W - m.left - m.right;
                const ph = H - m.top - m.bottom;
                const rowH = ph / items.length;
                const xAt = (v) => m.left + ((v - axis.minX) / Math.max(axis.maxX - axis.minX, 1e-6)) * pw;
                const qCols = ['#78beff', '#ffb074', '#34d399', '#a78bfa'];

                let grid = '';
                for (let xv = axis.minX; xv <= axis.maxX + 1e-9; xv += axis.step) {
                    const xx = xAt(xv);
                    grid += `<line x1="${xx.toFixed(1)}" y1="${m.top}" x2="${xx.toFixed(1)}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.11)" stroke-width="1"/>`;
                    grid += `<text x="${xx.toFixed(1)}" y="${H - 9}" text-anchor="middle" fill="#b8d0e8" font-size="10" font-family="Inter,sans-serif">${fmtTick(xv)}</text>`;
                }

                let rowsSvg = '';
                items.forEach((r, idx) => {
                    const cy = m.top + (idx + 0.5) * rowH;
                    const xLo = xAt(r.minQ);
                    const xHi = xAt(r.maxQ);
                    const xAvg = xAt(r.avg);

                    rowsSvg += `<g class="t2-graph-row" data-reg="${r.region}" data-q="SUMMARY" data-avg="${r.avg.toFixed(4)}" data-q1="${r.qVals[0].toFixed(4)}" data-q2="${r.qVals[1].toFixed(4)}" data-q3="${r.qVals[2].toFixed(4)}" data-q4="${r.qVals[3].toFixed(4)}" data-swing="${(r.maxQ - r.minQ).toFixed(4)}">`;
                    rowsSvg += `<rect class="t2-graph-row-bg" x="0" y="${(cy - rowH / 2).toFixed(1)}" width="${W}" height="${rowH.toFixed(1)}" fill="${idx % 2 === 0 ? 'rgba(255,255,255,0.025)' : 'transparent'}"/>`;
                    rowsSvg += `<text x="${m.left - 8}" y="${(cy + 3.2).toFixed(1)}" text-anchor="end" fill="#e6f0fb" font-size="10.2" font-weight="600" font-family="Inter,sans-serif">${r.region}</text>`;
                    rowsSvg += `<line x1="${xLo.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${xHi.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="rgba(255,255,255,0.34)" stroke-width="2"/>`;
                    r.qVals.forEach((qv, qi) => {
                        rowsSvg += `<circle cx="${xAt(qv).toFixed(1)}" cy="${cy.toFixed(1)}" r="4.5" fill="${qCols[qi]}" stroke="#0b1e33" stroke-width="1"/>`;
                    });
                    rowsSvg += `<polygon points="${xAvg.toFixed(1)},${(cy - 5).toFixed(1)} ${(xAvg + 5).toFixed(1)},${cy.toFixed(1)} ${xAvg.toFixed(1)},${(cy + 5).toFixed(1)} ${(xAvg - 5).toFixed(1)},${cy.toFixed(1)}" fill="#ffffff" stroke="#0b1e33" stroke-width="1"/>`;
                    rowsSvg += `<text x="${W - m.right + 8}" y="${(cy + 3.2).toFixed(1)}" fill="#e2eeff" font-size="10" font-weight="700" font-family="Inter,sans-serif">${fmtVal(r.avg)}</text>`;
                    rowsSvg += `</g>`;
                });

                return `
                    <svg class="hm-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
                        <text x="${m.left}" y="17" fill="#ffffff" font-size="12.5" font-weight="700" font-family="Outfit,sans-serif">Seasonal Quarterly Profile &amp; Overall Mean &mdash; ${varObj.label}</text>
                        ${grid}${rowsSvg}
                    </svg>
                `;
            };

            let legendHtml = '';
            let bodyHtml = '';
            if (activeQuarter === 'SUMMARY') {
                legendHtml = `
                    <span class="t2-graph-leg-item"><span style="width:9px;height:9px;border-radius:50%;background:#78beff;display:inline-block;"></span>Q1</span>
                    <span class="t2-graph-leg-item"><span style="width:9px;height:9px;border-radius:50%;background:#ffb074;display:inline-block;"></span>Q2</span>
                    <span class="t2-graph-leg-item"><span style="width:9px;height:9px;border-radius:50%;background:#34d399;display:inline-block;"></span>Q3</span>
                    <span class="t2-graph-leg-item"><span style="width:9px;height:9px;border-radius:50%;background:#a78bfa;display:inline-block;"></span>Q4</span>
                    <span class="t2-graph-leg-item"><span style="width:8px;height:8px;background:#ffffff;transform:rotate(45deg);display:inline-block;"></span>Overall Mean</span>
                `;
                bodyHtml = `<div class="t2-graph-wrap">${buildSummaryProfileSvg()}</div>`;
            } else if (activeQuarter === 'ALL') {
                const allMins = varObj.regions.flatMap((r) => quarters.map((q) => parseFloat(r[q][0])));
                const allMaxs = varObj.regions.flatMap((r) => quarters.map((q) => parseFloat(r[q][1])));
                const sharedAxis = niceGraphAxis(Math.min(...allMins), Math.max(...allMaxs), isRain, 4);
                legendHtml = `
                    <span class="t2-graph-leg-item"><span style="width:14px;height:2px;background:rgba(198,224,255,0.55);display:inline-block;"></span>Min–Max</span>
                    <span class="t2-graph-leg-item"><span style="width:14px;height:6px;border-radius:2px;background:${accent};opacity:0.45;display:inline-block;"></span>Mean &plusmn; SD</span>
                    <span class="t2-graph-leg-item"><span style="width:9px;height:9px;border-radius:50%;background:${accent};display:inline-block;"></span>Mean</span>
                    <span class="t2-graph-leg-item"><span style="width:8px;height:8px;background:#fbbf24;transform:rotate(45deg);display:inline-block;"></span>Median</span>
                `;
                bodyHtml = `
                    <div class="hm-grid-2x2">
                        ${quarters.map((q) => `<div class="hm-panel">${buildSingleQuarterSvg(q, sharedAxis, true)}</div>`).join('')}
                    </div>
                `;
            } else {
                legendHtml = `
                    <span class="t2-graph-leg-item"><span style="width:14px;height:2px;background:rgba(198,224,255,0.55);display:inline-block;"></span>Min–Max Range</span>
                    <span class="t2-graph-leg-item"><span style="width:14px;height:6px;border-radius:2px;background:${accent};opacity:0.45;display:inline-block;"></span>Mean &plusmn; 1 SD</span>
                    <span class="t2-graph-leg-item"><span style="width:9px;height:9px;border-radius:50%;background:${accent};display:inline-block;"></span>Mean</span>
                    <span class="t2-graph-leg-item"><span style="width:8px;height:8px;background:#fbbf24;transform:rotate(45deg);display:inline-block;"></span>Median</span>
                `;
                bodyHtml = `<div class="t2-graph-wrap">${buildSingleQuarterSvg(activeQuarter, null, false)}</div>`;
            }

            t2GraphStage.innerHTML = `
                <div class="t2-graph-bar">
                    <div class="t2-graph-legend">${legendHtml}</div>
                    <div class="seg-group" role="tablist" aria-label="Sort Regions">
                        <button type="button" class="seg-btn${activeT2Sort === 'mean' ? ' is-active' : ''}" data-t2-sort="mean">Sort: Highest First</button>
                        <button type="button" class="seg-btn${activeT2Sort === 'region' ? ' is-active' : ''}" data-t2-sort="region">Region Order</button>
                    </div>
                </div>
                ${bodyHtml}
            `;

            t2GraphStage.querySelectorAll('[data-t2-sort]').forEach((btn) => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    activeT2Sort = btn.dataset.t2Sort;
                    renderT2Graph();
                });
            });

            t2GraphStage.querySelectorAll('.t2-graph-row').forEach((rowEl) => {
                rowEl.addEventListener('mousemove', (e) => {
                    const regName = rowEl.dataset.reg;
                    const qKey = rowEl.dataset.q;
                    if (qKey === 'SUMMARY') {
                        showT2Tooltip(e.clientX, e.clientY, `
                            <div class="tt-head">${regName} &bull; ${varObj.label}</div>
                            <div class="tt-row">Overall Mean: <strong>${rowEl.dataset.avg} ${varObj.unit}</strong> &bull; Swing: <strong>${rowEl.dataset.swing}</strong></div>
                            <div class="tt-row">Q1: <strong>${rowEl.dataset.q1}</strong> &bull; Q2: <strong>${rowEl.dataset.q2}</strong> &bull; Q3: <strong>${rowEl.dataset.q3}</strong> &bull; Q4: <strong>${rowEl.dataset.q4}</strong></div>
                        `);
                    } else {
                        showT2Tooltip(e.clientX, e.clientY, `
                            <div class="tt-head">${regName} &bull; ${varObj.label} (${qKey})</div>
                            <div class="tt-row">Mean: <strong>${rowEl.dataset.mean}</strong> &bull; Median: <strong>${rowEl.dataset.med}</strong> &bull; SD: <strong>${rowEl.dataset.sd}</strong></div>
                            <div class="tt-row">Min: <strong>${rowEl.dataset.min}</strong> &bull; Max: <strong>${rowEl.dataset.max}</strong> ${varObj.unit} (N = 20)</div>
                        `);
                    }
                });
                rowEl.addEventListener('mouseleave', hideT2Tooltip);
            });
        }

        function formatMapNum(valStr, varKey) {
            const num = parseFloat(valStr);
            if (!Number.isFinite(num)) return valStr;
            return varKey === 'rainfall' ? Math.round(num).toString() : num.toFixed(1);
        }

        function buildT2MapSvg(varKey, quarterKey, compact) {
            const geo = window.PH_REGION_MAP;
            const varObj = data.variables[varKey];
            if (!geo || !varObj) return '';

            const regMap = {};
            varObj.regions.forEach((r) => { regMap[r.region] = r; });

            const isSingleRegion = selectedGeoRegion !== 'ALL' && Boolean(geo.regions[selectedGeoRegion]);
            const entries = isSingleRegion
                ? [[selectedGeoRegion, geo.regions[selectedGeoRegion]]]
                : Object.entries(geo.regions);

            let vb = { x: 0, y: 0, w: geo.width, h: geo.height };
            if (isSingleRegion) {
                vb = getPathBBox(geo.regions[selectedGeoRegion].d);
            }
            const scale = Math.max(vb.w / geo.width, vb.h / geo.height);

            const paths = entries.map(([geoName, g]) => {
                const sopName = PH_TO_SOP1[geoName] || geoName;
                const rec = regMap[sopName];
                if (!rec) return '';
                const fill = isSingleRegion ? '#25507d' : '#1b3a5c';
                const stroke = isSingleRegion ? '#ffffff' : '#8ec5fc';
                const sw = (isSingleRegion ? 1.8 : 0.9) * scale;
                return `
                    <path class="t2-map-region s4m-region" data-geo="${geoName}" data-sop="${sopName}" data-var="${varKey}" data-q="${quarterKey}"
                        d="${g.d}" fill="${fill}" fill-opacity="0.92" stroke="${stroke}" stroke-width="${sw.toFixed(3)}"
                        stroke-linejoin="round" style="cursor:pointer;"/>
                `;
            }).join('');

            const labels = entries.map(([geoName, g]) => {
                const sopName = PH_TO_SOP1[geoName] || geoName;
                const rec = regMap[sopName];
                if (!rec) return '';
                let valLabel = '';
                if (quarterKey === 'SUMMARY') {
                    const avg = ['Q1', 'Q2', 'Q3', 'Q4'].reduce((s, q) => s + parseFloat(rec[q][2]), 0) / 4;
                    valLabel = formatMapNum(avg.toString(), varKey);
                } else {
                    valLabel = formatMapNum(rec[quarterKey][2], varKey);
                }
                const shortName = isSingleRegion ? sopName.replace('REGION IV-A ', '').replace('REGION IV-B ', '') : (SHORT_REG[geoName] || geoName);
                const fsName = (isSingleRegion ? (compact ? 13.5 : 15.5) : (compact ? 9.5 : 10.6)) * scale;
                const fsVal = (isSingleRegion ? (compact ? 13 : 15) : (compact ? 8.8 : 9.8)) * scale;
                const dy = (isSingleRegion ? 8.5 : 5.8) * scale;
                const lStroke = (isSingleRegion ? 3.8 : 3.0) * scale;
                return `
                    <text x="${g.cx}" y="${g.cy - dy}" text-anchor="middle" dominant-baseline="central" fill="#b8deff"
                        stroke="#061322" stroke-width="${lStroke.toFixed(2)}" paint-order="stroke" font-size="${fsName.toFixed(2)}" font-weight="700"
                        font-family="Inter,sans-serif" pointer-events="none">${shortName}</text>
                    <text x="${g.cx}" y="${g.cy + dy}" text-anchor="middle" dominant-baseline="central" fill="#ffffff"
                        stroke="#061322" stroke-width="${lStroke.toFixed(2)}" paint-order="stroke" font-size="${fsVal.toFixed(2)}" font-weight="700"
                        font-family="Inter,sans-serif" pointer-events="none">${valLabel}</text>
                `;
            }).join('');

            const titleQ = quarterKey === 'SUMMARY' ? 'Q1–Q4 Overall Mean' : `${quarterKey} Mean`;
            const titleArea = isSingleRegion
                ? `${PH_TO_SOP1[selectedGeoRegion] || selectedGeoRegion}`
                : 'All 16 Regions';

            return `
                <div class="t2-map-panel-head">
                    <div>
                        <div class="t2-map-panel-title">${varObj.shortLabel} (${varObj.unit}) &bull; ${titleQ}</div>
                        <div class="t2-map-panel-sub">${titleArea}</div>
                    </div>
                    ${isSingleRegion && !compact ? '<button type="button" class="t2-map-back-btn" data-role="t2-map-all-btn">&larr; All 16 Regions</button>' : ''}
                </div>
                <div class="t2-map-svg-wrap">
                    <svg class="hm-svg" viewBox="${vb.x.toFixed(2)} ${vb.y.toFixed(2)} ${vb.w.toFixed(2)} ${vb.h.toFixed(2)}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Philippine map for ${titleArea} ${varObj.label} ${titleQ}">
                        ${paths}
                        ${labels}
                    </svg>
                </div>
            `;
        }

        function renderT2Map() {
            if (!t2MapStage) return;
            const geo = window.PH_REGION_MAP;
            const varObj = data.variables[activeVar];
            if (!geo || !varObj) {
                t2MapStage.innerHTML = '<p style="padding:12px;color:#cbd5e1;">Map geometry not loaded.</p>';
                return;
            }

            const orderedGeoKeys = Object.keys(geo.regions).sort((a, b) => {
                const sa = PH_TO_SOP1[a] || a;
                const sb = PH_TO_SOP1[b] || b;
                return sa.localeCompare(sb);
            });

            if (activeQuarter === 'ALL') {
                const isSingleRegion = selectedGeoRegion !== 'ALL' && Boolean(geo.regions[selectedGeoRegion]);
                const areaTitle = isSingleRegion ? (PH_TO_SOP1[selectedGeoRegion] || selectedGeoRegion) : 'All 16 Regions';
                t2MapStage.innerHTML = `
                    <div class="t2-inspector-top" style="margin-bottom:6px;">
                        <span class="t2-inspector-sub">${areaTitle} &bull; ${varObj.label} (Q1–Q4)</span>
                        <div style="display:flex;align-items:center;gap:6px;">
                            ${isSingleRegion ? '<button type="button" class="t2-map-back-btn" data-role="t2-map-all-btn">&larr; All 16 Regions</button>' : ''}
                            <select class="region-select" data-role="t2-region-select" aria-label="Select Region on Map">
                                <option value="ALL" ${selectedGeoRegion === 'ALL' ? 'selected' : ''}>All 16 Regions</option>
                                ${orderedGeoKeys.map((gName) => `<option value="${gName}" ${gName === selectedGeoRegion ? 'selected' : ''}>${PH_TO_SOP1[gName] || gName}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                    <div class="t2-map-4grid">
                        ${['Q1', 'Q2', 'Q3', 'Q4'].map((q) => `<div class="t2-map-panel">${buildT2MapSvg(activeVar, q, true)}</div>`).join('')}
                    </div>
                `;
            } else {
                const regionOptions = `
                    <option value="ALL" ${selectedGeoRegion === 'ALL' ? 'selected' : ''}>All 16 Regions</option>
                    ${orderedGeoKeys.map((gName) => `<option value="${gName}" ${gName === selectedGeoRegion ? 'selected' : ''}>${PH_TO_SOP1[gName] || gName}</option>`).join('')}
                `;

                let inspectorBodyHtml = '';
                if (selectedGeoRegion === 'ALL') {
                    const listRowsHtml = varObj.regions.map((reg) => {
                        const geoMatch = Object.keys(PH_TO_SOP1).find((gk) => PH_TO_SOP1[gk] === reg.region) || reg.region;
                        if (activeQuarter === 'SUMMARY') {
                            const avg = ['Q1', 'Q2', 'Q3', 'Q4'].reduce((s, q) => s + parseFloat(reg[q][2]), 0) / 4;
                            return `
                                <tr class="t2-reg-pick-row" data-geo="${geoMatch}" style="cursor:pointer;">
                                    <td class="cell-region">${reg.region}</td>
                                    <td class="num">${reg.Q1[2]}</td>
                                    <td class="num">${reg.Q2[2]}</td>
                                    <td class="num">${reg.Q3[2]}</td>
                                    <td class="num">${reg.Q4[2]}</td>
                                    <td class="num cell-peak">${avg.toFixed(4)}</td>
                                </tr>
                            `;
                        }
                        const [mn, mx, mean, med, sd] = reg[activeQuarter];
                        return `
                            <tr class="t2-reg-pick-row" data-geo="${geoMatch}" style="cursor:pointer;">
                                <td class="cell-region">${reg.region}</td>
                                <td class="num">${mn}</td>
                                <td class="num">${mx}</td>
                                <td class="num cell-peak">${mean}</td>
                                <td class="num">${med}</td>
                                <td class="num">${sd}</td>
                            </tr>
                        `;
                    }).join('');

                    const listHeadHtml = activeQuarter === 'SUMMARY'
                        ? '<tr><th>Region</th><th class="num">Q1</th><th class="num">Q2</th><th class="num">Q3</th><th class="num">Q4</th><th class="num">Mean</th></tr>'
                        : '<tr><th>Region</th><th class="num">Min</th><th class="num">Max</th><th class="num">Mean</th><th class="num">Median</th><th class="num">SD</th></tr>';

                    inspectorBodyHtml = `
                        <div class="t2-inspector-sub">All 16 Regions &mdash; ${varObj.label} (${activeQuarter === 'SUMMARY' ? 'Q1–Q4 Means' : activeQuarter})</div>
                        <div class="table-scroll" style="flex:1;min-height:0;">
                            <table class="data-table data-table--compact">
                                <thead>${listHeadHtml}</thead>
                                <tbody>${listRowsHtml}</tbody>
                            </table>
                        </div>
                    `;
                } else {
                    const sopName = PH_TO_SOP1[selectedGeoRegion] || selectedGeoRegion;
                    const findReg = (vk) => data.variables[vk]?.regions.find((r) => r.region === sopName);
                    const activeReg = findReg(activeVar);
                    const rainReg = findReg('rainfall');
                    const tmaxReg = findReg('tmax');
                    const tminReg = findReg('tmin');

                    const qRowsHtml = activeReg ? ['Q1', 'Q2', 'Q3', 'Q4'].map((q) => {
                        const [mn, mx, mean, med, sd] = activeReg[q];
                        const isActiveQ = q === activeQuarter;
                        return `
                            <tr class="${isActiveQ ? 'is-peak-row' : ''}">
                                <td class="cell-region">${q}</td>
                                <td class="num">${mn}</td>
                                <td class="num">${mx}</td>
                                <td class="num ${isActiveQ ? 'cell-peak' : ''}">${mean}</td>
                                <td class="num">${med}</td>
                                <td class="num">${sd}</td>
                            </tr>
                        `;
                    }).join('') : '';

                    const crossRowsHtml = [
                        { label: 'Rainfall (mm)', reg: rainReg },
                        { label: 'TMAX (°C)', reg: tmaxReg },
                        { label: 'TMIN (°C)', reg: tminReg }
                    ].map((item) => {
                        if (!item.reg) return '';
                        const isCurVar = (item.label.startsWith('Rainfall') && activeVar === 'rainfall')
                            || (item.label.startsWith('TMAX') && activeVar === 'tmax')
                            || (item.label.startsWith('TMIN') && activeVar === 'tmin');
                        return `
                            <tr class="${isCurVar ? 'is-peak-row' : ''}">
                                <td class="cell-region">${item.label}</td>
                                ${['Q1', 'Q2', 'Q3', 'Q4'].map((q) => `<td class="num ${q === activeQuarter && isCurVar ? 'cell-peak' : ''}">${item.reg[q][2]}</td>`).join('')}
                            </tr>
                        `;
                    }).join('');

                    inspectorBodyHtml = `
                        <div class="t2-inspector-sub">${sopName} &mdash; ${varObj.label} (Q1–Q4)</div>
                        <div class="table-scroll">
                            <table class="data-table data-table--compact">
                                <thead>
                                    <tr>
                                        <th>Q</th>
                                        <th class="num">Min</th>
                                        <th class="num">Max</th>
                                        <th class="num">Mean</th>
                                        <th class="num">Median</th>
                                        <th class="num">SD</th>
                                    </tr>
                                </thead>
                                <tbody>${qRowsHtml}</tbody>
                            </table>
                        </div>
                        <div class="t2-inspector-sub">${sopName} &mdash; All Variables Mean (Q1–Q4)</div>
                        <div class="table-scroll">
                            <table class="data-table data-table--compact">
                                <thead>
                                    <tr>
                                        <th>Variable</th>
                                        <th class="num">Q1</th>
                                        <th class="num">Q2</th>
                                        <th class="num">Q3</th>
                                        <th class="num">Q4</th>
                                    </tr>
                                </thead>
                                <tbody>${crossRowsHtml}</tbody>
                            </table>
                        </div>
                    `;
                }

                t2MapStage.innerHTML = `
                    <div class="t2-map-split">
                        <div class="t2-map-panel">${buildT2MapSvg(activeVar, activeQuarter, false)}</div>
                        <div class="t2-map-inspector">
                            <div class="t2-inspector-top">
                                <span class="t2-inspector-sub">Click map region or choose:</span>
                                <select class="region-select" data-role="t2-region-select" aria-label="Select Region on Map">
                                    ${regionOptions}
                                </select>
                            </div>
                            ${inspectorBodyHtml}
                        </div>
                    </div>
                `;
            }

            const regSel = t2MapStage.querySelector('[data-role="t2-region-select"]');
            regSel?.addEventListener('change', (e) => {
                e.stopPropagation();
                selectedGeoRegion = regSel.value;
                renderT2Map();
            });

            t2MapStage.querySelectorAll('[data-role="t2-map-all-btn"]').forEach((btn) => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    selectedGeoRegion = 'ALL';
                    renderT2Map();
                });
            });

            t2MapStage.querySelectorAll('.t2-reg-pick-row').forEach((rowEl) => {
                rowEl.addEventListener('click', (e) => {
                    e.stopPropagation();
                    selectedGeoRegion = rowEl.dataset.geo;
                    renderT2Map();
                });
            });

            t2MapStage.querySelectorAll('.t2-map-region').forEach((el) => {
                el.addEventListener('click', (e) => {
                    e.stopPropagation();
                    selectedGeoRegion = el.dataset.geo;
                    renderT2Map();
                });
                el.addEventListener('mousemove', (e) => {
                    const vKey = el.dataset.var;
                    const qKey = el.dataset.q;
                    const sName = el.dataset.sop;
                    const vObj = data.variables[vKey];
                    const rec = vObj?.regions.find((r) => r.region === sName);
                    if (!rec) return;
                    if (qKey === 'SUMMARY') {
                        const qMeans = ['Q1', 'Q2', 'Q3', 'Q4'].map((q) => `${q}: <strong>${rec[q][2]}</strong>`).join(' &bull; ');
                        const avg = ['Q1', 'Q2', 'Q3', 'Q4'].reduce((s, q) => s + parseFloat(rec[q][2]), 0) / 4;
                        showT2Tooltip(e.clientX, e.clientY, `
                            <div class="tt-head">${sName} &bull; ${vObj.label}</div>
                            <div class="tt-row">Overall Mean (Q1–Q4): <strong>${avg.toFixed(4)} ${vObj.unit}</strong></div>
                            <div class="tt-row">${qMeans}</div>
                        `);
                    } else {
                        const [mn, mx, mean, med, sd] = rec[qKey];
                        showT2Tooltip(e.clientX, e.clientY, `
                            <div class="tt-head">${sName} &bull; ${vObj.label} (${qKey})</div>
                            <div class="tt-row">Mean: <strong>${mean}</strong> &bull; Median: <strong>${med}</strong> &bull; SD: <strong>${sd}</strong></div>
                            <div class="tt-row">Min: <strong>${mn}</strong> &bull; Max: <strong>${mx}</strong> (N = 20)</div>
                        `);
                    }
                });
                el.addEventListener('mouseleave', hideT2Tooltip);
            });
        }

        function renderTable2() {
            const varObj = data.variables[activeVar];
            if (!varObj) return;

            hideT2Tooltip();
            t2ViewButtons.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.t2View === activeT2View));
            varButtons.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.var === activeVar));
            qButtons.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.quarter === activeQuarter));

            const isMap = activeT2View === 'map';
            const isGraph = activeT2View === 'graph';
            if (t2TableWrap) t2TableWrap.hidden = isMap || isGraph;
            if (t2GraphStage) t2GraphStage.hidden = !isGraph;
            if (t2MapStage) t2MapStage.hidden = !isMap;

            if (activeQuarter === 'SUMMARY') {
                t2Caption.textContent = isMap
                    ? `16-Region Philippine Map (${varObj.label}) — Q1–Q4 Overall Means`
                    : isGraph
                        ? `16-Region Seasonal Mean Profile — ${varObj.label}`
                        : `16-Region Quarterly Mean Summary — ${varObj.label}`;
                t2Head.innerHTML = `
                    <tr>
                        <th>Region</th>
                        <th class="num">Q1 Mean</th>
                        <th class="num">Q2 Mean</th>
                        <th class="num">Q3 Mean</th>
                        <th class="num">Q4 Mean</th>
                        <th class="num">Overall Mean</th>
                    </tr>
                `;

                const rows = varObj.regions.map((reg) => {
                    const qMeans = ['Q1', 'Q2', 'Q3', 'Q4'].map((q) => parseFloat(reg[q][2]));
                    const avg = qMeans.reduce((s, v) => s + v, 0) / 4;
                    return { region: reg.region, qMeans, avg };
                });

                const maxAvg = Math.max(...rows.map((r) => r.avg));
                const minAvg = Math.min(...rows.map((r) => r.avg));

                t2Body.innerHTML = rows.map((r) => {
                    const avgCls = r.avg === maxAvg ? 'cell-peak' : (r.avg === minAvg ? 'cell-low' : '');
                    return `
                        <tr class="${r.avg === maxAvg ? 'is-peak-row' : ''}">
                            <td class="cell-region">${r.region}</td>
                            ${r.qMeans.map((m) => `<td class="num">${m.toFixed(4)}</td>`).join('')}
                            <td class="num ${avgCls}">${r.avg.toFixed(4)}</td>
                        </tr>
                    `;
                }).join('');

                const hi = rows.find((r) => r.avg === maxAvg);
                const lo = rows.find((r) => r.avg === minAvg);
                if (snapshotRows) {
                    snapshotRows.innerHTML = `
                        <div class="snapshot-item"><span>Variable</span><strong>${varObj.label} (Q1–Q4 Means)</strong></div>
                        <div class="snapshot-item"><span>Highest Regional Mean</span><strong>${hi.region} (${hi.avg.toFixed(4)} ${varObj.unit})</strong></div>
                        <div class="snapshot-item"><span>Lowest Regional Mean</span><strong>${lo.region} (${lo.avg.toFixed(4)} ${varObj.unit})</strong></div>
                    `;
                }
                if (isMap) renderT2Map();
                if (isGraph) renderT2Graph();
                return;
            }

            if (activeQuarter === 'ALL') {
                t2Caption.textContent = isMap
                    ? `16-Region Philippine Maps — ${varObj.label} • Q1 to Q4`
                    : isGraph
                        ? `Regional Quarterly Distribution Graph — ${varObj.label} • Q1 to Q4`
                        : `Regional Quarterly Descriptive Statistics — ${varObj.label} • Q1–Q4 (16 Regions)`;
                t2Head.innerHTML = `
                    <tr>
                        <th>Region</th>
                        <th>Quarter</th>
                        <th class="num">N</th>
                        <th class="num">Minimum</th>
                        <th class="num">Maximum</th>
                        <th class="num">Mean</th>
                        <th class="num">Median</th>
                        <th class="num">SD</th>
                    </tr>
                `;

                const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
                const allMeans = varObj.regions.flatMap((r) => quarters.map((q) => parseFloat(r[q][2])));
                const maxMean = Math.max(...allMeans);
                const minMean = Math.min(...allMeans);

                t2Body.innerHTML = varObj.regions.map((reg) => quarters.map((q) => {
                    const [minVal, maxVal, meanVal, medVal, sdVal] = reg[q];
                    const mNum = parseFloat(meanVal);
                    const meanCls = mNum === maxMean ? 'cell-peak' : (mNum === minMean ? 'cell-low' : '');
                    return `
                        <tr class="${mNum === maxMean ? 'is-peak-row' : ''}">
                            <td class="cell-region">${reg.region}</td>
                            <td>${q}</td>
                            <td class="num">20</td>
                            <td class="num">${minVal}</td>
                            <td class="num">${maxVal}</td>
                            <td class="num ${meanCls}">${meanVal}</td>
                            <td class="num">${medVal}</td>
                            <td class="num">${sdVal}</td>
                        </tr>
                    `;
                }).join('')).join('');

                if (snapshotRows) {
                    const avgAll = allMeans.reduce((s, v) => s + v, 0) / allMeans.length;
                    let hiLabel = '';
                    let loLabel = '';
                    varObj.regions.forEach((reg) => quarters.forEach((q) => {
                        const m = parseFloat(reg[q][2]);
                        if (m === maxMean) hiLabel = `${reg.region} (${q}: ${reg[q][2]})`;
                        if (m === minMean) loLabel = `${reg.region} (${q}: ${reg[q][2]})`;
                    }));
                    snapshotRows.innerHTML = `
                        <div class="snapshot-item"><span>Overall Mean (Q1–Q4)</span><strong>${avgAll.toFixed(4)} ${varObj.unit}</strong></div>
                        <div class="snapshot-item"><span>Highest Quarter-Region</span><strong>${hiLabel}</strong></div>
                        <div class="snapshot-item"><span>Lowest Quarter-Region</span><strong>${loLabel}</strong></div>
                    `;
                }
                if (isMap) renderT2Map();
                if (isGraph) renderT2Graph();
                return;
            }

            t2Caption.textContent = isMap
                ? `16-Region Philippine Map — ${varObj.label} • ${activeQuarter}`
                : isGraph
                    ? `Regional Descriptive Graph — ${varObj.label} • ${activeQuarter}`
                    : `Regional Quarterly Descriptive Statistics — ${varObj.label} • ${activeQuarter}`;
            t2Head.innerHTML = `
                <tr>
                    <th>Region</th>
                    <th>Quarter</th>
                    <th class="num">N</th>
                    <th class="num">Minimum</th>
                    <th class="num">Maximum</th>
                    <th class="num">Mean</th>
                    <th class="num">Median</th>
                    <th class="num">SD</th>
                </tr>
            `;

            const means = varObj.regions.map((r) => parseFloat(r[activeQuarter][2]));
            const maxMean = Math.max(...means);
            const minMean = Math.min(...means);

            t2Body.innerHTML = varObj.regions.map((reg) => {
                const [minVal, maxVal, meanVal, medVal, sdVal] = reg[activeQuarter];
                const mNum = parseFloat(meanVal);
                const meanCls = mNum === maxMean ? 'cell-peak' : (mNum === minMean ? 'cell-low' : '');
                return `
                    <tr class="${mNum === maxMean ? 'is-peak-row' : ''}">
                        <td class="cell-region">${reg.region}</td>
                        <td>${activeQuarter}</td>
                        <td class="num">20</td>
                        <td class="num">${minVal}</td>
                        <td class="num">${maxVal}</td>
                        <td class="num ${meanCls}">${meanVal}</td>
                        <td class="num">${medVal}</td>
                        <td class="num">${sdVal}</td>
                    </tr>
                `;
            }).join('');

            const hiReg = varObj.regions.find((r) => parseFloat(r[activeQuarter][2]) === maxMean);
            const loReg = varObj.regions.find((r) => parseFloat(r[activeQuarter][2]) === minMean);
            const qIndex = ['Q1', 'Q2', 'Q3', 'Q4'].indexOf(activeQuarter);
            const natMean = data.table1[qIndex]?.[activeVar] ?? '';

            if (snapshotRows) {
                snapshotRows.innerHTML = `
                    <div class="snapshot-item"><span>${activeQuarter} National Mean</span><strong>${natMean} ${varObj.unit}</strong></div>
                    <div class="snapshot-item"><span>Highest (${activeQuarter})</span><strong>${hiReg.region} (${hiReg[activeQuarter][2]})</strong></div>
                    <div class="snapshot-item"><span>Lowest (${activeQuarter})</span><strong>${loReg.region} (${loReg[activeQuarter][2]})</strong></div>
                `;
            }
            if (isMap) renderT2Map();
            if (isGraph) renderT2Graph();
        }

        t2ViewButtons.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeT2View = btn.dataset.t2View;
                renderTable2();
            });
        });

        varButtons.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeVar = btn.dataset.var;
                renderTable2();
            });
        });

        qButtons.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeQuarter = btn.dataset.quarter;
                renderTable2();
            });
        });

        renderTable2();
    }

    // Initialize SOP 1 Table 3 (Highest & Lowest Regional Mean by Quarter)
    function initSop1Table3() {
        const data = window.SOP1_DATA?.table3;
        const tbody = document.querySelector('#sop1Table3 tbody');
        const filterBtns = Array.from(document.querySelectorAll('[data-t3-var]'));
        if (!data || !tbody) return;

        let activeFilter = 'all';

        function render() {
            filterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.t3Var === activeFilter));
            const rows = activeFilter === 'all' ? data : data.filter((r) => r.key === activeFilter);
            tbody.innerHTML = rows.map((r) => `
                <tr>
                    <td class="cell-region">${r.variable}</td>
                    <td>${r.quarter}</td>
                    <td class="cell-region">${r.hiRegion}</td>
                    <td class="num cell-peak">${r.hiMean}</td>
                    <td class="cell-region">${r.loRegion}</td>
                    <td class="num cell-low">${r.loMean}</td>
                </tr>
            `).join('');
        }

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeFilter = btn.dataset.t3Var;
                render();
            });
        });

        render();
    }

    // Initialize SOP 1 Table 4 (Regional STL Trend Component Summary)
    function initSop1Table4() {
        const data = window.SOP1_DATA?.table4;
        const tbody = document.querySelector('#sop1Table4 tbody');
        const filterBtns = Array.from(document.querySelectorAll('[data-t4-var]'));
        if (!data || !tbody) return;

        let activeFilter = 'all';

        function render() {
            filterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.t4Var === activeFilter));
            const rows = activeFilter === 'all' ? data : data.filter((r) => r.key === activeFilter);
            tbody.innerHTML = rows.map((r) => {
                const diffNum = parseFloat(r.diff);
                const diffCls = diffNum < 0 ? 'cell-low' : 'cell-peak';
                return `
                    <tr>
                        <td class="cell-region">${r.region}</td>
                        <td>${r.variable}</td>
                        <td class="num">${r.n}</td>
                        <td class="num">${r.t2005}</td>
                        <td class="num">${r.t2024}</td>
                        <td class="num ${diffCls}">${r.diff}</td>
                        <td class="num">${r.mean}</td>
                        <td class="num">${r.min}</td>
                        <td class="num">${r.max}</td>
                    </tr>
                `;
            }).join('');
        }

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeFilter = btn.dataset.t4Var;
                render();
            });
        });

        render();
    }

    // Initialize SOP 1 Table 5 (Minimum & Maximum Quarterly Climate Anomaly Values)
    function initSop1Table5() {
        const data = window.SOP1_DATA?.table5;
        const tbody = document.querySelector('#sop1Table5 tbody');
        if (!data || !tbody) return;

        tbody.innerHTML = data.map((r) => `
            <tr>
                <td class="cell-region">${r.variable}</td>
                <td class="num cell-low">${r.min}</td>
                <td class="num cell-peak">${r.max}</td>
                <td class="num">${r.unit}</td>
            </tr>
        `).join('');
    }

    // Initialize SOP 1 Table 6 (Regional Climate Anomaly Summary)
    function initSop1Table6() {
        const data = window.SOP1_DATA?.table6;
        const tbody = document.querySelector('#sop1Table6 tbody');
        const filterBtns = Array.from(document.querySelectorAll('[data-t6-var]'));
        if (!data || !tbody) return;

        let activeFilter = 'all';

        function render() {
            filterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.t6Var === activeFilter));
            const rows = activeFilter === 'all' ? data : data.filter((r) => r.key === activeFilter);
            tbody.innerHTML = rows.map((r) => `
                <tr>
                    <td class="cell-region">${r.region}</td>
                    <td>${r.variable}</td>
                    <td class="num">${r.n}</td>
                    <td class="num">${r.mean}</td>
                    <td class="num cell-low">${r.min}</td>
                    <td class="num cell-peak">${r.max}</td>
                    <td class="num">${r.sd}</td>
                    <td class="num">${r.pos}</td>
                    <td class="num">${r.neg}</td>
                    <td class="num">${r.zero}</td>
                </tr>
            `).join('');
        }

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeFilter = btn.dataset.t6Var;
                render();
            });
        });

        render();
    }

    // Initialize SOP 2 Table 7 (Quarterly Regional Rice Production Descriptive Statistics)
    function initSop2Table7() {
        const data = window.SOP2_DATA;
        const thead = document.getElementById('sop2Table7Head');
        const tbody = document.getElementById('sop2Table7Body');
        const captionEl = document.getElementById('sop2Table7Caption');
        const snapEl = document.getElementById('sop2Snapshot');
        const s2TableWrap = document.querySelector('[data-role="s2-table-wrap"]');
        const s2MapStage = document.querySelector('[data-role="s2-map-stage"]');
        const viewButtons = Array.from(document.querySelectorAll('[data-s2-view]'));
        const qButtons = Array.from(document.querySelectorAll('[data-s2-quarter]'));
        if (!data || !thead || !tbody) return;

        const fmt2 = (n) => Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const fmt3 = (n) => Number(n).toFixed(3);
        const fmtMapVal = (n) => {
            const num = Number(n);
            if (!Number.isFinite(num)) return '';
            if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
            return `${Math.round(num / 1000)}k`;
        };

        const PH_TO_SOP2 = {
            'BARMM': 'BARMM',
            'CAR': 'CAR',
            'Region I': 'Region I',
            'Region II': 'Region II',
            'Region III': 'Region III',
            'CALABARZON': 'Region IV-A (CALABARZON)',
            'MIMAROPA': 'Region IV-B (MIMAROPA)',
            'Region V': 'Region V',
            'Region VI': 'Region VI',
            'Region VII': 'Region VII',
            'Region VIII': 'Region VIII',
            'Region IX': 'Region IX',
            'Region X': 'Region X',
            'Region XI': 'Region XI',
            'Region XII': 'Region XII',
            'Region XIII': 'Region XIII'
        };
        const SOP2_TO_PH = Object.fromEntries(Object.entries(PH_TO_SOP2).map(([g, s]) => [s, g]));

        let activeS2View = 'table';
        let activeQ = 'Q1';
        let selectedGeoRegion = 'ALL';

        function buildS2MapSvg(quarterKey, compact) {
            const geo = window.PH_REGION_MAP;
            if (!geo) return '';

            const isSingleRegion = selectedGeoRegion !== 'ALL' && Boolean(geo.regions[selectedGeoRegion]);
            const entries = isSingleRegion
                ? [[selectedGeoRegion, geo.regions[selectedGeoRegion]]]
                : Object.entries(geo.regions);

            const vb = isSingleRegion
                ? getPathBBox(geo.regions[selectedGeoRegion].d)
                : { x: 0, y: 0, w: geo.width, h: geo.height };
            const scale = Math.max(vb.w / geo.width, vb.h / geo.height);

            const paths = entries.map(([geoName, g]) => {
                const sopName = PH_TO_SOP2[geoName] || geoName;
                const fill = isSingleRegion ? '#25507d' : '#1b3a5c';
                const stroke = isSingleRegion ? '#ffffff' : '#8ec5fc';
                const sw = (isSingleRegion ? 1.8 : 0.9) * scale;
                return `
                    <path class="s2-map-region s4m-region" data-geo="${geoName}" data-sop="${sopName}" data-q="${quarterKey}"
                        d="${g.d}" fill="${fill}" fill-opacity="0.92" stroke="${stroke}" stroke-width="${sw.toFixed(3)}"
                        stroke-linejoin="round" style="cursor:pointer;"/>
                `;
            }).join('');

            const labels = entries.map(([geoName, g]) => {
                const sopName = PH_TO_SOP2[geoName] || geoName;
                let valLabel = '';
                if (quarterKey === 'SUMMARY') {
                    const tot = ['Q1', 'Q2', 'Q3', 'Q4'].reduce((s, q) => {
                        const hit = data.table7.find((r) => r.region === sopName && r.quarter === q);
                        return s + (hit ? hit.mean : 0);
                    }, 0);
                    valLabel = fmtMapVal(tot);
                } else {
                    const hit = data.table7.find((r) => r.region === sopName && r.quarter === quarterKey);
                    valLabel = hit ? fmtMapVal(hit.mean) : '';
                }
                const shortName = isSingleRegion ? sopName.replace('Region IV-A ', '').replace('Region IV-B ', '') : (PH_SHORT_REG[geoName] || geoName);
                const fsName = (isSingleRegion ? (compact ? 13.5 : 15.5) : (compact ? 9.5 : 10.6)) * scale;
                const fsVal = (isSingleRegion ? (compact ? 13 : 15) : (compact ? 8.8 : 9.8)) * scale;
                const dy = (isSingleRegion ? 8.5 : 5.8) * scale;
                const lStroke = (isSingleRegion ? 3.8 : 3.0) * scale;
                return `
                    <text x="${g.cx}" y="${g.cy - dy}" text-anchor="middle" dominant-baseline="central" fill="#b8deff"
                        stroke="#061322" stroke-width="${lStroke.toFixed(2)}" paint-order="stroke" font-size="${fsName.toFixed(2)}" font-weight="700"
                        font-family="Inter,sans-serif" pointer-events="none">${shortName}</text>
                    <text x="${g.cx}" y="${g.cy + dy}" text-anchor="middle" dominant-baseline="central" fill="#ffffff"
                        stroke="#061322" stroke-width="${lStroke.toFixed(2)}" paint-order="stroke" font-size="${fsVal.toFixed(2)}" font-weight="700"
                        font-family="Inter,sans-serif" pointer-events="none">${valLabel}</text>
                `;
            }).join('');

            const titleQ = quarterKey === 'SUMMARY' ? 'Annual Total Mean (MT)' : `${quarterKey} Mean (MT)`;
            const titleArea = isSingleRegion ? (PH_TO_SOP2[selectedGeoRegion] || selectedGeoRegion) : 'All 16 Regions';

            return `
                <div class="t2-map-panel-head">
                    <div>
                        <div class="t2-map-panel-title">Rice Production &bull; ${titleQ}</div>
                        <div class="t2-map-panel-sub">${titleArea}</div>
                    </div>
                    ${isSingleRegion && !compact ? '<button type="button" class="t2-map-back-btn" data-role="s2-map-all-btn">&larr; All 16 Regions</button>' : ''}
                </div>
                <div class="t2-map-svg-wrap">
                    <svg class="hm-svg" viewBox="${vb.x.toFixed(2)} ${vb.y.toFixed(2)} ${vb.w.toFixed(2)} ${vb.h.toFixed(2)}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Philippine Rice Production map for ${titleArea} ${titleQ}">
                        ${paths}
                        ${labels}
                    </svg>
                </div>
            `;
        }

        function renderS2Map() {
            if (!s2MapStage) return;
            const geo = window.PH_REGION_MAP;
            if (!geo) {
                s2MapStage.innerHTML = '<p style="padding:12px;color:#cbd5e1;">Map geometry not loaded.</p>';
                return;
            }

            const orderedGeoKeys = data.regionOrder.map((sName) => SOP2_TO_PH[sName]).filter(Boolean);
            const regionOptions = `
                <option value="ALL" ${selectedGeoRegion === 'ALL' ? 'selected' : ''}>All 16 Regions</option>
                ${orderedGeoKeys.map((gName) => `<option value="${gName}" ${gName === selectedGeoRegion ? 'selected' : ''}>${PH_TO_SOP2[gName] || gName}</option>`).join('')}
            `;

            if (activeQ === 'ALL') {
                const isSingleRegion = selectedGeoRegion !== 'ALL' && Boolean(geo.regions[selectedGeoRegion]);
                const areaTitle = isSingleRegion ? (PH_TO_SOP2[selectedGeoRegion] || selectedGeoRegion) : 'All 16 Regions';
                s2MapStage.innerHTML = `
                    <div class="t2-inspector-top" style="margin-bottom:6px;">
                        <span class="t2-inspector-sub">${areaTitle} &bull; Rice Production (Q1–Q4, MT)</span>
                        <div style="display:flex;align-items:center;gap:6px;">
                            ${isSingleRegion ? '<button type="button" class="t2-map-back-btn" data-role="s2-map-all-btn">&larr; All 16 Regions</button>' : ''}
                            <select class="region-select" data-role="s2-region-select" aria-label="Select Region on Rice Production Map">
                                ${regionOptions}
                            </select>
                        </div>
                    </div>
                    <div class="t2-map-4grid">
                        ${['Q1', 'Q2', 'Q3', 'Q4'].map((q) => `<div class="t2-map-panel">${buildS2MapSvg(q, true)}</div>`).join('')}
                    </div>
                `;
            } else {
                let inspectorBodyHtml = '';
                if (selectedGeoRegion === 'ALL') {
                    const listRowsHtml = data.regionOrder.map((sName) => {
                        const gKey = SOP2_TO_PH[sName] || sName;
                        if (activeQ === 'SUMMARY') {
                            const qMeans = ['Q1', 'Q2', 'Q3', 'Q4'].map((q) => {
                                const hit = data.table7.find((r) => r.region === sName && r.quarter === q);
                                return hit ? hit.mean : 0;
                            });
                            const tot = qMeans.reduce((s, v) => s + v, 0);
                            return `
                                <tr class="s2-reg-pick-row" data-geo="${gKey}" style="cursor:pointer;">
                                    <td class="cell-region">${sName}</td>
                                    ${qMeans.map((m) => `<td class="num">${fmt2(m)}</td>`).join('')}
                                    <td class="num cell-peak">${fmt2(tot)}</td>
                                </tr>
                            `;
                        }
                        const rec = data.table7.find((r) => r.region === sName && r.quarter === activeQ);
                        if (!rec) return '';
                        return `
                            <tr class="s2-reg-pick-row" data-geo="${gKey}" style="cursor:pointer;">
                                <td class="cell-region">${sName}</td>
                                <td class="num cell-peak">${fmt2(rec.mean)}</td>
                                <td class="num">${fmt2(rec.median)}</td>
                                <td class="num">${fmt2(rec.sd)}</td>
                                <td class="num">${fmt3(rec.cv)}</td>
                                <td class="num">${fmt2(rec.min)}</td>
                                <td class="num">${fmt2(rec.max)}</td>
                            </tr>
                        `;
                    }).join('');

                    const listHeadHtml = activeQ === 'SUMMARY'
                        ? '<tr><th>Region</th><th class="num">Q1</th><th class="num">Q2</th><th class="num">Q3</th><th class="num">Q4</th><th class="num">Annual Total</th></tr>'
                        : '<tr><th>Region</th><th class="num">Mean</th><th class="num">Median</th><th class="num">SD</th><th class="num">CV (%)</th><th class="num">Min</th><th class="num">Max</th></tr>';

                    inspectorBodyHtml = `
                        <div class="t2-inspector-sub">All 16 Regions &mdash; Rice Production (${activeQ === 'SUMMARY' ? 'Q1–Q4 Means' : activeQ})</div>
                        <div class="table-scroll" style="flex:1;min-height:0;">
                            <table class="data-table data-table--compact">
                                <thead>${listHeadHtml}</thead>
                                <tbody>${listRowsHtml}</tbody>
                            </table>
                        </div>
                    `;
                } else {
                    const sopName = PH_TO_SOP2[selectedGeoRegion] || selectedGeoRegion;
                    const qRowsHtml = ['Q1', 'Q2', 'Q3', 'Q4'].map((q) => {
                        const rec = data.table7.find((r) => r.region === sopName && r.quarter === q);
                        if (!rec) return '';
                        const isCurQ = q === activeQ;
                        return `
                            <tr class="${isCurQ ? 'is-peak-row' : ''}">
                                <td class="cell-region">${q}</td>
                                <td class="num ${isCurQ ? 'cell-peak' : ''}">${fmt2(rec.mean)}</td>
                                <td class="num">${fmt2(rec.median)}</td>
                                <td class="num">${fmt2(rec.sd)}</td>
                                <td class="num">${fmt3(rec.cv)}</td>
                                <td class="num">${fmt2(rec.min)}</td>
                                <td class="num">${fmt2(rec.max)}</td>
                            </tr>
                        `;
                    }).join('');

                    const summaryRowsHtml = ['Q1', 'Q2', 'Q3', 'Q4'].map((q) => {
                        const rnk = data.table8?.find((r) => r.region === sopName && r.quarter === q);
                        const vRnk = data.table9?.find((r) => r.region === sopName && r.quarter === q);
                        const share = data.table10?.find((r) => r.region === sopName && r.quarter === q);
                        const isCurQ = q === activeQ;
                        return `
                            <tr class="${isCurQ ? 'is-peak-row' : ''}">
                                <td class="cell-region">${q}</td>
                                <td class="num">${rnk ? `#${rnk.rank}` : '—'}</td>
                                <td class="num">${vRnk ? `#${vRnk.rank}` : '—'}</td>
                                <td class="num ${isCurQ ? 'cell-peak' : ''}">${share ? `${share.mean.toFixed(2)}%` : '—'}</td>
                            </tr>
                        `;
                    }).join('');

                    inspectorBodyHtml = `
                        <div class="t2-inspector-sub">${sopName} &mdash; Rice Production (Q1–Q4, MT)</div>
                        <div class="table-scroll">
                            <table class="data-table data-table--compact">
                                <thead>
                                    <tr>
                                        <th>Q</th>
                                        <th class="num">Mean</th>
                                        <th class="num">Median</th>
                                        <th class="num">SD</th>
                                        <th class="num">CV (%)</th>
                                        <th class="num">Min</th>
                                        <th class="num">Max</th>
                                    </tr>
                                </thead>
                                <tbody>${qRowsHtml}</tbody>
                            </table>
                        </div>
                        <div class="t2-inspector-sub">${sopName} &mdash; Rank &amp; National Share (Q1–Q4)</div>
                        <div class="table-scroll">
                            <table class="data-table data-table--compact">
                                <thead>
                                    <tr>
                                        <th>Q</th>
                                        <th class="num">Prod. Rank</th>
                                        <th class="num">Variability Rank</th>
                                        <th class="num">Share (%)</th>
                                    </tr>
                                </thead>
                                <tbody>${summaryRowsHtml}</tbody>
                            </table>
                        </div>
                    `;
                }

                s2MapStage.innerHTML = `
                    <div class="t2-map-split">
                        <div class="t2-map-panel">${buildS2MapSvg(activeQ, false)}</div>
                        <div class="t2-map-inspector">
                            <div class="t2-inspector-top">
                                <span class="t2-inspector-sub">Click map region or choose:</span>
                                <select class="region-select" data-role="s2-region-select" aria-label="Select Region on Rice Production Map">
                                    ${regionOptions}
                                </select>
                            </div>
                            ${inspectorBodyHtml}
                        </div>
                    </div>
                `;
            }

            const regSel = s2MapStage.querySelector('[data-role="s2-region-select"]');
            regSel?.addEventListener('change', (e) => {
                e.stopPropagation();
                selectedGeoRegion = regSel.value;
                renderS2Map();
            });

            s2MapStage.querySelectorAll('[data-role="s2-map-all-btn"]').forEach((btn) => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    selectedGeoRegion = 'ALL';
                    renderS2Map();
                });
            });

            s2MapStage.querySelectorAll('.s2-reg-pick-row').forEach((rowEl) => {
                rowEl.addEventListener('click', (e) => {
                    e.stopPropagation();
                    selectedGeoRegion = rowEl.dataset.geo;
                    renderS2Map();
                });
            });

            s2MapStage.querySelectorAll('.s2-map-region').forEach((el) => {
                el.addEventListener('click', (e) => {
                    e.stopPropagation();
                    selectedGeoRegion = el.dataset.geo;
                    renderS2Map();
                });
                el.addEventListener('mousemove', (e) => {
                    const qKey = el.dataset.q;
                    const sName = el.dataset.sop;
                    if (qKey === 'SUMMARY') {
                        const qMeans = ['Q1', 'Q2', 'Q3', 'Q4'].map((q) => {
                            const hit = data.table7.find((r) => r.region === sName && r.quarter === q);
                            return hit ? `${q}: <strong>${fmt2(hit.mean)}</strong>` : '';
                        }).join(' &bull; ');
                        const tot = ['Q1', 'Q2', 'Q3', 'Q4'].reduce((s, q) => {
                            const hit = data.table7.find((r) => r.region === sName && r.quarter === q);
                            return s + (hit ? hit.mean : 0);
                        }, 0);
                        showSharedTooltip(e.clientX, e.clientY, `
                            <div class="tt-head">${sName} &bull; Rice Production</div>
                            <div class="tt-row">Annual Total Mean: <strong>${fmt2(tot)} MT</strong></div>
                            <div class="tt-row">${qMeans}</div>
                        `);
                    } else {
                        const rec = data.table7.find((r) => r.region === sName && r.quarter === qKey);
                        if (!rec) return;
                        showSharedTooltip(e.clientX, e.clientY, `
                            <div class="tt-head">${sName} &bull; Rice Production (${qKey})</div>
                            <div class="tt-row">Mean: <strong>${fmt2(rec.mean)} MT</strong> &bull; Median: <strong>${fmt2(rec.median)} MT</strong></div>
                            <div class="tt-row">SD: <strong>${fmt2(rec.sd)}</strong> &bull; CV: <strong>${fmt3(rec.cv)}%</strong></div>
                            <div class="tt-row">Min: <strong>${fmt2(rec.min)}</strong> &bull; Max: <strong>${fmt2(rec.max)}</strong> (N = ${rec.n})</div>
                        `);
                    }
                });
                el.addEventListener('mouseleave', hideSharedTooltip);
            });
        }

        function render() {
            hideSharedTooltip();
            viewButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.s2View === activeS2View));
            qButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.s2Quarter === activeQ));

            const isMap = activeS2View === 'map';
            if (s2TableWrap) s2TableWrap.hidden = isMap;
            if (s2MapStage) s2MapStage.hidden = !isMap;

            if (activeQ === 'SUMMARY') {
                captionEl.textContent = isMap
                    ? 'Quarterly Regional Rice Production Philippine Map, 2005–2024 — Q1–Q4 Means'
                    : 'Quarterly Regional Rice Production Mean Summary, 2005–2024 (16 Regions)';
                thead.innerHTML = `
                    <tr>
                        <th>Region</th>
                        <th class="num">Q1 Mean</th>
                        <th class="num">Q2 Mean</th>
                        <th class="num">Q3 Mean</th>
                        <th class="num">Q4 Mean</th>
                        <th class="num">Annual Total Mean</th>
                    </tr>
                `;

                const summaryRows = data.regionOrder.map((reg) => {
                    const qMeans = ['Q1', 'Q2', 'Q3', 'Q4'].map((q) => {
                        const found = data.table7.find((r) => r.region === reg && r.quarter === q);
                        return found ? found.mean : 0;
                    });
                    const total = qMeans.reduce((s, v) => s + v, 0);
                    return { region: reg, qMeans, total };
                });

                const maxTot = Math.max(...summaryRows.map((r) => r.total));
                const minTot = Math.min(...summaryRows.map((r) => r.total));

                tbody.innerHTML = summaryRows.map((r) => {
                    const cls = r.total === maxTot ? 'cell-peak' : (r.total === minTot ? 'cell-low' : '');
                    return `
                        <tr class="${r.total === maxTot ? 'is-peak-row' : ''}">
                            <td class="cell-region">${r.region}</td>
                            ${r.qMeans.map((m) => `<td class="num">${fmt2(m)}</td>`).join('')}
                            <td class="num ${cls}">${fmt2(r.total)}</td>
                        </tr>
                    `;
                }).join('');

                const top = summaryRows.find((r) => r.total === maxTot);
                const bot = summaryRows.find((r) => r.total === minTot);
                if (snapEl) {
                    snapEl.innerHTML = `
                        <span class="mini-stat-pill">Top Annual Producer: <strong>${top.region} (${fmt2(top.total)})</strong></span>
                        <span class="mini-stat-pill">Lowest Annual Producer: <strong>${bot.region} (${fmt2(bot.total)})</strong></span>
                    `;
                }
                if (isMap) renderS2Map();
                return;
            }

            const rows = activeQ === 'ALL'
                ? data.table7
                : data.table7.filter((r) => r.quarter === activeQ);

            captionEl.textContent = isMap
                ? (activeQ === 'ALL'
                    ? 'Quarterly Regional Rice Production Philippine Maps, 2005–2024 — Q1 to Q4'
                    : `Quarterly Regional Rice Production Philippine Map, 2005–2024 — ${activeQ} (16 Regions)`)
                : (activeQ === 'ALL'
                    ? 'Quarterly Regional Rice Production Descriptive Statistics, 2005–2024 — All Q1–Q4 (64 Rows)'
                    : `Quarterly Regional Rice Production Descriptive Statistics, 2005–2024 — ${activeQ} (16 Regions)`);

            thead.innerHTML = `
                <tr>
                    <th>Quarter</th>
                    <th>Region</th>
                    <th class="num">N</th>
                    <th class="num">Mean</th>
                    <th class="num">Median</th>
                    <th class="num">SD</th>
                    <th class="num">CV (%)</th>
                    <th class="num">Minimum</th>
                    <th class="num">Maximum</th>
                </tr>
            `;

            const maxMean = Math.max(...rows.map((r) => r.mean));
            const minMean = Math.min(...rows.map((r) => r.mean));
            const maxCv = Math.max(...rows.map((r) => r.cv));

            tbody.innerHTML = rows.map((r) => {
                const meanCls = r.mean === maxMean ? 'cell-peak' : (r.mean === minMean ? 'cell-low' : '');
                const cvCls = r.cv === maxCv ? 'cell-low' : '';
                return `
                    <tr class="${r.mean === maxMean ? 'is-peak-row' : ''}">
                        <td>${r.quarter}</td>
                        <td class="cell-region">${r.region}</td>
                        <td class="num">${r.n}</td>
                        <td class="num ${meanCls}">${fmt2(r.mean)}</td>
                        <td class="num">${fmt2(r.median)}</td>
                        <td class="num">${fmt2(r.sd)}</td>
                        <td class="num ${cvCls}">${fmt3(r.cv)}</td>
                        <td class="num">${fmt2(r.min)}</td>
                        <td class="num">${fmt2(r.max)}</td>
                    </tr>
                `;
            }).join('');

            const hi = rows.find((r) => r.mean === maxMean);
            const lo = rows.find((r) => r.mean === minMean);
            const hiCv = rows.find((r) => r.cv === maxCv);
            if (snapEl) {
                snapEl.innerHTML = `
                    <span class="mini-stat-pill">Highest Mean: <strong>${hi.region} (${fmt2(hi.mean)})</strong></span>
                    <span class="mini-stat-pill">Lowest Mean: <strong>${lo.region} (${fmt2(lo.mean)})</strong></span>
                    <span class="mini-stat-pill">Highest CV: <strong>${hiCv.region} (${fmt3(hiCv.cv)}%)</strong></span>
                `;
            }
            if (isMap) renderS2Map();
        }

        viewButtons.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeS2View = btn.dataset.s2View;
                render();
            });
        });

        qButtons.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeQ = btn.dataset.s2Quarter;
                render();
            });
        });

        render();
    }

    // Initialize SOP 2 Table 8 (Quarterly Regional Rice Production Ranking)
    function initSop2Table8() {
        const rowsAll = window.SOP2_DATA?.table8;
        const tbody = document.getElementById('sop2Table8Body');
        const captionEl = document.getElementById('sop2Table8Caption');
        const snapEl = document.getElementById('sop2Table8Snapshot');
        const qButtons = Array.from(document.querySelectorAll('[data-t8-quarter]'));
        if (!rowsAll || !tbody) return;

        const fmt2 = (n) => Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const fmt3 = (n) => Number(n).toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 });

        let activeQ = 'Q1';

        function render() {
            qButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.t8Quarter === activeQ));

            const rows = activeQ === 'ALL'
                ? rowsAll
                : rowsAll.filter((r) => r.quarter === activeQ);

            captionEl.textContent = activeQ === 'ALL'
                ? 'Quarterly Regional Rice Production Ranking, 2005–2024 — All Q1–Q4 (64 Rows)'
                : `Quarterly Regional Rice Production Ranking, 2005–2024 — ${activeQ} (Ranks 1–16)`;

            tbody.innerHTML = rows.map((r) => {
                const rankCls = r.rank <= 3 ? 'cell-peak' : (r.rank === 16 ? 'cell-low' : '');
                return `
                    <tr class="${r.rank === 1 ? 'is-peak-row' : ''}">
                        <td>${r.quarter}</td>
                        <td class="num ${rankCls}">${r.rank}</td>
                        <td class="cell-region">${r.region}</td>
                        <td class="num">${r.n}</td>
                        <td class="num ${rankCls}">${fmt2(r.mean)}</td>
                        <td class="num">${fmt2(r.median)}</td>
                        <td class="num">${fmt3(r.sd)}</td>
                    </tr>
                `;
            }).join('');

            if (snapEl && activeQ !== 'ALL') {
                const top1 = rows[0];
                const top2 = rows[1];
                const top3 = rows[2];
                snapEl.innerHTML = `
                    <span class="mini-stat-pill">#1: <strong>${top1.region}</strong></span>
                    <span class="mini-stat-pill">#2: <strong>${top2.region}</strong></span>
                    <span class="mini-stat-pill">#3: <strong>${top3.region}</strong></span>
                `;
            } else if (snapEl) {
                snapEl.innerHTML = `
                    <span class="mini-stat-pill">Q1/Q2/Q4 #1: <strong>Region III</strong></span>
                    <span class="mini-stat-pill">Q3 #1: <strong>Region VI</strong></span>
                `;
            }
        }

        qButtons.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeQ = btn.dataset.t8Quarter;
                render();
            });
        });

        render();
    }

    // Initialize SOP 2 Table 9 (Quarterly Regional Rice Production Variability Ranking)
    function initSop2Table9() {
        const rowsAll = window.SOP2_DATA?.table9;
        const tbody = document.getElementById('sop2Table9Body');
        const captionEl = document.getElementById('sop2Table9Caption');
        const snapEl = document.getElementById('sop2Table9Snapshot');
        const qButtons = Array.from(document.querySelectorAll('[data-t9-quarter]'));
        if (!rowsAll || !tbody) return;

        const fmt2 = (n) => Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const fmt3 = (n) => Number(n).toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 });

        let activeQ = 'Q1';

        function render() {
            qButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.t9Quarter === activeQ));

            const rows = activeQ === 'ALL'
                ? rowsAll
                : rowsAll.filter((r) => r.quarter === activeQ);

            captionEl.textContent = activeQ === 'ALL'
                ? 'Quarterly Regional Rice Production Variability Ranking, 2005–2024 — All Q1–Q4 (64 Rows)'
                : `Quarterly Regional Rice Production Variability Ranking, 2005–2024 — ${activeQ} (Ranks 1–16)`;

            tbody.innerHTML = rows.map((r) => {
                const rankCls = r.rank <= 3 ? 'cell-low' : (r.rank >= 14 ? 'cell-peak' : '');
                return `
                    <tr class="${r.rank === 1 ? 'is-peak-row' : ''}">
                        <td>${r.quarter}</td>
                        <td class="num ${rankCls}">${r.rank}</td>
                        <td class="cell-region">${r.region}</td>
                        <td class="num">${r.n}</td>
                        <td class="num">${fmt2(r.mean)}</td>
                        <td class="num">${fmt3(r.sd)}</td>
                        <td class="num ${rankCls}">${fmt3(r.cv)}</td>
                    </tr>
                `;
            }).join('');

            if (snapEl && activeQ !== 'ALL') {
                const mostVar = rows[0];
                const mostStable = rows[rows.length - 1];
                snapEl.innerHTML = `
                    <span class="mini-stat-pill">Most Variable (#1): <strong>${mostVar.region} (${fmt3(mostVar.cv)}%)</strong></span>
                    <span class="mini-stat-pill">Most Stable (#16): <strong>${mostStable.region} (${fmt3(mostStable.cv)}%)</strong></span>
                `;
            } else if (snapEl) {
                snapEl.innerHTML = `
                    <span class="mini-stat-pill">Peak CV Overall: <strong>Region XIII Q1 (41.318%)</strong></span>
                    <span class="mini-stat-pill">Lowest CV Overall: <strong>Region XII Q3 (7.706%)</strong></span>
                `;
            }
        }

        qButtons.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeQ = btn.dataset.t9Quarter;
                render();
            });
        });

        render();
    }

    // Initialize SOP 2 Table 10 (Regional Rice Production Contribution by Quarter)
    function initSop2Table10() {
        const data = window.SOP2_DATA;
        const rowsAll = data?.table10;
        const thead = document.getElementById('sop2Table10Head');
        const tbody = document.getElementById('sop2Table10Body');
        const captionEl = document.getElementById('sop2Table10Caption');
        const snapEl = document.getElementById('sop2Table10Snapshot');
        const qButtons = Array.from(document.querySelectorAll('[data-t10-quarter]'));
        if (!rowsAll || !thead || !tbody) return;

        const fmt3 = (n) => Number(n).toFixed(3);
        let activeQ = 'Q1';

        function render() {
            qButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.t10Quarter === activeQ));

            if (activeQ === 'SUMMARY') {
                captionEl.textContent = 'Regional Mean Contribution (%) Across Quarters, 2005–2024 (16 Regions)';
                thead.innerHTML = `
                    <tr>
                        <th>Region</th>
                        <th class="num">Q1 Share (%)</th>
                        <th class="num">Q2 Share (%)</th>
                        <th class="num">Q3 Share (%)</th>
                        <th class="num">Q4 Share (%)</th>
                        <th class="num">4-Quarter Avg (%)</th>
                    </tr>
                `;

                const summaryRows = data.regionOrder.map((reg) => {
                    const shares = ['Q1', 'Q2', 'Q3', 'Q4'].map((q) => {
                        const found = rowsAll.find((r) => r.region === reg && r.quarter === q);
                        return found ? found.mean : 0;
                    });
                    const avg = shares.reduce((s, v) => s + v, 0) / 4;
                    return { region: reg, shares, avg };
                });

                const maxAvg = Math.max(...summaryRows.map((r) => r.avg));
                const minAvg = Math.min(...summaryRows.map((r) => r.avg));

                tbody.innerHTML = summaryRows.map((r) => {
                    const cls = r.avg === maxAvg ? 'cell-peak' : (r.avg === minAvg ? 'cell-low' : '');
                    return `
                        <tr class="${r.avg === maxAvg ? 'is-peak-row' : ''}">
                            <td class="cell-region">${r.region}</td>
                            ${r.shares.map((m) => `<td class="num">${fmt3(m)}%</td>`).join('')}
                            <td class="num ${cls}">${fmt3(r.avg)}%</td>
                        </tr>
                    `;
                }).join('');

                const hi = summaryRows.find((r) => r.avg === maxAvg);
                const lo = summaryRows.find((r) => r.avg === minAvg);
                if (snapEl) {
                    snapEl.innerHTML = `
                        <span class="mini-stat-pill">Top Avg Share: <strong>${hi.region} (${fmt3(hi.avg)}%)</strong></span>
                        <span class="mini-stat-pill">Lowest Avg Share: <strong>${lo.region} (${fmt3(lo.avg)}%)</strong></span>
                    `;
                }
                return;
            }

            const rows = activeQ === 'ALL'
                ? rowsAll
                : rowsAll.filter((r) => r.quarter === activeQ);

            captionEl.textContent = activeQ === 'ALL'
                ? 'Summary of Regional Rice Production Contribution by Quarter, 2005–2024 — All Q1–Q4 (64 Rows)'
                : `Summary of Regional Rice Production Contribution by Quarter, 2005–2024 — ${activeQ} (16 Regions)`;

            thead.innerHTML = `
                <tr>
                    <th>Quarter</th>
                    <th>Region</th>
                    <th class="num">N</th>
                    <th class="num">Mean Contribution (%)</th>
                    <th class="num">Median Contribution (%)</th>
                    <th class="num">SD (%)</th>
                    <th class="num">Minimum (%)</th>
                    <th class="num">Maximum (%)</th>
                </tr>
            `;

            const maxMean = Math.max(...rows.map((r) => r.mean));
            const minMean = Math.min(...rows.map((r) => r.mean));

            tbody.innerHTML = rows.map((r) => {
                const cls = r.mean === maxMean ? 'cell-peak' : (r.mean === minMean ? 'cell-low' : '');
                return `
                    <tr class="${r.mean === maxMean ? 'is-peak-row' : ''}">
                        <td>${r.quarter}</td>
                        <td class="cell-region">${r.region}</td>
                        <td class="num">${r.n}</td>
                        <td class="num ${cls}">${fmt3(r.mean)}</td>
                        <td class="num">${fmt3(r.median)}</td>
                        <td class="num">${fmt3(r.sd)}</td>
                        <td class="num">${fmt3(r.min)}</td>
                        <td class="num">${fmt3(r.max)}</td>
                    </tr>
                `;
            }).join('');

            const hi = rows.find((r) => r.mean === maxMean);
            const lo = rows.find((r) => r.mean === minMean);
            if (snapEl) {
                snapEl.innerHTML = `
                    <span class="mini-stat-pill">Top Share: <strong>${hi.region} (${fmt3(hi.mean)}%)</strong></span>
                    <span class="mini-stat-pill">Lowest Share: <strong>${lo.region} (${fmt3(lo.mean)}%)</strong></span>
                `;
            }
        }

        qButtons.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeQ = btn.dataset.t10Quarter;
                render();
            });
        });

        render();
    }

    // Initialize SOP 2 Table 11 (Quarterly Production Summary Across the 16 Regions)
    function initSop2Table11() {
        const rows = window.SOP2_DATA?.table11;
        const tbody = document.querySelector('#sop2Table11 tbody');
        if (!rows || !tbody) return;

        const fmt1 = (n) => Number(n).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
        const maxMean = Math.max(...rows.map((r) => r.mean));
        const minMean = Math.min(...rows.map((r) => r.mean));

        tbody.innerHTML = rows.map((r) => {
            const meanCls = r.mean === maxMean ? 'cell-peak' : (r.mean === minMean ? 'cell-low' : '');
            return `
                <tr class="${r.mean === maxMean ? 'is-peak-row' : ''}">
                    <td class="cell-region">${r.quarter}</td>
                    <td class="num ${meanCls}">${fmt1(r.mean)}</td>
                    <td class="num">${fmt1(r.median)}</td>
                    <td class="num">${fmt1(r.min)}</td>
                    <td class="num">${fmt1(r.max)}</td>
                </tr>
            `;
        }).join('');
    }

    // Initialize SOP 3 Quarterly Descriptive Statistics (unnumbered table)
    function initSop3QuarterlyStats() {
        const rowsAll = window.SOP3_DATA?.quarterlyDescriptiveStats;
        const tbody = document.getElementById('sop3QStatsBody');
        const filterBtns = Array.from(document.querySelectorAll('[data-s3-var]'));
        if (!rowsAll || !tbody) return;

        let activeFilter = 'all';

        function render() {
            filterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s3Var === activeFilter));
            const rows = activeFilter === 'all' ? rowsAll : rowsAll.filter((r) => r.key === activeFilter);
            tbody.innerHTML = rows.map((r) => `
                <tr>
                    <td class="cell-region">${r.variable}</td>
                    <td>${r.quarter}</td>
                    <td class="num">${r.n}</td>
                    <td class="num">${r.min}</td>
                    <td class="num">${r.q1}</td>
                    <td class="num">${r.median}</td>
                    <td class="num cell-peak">${r.mean}</td>
                    <td class="num">${r.q3}</td>
                    <td class="num">${r.max}</td>
                    <td class="num">${r.sd}</td>
                </tr>
            `).join('');
        }

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeFilter = btn.dataset.s3Var;
                render();
            });
        });

        render();
    }

    // Initialize SOP 3 Table 12: Consolidated Seasonal Trend Summary
    function initSop3Table12() {
        const rows = window.SOP3_DATA?.table12ConsolidatedTrends;
        const tbody = document.getElementById('sop3Table12Body');
        if (!rows || !tbody) return;

        tbody.innerHTML = rows.map((r) => `
            <tr>
                <td class="cell-region">${r.variable}</td>
                <td class="num">${r.total}</td>
                <td class="num">${r.increasing}</td>
                <td class="num">${r.decreasing}</td>
                <td class="num">${r.rawSig}</td>
                <td class="num cell-peak">${r.bhSig}</td>
                <td class="num">${r.nonSigBh}</td>
                <td class="num">${r.minSlope}</td>
                <td class="num">${r.maxSlope}</td>
                <td class="num cell-peak">${r.medianSlope}</td>
            </tr>
        `).join('');
    }

    const PH_TO_SOP3 = {
        BARMM: 'BARMM',
        CAR: 'CAR',
        CALABARZON: 'REGION IV-A',
        MIMAROPA: 'REGION IV-B',
        'Region I': 'REGION I',
        'Region II': 'REGION II',
        'Region III': 'REGION III',
        'Region V': 'REGION V',
        'Region VI': 'REGION VI',
        'Region VII': 'REGION VII',
        'Region VIII': 'REGION VIII',
        'Region IX': 'REGION IX',
        'Region X': 'REGION X',
        'Region XI': 'REGION XI',
        'Region XII': 'REGION XII',
        'Region XIII': 'REGION XIII'
    };
    const SOP3_VAR_META = {
        tmax: { label: 'TMAX', shortUnit: '°C/yr', unit: 'degrees C' },
        tmin: { label: 'TMIN', shortUnit: '°C/yr', unit: 'degrees C' },
        rainfall: { label: 'Rainfall', shortUnit: 'mm/yr', unit: 'mm' },
        rice: { label: 'Rice Production', shortUnit: 'MT/yr', unit: 'metric tons' }
    };

    function fmtSop3SlopeBadge(varKey, senSlope, isSigBh, isSingleRegion) {
        const num = parseFloat(senSlope);
        const sigStar = isSigBh ? '*' : '';
        if (!Number.isFinite(num)) return `${senSlope}${sigStar}`;
        const sign = num > 0 ? '+' : '';
        if (isSingleRegion) {
            return `${sign}${senSlope}${sigStar}`;
        }
        if (varKey === 'rice') {
            if (Math.abs(num) >= 1000) return `${sign}${(num / 1000).toFixed(1)}k${sigStar}`;
            return `${sign}${Math.round(num)}${sigStar}`;
        }
        if (varKey === 'rainfall') {
            return `${sign}${num.toFixed(1)}${sigStar}`;
        }
        return `${sign}${num.toFixed(3)}${sigStar}`;
    }

    // Initialize SOP 3 Seasonal Mann-Kendall & Sen's Slope Results (unnumbered table + Visual Map)
    function initSop3SmkResults() {
        const rowsAll = window.SOP3_DATA?.seasonalMannKendallResults;
        const card = document.getElementById('sop3-smk');
        const tbody = document.getElementById('sop3SmkBody');
        const countEl = document.getElementById('sop3SmkCount');
        const tableWrap = card?.querySelector('[data-role="s3-smk-table-wrap"]');
        const mapStage = card?.querySelector('[data-role="s3-smk-map-stage"]');
        const captionEl = card?.querySelector('[data-role="s3-smk-caption"]');
        const viewBtns = Array.from(document.querySelectorAll('[data-s3-smk-view]'));
        const filterBtns = Array.from(document.querySelectorAll('[data-s3-smk]'));
        if (!rowsAll || !tbody) return;

        if (countEl) countEl.textContent = String(rowsAll.length);
        const VAR_ORDER = ['rainfall', 'rice', 'tmax', 'tmin'];
        const rowIndex = new Map();
        rowsAll.forEach((r) => {
            rowIndex.set(`${r.key}|${r.region}`, r);
        });

        let activeView = 'table';
        let activeFilter = 'all';
        let selectedGeoRegion = 'ALL';

        function buildS3SmkPanelSvg(varKey, compact) {
            const geo = window.PH_REGION_MAP;
            const meta = SOP3_VAR_META[varKey];
            if (!geo || !meta) return '';

            const isSingleRegion = selectedGeoRegion !== 'ALL' && Boolean(geo.regions[selectedGeoRegion]);
            const entries = isSingleRegion
                ? [[selectedGeoRegion, geo.regions[selectedGeoRegion]]]
                : Object.entries(geo.regions);
            const vb = isSingleRegion
                ? getPathBBox(geo.regions[selectedGeoRegion].d)
                : { x: 0, y: 0, w: geo.width, h: geo.height };
            const scale = Math.max(vb.w / geo.width, vb.h / geo.height);

            const paths = entries.map(([geoName, g]) => {
                const sopName = PH_TO_SOP3[geoName] || geoName;
                const rec = rowIndex.get(`${varKey}|${sopName}`);
                if (!rec) return '';
                const fill = isSingleRegion ? '#25507d' : '#1b3a5c';
                const stroke = isSingleRegion ? '#ffffff' : '#8ec5fc';
                const sw = (isSingleRegion ? 1.8 : 0.9) * scale;
                return `
                    <path class="s3-smk-map-region s4m-region" data-geo="${geoName}" data-sop="${sopName}" data-var="${varKey}"
                        d="${g.d}" fill="${fill}" fill-opacity="0.92" stroke="${stroke}" stroke-width="${sw.toFixed(3)}"
                        stroke-linejoin="round" style="cursor:pointer;"/>
                `;
            }).join('');

            const labels = entries.map(([geoName, g]) => {
                const sopName = PH_TO_SOP3[geoName] || geoName;
                const rec = rowIndex.get(`${varKey}|${sopName}`);
                if (!rec) return '';
                const shortName = isSingleRegion ? sopName : (PH_SHORT_REG[geoName] || geoName);
                const valLabel = fmtSop3SlopeBadge(varKey, rec.senSlope, rec.sigBh === 'TRUE', isSingleRegion);
                const fsName = (isSingleRegion ? (compact ? 13.5 : 15.5) : (compact ? 9.5 : 10.6)) * scale;
                const fsVal = (isSingleRegion ? (compact ? 12.5 : 14.5) : (compact ? 8.6 : 9.6)) * scale;
                const dy = (isSingleRegion ? 8.5 : 5.8) * scale;
                const lStroke = (isSingleRegion ? 3.8 : 3.0) * scale;
                return `
                    <text x="${g.cx}" y="${g.cy - dy}" text-anchor="middle" dominant-baseline="central" fill="#b8deff"
                        stroke="#061322" stroke-width="${lStroke.toFixed(2)}" paint-order="stroke" font-size="${fsName.toFixed(2)}" font-weight="700"
                        font-family="Inter,sans-serif" pointer-events="none">${shortName}</text>
                    <text x="${g.cx}" y="${g.cy + dy}" text-anchor="middle" dominant-baseline="central" fill="#ffffff"
                        stroke="#061322" stroke-width="${lStroke.toFixed(2)}" paint-order="stroke" font-size="${fsVal.toFixed(2)}" font-weight="700"
                        font-family="Inter,sans-serif" pointer-events="none">${valLabel}</text>
                `;
            }).join('');

            const areaTitle = isSingleRegion ? (PH_TO_SOP3[selectedGeoRegion] || selectedGeoRegion) : 'All 16 Regions';
            return `
                <div class="t2-map-panel-head">
                    <div>
                        <div class="t2-map-panel-title">${meta.label} (${meta.shortUnit})</div>
                        <div class="t2-map-panel-sub">${areaTitle} &bull; Seasonal Sen&rsquo;s slope (* BH = TRUE)</div>
                    </div>
                    ${isSingleRegion && !compact ? '<button type="button" class="t2-map-back-btn" data-role="s3-smk-all-btn">&larr; All 16 Regions</button>' : ''}
                </div>
                <div class="t2-map-svg-wrap">
                    <svg class="hm-svg" viewBox="${vb.x.toFixed(2)} ${vb.y.toFixed(2)} ${vb.w.toFixed(2)} ${vb.h.toFixed(2)}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Philippine Seasonal MK map for ${areaTitle} ${meta.label}">
                        ${paths}
                        ${labels}
                    </svg>
                </div>
            `;
        }

        function wireS3SmkMapEvents() {
            if (!mapStage) return;
            const backBtns = mapStage.querySelectorAll('[data-role="s3-smk-all-btn"]');
            backBtns.forEach((btn) => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    selectedGeoRegion = 'ALL';
                    hideSharedTooltip();
                    render();
                });
            });

            const regSelect = mapStage.querySelector('[data-role="s3-smk-region-select"]');
            if (regSelect) {
                ['pointerdown', 'mousedown', 'click'].forEach((evtName) => {
                    regSelect.addEventListener(evtName, (e) => e.stopPropagation());
                });
                regSelect.addEventListener('change', (e) => {
                    e.stopPropagation();
                    selectedGeoRegion = regSelect.value;
                    hideSharedTooltip();
                    render();
                });
            }

            const pickRows = mapStage.querySelectorAll('.s3-smk-pick-row');
            pickRows.forEach((row) => {
                row.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const gKey = row.dataset.geo;
                    if (gKey && window.PH_REGION_MAP?.regions[gKey]) {
                        selectedGeoRegion = gKey;
                        hideSharedTooltip();
                        render();
                    }
                });
            });

            const mapRegions = mapStage.querySelectorAll('.s3-smk-map-region');
            mapRegions.forEach((path) => {
                path.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const gKey = path.dataset.geo;
                    if (!gKey) return;
                    selectedGeoRegion = selectedGeoRegion === gKey ? 'ALL' : gKey;
                    hideSharedTooltip();
                    render();
                });
                path.addEventListener('mousemove', (e) => {
                    const gKey = path.dataset.geo;
                    const sName = path.dataset.sop || (PH_TO_SOP3[gKey] || gKey);
                    const vKey = path.dataset.var;
                    const r = rowIndex.get(`${vKey}|${sName}`);
                    if (!r) return;
                    const meta = SOP3_VAR_META[vKey];
                    const isSigBh = r.sigBh === 'TRUE';
                    const sigStyle = isSigBh ? 'color:#6ee7b7;font-weight:700;' : 'color:#cbd5e1;';
                    showSharedTooltip(e.clientX, e.clientY, `
                        <div class="tt-head">${r.region} &mdash; ${meta.label}</div>
                        <div class="tt-row"><span>Seasonal Sen&rsquo;s slope (${meta.unit}/yr):</span><strong>${r.senSlope}</strong></div>
                        <div class="tt-row"><span>S / varS:</span><strong>${r.s} / ${r.varS}</strong></div>
                        <div class="tt-row"><span>z-statistic:</span><strong>${r.z}</strong></div>
                        <div class="tt-row"><span>p-value / p (BH):</span><strong>${r.pValue} / ${r.pBh}</strong></div>
                        <div class="tt-row"><span>Trend direction:</span><strong>${r.direction}</strong></div>
                        <div class="tt-row"><span>Significant (Raw / BH):</span><strong style="${sigStyle}">${r.sigRaw} / ${r.sigBh}</strong></div>
                    `);
                });
                path.addEventListener('mouseleave', hideSharedTooltip);
            });
        }

        function renderS3SmkMap() {
            if (!mapStage) return;
            const geo = window.PH_REGION_MAP;
            if (!geo) {
                mapStage.innerHTML = '<p style="padding:12px;color:#cbd5e1;">Map geometry not loaded.</p>';
                return;
            }

            const orderedGeoKeys = Object.keys(geo.regions).sort((a, b) => {
                const sa = PH_TO_SOP3[a] || a;
                const sb = PH_TO_SOP3[b] || b;
                return sa.localeCompare(sb);
            });
            const isSingleRegion = selectedGeoRegion !== 'ALL' && Boolean(geo.regions[selectedGeoRegion]);
            const areaTitle = isSingleRegion ? (PH_TO_SOP3[selectedGeoRegion] || selectedGeoRegion) : 'All 16 Regions';
            const regionOptions = `
                <option value="ALL" ${selectedGeoRegion === 'ALL' ? 'selected' : ''}>All 16 Regions</option>
                ${orderedGeoKeys.map((gName) => `<option value="${gName}" ${gName === selectedGeoRegion ? 'selected' : ''}>${PH_TO_SOP3[gName] || gName}</option>`).join('')}
            `;

            if (activeFilter === 'all') {
                mapStage.innerHTML = `
                    <div class="t2-inspector-top" style="margin-bottom:6px;">
                        <span class="t2-inspector-sub">${areaTitle} &bull; All 4 Variables (Seasonal MK &amp; Sen&rsquo;s Slope)</span>
                        <div style="display:flex;align-items:center;gap:6px;">
                            ${isSingleRegion ? '<button type="button" class="t2-map-back-btn" data-role="s3-smk-all-btn">&larr; All 16 Regions</button>' : ''}
                            <select class="region-select" data-role="s3-smk-region-select" aria-label="Select Region on Seasonal MK Map">
                                ${regionOptions}
                            </select>
                        </div>
                    </div>
                    <div class="t2-map-4grid">
                        ${VAR_ORDER.map((vk) => `<div class="t2-map-panel">${buildS3SmkPanelSvg(vk, true)}</div>`).join('')}
                    </div>
                `;
            } else {
                const meta = SOP3_VAR_META[activeFilter];
                let inspectorBodyHtml = '';
                if (!isSingleRegion) {
                    const listRowsHtml = orderedGeoKeys.map((gKey) => {
                        const sName = PH_TO_SOP3[gKey] || gKey;
                        const r = rowIndex.get(`${activeFilter}|${sName}`);
                        if (!r) return '';
                        const isBh = r.sigBh === 'TRUE';
                        return `
                            <tr class="s3-smk-pick-row" data-geo="${gKey}" style="cursor:pointer;">
                                <td class="cell-region">${r.region}</td>
                                <td class="num cell-peak">${r.senSlope}</td>
                                <td class="num">${r.z}</td>
                                <td class="num">${r.pValue}</td>
                                <td class="num">${r.pBh}</td>
                                <td style="${isBh ? 'color:#6ee7b7;font-weight:700;' : ''}">${r.sigBh}</td>
                                <td>${r.direction}</td>
                            </tr>
                        `;
                    }).join('');
                    inspectorBodyHtml = `
                        <div class="t2-inspector-sub">All 16 Regions &mdash; ${meta.label} (${meta.unit})</div>
                        <div class="table-scroll" style="flex:1;min-height:0;">
                            <table class="data-table data-table--compact">
                                <thead>
                                    <tr>
                                        <th>Region</th>
                                        <th class="num">Seasonal Sen&rsquo;s Slope</th>
                                        <th class="num">z</th>
                                        <th class="num">p-value</th>
                                        <th class="num">p (BH)</th>
                                        <th>Sig (BH)</th>
                                        <th>Direction</th>
                                    </tr>
                                </thead>
                                <tbody>${listRowsHtml}</tbody>
                            </table>
                        </div>
                    `;
                } else {
                    const sopName = PH_TO_SOP3[selectedGeoRegion] || selectedGeoRegion;
                    const crossVarHtml = VAR_ORDER.map((vk) => {
                        const r = rowIndex.get(`${vk}|${sopName}`);
                        if (!r) return '';
                        const m = SOP3_VAR_META[vk];
                        const isCurVar = vk === activeFilter;
                        const isBh = r.sigBh === 'TRUE';
                        return `
                            <tr class="${isCurVar ? 'is-peak-row' : ''}">
                                <td class="cell-region">${m.label}</td>
                                <td class="num">${r.s}</td>
                                <td class="num">${r.z}</td>
                                <td class="num ${isCurVar ? 'cell-peak' : ''}">${r.senSlope}</td>
                                <td class="num">${r.pValue}</td>
                                <td class="num">${r.pBh}</td>
                                <td style="${isBh ? 'color:#6ee7b7;font-weight:700;' : ''}">${r.sigBh}</td>
                                <td>${r.direction}</td>
                            </tr>
                        `;
                    }).join('');

                    inspectorBodyHtml = `
                        <div class="t2-inspector-sub">${sopName} &mdash; All 4 Variables (Seasonal MK, 2005&ndash;2024)</div>
                        <div class="table-scroll" style="flex:1;min-height:0;">
                            <table class="data-table data-table--compact">
                                <thead>
                                    <tr>
                                        <th>Variable</th>
                                        <th class="num">S</th>
                                        <th class="num">z</th>
                                        <th class="num">Seasonal Sen&rsquo;s Slope</th>
                                        <th class="num">p-value</th>
                                        <th class="num">p (BH)</th>
                                        <th>Sig (BH)</th>
                                        <th>Direction</th>
                                    </tr>
                                </thead>
                                <tbody>${crossVarHtml}</tbody>
                            </table>
                        </div>
                    `;
                }

                mapStage.innerHTML = `
                    <div class="t2-map-split">
                        <div class="t2-map-panel">${buildS3SmkPanelSvg(activeFilter, false)}</div>
                        <div class="t2-map-inspector">
                            <div class="t2-inspector-top">
                                <span class="t2-inspector-sub">Click map region or choose:</span>
                                <select class="region-select" data-role="s3-smk-region-select" aria-label="Select Region on Seasonal MK Map">
                                    ${regionOptions}
                                </select>
                            </div>
                            ${inspectorBodyHtml}
                        </div>
                    </div>
                `;
            }

            wireS3SmkMapEvents();
        }

        function render() {
            viewBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s3SmkView === activeView));
            filterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s3Smk === activeFilter));
            const rows = activeFilter === 'all' ? rowsAll : rowsAll.filter((r) => r.key === activeFilter);

            if (tableWrap) tableWrap.hidden = activeView === 'map';
            if (mapStage) mapStage.hidden = activeView !== 'map';

            if (activeView === 'map') {
                const areaTxt = selectedGeoRegion === 'ALL' ? '16-Region Philippine Map' : `${PH_TO_SOP3[selectedGeoRegion] || selectedGeoRegion} Map`;
                const varTxt = activeFilter === 'all' ? 'All Variables' : SOP3_VAR_META[activeFilter].label;
                if (captionEl) captionEl.textContent = `${areaTxt} — Seasonal MK (${varTxt})`;
                renderS3SmkMap();
                return;
            }

            hideSharedTooltip();
            if (captionEl) captionEl.textContent = 'Seasonal Mann–Kendall and Sen\'s slope results';

            if (!rows.length) {
                tbody.innerHTML = '<tr><td colspan="15" style="text-align:center;opacity:0.78;">No rows loaded yet for this variable — upload the remaining table screenshots to populate.</td></tr>';
                return;
            }
            tbody.innerHTML = rows.map((r) => `
                <tr>
                    <td class="cell-region">${r.variable}</td>
                    <td class="cell-region">${r.region}</td>
                    <td class="num">${r.observations}</td>
                    <td class="num">${r.years}</td>
                    <td class="num">${r.yearMin}</td>
                    <td class="num">${r.yearMax}</td>
                    <td class="num">${r.s}</td>
                    <td class="num">${r.varS}</td>
                    <td class="num">${r.z}</td>
                    <td class="num">${r.pValue}</td>
                    <td class="num cell-peak">${r.senSlope}</td>
                    <td class="num">${r.pBh}</td>
                    <td>${r.sigRaw}</td>
                    <td>${r.sigBh}</td>
                    <td>${r.direction}</td>
                </tr>
            `).join('');
        }

        viewBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeView = btn.dataset.s3SmkView;
                render();
            });
        });

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeFilter = btn.dataset.s3Smk;
                render();
            });
        });

        render();
    }

    // Initialize SOP 3 Quarter-Specific Mann-Kendall & Sen's Slope Results (unnumbered table)
    function initSop3QmkResults() {
        const rowsAll = window.SOP3_DATA?.quarterSpecificMannKendallResults;
        const card = document.getElementById('sop3-qmk');
        const tbody = document.getElementById('sop3QmkBody');
        const tableWrap = card?.querySelector('[data-role="s3-qmk-table-wrap"]');
        const mapStage = card?.querySelector('[data-role="s3-qmk-map-stage"]');
        const captionEl = card?.querySelector('[data-role="s3-qmk-caption"]');
        const viewBtns = Array.from(document.querySelectorAll('[data-s3-qmk-view]'));
        const varBtns = Array.from(document.querySelectorAll('[data-s3-qmk-var]'));
        const qBtns = Array.from(document.querySelectorAll('[data-s3-qmk-q]'));
        if (!rowsAll || !tbody) return;

        const VAR_META = SOP3_VAR_META;
        const VAR_ORDER = ['tmax', 'tmin', 'rainfall', 'rice'];

        // Pre-index 256 rows by key|region|quarter for O(1) exact lookup
        const rowIndex = new Map();
        rowsAll.forEach((r) => {
            rowIndex.set(`${r.key}|${r.region}|${r.quarter}`, r);
        });

        let activeView = 'table';
        let activeVar = 'all';
        let activeQ = 'all';
        let selectedGeoRegion = 'ALL';

        function fmtBadgeSlope(r, isSingleRegion) {
            if (!r) return '';
            return fmtSop3SlopeBadge(r.key, r.senSlope, Boolean(r.sigBh && r.sigBh !== 'Not significant'), isSingleRegion);
        }

        function buildS3QmkPanelSvg(varKey, quarterKey, compact) {
            const geo = window.PH_REGION_MAP;
            const meta = VAR_META[varKey];
            if (!geo || !meta) return '';

            const isSingleRegion = selectedGeoRegion !== 'ALL' && Boolean(geo.regions[selectedGeoRegion]);
            const entries = isSingleRegion
                ? [[selectedGeoRegion, geo.regions[selectedGeoRegion]]]
                : Object.entries(geo.regions);
            const vb = isSingleRegion
                ? getPathBBox(geo.regions[selectedGeoRegion].d)
                : { x: 0, y: 0, w: geo.width, h: geo.height };
            const scale = Math.max(vb.w / geo.width, vb.h / geo.height);

            const paths = entries.map(([geoName, g]) => {
                const sopName = PH_TO_SOP3[geoName] || geoName;
                const rec = rowIndex.get(`${varKey}|${sopName}|${quarterKey}`);
                if (!rec) return '';
                const fill = isSingleRegion ? '#25507d' : '#1b3a5c';
                const stroke = isSingleRegion ? '#ffffff' : '#8ec5fc';
                const sw = (isSingleRegion ? 1.8 : 0.9) * scale;
                return `
                    <path class="s3-qmk-map-region s4m-region" data-geo="${geoName}" data-sop="${sopName}" data-var="${varKey}" data-q="${quarterKey}"
                        d="${g.d}" fill="${fill}" fill-opacity="0.92" stroke="${stroke}" stroke-width="${sw.toFixed(3)}"
                        stroke-linejoin="round" style="cursor:pointer;"/>
                `;
            }).join('');

            const labels = entries.map(([geoName, g]) => {
                const sopName = PH_TO_SOP3[geoName] || geoName;
                const rec = rowIndex.get(`${varKey}|${sopName}|${quarterKey}`);
                if (!rec) return '';
                const shortName = isSingleRegion ? sopName : (PH_SHORT_REG[geoName] || geoName);
                const valLabel = fmtBadgeSlope(rec, isSingleRegion);
                const fsName = (isSingleRegion ? (compact ? 13.5 : 15.5) : (compact ? 9.5 : 10.6)) * scale;
                const fsVal = (isSingleRegion ? (compact ? 12.5 : 14.5) : (compact ? 8.6 : 9.6)) * scale;
                const dy = (isSingleRegion ? 8.5 : 5.8) * scale;
                const lStroke = (isSingleRegion ? 3.8 : 3.0) * scale;
                return `
                    <text x="${g.cx}" y="${g.cy - dy}" text-anchor="middle" dominant-baseline="central" fill="#b8deff"
                        stroke="#061322" stroke-width="${lStroke.toFixed(2)}" paint-order="stroke" font-size="${fsName.toFixed(2)}" font-weight="700"
                        font-family="Inter,sans-serif" pointer-events="none">${shortName}</text>
                    <text x="${g.cx}" y="${g.cy + dy}" text-anchor="middle" dominant-baseline="central" fill="#ffffff"
                        stroke="#061322" stroke-width="${lStroke.toFixed(2)}" paint-order="stroke" font-size="${fsVal.toFixed(2)}" font-weight="700"
                        font-family="Inter,sans-serif" pointer-events="none">${valLabel}</text>
                `;
            }).join('');

            const areaTitle = isSingleRegion ? (PH_TO_SOP3[selectedGeoRegion] || selectedGeoRegion) : 'All 16 Regions';
            return `
                <div class="t2-map-panel-head">
                    <div>
                        <div class="t2-map-panel-title">${meta.label} (${meta.shortUnit}) &bull; ${quarterKey}</div>
                        <div class="t2-map-panel-sub">${areaTitle} &bull; Sen&rsquo;s slope (* BH p &lt; 0.05)</div>
                    </div>
                    ${isSingleRegion && !compact ? '<button type="button" class="t2-map-back-btn" data-role="s3-qmk-all-btn">&larr; All 16 Regions</button>' : ''}
                </div>
                <div class="t2-map-svg-wrap">
                    <svg class="hm-svg" viewBox="${vb.x.toFixed(2)} ${vb.y.toFixed(2)} ${vb.w.toFixed(2)} ${vb.h.toFixed(2)}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Philippine Quarter-Specific MK map for ${areaTitle} ${meta.label} ${quarterKey}">
                        ${paths}
                        ${labels}
                    </svg>
                </div>
            `;
        }

        function wireS3QmkMapEvents() {
            if (!mapStage) return;
            const backBtns = mapStage.querySelectorAll('[data-role="s3-qmk-all-btn"]');
            backBtns.forEach((btn) => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    selectedGeoRegion = 'ALL';
                    hideSharedTooltip();
                    render();
                });
            });

            const regSelect = mapStage.querySelector('[data-role="s3-qmk-region-select"]');
            if (regSelect) {
                ['pointerdown', 'mousedown', 'click'].forEach((evtName) => {
                    regSelect.addEventListener(evtName, (e) => e.stopPropagation());
                });
                regSelect.addEventListener('change', (e) => {
                    e.stopPropagation();
                    selectedGeoRegion = regSelect.value;
                    hideSharedTooltip();
                    render();
                });
            }

            const pickRows = mapStage.querySelectorAll('.s3-qmk-pick-row');
            pickRows.forEach((row) => {
                row.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const gKey = row.dataset.geo;
                    if (gKey && window.PH_REGION_MAP?.regions[gKey]) {
                        selectedGeoRegion = gKey;
                        hideSharedTooltip();
                        render();
                    }
                });
            });

            const mapRegions = mapStage.querySelectorAll('.s3-qmk-map-region');
            mapRegions.forEach((path) => {
                path.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const gKey = path.dataset.geo;
                    if (!gKey) return;
                    selectedGeoRegion = selectedGeoRegion === gKey ? 'ALL' : gKey;
                    hideSharedTooltip();
                    render();
                });
                path.addEventListener('mousemove', (e) => {
                    const gKey = path.dataset.geo;
                    const sName = path.dataset.sop || (PH_TO_SOP3[gKey] || gKey);
                    const vKey = path.dataset.var;
                    const qKey = path.dataset.q;
                    const r = rowIndex.get(`${vKey}|${sName}|${qKey}`);
                    if (!r) return;
                    const meta = VAR_META[vKey];
                    const isSigBh = r.sigBh !== 'Not significant';
                    const sigStyle = isSigBh ? 'color:#6ee7b7;font-weight:700;' : 'color:#cbd5e1;';
                    showSharedTooltip(e.clientX, e.clientY, `
                        <div class="tt-head">${r.region} &mdash; ${meta.label} (${r.quarter})</div>
                        <div class="tt-row"><span>Sen&rsquo;s slope (${r.unit}/yr):</span><strong>${r.senSlope}</strong></div>
                        <div class="tt-row"><span>95% Slope CI:</span><strong>[${r.ciLower}, ${r.ciUpper}]</strong></div>
                        <div class="tt-row"><span>Kendall &tau; / S:</span><strong>${r.tau} (S = ${r.s})</strong></div>
                        <div class="tt-row"><span>p-value / p (BH):</span><strong>${r.pValue} / ${r.pBh}</strong></div>
                        <div class="tt-row"><span>Direction:</span><strong>${r.direction}</strong></div>
                        <div class="tt-row"><span>Significance (BH):</span><strong style="${sigStyle}">${r.sigBh}</strong></div>
                    `);
                });
                path.addEventListener('mouseleave', hideSharedTooltip);
            });
        }

        function renderS3QmkMap() {
            if (!mapStage) return;
            const geo = window.PH_REGION_MAP;
            if (!geo) {
                mapStage.innerHTML = '<p style="padding:12px;color:#cbd5e1;">Map geometry not loaded.</p>';
                return;
            }

            const orderedGeoKeys = Object.keys(geo.regions).sort((a, b) => {
                const sa = PH_TO_SOP3[a] || a;
                const sb = PH_TO_SOP3[b] || b;
                return sa.localeCompare(sb);
            });
            const isSingleRegion = selectedGeoRegion !== 'ALL' && Boolean(geo.regions[selectedGeoRegion]);
            const areaTitle = isSingleRegion ? (PH_TO_SOP3[selectedGeoRegion] || selectedGeoRegion) : 'All 16 Regions';
            const regionOptions = `
                <option value="ALL" ${selectedGeoRegion === 'ALL' ? 'selected' : ''}>All 16 Regions</option>
                ${orderedGeoKeys.map((gName) => `<option value="${gName}" ${gName === selectedGeoRegion ? 'selected' : ''}>${PH_TO_SOP3[gName] || gName}</option>`).join('')}
            `;

            if (activeVar !== 'all' && activeQ !== 'all') {
                const meta = VAR_META[activeVar];
                let inspectorBodyHtml = '';
                if (!isSingleRegion) {
                    const listRowsHtml = orderedGeoKeys.map((gKey) => {
                        const sName = PH_TO_SOP3[gKey] || gKey;
                        const r = rowIndex.get(`${activeVar}|${sName}|${activeQ}`);
                        if (!r) return '';
                        const isBh = r.sigBh !== 'Not significant';
                        return `
                            <tr class="s3-qmk-pick-row" data-geo="${gKey}" style="cursor:pointer;">
                                <td class="cell-region">${r.region}</td>
                                <td class="num cell-peak">${r.senSlope}</td>
                                <td class="num">${r.tau}</td>
                                <td class="num">${r.pValue}</td>
                                <td class="num">${r.pBh}</td>
                                <td>${r.direction}</td>
                                <td style="${isBh ? 'color:#6ee7b7;font-weight:700;' : ''}">${r.sigBh}</td>
                            </tr>
                        `;
                    }).join('');
                    inspectorBodyHtml = `
                        <div class="t2-inspector-sub">All 16 Regions &mdash; ${meta.label} (${activeQ}, ${meta.unit})</div>
                        <div class="table-scroll" style="flex:1;min-height:0;">
                            <table class="data-table data-table--compact">
                                <thead>
                                    <tr>
                                        <th>Region</th>
                                        <th class="num">Sen&rsquo;s Slope</th>
                                        <th class="num">&tau;</th>
                                        <th class="num">p-value</th>
                                        <th class="num">p (BH)</th>
                                        <th>Direction</th>
                                        <th>BH Sig</th>
                                    </tr>
                                </thead>
                                <tbody>${listRowsHtml}</tbody>
                            </table>
                        </div>
                    `;
                } else {
                    const sopName = PH_TO_SOP3[selectedGeoRegion] || selectedGeoRegion;
                    const qRowsHtml = ['Q1', 'Q2', 'Q3', 'Q4'].map((q) => {
                        const r = rowIndex.get(`${activeVar}|${sopName}|${q}`);
                        if (!r) return '';
                        const isActiveQ = q === activeQ;
                        const isBh = r.sigBh !== 'Not significant';
                        return `
                            <tr class="${isActiveQ ? 'is-peak-row' : ''}">
                                <td class="cell-region">${q}</td>
                                <td class="num ${isActiveQ ? 'cell-peak' : ''}">${r.senSlope}</td>
                                <td class="num">[${r.ciLower}, ${r.ciUpper}]</td>
                                <td class="num">${r.tau}</td>
                                <td class="num">${r.pValue}</td>
                                <td class="num">${r.pBh}</td>
                                <td style="${isBh ? 'color:#6ee7b7;font-weight:700;' : ''}">${r.sigBh}</td>
                            </tr>
                        `;
                    }).join('');

                    const crossVarHtml = VAR_ORDER.map((vk) => {
                        const r = rowIndex.get(`${vk}|${sopName}|${activeQ}`);
                        if (!r) return '';
                        const m = VAR_META[vk];
                        const isCurVar = vk === activeVar;
                        const isBh = r.sigBh !== 'Not significant';
                        return `
                            <tr class="${isCurVar ? 'is-peak-row' : ''}">
                                <td class="cell-region">${m.label}</td>
                                <td>${r.unit}</td>
                                <td class="num ${isCurVar ? 'cell-peak' : ''}">${r.senSlope}</td>
                                <td class="num">${r.tau}</td>
                                <td class="num">${r.pBh}</td>
                                <td style="${isBh ? 'color:#6ee7b7;font-weight:700;' : ''}">${r.sigBh}</td>
                            </tr>
                        `;
                    }).join('');

                    inspectorBodyHtml = `
                        <div class="t2-inspector-sub">${sopName} &mdash; ${meta.label} (Q1&ndash;Q4, ${meta.unit})</div>
                        <div class="table-scroll" style="flex:1;min-height:0;">
                            <table class="data-table data-table--compact">
                                <thead>
                                    <tr>
                                        <th>Q</th>
                                        <th class="num">Sen&rsquo;s Slope</th>
                                        <th class="num">95% CI</th>
                                        <th class="num">&tau;</th>
                                        <th class="num">p-value</th>
                                        <th class="num">p (BH)</th>
                                        <th>BH Sig</th>
                                    </tr>
                                </thead>
                                <tbody>${qRowsHtml}</tbody>
                            </table>
                        </div>
                        <div class="t2-inspector-sub" style="margin-top:4px;">${sopName} &mdash; ALL VARIABLES (${activeQ})</div>
                        <div class="table-scroll" style="flex:1;min-height:0;">
                            <table class="data-table data-table--compact">
                                <thead>
                                    <tr>
                                        <th>Variable</th>
                                        <th>Unit</th>
                                        <th class="num">Sen&rsquo;s Slope</th>
                                        <th class="num">&tau;</th>
                                        <th class="num">p (BH)</th>
                                        <th>BH Sig</th>
                                    </tr>
                                </thead>
                                <tbody>${crossVarHtml}</tbody>
                            </table>
                        </div>
                    `;
                }

                mapStage.innerHTML = `
                    <div class="t2-map-split">
                        <div class="t2-map-panel">${buildS3QmkPanelSvg(activeVar, activeQ, false)}</div>
                        <div class="t2-map-inspector">
                            <div class="t2-inspector-top">
                                <span class="t2-inspector-sub">Click map region or choose:</span>
                                <select class="region-select" data-role="s3-qmk-region-select" aria-label="Select Region on Quarter-Specific MK Map">
                                    ${regionOptions}
                                </select>
                            </div>
                            ${inspectorBodyHtml}
                        </div>
                    </div>
                `;
            } else {
                const panels = activeVar !== 'all'
                    ? ['Q1', 'Q2', 'Q3', 'Q4'].map((q) => ({ v: activeVar, q }))
                    : VAR_ORDER.map((v) => ({ v, q: activeQ }));
                const gridSub = activeVar !== 'all'
                    ? `${areaTitle} &bull; ${VAR_META[activeVar].label} (Q1&ndash;Q4, ${VAR_META[activeVar].unit})`
                    : `${areaTitle} &bull; All 4 Variables (${activeQ})`;

                mapStage.innerHTML = `
                    <div class="t2-inspector-top" style="margin-bottom:6px;">
                        <span class="t2-inspector-sub">${gridSub}</span>
                        <div style="display:flex;align-items:center;gap:6px;">
                            ${isSingleRegion ? '<button type="button" class="t2-map-back-btn" data-role="s3-qmk-all-btn">&larr; All 16 Regions</button>' : ''}
                            <select class="region-select" data-role="s3-qmk-region-select" aria-label="Select Region on Quarter-Specific MK Map">
                                ${regionOptions}
                            </select>
                        </div>
                    </div>
                    <div class="t2-map-4grid">
                        ${panels.map((p) => `<div class="t2-map-panel">${buildS3QmkPanelSvg(p.v, p.q, true)}</div>`).join('')}
                    </div>
                `;
            }

            wireS3QmkMapEvents();
        }

        function render() {
            viewBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s3QmkView === activeView));
            varBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s3QmkVar === activeVar));
            qBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s3QmkQ === activeQ));

            const rows = rowsAll.filter((r) => (activeVar === 'all' || r.key === activeVar) && (activeQ === 'all' || r.quarter === activeQ));
            const curShowingEl = document.getElementById('sop3QmkShowing');
            if (curShowingEl) curShowingEl.textContent = String(rows.length);

            if (tableWrap) tableWrap.hidden = activeView === 'map';
            if (mapStage) mapStage.hidden = activeView !== 'map';

            if (activeView === 'map') {
                const areaTxt = selectedGeoRegion === 'ALL' ? '16-Region Philippine Map' : `${PH_TO_SOP3[selectedGeoRegion] || selectedGeoRegion} Map`;
                const varTxt = activeVar === 'all' ? 'All Variables' : VAR_META[activeVar].label;
                const qTxt = activeQ === 'all' ? 'Q1–Q4' : activeQ;
                if (captionEl) captionEl.textContent = `${areaTxt} — ${varTxt} (${qTxt}) Sen's Slope`;
                renderS3QmkMap();
                return;
            }

            hideSharedTooltip();
            if (captionEl) {
                captionEl.innerHTML = `Quarter-specific Mann&ndash;Kendall and Sen's slope results (<span id="sop3QmkShowing">${rows.length}</span> rows)`;
            }

            tbody.innerHTML = rows.map((r) => `
                <tr>
                    <td class="cell-region">${r.variable}</td>
                    <td class="cell-region">${r.region}</td>
                    <td>${r.quarter}</td>
                    <td>${r.unit}</td>
                    <td class="num">${r.n}</td>
                    <td class="num">${r.firstYear}</td>
                    <td class="num">${r.lastYear}</td>
                    <td class="num">${r.tau}</td>
                    <td class="num">${r.s}</td>
                    <td class="num">${r.varS}</td>
                    <td class="num">${r.pValue}</td>
                    <td class="num">${r.pBh}</td>
                    <td class="num cell-peak">${r.senSlope}</td>
                    <td class="num">${r.ciLower}</td>
                    <td class="num">${r.ciUpper}</td>
                    <td>${r.direction}</td>
                    <td>${r.sigRaw}</td>
                    <td>${r.sigBh}</td>
                </tr>
            `).join('');
        }

        viewBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeView = btn.dataset.s3QmkView;
                if (activeView === 'map' && activeVar === 'all' && activeQ === 'all') {
                    activeVar = 'tmax';
                }
                render();
            });
        });

        varBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeVar = btn.dataset.s3QmkVar;
                if (activeView === 'map' && activeVar === 'all' && activeQ === 'all') {
                    activeQ = 'Q1';
                }
                render();
            });
        });

        qBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeQ = btn.dataset.s3QmkQ;
                if (activeView === 'map' && activeVar === 'all' && activeQ === 'all') {
                    activeVar = 'tmax';
                }
                render();
            });
        });

        render();
    }

    // Initialize SOP 3 Autocorrelation Diagnostics & Hamed-Rao Sensitivity (#sop3-autocorr-hr)
    function initSop3AutocorrHamedRao() {
        const d = window.SOP3_DATA;
        const card = document.getElementById('sop3-autocorr-hr');
        if (!d || !card) return;

        const stage = card.querySelector('[data-role="s3ac-stage"]');
        const caption = card.querySelector('[data-role="s3ac-caption"]');
        const filterGroup = card.querySelector('[data-role="s3ac-filter-group"]');
        const viewBtns = Array.from(card.querySelectorAll('[data-s3ac-view]'));
        const filterBtns = Array.from(card.querySelectorAll('[data-s3ac-filter]'));
        if (!stage) return;

        let activeView = 'ac_flagged'; // 'ac_flagged' | 'hr_summary' | 'hr_full'
        let activeFilter = 'changed';

        function render() {
            viewBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s3acView === activeView));
            filterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s3acFilter === activeFilter));
            if (filterGroup) filterGroup.hidden = activeView !== 'hr_full';

            if (activeView === 'ac_flagged') {
                if (caption) caption.textContent = 'Autocorrelation Diagnostics by Variable & Ljung–Box Flagged Series (21/256 Series)';
                stage.innerHTML = `
                    <table class="data-table data-table--compact" style="margin-bottom:14px;">
                        <thead>
                            <tr>
                                <th>Variable</th>
                                <th class="num">Total Series</th>
                                <th class="num">Ljung–Box p &lt; 0.05</th>
                                <th class="num">Available</th>
                                <th class="num">Median |ACF1|</th>
                                <th class="num">Max |ACF1|</th>
                                <th class="num">Median |ACF2|</th>
                                <th class="num">Median |ACF3|</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${d.autocorrSummary.map((r) => `
                                <tr>
                                    <td class="cell-region">${r.variable}</td>
                                    <td class="num">${r.totalSeries}</td>
                                    <td class="num cell-peak">${r.lbBelow005}</td>
                                    <td class="num">${r.lbAvailable}</td>
                                    <td class="num">${r.medAbsAcf1}</td>
                                    <td class="num">${r.maxAbsAcf1}</td>
                                    <td class="num">${r.medAbsAcf2}</td>
                                    <td class="num">${r.medAbsAcf3}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                    <table class="data-table data-table--compact">
                        <thead>
                            <tr>
                                <th>Variable</th>
                                <th>Region</th>
                                <th>Quarter</th>
                                <th class="num">Residual SD</th>
                                <th class="num">ACF Lag 1</th>
                                <th class="num">ACF Lag 2</th>
                                <th class="num">ACF Lag 3</th>
                                <th class="num">Ljung–Box Q</th>
                                <th class="num">Ljung–Box p</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${d.autocorrFlagged.map((r) => `
                                <tr>
                                    <td class="cell-region">${r.variable}</td>
                                    <td class="cell-region">${r.region}</td>
                                    <td>${r.quarter}</td>
                                    <td class="num">${r.residualSd}</td>
                                    <td class="num">${r.acf1}</td>
                                    <td class="num">${r.acf2}</td>
                                    <td class="num">${r.acf3}</td>
                                    <td class="num">${r.lbStat}</td>
                                    <td class="num cell-peak">${r.lbP}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                `;
                return;
            }

            if (activeView === 'hr_summary') {
                if (caption) caption.textContent = 'Original vs. Hamed–Rao Trend Comparison Summary & Rice Production Sensitivity Spotlight';
                stage.innerHTML = `
                    <table class="data-table data-table--compact" style="margin-bottom:14px;">
                        <thead>
                            <tr>
                                <th>Variable</th>
                                <th class="num">Total</th>
                                <th class="num">Valid</th>
                                <th class="num">Invalid</th>
                                <th class="num">Orig. BH Sig.</th>
                                <th class="num">Hamed–Rao BH Sig.</th>
                                <th class="num">Sig. in Both</th>
                                <th class="num">Lost Sig.</th>
                                <th class="num">Sig. After Corr.</th>
                                <th class="num">Non-Sig. Both</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${d.hamedRaoSummary.map((r) => `
                                <tr>
                                    <td class="cell-region">${r.variable}</td>
                                    <td class="num">${r.totalSeries}</td>
                                    <td class="num">${r.validSeries}</td>
                                    <td class="num">${r.invalidSeries}</td>
                                    <td class="num">${r.origBhSig}</td>
                                    <td class="num cell-peak">${r.corrBhSig}</td>
                                    <td class="num">${r.sigInBoth}</td>
                                    <td class="num">${r.lostSig}</td>
                                    <td class="num">${r.gainedSig}</td>
                                    <td class="num">${r.nonSigBoth}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                    <table class="data-table data-table--compact">
                        <thead>
                            <tr>
                                <th>Rice Spotlight Region</th>
                                <th>Quarter</th>
                                <th class="num">ACF Lag 1</th>
                                <th class="num">LB p</th>
                                <th class="num">LB p<sub>BH</sub></th>
                                <th class="num">Orig. p</th>
                                <th class="num">HR Corr. p</th>
                                <th class="num">HR Corr. p<sub>BH</sub></th>
                                <th class="num">Sen's Slope</th>
                                <th>HR BH Sig.</th>
                                <th>Sensitivity Outcome</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${d.riceHamedRaoSpotlight.map((r) => `
                                <tr>
                                    <td class="cell-region">${r.region}</td>
                                    <td>${r.quarter}</td>
                                    <td class="num">${r.acf1}</td>
                                    <td class="num">${r.lbP}</td>
                                    <td class="num">${r.lbPBh}</td>
                                    <td class="num">${r.origP}</td>
                                    <td class="num">${r.corrP}</td>
                                    <td class="num cell-peak">${r.corrPBh}</td>
                                    <td class="num">${r.senSlope}</td>
                                    <td>${r.corrSigBh}</td>
                                    <td>${r.outcome}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                `;
                return;
            }

            const rows = d.hamedRaoComparison.filter((r) => {
                if (activeFilter === 'changed') return r.changed;
                if (activeFilter === 'all') return true;
                return r.key === activeFilter;
            });
            if (caption) caption.textContent = `Original vs. Hamed–Rao Corrected Mann–Kendall Comparison (${rows.length} Series)`;
            stage.innerHTML = `
                <table class="data-table data-table--compact">
                    <thead>
                        <tr>
                            <th>Variable</th>
                            <th>Region</th>
                            <th>Q</th>
                            <th class="num">Orig &tau;</th>
                            <th class="num">Orig p<sub>BH</sub></th>
                            <th>Orig BH</th>
                            <th class="num">HR Z</th>
                            <th class="num">HR p</th>
                            <th class="num">HR p<sub>BH</sub></th>
                            <th class="num">Eff. n Ratio</th>
                            <th>HR BH</th>
                            <th>Comparison</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.map((r) => `
                            <tr>
                                <td class="cell-region">${r.variable}</td>
                                <td class="cell-region">${r.region}</td>
                                <td>${r.quarter}</td>
                                <td class="num">${r.origTau}</td>
                                <td class="num">${r.origPBh}</td>
                                <td>${r.origSigBh}</td>
                                <td class="num">${r.corrZ}</td>
                                <td class="num">${r.corrP}</td>
                                <td class="num cell-peak">${r.corrPBh}</td>
                                <td class="num">${r.effRatio}</td>
                                <td>${r.corrSigBh}</td>
                                <td>${r.comparison}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            `;
        }

        viewBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeView = btn.dataset.s3acView;
                render();
            });
        });

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeFilter = btn.dataset.s3acFilter;
                render();
            });
        });

        render();
    }

    // Initialize SOP 3 Benjamini-Hochberg Adjustment (#sop3-bh)
    function initSop3BhAdjustment() {
        const d = window.SOP3_DATA;
        const card = document.getElementById('sop3-bh');
        if (!d || !card) return;

        const stage = card.querySelector('[data-role="s3bh-stage"]');
        const mapStage = card.querySelector('[data-role="s3bh-map-stage"]');
        const caption = card.querySelector('[data-role="s3bh-caption"]');
        const filterGroup = card.querySelector('[data-role="s3bh-filter-group"]');
        const viewBtns = Array.from(card.querySelectorAll('[data-s3bh-view]'));
        const filterBtns = Array.from(card.querySelectorAll('[data-s3bh-filter]'));
        if (!stage) return;

        const VAR_ORDER = ['tmax', 'tmin', 'rainfall', 'rice'];
        const bhRowIndex = new Map();
        d.autocorrBhFull.forEach((r) => {
            bhRowIndex.set(`${r.key}|${r.region}|${r.quarter}`, r);
        });

        let activeView = 'summary'; // 'summary' | 'full' | 'map'
        let activeFilter = 'bhSig';
        let mapVar = 'tmax'; // 'all' | 'tmax' | 'tmin' | 'rainfall' | 'rice'
        let mapQ = 'ALL'; // 'ALL' | 'Q1' | 'Q2' | 'Q3' | 'Q4'
        let selectedGeoRegion = 'ALL';

        function fmtBhBadge(r, isSingleRegion) {
            if (!r) return '';
            const star = r.bhSig ? '*' : '';
            if (isSingleRegion) return `${r.lbPBh}${star}`;
            const num = parseFloat(r.lbPBh);
            if (!Number.isFinite(num)) return `${r.lbPBh}${star}`;
            return `${num.toFixed(3)}${star}`;
        }

        function buildS3BhPanelSvg(varKey, quarterKey, compact) {
            const geo = window.PH_REGION_MAP;
            const meta = SOP3_VAR_META[varKey];
            if (!geo || !meta) return '';

            const isSingleRegion = selectedGeoRegion !== 'ALL' && Boolean(geo.regions[selectedGeoRegion]);
            const entries = isSingleRegion
                ? [[selectedGeoRegion, geo.regions[selectedGeoRegion]]]
                : Object.entries(geo.regions);
            const vb = isSingleRegion
                ? getPathBBox(geo.regions[selectedGeoRegion].d)
                : { x: 0, y: 0, w: geo.width, h: geo.height };
            const scale = Math.max(vb.w / geo.width, vb.h / geo.height);

            const regionsMarkup = entries.map(([geoName, g]) => {
                const sopName = PH_TO_SOP3[geoName] || geoName;
                const rec = bhRowIndex.get(`${varKey}|${sopName}|${quarterKey}`);
                if (!rec) return '';
                const fill = isSingleRegion ? '#25507d' : '#1b3a5c';
                const stroke = isSingleRegion ? '#ffffff' : '#8ec5fc';
                const sw = (isSingleRegion ? 1.8 : 0.9) * scale;
                const shortName = isSingleRegion ? sopName : (PH_SHORT_REG[geoName] || geoName);
                const valLabel = fmtBhBadge(rec, isSingleRegion);
                const fsName = (isSingleRegion ? (compact ? 11.8 : 12.8) : (compact ? 9.5 : 10.6)) * scale;
                const fsVal = (isSingleRegion ? (compact ? 11.2 : 12.2) : (compact ? 8.6 : 9.6)) * scale;
                const dy = (isSingleRegion ? 7.2 : 5.8) * scale;
                const lStroke = (isSingleRegion ? 3.4 : 3.0) * scale;
                const hitR = (isSingleRegion ? 24 : 13) * scale;
                return `
                    <g class="s3-bh-map-region s4m-region" data-geo="${geoName}" data-sop="${sopName}" data-var="${varKey}" data-q="${quarterKey}" style="cursor:pointer;">
                        <path d="${g.d}" fill="${fill}" fill-opacity="0.92" stroke="${stroke}" stroke-width="${sw.toFixed(3)}" stroke-linejoin="round"/>
                        <circle cx="${g.cx}" cy="${g.cy}" r="${hitR.toFixed(1)}" fill="transparent"/>
                        <text x="${g.cx}" y="${g.cy - dy}" text-anchor="middle" dominant-baseline="central" fill="#b8deff"
                            stroke="#061322" stroke-width="${lStroke.toFixed(2)}" paint-order="stroke" font-size="${fsName.toFixed(2)}" font-weight="700"
                            font-family="Inter,sans-serif">${shortName}</text>
                        <text x="${g.cx}" y="${g.cy + dy}" text-anchor="middle" dominant-baseline="central" fill="#ffffff"
                            stroke="#061322" stroke-width="${lStroke.toFixed(2)}" paint-order="stroke" font-size="${fsVal.toFixed(2)}" font-weight="700"
                            font-family="Inter,sans-serif">${valLabel}</text>
                    </g>
                `;
            }).join('');

            const areaTitle = isSingleRegion ? (PH_TO_SOP3[selectedGeoRegion] || selectedGeoRegion) : 'All 16 Regions';
            return `
                <div class="t2-map-panel-head">
                    <div>
                        <div class="t2-map-panel-title">${meta.label} &bull; ${quarterKey}</div>
                        <div class="t2-map-panel-sub">${areaTitle} &bull; BH p (* p_BH &lt; 0.05)</div>
                    </div>
                    ${isSingleRegion && !compact ? '<button type="button" class="t2-map-back-btn" data-role="s3bh-map-all-btn">&larr; All 16 Regions</button>' : ''}
                </div>
                <div class="t2-map-svg-wrap">
                    <svg class="hm-svg" viewBox="${vb.x.toFixed(2)} ${vb.y.toFixed(2)} ${vb.w.toFixed(2)} ${vb.h.toFixed(2)}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Philippine BH-Adjusted Ljung-Box map for ${areaTitle} ${meta.label} ${quarterKey}">
                        ${regionsMarkup}
                    </svg>
                </div>
            `;
        }

        function wireS3BhMapEvents() {
            if (!mapStage) return;
            mapStage.querySelectorAll('[data-s3bh-map-var]').forEach((btn) => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    mapVar = btn.dataset.s3bhMapVar;
                    if (mapVar === 'all' && mapQ === 'ALL') mapQ = 'Q1';
                    hideSharedTooltip();
                    render();
                });
            });
            mapStage.querySelectorAll('[data-s3bh-map-q]').forEach((btn) => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    mapQ = btn.dataset.s3bhMapQ;
                    if (mapVar === 'all' && mapQ === 'ALL') mapVar = 'tmax';
                    hideSharedTooltip();
                    render();
                });
            });
            mapStage.querySelectorAll('[data-role="s3bh-map-all-btn"]').forEach((btn) => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    selectedGeoRegion = 'ALL';
                    hideSharedTooltip();
                    render();
                });
            });

            const regSelect = mapStage.querySelector('[data-role="s3bh-region-select"]');
            if (regSelect) {
                ['pointerdown', 'mousedown', 'click'].forEach((evtName) => {
                    regSelect.addEventListener(evtName, (e) => e.stopPropagation());
                });
                regSelect.addEventListener('change', (e) => {
                    e.stopPropagation();
                    selectedGeoRegion = regSelect.value;
                    hideSharedTooltip();
                    render();
                });
            }

            mapStage.querySelectorAll('.s3-bh-pick-row').forEach((row) => {
                row.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const gKey = row.dataset.geo;
                    if (gKey && window.PH_REGION_MAP?.regions[gKey]) {
                        selectedGeoRegion = gKey;
                        hideSharedTooltip();
                        render();
                    }
                });
            });

            mapStage.querySelectorAll('.s3-bh-map-region').forEach((path) => {
                path.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const gKey = path.dataset.geo;
                    if (!gKey) return;
                    selectedGeoRegion = selectedGeoRegion === gKey ? 'ALL' : gKey;
                    hideSharedTooltip();
                    render();
                });
                path.addEventListener('mousemove', (e) => {
                    const gKey = path.dataset.geo;
                    const sName = path.dataset.sop || (PH_TO_SOP3[gKey] || gKey);
                    const vKey = path.dataset.var;
                    const qKey = path.dataset.q;
                    const r = bhRowIndex.get(`${vKey}|${sName}|${qKey}`);
                    if (!r) return;
                    const meta = SOP3_VAR_META[vKey];
                    const sigStyle = r.bhSig ? 'color:#6ee7b7;font-weight:700;' : 'color:#cbd5e1;';
                    showSharedTooltip(e.clientX, e.clientY, `
                        <div class="tt-head">${r.region} &mdash; ${meta.label} (${r.quarter})</div>
                        <div class="tt-row"><span>BH-Adjusted p:</span><strong>${r.lbPBh}</strong></div>
                        <div class="tt-row"><span>Raw Ljung&ndash;Box p:</span><strong>${r.lbP}</strong></div>
                        <div class="tt-row"><span>Ljung&ndash;Box Q:</span><strong>${r.lbStat}</strong></div>
                        <div class="tt-row"><span>ACF1 / ACF2 / ACF3:</span><strong>${r.acf1} / ${r.acf2} / ${r.acf3}</strong></div>
                        <div class="tt-row"><span>Residual SD (n=${r.n}):</span><strong>${r.residualSd}</strong></div>
                        <div class="tt-row"><span>BH Status:</span><strong style="${sigStyle}">${r.bhSig ? 'Significant' : 'Not significant'}</strong></div>
                    `);
                });
                path.addEventListener('mouseleave', hideSharedTooltip);
            });
        }

        function renderS3BhMap() {
            if (!mapStage) return;
            const geo = window.PH_REGION_MAP;
            if (!geo) {
                mapStage.innerHTML = '<p style="padding:12px;color:#cbd5e1;">Map geometry not loaded.</p>';
                return;
            }

            const orderedGeoKeys = Object.keys(geo.regions).sort((a, b) => {
                const sa = PH_TO_SOP3[a] || a;
                const sb = PH_TO_SOP3[b] || b;
                return sa.localeCompare(sb);
            });
            const isSingleRegion = selectedGeoRegion !== 'ALL' && Boolean(geo.regions[selectedGeoRegion]);
            const areaTitle = isSingleRegion ? (PH_TO_SOP3[selectedGeoRegion] || selectedGeoRegion) : 'All 16 Regions';
            const regionOptions = `
                <option value="ALL" ${selectedGeoRegion === 'ALL' ? 'selected' : ''}>All 16 Regions</option>
                ${orderedGeoKeys.map((gName) => `<option value="${gName}" ${gName === selectedGeoRegion ? 'selected' : ''}>${PH_TO_SOP3[gName] || gName}</option>`).join('')}
            `;

            const mapControlsBar = `
                <div class="t2-inspector-top" style="margin-bottom:6px;">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                        <div class="seg-group" role="tablist" aria-label="BH Map Variable">
                            <button type="button" class="seg-btn ${mapVar === 'all' ? 'is-active' : ''}" data-s3bh-map-var="all">All 4 Vars</button>
                            <button type="button" class="seg-btn ${mapVar === 'tmax' ? 'is-active' : ''}" data-s3bh-map-var="tmax">TMAX</button>
                            <button type="button" class="seg-btn ${mapVar === 'tmin' ? 'is-active' : ''}" data-s3bh-map-var="tmin">TMIN</button>
                            <button type="button" class="seg-btn ${mapVar === 'rainfall' ? 'is-active' : ''}" data-s3bh-map-var="rainfall">Rainfall</button>
                            <button type="button" class="seg-btn ${mapVar === 'rice' ? 'is-active' : ''}" data-s3bh-map-var="rice">Rice</button>
                        </div>
                        <div class="seg-group" role="tablist" aria-label="BH Map Quarter">
                            <button type="button" class="seg-btn ${mapQ === 'ALL' ? 'is-active' : ''}" data-s3bh-map-q="ALL">All Q</button>
                            <button type="button" class="seg-btn ${mapQ === 'Q1' ? 'is-active' : ''}" data-s3bh-map-q="Q1">Q1</button>
                            <button type="button" class="seg-btn ${mapQ === 'Q2' ? 'is-active' : ''}" data-s3bh-map-q="Q2">Q2</button>
                            <button type="button" class="seg-btn ${mapQ === 'Q3' ? 'is-active' : ''}" data-s3bh-map-q="Q3">Q3</button>
                            <button type="button" class="seg-btn ${mapQ === 'Q4' ? 'is-active' : ''}" data-s3bh-map-q="Q4">Q4</button>
                        </div>
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;">
                        ${isSingleRegion ? '<button type="button" class="t2-map-back-btn" data-role="s3bh-map-all-btn">&larr; All 16 Regions</button>' : ''}
                        <select class="region-select" data-role="s3bh-region-select" aria-label="Select Region on BH Map">
                            ${regionOptions}
                        </select>
                    </div>
                </div>
            `;

            if (mapVar !== 'all' && mapQ !== 'ALL') {
                const meta = SOP3_VAR_META[mapVar];
                let inspectorBodyHtml = '';
                if (!isSingleRegion) {
                    const listRowsHtml = orderedGeoKeys.map((gKey) => {
                        const sName = PH_TO_SOP3[gKey] || gKey;
                        const r = bhRowIndex.get(`${mapVar}|${sName}|${mapQ}`);
                        if (!r) return '';
                        return `
                            <tr class="s3-bh-pick-row" data-geo="${gKey}" style="cursor:pointer;">
                                <td class="cell-region">${r.region}</td>
                                <td class="num cell-peak">${r.lbPBh}</td>
                                <td class="num">${r.lbP}</td>
                                <td class="num">${r.lbStat}</td>
                                <td class="num">${r.acf1}</td>
                                <td style="${r.bhSig ? 'color:#6ee7b7;font-weight:700;' : ''}">${r.bhSig ? 'Significant' : 'Not significant'}</td>
                            </tr>
                        `;
                    }).join('');
                    inspectorBodyHtml = `
                        <div class="t2-inspector-sub">All 16 Regions &mdash; ${meta.label} (${mapQ})</div>
                        <div class="table-scroll" style="flex:1;min-height:0;">
                            <table class="data-table data-table--compact">
                                <thead>
                                    <tr>
                                        <th>Region</th>
                                        <th class="num">BH-Adjusted p</th>
                                        <th class="num">Raw p</th>
                                        <th class="num">Q</th>
                                        <th class="num">ACF1</th>
                                        <th>BH Status</th>
                                    </tr>
                                </thead>
                                <tbody>${listRowsHtml}</tbody>
                            </table>
                        </div>
                    `;
                } else {
                    const sopName = PH_TO_SOP3[selectedGeoRegion] || selectedGeoRegion;
                    const qRowsHtml = ['Q1', 'Q2', 'Q3', 'Q4'].map((q) => {
                        const r = bhRowIndex.get(`${mapVar}|${sopName}|${q}`);
                        if (!r) return '';
                        const isCurQ = q === mapQ;
                        return `
                            <tr class="${isCurQ ? 'is-peak-row' : ''}">
                                <td class="cell-region">${q}</td>
                                <td class="num ${isCurQ ? 'cell-peak' : ''}">${r.lbPBh}</td>
                                <td class="num">${r.lbP}</td>
                                <td class="num">${r.lbStat}</td>
                                <td class="num">${r.acf1}</td>
                                <td style="${r.bhSig ? 'color:#6ee7b7;font-weight:700;' : ''}">${r.bhSig ? 'Significant' : 'Not significant'}</td>
                            </tr>
                        `;
                    }).join('');

                    const crossVarHtml = VAR_ORDER.map((vk) => {
                        const r = bhRowIndex.get(`${vk}|${sopName}|${mapQ}`);
                        if (!r) return '';
                        const m = SOP3_VAR_META[vk];
                        const isCurV = vk === mapVar;
                        return `
                            <tr class="${isCurV ? 'is-peak-row' : ''}">
                                <td class="cell-region">${m.label}</td>
                                <td class="num ${isCurV ? 'cell-peak' : ''}">${r.lbPBh}</td>
                                <td class="num">${r.lbP}</td>
                                <td class="num">${r.lbStat}</td>
                                <td class="num">${r.acf1}</td>
                                <td style="${r.bhSig ? 'color:#6ee7b7;font-weight:700;' : ''}">${r.bhSig ? 'Significant' : 'Not significant'}</td>
                            </tr>
                        `;
                    }).join('');

                    inspectorBodyHtml = `
                        <div class="t2-inspector-sub">${sopName} &mdash; ${meta.label} (Q1&ndash;Q4)</div>
                        <div class="table-scroll" style="flex:1;min-height:0;">
                            <table class="data-table data-table--compact">
                                <thead>
                                    <tr>
                                        <th>Q</th>
                                        <th class="num">BH-Adjusted p</th>
                                        <th class="num">Raw p</th>
                                        <th class="num">Q</th>
                                        <th class="num">ACF1</th>
                                        <th>BH Status</th>
                                    </tr>
                                </thead>
                                <tbody>${qRowsHtml}</tbody>
                            </table>
                        </div>
                        <div class="t2-inspector-sub" style="margin-top:4px;">${sopName} &mdash; ALL VARIABLES (${mapQ})</div>
                        <div class="table-scroll" style="flex:1;min-height:0;">
                            <table class="data-table data-table--compact">
                                <thead>
                                    <tr>
                                        <th>Variable</th>
                                        <th class="num">BH-Adjusted p</th>
                                        <th class="num">Raw p</th>
                                        <th class="num">Q</th>
                                        <th class="num">ACF1</th>
                                        <th>BH Status</th>
                                    </tr>
                                </thead>
                                <tbody>${crossVarHtml}</tbody>
                            </table>
                        </div>
                    `;
                }

                mapStage.innerHTML = `
                    ${mapControlsBar}
                    <div class="t2-map-split">
                        <div class="t2-map-panel">${buildS3BhPanelSvg(mapVar, mapQ, false)}</div>
                        <div class="t2-map-inspector">
                            ${inspectorBodyHtml}
                        </div>
                    </div>
                `;
            } else {
                const panels = mapVar !== 'all'
                    ? ['Q1', 'Q2', 'Q3', 'Q4'].map((q) => ({ v: mapVar, q }))
                    : VAR_ORDER.map((v) => ({ v, q: mapQ }));

                mapStage.innerHTML = `
                    ${mapControlsBar}
                    <div class="t2-map-4grid">
                        ${panels.map((p) => `<div class="t2-map-panel">${buildS3BhPanelSvg(p.v, p.q, true)}</div>`).join('')}
                    </div>
                `;
            }

            wireS3BhMapEvents();
        }

        function render() {
            viewBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s3bhView === activeView));
            filterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s3bhFilter === activeFilter));
            if (filterGroup) filterGroup.hidden = activeView !== 'full';

            stage.hidden = activeView === 'map';
            if (mapStage) mapStage.hidden = activeView !== 'map';

            if (activeView === 'map') {
                const areaTxt = selectedGeoRegion === 'ALL' ? '16-Region Philippine Map' : `${PH_TO_SOP3[selectedGeoRegion] || selectedGeoRegion} Map`;
                const varTxt = mapVar === 'all' ? 'All 4 Variables' : SOP3_VAR_META[mapVar].label;
                const qTxt = mapQ === 'ALL' ? 'Q1–Q4' : mapQ;
                if (caption) caption.textContent = `${areaTxt} — BH-Adjusted Ljung–Box p (${varTxt}, ${qTxt})`;
                renderS3BhMap();
                return;
            }

            hideSharedTooltip();

            if (activeView === 'summary') {
                if (caption) caption.textContent = 'Benjamini–Hochberg (BH) Multiple-Testing Adjustment — Autocorrelation Summary & Raw Flagged Series (21)';
                const flaggedBh = d.autocorrBhFull.filter((r) => r.rawSig);
                stage.innerHTML = `
                    <table class="data-table data-table--compact" style="margin-bottom:14px;">
                        <thead>
                            <tr>
                                <th>Variable</th>
                                <th class="num">Total Series</th>
                                <th class="num">Raw p &lt; 0.05</th>
                                <th class="num">BH-Adjusted p &lt; 0.05</th>
                                <th class="num">Median |ACF1|</th>
                                <th class="num">Max |ACF1|</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${d.autocorrBhSummary.map((r) => `
                                <tr>
                                    <td class="cell-region">${r.variable}</td>
                                    <td class="num">${r.totalSeries}</td>
                                    <td class="num">${r.rawBelow005}</td>
                                    <td class="num cell-peak">${r.bhBelow005}</td>
                                    <td class="num">${r.medAbsAcf1}</td>
                                    <td class="num">${r.maxAbsAcf1}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                    <table class="data-table data-table--compact">
                        <thead>
                            <tr>
                                <th>Variable</th>
                                <th>Region</th>
                                <th>Quarter</th>
                                <th class="num">ACF Lag 1</th>
                                <th class="num">Ljung–Box Q</th>
                                <th class="num">Raw Ljung–Box p</th>
                                <th class="num">BH-Adjusted p</th>
                                <th>Post-BH Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${flaggedBh.map((r) => `
                                <tr>
                                    <td class="cell-region">${r.variable}</td>
                                    <td class="cell-region">${r.region}</td>
                                    <td>${r.quarter}</td>
                                    <td class="num">${r.acf1}</td>
                                    <td class="num">${r.lbStat}</td>
                                    <td class="num">${r.lbP}</td>
                                    <td class="num cell-peak">${r.lbPBh}</td>
                                    <td>${r.bhSig ? 'Significant (p_BH < 0.05)' : 'Not significant after BH'}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                `;
                return;
            }

            const rows = d.autocorrBhFull.filter((r) => {
                if (activeFilter === 'bhSig') return r.bhSig;
                if (activeFilter === 'rawSig') return r.rawSig;
                if (activeFilter === 'all') return true;
                return r.key === activeFilter;
            });
            if (caption) caption.textContent = `BH-Adjusted Ljung–Box Autocorrelation Diagnostics (${rows.length} Series)`;
            stage.innerHTML = `
                <table class="data-table data-table--compact">
                    <thead>
                        <tr>
                            <th>Variable</th>
                            <th>Region</th>
                            <th>Quarter</th>
                            <th class="num">n</th>
                            <th class="num">Residual SD</th>
                            <th class="num">ACF1</th>
                            <th class="num">ACF2</th>
                            <th class="num">ACF3</th>
                            <th class="num">Ljung–Box Q</th>
                            <th class="num">Raw p</th>
                            <th class="num">BH-Adjusted p</th>
                            <th>BH Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.map((r) => `
                            <tr>
                                <td class="cell-region">${r.variable}</td>
                                <td class="cell-region">${r.region}</td>
                                <td>${r.quarter}</td>
                                <td class="num">${r.n}</td>
                                <td class="num">${r.residualSd}</td>
                                <td class="num">${r.acf1}</td>
                                <td class="num">${r.acf2}</td>
                                <td class="num">${r.acf3}</td>
                                <td class="num">${r.lbStat}</td>
                                <td class="num">${r.lbP}</td>
                                <td class="num cell-peak">${r.lbPBh}</td>
                                <td>${r.bhSig ? 'Significant' : 'Not significant'}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            `;
        }

        viewBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeView = btn.dataset.s3bhView;
                if (activeView === 'map' && ['tmax', 'tmin', 'rainfall', 'rice'].includes(activeFilter)) {
                    mapVar = activeFilter;
                }
                render();
            });
        });

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeFilter = btn.dataset.s3bhFilter;
                render();
            });
        });

        render();
    }

    // Initialize SOP 4 Tables (Tables 4.1 - 4.9 in exact report order)
    function initSop4Tables() {
        const tables = window.SOP4_DATA?.tables;
        if (!tables || tables.length < 9) return;

        const renderGeneric = (tblIdx, headId, bodyId, numStartCol = 1, filterFn = null) => {
            const tbl = tables[tblIdx];
            const thead = document.getElementById(headId);
            const tbody = document.getElementById(bodyId);
            if (!tbl || !thead || !tbody) return;
            thead.innerHTML = `<tr>${tbl.headers.map((h, i) => `<th class="${i >= numStartCol ? 'num' : ''}">${h}</th>`).join('')}</tr>`;
            const rows = filterFn ? tbl.rows.filter(filterFn) : tbl.rows;
            tbody.innerHTML = rows.map((r) => `<tr>${r.map((c, i) => `<td class="${i === 0 ? 'cell-region' : ''} ${i >= numStartCol ? 'num' : ''}">${c}</td>`).join('')}</tr>`).join('');
        };

        renderGeneric(0, 'sop4T41Head', 'sop4T41Body', 1);
        renderGeneric(1, 'sop4T42Head', 'sop4T42Body', 2);
        renderGeneric(2, 'sop4T43Head', 'sop4T43Body', 1);
        renderGeneric(4, 'sop4T45Head', 'sop4T45Body', 2);
        renderGeneric(5, 'sop4T46Head', 'sop4T46Body', 2);
        renderGeneric(6, 'sop4T47Head', 'sop4T47Body', 1);
        renderGeneric(7, 'sop4T48Head', 'sop4T48Body', 1);
        renderGeneric(8, 'sop4T49Head', 'sop4T49Body', 1);

        // Table 4.4 with Variable + KNN filters (32 rows)
        const t44 = tables[3];
        const t44Head = document.getElementById('sop4T44Head');
        const t44Body = document.getElementById('sop4T44Body');
        const t44VarBtns = Array.from(document.querySelectorAll('[data-s44-var]'));
        const t44KnnBtns = Array.from(document.querySelectorAll('[data-s44-knn]'));
        if (t44 && t44Head && t44Body) {
            let vFilter = 'all';
            let kFilter = 'all';
            t44Head.innerHTML = `<tr>${t44.headers.map((h, i) => `<th class="${i >= 3 ? 'num' : ''}">${h}</th>`).join('')}</tr>`;

            const render44 = () => {
                t44VarBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s44Var === vFilter));
                t44KnnBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s44Knn === kFilter));
                const filtered = t44.rows.filter((r) => {
                    const vk = r[0].toLowerCase().includes('rice') ? 'rice' : r[0].toLowerCase();
                    return (vFilter === 'all' || vk === vFilter) && (kFilter === 'all' || r[1].toUpperCase() === kFilter);
                });
                t44Body.innerHTML = filtered.map((r) => `<tr>${r.map((c, i) => `<td class="${i === 0 ? 'cell-region' : ''} ${i >= 3 ? 'num' : ''}">${c}</td>`).join('')}</tr>`).join('');
            };

            t44VarBtns.forEach((btn) => btn.addEventListener('click', (e) => {
                e.stopPropagation();
                vFilter = btn.dataset.s44Var;
                render44();
            }));
            t44KnnBtns.forEach((btn) => btn.addEventListener('click', (e) => {
                e.stopPropagation();
                kFilter = btn.dataset.s44Knn;
                render44();
            }));
            render44();
        }
    }

    // Initialize Deck
    initSop1();
    initSop1Table3();
    initSop1Table4();
    initSop1Table5();
    initSop1Table6();
    initSop2Table7();
    initSop2Table8();
    initSop2Table9();
    initSop2Table10();
    initSop2Table11();
    initSop3QuarterlyStats();
    initSop3Table12();
    initSop3SmkResults();
    initSop3QmkResults();
    initSop3AutocorrHamedRao();
    initSop3BhAdjustment();
    initSop4Tables();
    window.initSop4GlobalMap?.();
    window.initSop1Charts?.();
    window.initSop1StlSummaryChart?.();
    window.initSop1AnomalyChart?.();
    window.initSop2Heatmap?.();
    window.initSop3QmkChart?.();
    window.initSop4Fig45?.();
    window.initSop4Fig46?.();
    window.initSop4LisaMaps?.();
    window.initSop5?.();
    buildDrawer();
    initFromHash();
    updateSlideClasses();
    applyZoomToSlides();
    updateUI();
})();
