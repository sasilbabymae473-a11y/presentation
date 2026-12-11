/**
 * SOP 1 Interactive SVG Chart Renderer (100% Offline, Vector-Sharp)
 * Renders Observed Quarterly Climate Variability (SOP1_SERIES):
 *  1) 3-in-1 Combined Dual-Axis Chart (Rainfall bars + TMAX & TMIN lines)
 *  2) 4x4 Regional Facet Grid (16 regions x 80 quarters, 2005-2024)
 */

window.initSop1Charts = function initSop1Charts() {
    const seriesData = window.SOP1_SERIES;
    const card = document.getElementById('sop1-graphs');
    if (!seriesData || !card) return;

    const regionNames = Object.keys(seriesData.regions);
    const periods = seriesData.periods;
    const count = periods.length;

    const stage = card.querySelector('[data-role="chart-stage"]');
    const captionEl = card.querySelector('[data-role="chart-caption"]');
    const modeButtons = Array.from(card.querySelectorAll('[data-chart-mode]'));
    const regionSelect = card.querySelector('[data-role="region-select"]');
    const seriesToggles = Array.from(card.querySelectorAll('[data-series-toggle]'));
    const legendWrap = card.querySelector('[data-role="combined-controls"]');
    const rSubcontrols = card.querySelector('[data-role="r-subcontrols"]');
    const rButtons = Array.from(card.querySelectorAll('[data-r-fig]'));
    const tooltip = document.getElementById('sop1ChartTooltip');

    if (!stage || !regionSelect) return;

    regionSelect.innerHTML = '<option value="ALL_MEAN">All-Region Mean (16 Regions)</option>' +
        regionNames.map((name) => `<option value="${name}">${name}</option>`).join('');

    let activeMode = 'combined';
    let activeRFig = 'combined';
    let selectedRegion = 'ALL_MEAN';
    const visibleSeries = { rain: true, tmax: true, tmin: true };

    const R_FIGURES = {
        combined: {
            src: 'assets/sop1/SOP1_R_Combined.png',
            caption: 'Original R Output — Observed Quarterly Climate Variables Across the 16 Regions (2005–2024)',
            alt: 'Original R plot showing combined quarterly rainfall, TMAX, and TMIN across all 16 regions'
        },
        rain: {
            src: 'assets/sop1/SOP1_R_Rainfall.png',
            caption: 'Original R Output — Quarterly Observed Rainfall by Region (Philippines, 2005–2024)',
            alt: 'Original R plot showing quarterly observed rainfall by region'
        },
        tmax: {
            src: 'assets/sop1/SOP1_R_TMAX.png',
            caption: 'Original R Output — Quarterly Observed Maximum Temperature by Region (Philippines, 2005–2024)',
            alt: 'Original R plot showing quarterly observed maximum temperature by region'
        },
        tmin: {
            src: 'assets/sop1/SOP1_R_TMIN.png',
            caption: 'Original R Output — Quarterly Observed Minimum Temperature by Region (Philippines, 2005–2024)',
            alt: 'Original R plot showing quarterly observed minimum temperature by region'
        }
    };

    const META = {
        rain: { label: 'Rainfall', unit: 'mm', color: '#78beff', fill: 'rgba(120, 190, 255, 0.34)' },
        tmax: { label: 'TMAX', unit: '°C', color: '#ffb074', fill: 'rgba(255, 176, 116, 0.16)' },
        tmin: { label: 'TMIN', unit: '°C', color: '#6ee7b7', fill: 'rgba(110, 231, 183, 0.16)' }
    };

    function getRegionOrMeanSeries(regionKey) {
        if (regionKey !== 'ALL_MEAN' && seriesData.regions[regionKey]) {
            return seriesData.regions[regionKey];
        }
        const rain = new Array(count).fill(0);
        const tmax = new Array(count).fill(0);
        const tmin = new Array(count).fill(0);
        const nReg = regionNames.length;
        for (const r of regionNames) {
            const regObj = seriesData.regions[r];
            for (let i = 0; i < count; i++) {
                rain[i] += regObj.rain[i] / nReg;
                tmax[i] += regObj.tmax[i] / nReg;
                tmin[i] += regObj.tmin[i] / nReg;
            }
        }
        return { rain, tmax, tmin };
    }

    function niceRange(minVal, maxVal, forceZeroMin = false) {
        const lo = forceZeroMin ? 0 : minVal;
        const span = Math.max(0.5, maxVal - lo);
        const pad = forceZeroMin ? span * 0.1 : span * 0.12;
        const finalLo = forceZeroMin ? 0 : Math.floor((lo - pad) * 2) / 2;
        const finalHi = Math.ceil((maxVal + pad) * 2) / 2;
        return [finalLo, finalHi];
    }

    function showTooltip(clientX, clientY, html) {
        if (!tooltip) return;
        tooltip.innerHTML = html;
        tooltip.hidden = false;
        const pad = 14;
        const rect = tooltip.getBoundingClientRect();
        let left = clientX + pad;
        let top = clientY - rect.height - 10;
        if (left + rect.width > window.innerWidth - 12) left = clientX - rect.width - pad;
        if (top < 12) top = clientY + 18;
        tooltip.style.left = `${left}px`;
        tooltip.style.top = `${top}px`;
    }

    function hideTooltip() {
        if (tooltip) tooltip.hidden = true;
    }

    function renderCombinedChart() {
        const series = getRegionOrMeanSeries(selectedRegion);
        const regionTitle = selectedRegion === 'ALL_MEAN' ? 'All-Region Mean (16 Regions)' : selectedRegion;
        captionEl.textContent = `Combined Climate Variability (Rainfall, TMAX & TMIN) — ${regionTitle}, 2005–2024`;

        const W = 980;
        const H = 370;
        const m = { top: 22, right: 64, bottom: 44, left: 68 };
        const pw = W - m.left - m.right;
        const ph = H - m.top - m.bottom;

        const maxRain = Math.max(...series.rain);
        const [, rainHi] = niceRange(0, maxRain, true);

        const tempPool = [];
        if (visibleSeries.tmax) tempPool.push(...series.tmax);
        if (visibleSeries.tmin) tempPool.push(...series.tmin);
        if (tempPool.length === 0) tempPool.push(...series.tmax, ...series.tmin);
        const [tempLo, tempHi] = niceRange(Math.min(...tempPool), Math.max(...tempPool), false);

        const xAt = (i) => m.left + ((i + 0.5) / count) * pw;
        const barW = Math.max(3, (pw / count) * 0.68);
        const yRain = (v) => m.top + ph - (v / rainHi) * ph;
        const yTemp = (v) => m.top + ph - ((v - tempLo) / (tempHi - tempLo)) * ph;

        const steps = 5;
        let gridSvg = '';
        for (let s = 0; s <= steps; s++) {
            const frac = s / steps;
            const y = m.top + ph - frac * ph;
            const rainTick = (rainHi * frac).toFixed(0);
            const tempTick = (tempLo + (tempHi - tempLo) * frac).toFixed(1);
            gridSvg += `<line x1="${m.left}" y1="${y.toFixed(1)}" x2="${W - m.right}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,0.12)" stroke-dasharray="${s === 0 ? '' : '3 4'}"/>`;
            if (visibleSeries.rain) {
                gridSvg += `<text x="${m.left - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#9fd0ff" font-size="11">${rainTick}</text>`;
            }
            if (visibleSeries.tmax || visibleSeries.tmin) {
                gridSvg += `<text x="${W - m.right + 10}" y="${(y + 4).toFixed(1)}" text-anchor="start" fill="#dbeafe" font-size="11">${tempTick}°</text>`;
            }
        }

        let xAxisSvg = '';
        for (let i = 0; i < count; i += 4) {
            const yr = 2005 + Math.floor(i / 4);
            const x = xAt(i);
            xAxisSvg += `<line x1="${x.toFixed(1)}" y1="${m.top + ph}" x2="${x.toFixed(1)}" y2="${m.top + ph + 5}" stroke="rgba(255,255,255,0.35)"/>`;
            if (yr % 2 === 1 || yr === 2024) {
                xAxisSvg += `<text x="${x.toFixed(1)}" y="${m.top + ph + 20}" text-anchor="middle" fill="rgba(240,246,255,0.78)" font-size="11">${yr}</text>`;
            }
        }

        const leftLabel = visibleSeries.rain
            ? `<text x="18" y="${m.top + ph / 2}" transform="rotate(-90 18 ${m.top + ph / 2})" text-anchor="middle" fill="#78beff" font-size="11.5" font-weight="600">Rainfall (mm)</text>`
            : '';
        const rightLabel = (visibleSeries.tmax || visibleSeries.tmin)
            ? `<text x="${W - 16}" y="${m.top + ph / 2}" transform="rotate(90 ${W - 16} ${m.top + ph / 2})" text-anchor="middle" fill="#ffd8b4" font-size="11.5" font-weight="600">Temperature (°C)</text>`
            : '';

        const barsSvg = visibleSeries.rain
            ? series.rain.map((val, i) => {
                const x = xAt(i) - barW / 2;
                const y = yRain(val);
                const h = Math.max(0, m.top + ph - y);
                return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="1.5" fill="rgba(120, 190, 255, 0.36)" stroke="rgba(159, 208, 255, 0.55)" stroke-width="0.6"/>`;
            }).join('')
            : '';

        const tmaxPts = series.tmax.map((v, i) => `${xAt(i).toFixed(1)},${yTemp(v).toFixed(1)}`).join(' ');
        const tminPts = series.tmin.map((v, i) => `${xAt(i).toFixed(1)},${yTemp(v).toFixed(1)}`).join(' ');

        const tmaxSvg = visibleSeries.tmax
            ? `<polyline fill="none" stroke="${META.tmax.color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" points="${tmaxPts}"/>`
            : '';
        const tminSvg = visibleSeries.tmin
            ? `<polyline fill="none" stroke="${META.tmin.color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" points="${tminPts}"/>`
            : '';

        const colW = pw / count;
        const hitSvg = periods.map((p, i) => {
            const x = m.left + i * colW;
            return `<rect class="chart-hit-col" data-idx="${i}" x="${x.toFixed(1)}" y="${m.top}" width="${colW.toFixed(1)}" height="${ph}" fill="transparent"/>`;
        }).join('');

        stage.innerHTML = `
            <div class="combined-chart-wrap">
                <svg class="combined-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Combined Rainfall, TMAX, and TMIN Chart">
                    ${gridSvg}
                    <line x1="${m.left}" y1="${m.top}" x2="${m.left}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.35)"/>
                    <line x1="${W - m.right}" y1="${m.top}" x2="${W - m.right}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.35)"/>
                    <line x1="${m.left}" y1="${m.top + ph}" x2="${W - m.right}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.45)"/>
                    ${xAxisSvg}
                    ${leftLabel}
                    ${rightLabel}
                    ${barsSvg}
                    ${tmaxSvg}
                    ${tminSvg}
                    <line data-el="crosshair" x1="0" y1="${m.top}" x2="0" y2="${m.top + ph}" stroke="rgba(255,255,255,0.65)" stroke-width="1" stroke-dasharray="3 3" visibility="hidden"/>
                    <circle data-el="dot-tmax" cx="0" cy="0" r="4.5" fill="${META.tmax.color}" stroke="#0f253d" stroke-width="1.5" visibility="hidden"/>
                    <circle data-el="dot-tmin" cx="0" cy="0" r="4.5" fill="${META.tmin.color}" stroke="#0f253d" stroke-width="1.5" visibility="hidden"/>
                    ${hitSvg}
                </svg>
            </div>
        `;

        const crosshair = stage.querySelector('[data-el="crosshair"]');
        const dotTmax = stage.querySelector('[data-el="dot-tmax"]');
        const dotTmin = stage.querySelector('[data-el="dot-tmin"]');

        stage.querySelectorAll('.chart-hit-col').forEach((col) => {
            col.addEventListener('mousemove', (e) => {
                const idx = Number(col.dataset.idx);
                const cx = xAt(idx);
                crosshair.setAttribute('x1', cx.toFixed(1));
                crosshair.setAttribute('x2', cx.toFixed(1));
                crosshair.setAttribute('visibility', 'visible');

                if (visibleSeries.tmax) {
                    dotTmax.setAttribute('cx', cx.toFixed(1));
                    dotTmax.setAttribute('cy', yTemp(series.tmax[idx]).toFixed(1));
                    dotTmax.setAttribute('visibility', 'visible');
                }
                if (visibleSeries.tmin) {
                    dotTmin.setAttribute('cx', cx.toFixed(1));
                    dotTmin.setAttribute('cy', yTemp(series.tmin[idx]).toFixed(1));
                    dotTmin.setAttribute('visibility', 'visible');
                }

                showTooltip(e.clientX, e.clientY, `
                    <div class="tt-head">${regionTitle} &bull; <strong>${periods[idx]}</strong></div>
                    ${visibleSeries.rain ? `<div class="tt-row"><span class="tt-dot" style="background:${META.rain.color}"></span>Rainfall: <strong>${series.rain[idx].toFixed(2)} mm</strong></div>` : ''}
                    ${visibleSeries.tmax ? `<div class="tt-row"><span class="tt-dot" style="background:${META.tmax.color}"></span>TMAX: <strong>${series.tmax[idx].toFixed(2)} °C</strong></div>` : ''}
                    ${visibleSeries.tmin ? `<div class="tt-row"><span class="tt-dot" style="background:${META.tmin.color}"></span>TMIN: <strong>${series.tmin[idx].toFixed(2)} °C</strong></div>` : ''}
                `);
            });

            col.addEventListener('mouseleave', () => {
                crosshair.setAttribute('visibility', 'hidden');
                dotTmax.setAttribute('visibility', 'hidden');
                dotTmin.setAttribute('visibility', 'hidden');
                hideTooltip();
            });
        });
    }

    function renderFacetGrid(varKey) {
        const meta = META[varKey];
        captionEl.textContent = `Observed Quarterly ${meta.label} (${meta.unit}) by Region, 2005–2024 (Click any region to inspect 3-in-1)`;

        const W = 250;
        const H = 96;
        const m = { top: 8, right: 8, bottom: 20, left: 36 };
        const pw = W - m.left - m.right;
        const ph = H - m.top - m.bottom;

        const cardsHtml = regionNames.map((regName) => {
            const vals = seriesData.regions[regName][varKey];
            const [lo, hi] = niceRange(Math.min(...vals), Math.max(...vals), varKey === 'rain');
            const xAt = (i) => m.left + (i / (count - 1)) * pw;
            const yAt = (v) => m.top + ph - ((v - lo) / (hi - lo)) * ph;

            const pts = vals.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(' ');
            const areaPts = `${m.left},${m.top + ph} ${pts} ${W - m.right},${m.top + ph}`;
            const mid = (lo + hi) / 2;

            return `
                <div class="facet-tile" data-facet-region="${regName}" title="Click to inspect ${regName} (all 3 variables)">
                    <div class="facet-title">${regName}</div>
                    <svg class="facet-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
                        <line x1="${m.left}" y1="${m.top}" x2="${W - m.right}" y2="${m.top}" stroke="rgba(255,255,255,0.1)"/>
                        <line x1="${m.left}" y1="${m.top + ph / 2}" x2="${W - m.right}" y2="${m.top + ph / 2}" stroke="rgba(255,255,255,0.1)" stroke-dasharray="2 3"/>
                        <line x1="${m.left}" y1="${m.top + ph}" x2="${W - m.right}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.22)"/>
                        <text x="${m.left - 5}" y="${m.top + 8}" text-anchor="end" fill="rgba(220,234,248,0.72)" font-size="9">${hi.toFixed(varKey === 'rain' ? 0 : 1)}</text>
                        <text x="${m.left - 5}" y="${m.top + ph / 2 + 3}" text-anchor="end" fill="rgba(220,234,248,0.72)" font-size="9">${mid.toFixed(varKey === 'rain' ? 0 : 1)}</text>
                        <text x="${m.left - 5}" y="${m.top + ph}" text-anchor="end" fill="rgba(220,234,248,0.72)" font-size="9">${lo.toFixed(varKey === 'rain' ? 0 : 1)}</text>
                        <text x="${m.left}" y="${H - 5}" text-anchor="start" fill="rgba(220,234,248,0.68)" font-size="8.5">2005</text>
                        <text x="${m.left + pw / 2}" y="${H - 5}" text-anchor="middle" fill="rgba(220,234,248,0.68)" font-size="8.5">2015</text>
                        <text x="${W - m.right}" y="${H - 5}" text-anchor="end" fill="rgba(220,234,248,0.68)" font-size="8.5">2024</text>
                        <polygon points="${areaPts}" fill="${meta.fill}"/>
                        <polyline fill="none" stroke="${meta.color}" stroke-width="1.6" stroke-linejoin="round" points="${pts}"/>
                        <circle class="facet-hover-dot" cx="0" cy="0" r="3.4" fill="#ffffff" stroke="${meta.color}" stroke-width="1.8" visibility="hidden"/>
                    </svg>
                </div>
            `;
        }).join('');

        stage.innerHTML = `<div class="facet-grid">${cardsHtml}</div>`;

        stage.querySelectorAll('.facet-tile').forEach((tile) => {
            const regName = tile.dataset.facetRegion;
            const vals = seriesData.regions[regName][varKey];
            const [lo, hi] = niceRange(Math.min(...vals), Math.max(...vals), varKey === 'rain');
            const svg = tile.querySelector('svg');
            const dot = tile.querySelector('.facet-hover-dot');

            svg.addEventListener('mousemove', (e) => {
                const rect = svg.getBoundingClientRect();
                const relX = ((e.clientX - rect.left) / rect.width) * W;
                const frac = Math.max(0, Math.min(1, (relX - m.left) / pw));
                const idx = Math.round(frac * (count - 1));
                const cx = m.left + (idx / (count - 1)) * pw;
                const cy = m.top + ph - ((vals[idx] - lo) / (hi - lo)) * ph;

                dot.setAttribute('cx', cx.toFixed(1));
                dot.setAttribute('cy', cy.toFixed(1));
                dot.setAttribute('visibility', 'visible');

                showTooltip(e.clientX, e.clientY, `
                    <div class="tt-head">${regName} &bull; <strong>${periods[idx]}</strong></div>
                    <div class="tt-row"><span class="tt-dot" style="background:${meta.color}"></span>${meta.label}: <strong>${vals[idx].toFixed(2)} ${meta.unit}</strong></div>
                `);
            });

            svg.addEventListener('mouseleave', () => {
                dot.setAttribute('visibility', 'hidden');
                hideTooltip();
            });

            tile.addEventListener('click', (e) => {
                e.stopPropagation();
                selectedRegion = regName;
                regionSelect.value = regName;
                activeMode = 'combined';
                hideTooltip();
                render();
            });
        });
    }

    function renderROutput() {
        const fig = R_FIGURES[activeRFig] || R_FIGURES.combined;
        captionEl.textContent = fig.caption;
        rButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.rFig === activeRFig));
        stage.innerHTML = `
            <div class="r-proof-stage">
                <img class="r-proof-img" src="${fig.src}" alt="${fig.alt}">
            </div>
        `;
    }

    function render() {
        modeButtons.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.chartMode === activeMode));
        if (legendWrap) {
            legendWrap.hidden = activeMode !== 'combined';
        }
        if (rSubcontrols) {
            rSubcontrols.hidden = activeMode !== 'r_output';
        }
        hideTooltip();
        if (activeMode === 'combined') {
            renderCombinedChart();
        } else if (activeMode === 'r_output') {
            renderROutput();
        } else {
            renderFacetGrid(activeMode);
        }
    }

    rButtons.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            activeRFig = btn.dataset.rFig;
            if (activeMode === 'r_output') renderROutput();
        });
    });

    modeButtons.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            activeMode = btn.dataset.chartMode;
            render();
        });
    });

    regionSelect.addEventListener('change', (e) => {
        selectedRegion = e.target.value;
        render();
    });

    regionSelect.addEventListener('click', (e) => e.stopPropagation());

    seriesToggles.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const key = btn.dataset.seriesToggle;
            const activeCount = Object.values(visibleSeries).filter(Boolean).length;
            if (visibleSeries[key] && activeCount <= 1) return;
            visibleSeries[key] = !visibleSeries[key];
            btn.classList.toggle('is-off', !visibleSeries[key]);
            render();
        });
    });

    render();
};
