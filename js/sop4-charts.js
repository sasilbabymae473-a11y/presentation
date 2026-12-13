/**
 * SOP 4 Interactive Visualizations & Philippine LISA Maps (2005-2024)
 * - Figure 4.5: Global Moran's I Temporal Trends (2005-2024, KNN-2 vs KNN-3, 80 quarters)
 * - Figure 4.6: LISA Quadrant Distribution Comparison (KNN-2 vs KNN-3)
 * - Interactive 16-Region Philippine LISA Maps (2023 Q1, KNN-2 / KNN-3) + Figures 4.1-4.4
 */

(function () {
    const tooltip = () => document.getElementById('sop1ChartTooltip');

    function showTooltip(clientX, clientY, html) {
        const tt = tooltip();
        if (!tt) return;
        tt.innerHTML = html;
        tt.hidden = false;
        const pad = 14;
        const rect = tt.getBoundingClientRect();
        let left = clientX + pad;
        let top = clientY - rect.height - 10;
        if (left + rect.width > window.innerWidth - 12) left = clientX - rect.width - pad;
        if (top < 12) top = clientY + 18;
        tt.style.left = `${left}px`;
        tt.style.top = `${top}px`;
    }

    function hideTooltip() {
        const tt = tooltip();
        if (tt) tt.hidden = true;
    }

    // ----------------------------------------------------------------------
    // Figure 4.5: Temporal Trends in Global Moran's I (2005-2024)
    // ----------------------------------------------------------------------
    window.initSop4Fig45 = function initSop4Fig45() {
        const gs = window.SOP4_DATA?.globalSeries;
        const card = document.getElementById('sop4-fig45');
        if (!gs || !card) return;

        const stage = card.querySelector('[data-role="s45-stage"]');
        const captionEl = card.querySelector('[data-role="s45-caption"]');
        const btns = Array.from(card.querySelectorAll('[data-s45-mode]'));
        if (!stage) return;

        const VARS = {
            rainfall: 'Rainfall',
            rice: 'Rice Production',
            tmax: 'TMAX',
            tmin: 'TMIN'
        };

        let activeMode = 'ALL'; // 'ALL' | 'rainfall' | 'rice' | 'tmax' | 'tmin' | 'R_IMG'

        function buildSeriesSvg(vk, compact) {
            const k2 = gs[vk]?.KNN2 || [];
            const k3 = gs[vk]?.KNN3 || [];
            const W = compact ? 470 : 940;
            const H = compact ? 236 : 365;
            const m = compact
                ? { top: 24, right: 14, bottom: 26, left: 42 }
                : { top: 30, right: 24, bottom: 38, left: 54 };
            const pw = W - m.left - m.right;
            const ph = H - m.top - m.bottom;

            const allI = [...k2, ...k3].map((d) => d.I);
            let minY = Math.min(-0.35, ...allI);
            let maxY = Math.max(0.55, ...allI);
            const span = Math.max(maxY - minY, 0.2);
            minY -= span * 0.08;
            maxY += span * 0.08;

            const n = Math.max(k2.length, k3.length, 1);
            const xAt = (i) => m.left + (i / Math.max(n - 1, 1)) * pw;
            const yAt = (v) => m.top + ((maxY - v) / (maxY - minY)) * ph;

            let gridSvg = '';
            const yTicks = [-0.4, -0.2, 0, 0.2, 0.4, 0.6];
            yTicks.forEach((yv) => {
                if (yv < minY || yv > maxY) return;
                const yy = yAt(yv);
                const isZero = Math.abs(yv) < 1e-9;
                gridSvg += `<line x1="${m.left}" y1="${yy.toFixed(1)}" x2="${(W - m.right).toFixed(1)}" y2="${yy.toFixed(1)}" stroke="${isZero ? 'rgba(255,255,255,0.48)' : 'rgba(255,255,255,0.1)'}" stroke-width="${isZero ? 1.2 : 1}" ${isZero ? 'stroke-dasharray="4 3"' : ''}/>`;
                gridSvg += `<text x="${m.left - 6}" y="${(yy + 3.2).toFixed(1)}" text-anchor="end" fill="#b8d0e8" font-size="${compact ? 8.5 : 10.5}" font-family="Inter,sans-serif">${yv.toFixed(1)}</text>`;
            });

            // Year ticks (2005, 2010, 2015, 2020, 2024)
            [0, 20, 40, 60, 79].forEach((idx) => {
                const pt = k2[idx] || k3[idx];
                if (!pt) return;
                const gx = xAt(idx);
                gridSvg += `<line x1="${gx.toFixed(1)}" y1="${m.top}" x2="${gx.toFixed(1)}" y2="${(H - m.bottom).toFixed(1)}" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>`;
                gridSvg += `<text x="${gx.toFixed(1)}" y="${(H - m.bottom + (compact ? 14 : 18)).toFixed(1)}" text-anchor="middle" fill="#b8d0e8" font-size="${compact ? 8.5 : 10.5}" font-family="Inter,sans-serif">${pt.yr}</text>`;
            });

            const pts2 = k2.map((d, i) => `${xAt(i).toFixed(1)},${yAt(d.I).toFixed(1)}`).join(' ');
            const pts3 = k3.map((d, i) => `${xAt(i).toFixed(1)},${yAt(d.I).toFixed(1)}`).join(' ');

            let sigDots = '';
            k2.forEach((d, i) => {
                if (d.sigRaw) sigDots += `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(d.I).toFixed(1)}" r="${compact ? 2.4 : 3.2}" fill="#78beff" stroke="#0d2238" stroke-width="0.9"/>`;
            });
            k3.forEach((d, i) => {
                if (d.sigRaw) sigDots += `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(d.I).toFixed(1)}" r="${compact ? 2.4 : 3.2}" fill="#ffb074" stroke="#0d2238" stroke-width="0.9"/>`;
            });

            const colW = pw / n;
            let hitCols = '';
            for (let i = 0; i < n; i++) {
                const hx = xAt(i) - colW / 2;
                hitCols += `<rect class="s45-hit" data-vk="${vk}" data-idx="${i}" x="${hx.toFixed(1)}" y="${m.top}" width="${Math.max(colW, 4).toFixed(1)}" height="${ph.toFixed(1)}" fill="transparent" style="cursor:crosshair;"/>`;
            }

            const sig2 = k2.filter((d) => d.sigRaw).length;
            const sig3 = k3.filter((d) => d.sigRaw).length;
            return `
                <svg class="hm-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Global Moran's I temporal trend for ${VARS[vk]}">
                    <text x="${m.left}" y="${compact ? 15 : 19}" fill="#ffffff" font-size="${compact ? 11.5 : 14}" font-weight="700" font-family="Outfit,sans-serif">${VARS[vk]}</text>
                    <text x="${W - m.right}" y="${compact ? 15 : 19}" text-anchor="end" fill="#9fd0ff" font-size="${compact ? 9 : 11}" font-weight="600" font-family="Inter,sans-serif">Raw p&lt;0.05: KNN-2 (${sig2}/80) &bull; KNN-3 (${sig3}/80)</text>
                    ${gridSvg}
                    <polyline fill="none" stroke="#78beff" stroke-width="${compact ? 1.5 : 2}" points="${pts2}"/>
                    <polyline fill="none" stroke="#ffb074" stroke-width="${compact ? 1.5 : 2}" points="${pts3}"/>
                    ${sigDots}
                    ${hitCols}
                </svg>
            `;
        }

        function render() {
            hideTooltip();
            btns.forEach((b) => b.classList.toggle('is-active', b.dataset.s45Mode === activeMode));

            if (captionEl) {
                captionEl.textContent = activeMode === 'ALL'
                    ? "Temporal Trends in Global Moran's I (2005–2024): KNN-2 vs KNN-3 (All 4 Variables)"
                    : activeMode === 'R_IMG'
                        ? "Original R Plot — Temporal Trends in Global Moran's I, 2005–2024"
                        : `Temporal Trends in Global Moran's I (2005–2024): ${VARS[activeMode]}`;
            }

            if (activeMode === 'R_IMG') {
                stage.innerHTML = `
                    <div class="r-proof-stage">
                        <img class="r-proof-img" src="assets/sop4/SOP4_Global_MoransI_Temporal_Trends.png" alt="Original R Temporal Trends in Global Moran's I">
                    </div>
                `;
                return;
            }

            if (activeMode === 'ALL') {
                stage.innerHTML = `
                    <div class="hm-grid-2x2">
                        ${['rainfall', 'rice', 'tmax', 'tmin'].map((vk) => `<div class="hm-panel">${buildSeriesSvg(vk, true)}</div>`).join('')}
                    </div>
                `;
            } else {
                stage.innerHTML = `<div class="hm-single-wrap">${buildSeriesSvg(activeMode, false)}</div>`;
            }

            stage.querySelectorAll('.s45-hit').forEach((el) => {
                el.addEventListener('mousemove', (e) => {
                    const vk = el.dataset.vk;
                    const idx = Number(el.dataset.idx);
                    const d2 = gs[vk]?.KNN2?.[idx];
                    const d3 = gs[vk]?.KNN3?.[idx];
                    if (!d2 && !d3) return;
                    const lbl = (d2 || d3).label;
                    showTooltip(e.clientX, e.clientY, `
                        <div class="tt-head">${VARS[vk]} &bull; ${lbl}</div>
                        ${d2 ? `<div class="tt-row"><span class="tt-dot" style="background:#78beff"></span>KNN-2: I = <strong>${d2.I.toFixed(4)}</strong> (p = ${d2.p}, p<sub>BH</sub> = ${d2.pBh})</div>` : ''}
                        ${d3 ? `<div class="tt-row"><span class="tt-dot" style="background:#ffb074"></span>KNN-3: I = <strong>${d3.I.toFixed(4)}</strong> (p = ${d3.p}, p<sub>BH</sub> = ${d3.pBh})</div>` : ''}
                    `);
                });
                el.addEventListener('mouseleave', hideTooltip);
            });
        }

        btns.forEach((btn) => btn.addEventListener('click', (e) => {
            e.stopPropagation();
            activeMode = btn.dataset.s45Mode;
            render();
        }));

        render();
    };

    // ----------------------------------------------------------------------
    // Figure 4.6: Distribution of LISA Quadrant Classifications (KNN-2 vs KNN-3)
    // ----------------------------------------------------------------------
    window.initSop4Fig46 = function initSop4Fig46() {
        const t44 = window.SOP4_DATA?.tables?.[3];
        const card = document.getElementById('sop4-fig46');
        if (!t44 || !card) return;

        const stage = card.querySelector('[data-role="s46-stage"]');
        const captionEl = card.querySelector('[data-role="s46-caption"]');
        const btns = Array.from(card.querySelectorAll('[data-s46-mode]'));
        if (!stage) return;

        // Parse Table 4.4 rows: [variable, knn, quadrant, observations, raw_sig, bh_sig, mean_I, min_p, min_bh_p, total, pct]
        const records = t44.rows.map((r) => ({
            varRaw: r[0],
            key: r[0].toLowerCase().includes('rice') ? 'rice' : r[0].toLowerCase(),
            knn: r[1].toUpperCase(),
            quadrant: r[2],
            obs: Number(r[3]),
            rawSig: Number(r[4]),
            bhSig: Number(r[5]),
            pct: Number(r[10])
        }));

        const VARS = {
            rainfall: 'Rainfall',
            rice: 'Rice Production',
            tmax: 'TMAX',
            tmin: 'TMIN'
        };
        const QUADS = ['High-High', 'Low-Low', 'High-Low', 'Low-High'];
        let activeMode = 'ALL'; // 'ALL' | 'R_IMG'

        function buildQuadSvg(vk, compact) {
            const W = compact ? 470 : 900;
            const H = compact ? 228 : 340;
            const m = { top: 26, right: 16, bottom: 36, left: 44 };
            const pw = W - m.left - m.right;
            const ph = H - m.top - m.bottom;

            const rows = records.filter((r) => r.key === vk);
            const maxPct = Math.max(50, ...rows.map((r) => r.pct)) * 1.1;
            const yAt = (v) => m.top + ph - (v / maxPct) * ph;

            let grid = '';
            [0, 15, 30, 45].forEach((yv) => {
                if (yv > maxPct) return;
                const yy = yAt(yv);
                grid += `<line x1="${m.left}" y1="${yy.toFixed(1)}" x2="${(W - m.right).toFixed(1)}" y2="${yy.toFixed(1)}" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>`;
                grid += `<text x="${m.left - 6}" y="${(yy + 3).toFixed(1)}" text-anchor="end" fill="#b8d0e8" font-size="9" font-family="Inter,sans-serif">${yv}%</text>`;
            });

            const grpW = pw / QUADS.length;
            const barW = Math.min(28, grpW * 0.28);
            let bars = '';
            QUADS.forEach((q, qi) => {
                const cx = m.left + (qi + 0.5) * grpW;
                const d2 = rows.find((r) => r.knn === 'KNN2' && r.quadrant === q);
                const d3 = rows.find((r) => r.knn === 'KNN3' && r.quadrant === q);
                if (d2) {
                    const y2 = yAt(d2.pct);
                    const h2 = m.top + ph - y2;
                    bars += `<rect class="s46-bar" data-vk="${vk}" data-knn="KNN-2" data-q="${q}" data-obs="${d2.obs}" data-pct="${d2.pct.toFixed(2)}" data-raw="${d2.rawSig}" x="${(cx - barW - 2).toFixed(1)}" y="${y2.toFixed(1)}" width="${barW.toFixed(1)}" height="${h2.toFixed(1)}" rx="3" fill="#78beff" style="cursor:pointer;"/>`;
                    bars += `<text x="${(cx - barW / 2 - 2).toFixed(1)}" y="${(y2 - 4).toFixed(1)}" text-anchor="middle" fill="#cfe6ff" font-size="8.5" font-family="Inter,sans-serif">${d2.pct.toFixed(1)}%</text>`;
                }
                if (d3) {
                    const y3 = yAt(d3.pct);
                    const h3 = m.top + ph - y3;
                    bars += `<rect class="s46-bar" data-vk="${vk}" data-knn="KNN-3" data-q="${q}" data-obs="${d3.obs}" data-pct="${d3.pct.toFixed(2)}" data-raw="${d3.rawSig}" x="${(cx + 2).toFixed(1)}" y="${y3.toFixed(1)}" width="${barW.toFixed(1)}" height="${h3.toFixed(1)}" rx="3" fill="#ffb074" style="cursor:pointer;"/>`;
                    bars += `<text x="${(cx + barW / 2 + 2).toFixed(1)}" y="${(y3 - 4).toFixed(1)}" text-anchor="middle" fill="#ffd7b8" font-size="8.5" font-family="Inter,sans-serif">${d3.pct.toFixed(1)}%</text>`;
                }
                bars += `<text x="${cx.toFixed(1)}" y="${H - 14}" text-anchor="middle" fill="#e6f0fb" font-size="10" font-weight="600" font-family="Inter,sans-serif">${q}</text>`;
            });

            return `
                <svg class="hm-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="LISA quadrant distribution for ${VARS[vk]}">
                    <text x="${m.left}" y="16" fill="#ffffff" font-size="12" font-weight="700" font-family="Outfit,sans-serif">${VARS[vk]} (1,280 Local Tests each)</text>
                    ${grid}
                    ${bars}
                </svg>
            `;
        }

        function render() {
            hideTooltip();
            btns.forEach((b) => b.classList.toggle('is-active', b.dataset.s46Mode === activeMode));
            if (captionEl) {
                captionEl.textContent = activeMode === 'R_IMG'
                    ? 'Original R Plot — Distribution of LISA Quadrant Classifications Under KNN-2 and KNN-3'
                    : 'Distribution of LISA Quadrant Classifications Under KNN-2 vs KNN-3 (All 4 Variables)';
            }

            if (activeMode === 'R_IMG') {
                stage.innerHTML = `
                    <div class="r-proof-stage">
                        <img class="r-proof-img" src="assets/sop4/SOP4_LISA_Quadrant_Distribution_KNN_Comparison.png" alt="LISA Quadrant Distribution KNN Comparison">
                    </div>
                `;
                return;
            }

            stage.innerHTML = `
                <div class="hm-grid-2x2">
                    ${['rainfall', 'rice', 'tmax', 'tmin'].map((vk) => `<div class="hm-panel">${buildQuadSvg(vk, true)}</div>`).join('')}
                </div>
            `;

            stage.querySelectorAll('.s46-bar').forEach((el) => {
                el.addEventListener('mousemove', (e) => {
                    showTooltip(e.clientX, e.clientY, `
                        <div class="tt-head">${VARS[el.dataset.vk]} &bull; ${el.dataset.q} (${el.dataset.knn})</div>
                        <div class="tt-row">Observations: <strong>${el.dataset.obs} / 1,280 (${el.dataset.pct}%)</strong></div>
                        <div class="tt-row">Raw Significant (p &lt; 0.05): <strong>${el.dataset.raw}</strong></div>
                    `);
                });
                el.addEventListener('mouseleave', hideTooltip);
            });
        }

        btns.forEach((btn) => btn.addEventListener('click', (e) => {
            e.stopPropagation();
            activeMode = btn.dataset.s46Mode;
            render();
        }));

        render();
    };

    // ----------------------------------------------------------------------
    // Interactive 16-Region Philippine LISA Maps (2023 Q1) + Original Figures 4.1-4.4
    // ----------------------------------------------------------------------
    window.initSop4LisaMaps = function initSop4LisaMaps() {
        const geo = window.PH_REGION_MAP;
        const mapData = window.SOP4_DATA?.lisaMap2023Q1;
        const card = document.getElementById('sop4-lisa-maps');
        if (!geo || !mapData || !card) return;

        const stage = card.querySelector('[data-role="s4m-stage"]');
        const captionEl = card.querySelector('[data-role="s4m-caption"]');
        const knnGroup = card.querySelector('[data-role="s4m-knn-group"]');
        const modeBtns = Array.from(card.querySelectorAll('[data-s4m-mode]'));
        const knnBtns = Array.from(card.querySelectorAll('[data-s4m-knn]'));
        if (!stage) return;

        const PH_TO_LISA = {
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

        const SHORT_REG = {
            'BARMM': 'BARMM', 'CAR': 'CAR', 'Region I': 'I', 'Region II': 'II',
            'Region III': 'III', 'CALABARZON': 'IV-A', 'MIMAROPA': 'IV-B',
            'Region V': 'V', 'Region VI': 'VI', 'Region VII': 'VII',
            'Region VIII': 'VIII', 'Region IX': 'IX', 'Region X': 'X',
            'Region XI': 'XI', 'Region XII': 'XII', 'Region XIII': 'XIII'
        };

        const VARS = {
            rainfall: 'Rainfall',
            rice: 'Rice Production',
            tmax: 'TMAX',
            tmin: 'TMIN'
        };

        const R_FIGURES = {
            FIG41: { src: 'assets/sop4/SOP4_Rainfall_LISA_KNN2_2023_Q1.png', title: 'Original R Map — Rainfall LISA Map under KNN-2, 2023 Q1' },
            FIG42: { src: 'assets/sop4/SOP4_Rainfall_LISA_KNN3_2023_Q1.png', title: 'Original R Map — Rainfall LISA Map under KNN-3, 2023 Q1' },
            FIG43: { src: 'assets/sop4/SOP4_Four_Variable_LISA_Maps_KNN2_2023_Q1.png', title: 'Original R Map — Four-Variable LISA Maps under KNN-2, 2023 Q1' },
            FIG44: { src: 'assets/sop4/SOP4_Four_Variable_LISA_Maps_KNN3_2023_Q1.png', title: 'Original R Map — Four-Variable LISA Maps under KNN-3, 2023 Q1' }
        };

        let activeMode = 'ALL'; // 'ALL' | 'rainfall' | 'rice' | 'tmax' | 'tmin' | 'FIG41' | 'FIG42' | 'FIG43' | 'FIG44'
        let activeKnn = 'KNN3'; // 'KNN3' | 'KNN2'

        function styleForLISA(rec) {
            if (!rec) return { fill: '#475569', stroke: '#e2e8f0', sw: 0.7, op: 0.6 };
            if (rec.sigBh && rec.quadrant === 'Low-Low') {
                return { fill: '#2563eb', stroke: '#fde047', sw: 2.2, op: 1.0 };
            }
            if (rec.sigBh && rec.quadrant === 'High-High') {
                return { fill: '#dc2626', stroke: '#fde047', sw: 2.2, op: 1.0 };
            }
            switch (rec.quadrant) {
                case 'High-High': return { fill: '#ef4444', stroke: '#0f172a', sw: 0.75, op: 0.84 };
                case 'Low-Low': return { fill: '#3b82f6', stroke: '#0f172a', sw: 0.75, op: 0.76 };
                case 'High-Low': return { fill: '#f59e0b', stroke: '#0f172a', sw: 0.75, op: 0.8 };
                case 'Low-High': return { fill: '#93c5fd', stroke: '#0f172a', sw: 0.75, op: 0.76 };
                default: return { fill: '#64748b', stroke: '#0f172a', sw: 0.7, op: 0.7 };
            }
        }

        function buildMapSvg(vk, knnKey, showLabels) {
            const lookup = mapData[knnKey]?.[vk] || {};
            const paths = Object.entries(geo.regions).map(([geoName, g]) => {
                const lisaName = PH_TO_LISA[geoName] || geoName;
                const rec = lookup[lisaName];
                const st = styleForLISA(rec);
                return `
                    <path class="s4m-region" data-vk="${vk}" data-knn="${knnKey}" data-geo="${geoName}" data-lisa="${lisaName}"
                        d="${g.d}" fill="${st.fill}" fill-opacity="${st.op}" stroke="${st.stroke}" stroke-width="${st.sw}"
                        stroke-linejoin="round" style="cursor:pointer;"/>
                `;
            }).join('');

            const labels = showLabels ? Object.entries(geo.regions).map(([geoName, g]) => `
                <text x="${g.cx}" y="${g.cy}" text-anchor="middle" dominant-baseline="central" fill="#ffffff"
                    stroke="#0b1b2e" stroke-width="2.4" paint-order="stroke" font-size="10.5" font-weight="700"
                    font-family="Inter,sans-serif" pointer-events="none">${SHORT_REG[geoName] || geoName}</text>
            `).join('') : '';

            const bhCount = Object.values(lookup).filter((r) => r.sigBh).length;
            const bhNote = bhCount > 0 ? ` • ${bhCount} BH-Sig Cluster(s)` : ' • 0 BH-Sig';
            return `
                <svg class="hm-svg" viewBox="0 0 ${geo.width} ${geo.height}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Philippine 16-region LISA map for ${VARS[vk]} (${knnKey})">
                    <text x="12" y="20" fill="#ffffff" font-size="15" font-weight="700" font-family="Outfit,sans-serif">${VARS[vk]} (${knnKey.replace('KNN', 'KNN-')})</text>
                    <text x="12" y="36" fill="#9fd0ff" font-size="11.5" font-weight="600" font-family="Inter,sans-serif">2023 Q1${bhNote}</text>
                    ${paths}
                    ${labels}
                </svg>
            `;
        }

        function render() {
            hideTooltip();
            modeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s4mMode === activeMode));
            knnBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s4mKnn === activeKnn));

            const isRFig = activeMode.startsWith('FIG');
            if (knnGroup) knnGroup.hidden = isRFig;

            if (isRFig) {
                const rf = R_FIGURES[activeMode];
                if (captionEl) captionEl.textContent = rf.title;
                stage.innerHTML = `
                    <div class="r-proof-stage">
                        <img class="r-proof-img" src="${rf.src}" alt="${rf.title}">
                    </div>
                `;
                return;
            }

            const knnLabel = activeKnn.replace('KNN', 'KNN-');
            if (captionEl) {
                captionEl.textContent = activeMode === 'ALL'
                    ? `Interactive Philippine LISA Cluster Maps (16 Regions, 2023 Q1) — ${knnLabel}`
                    : `Interactive Philippine LISA Cluster Map — ${VARS[activeMode]} (2023 Q1, ${knnLabel})`;
            }

            if (activeMode === 'ALL') {
                stage.innerHTML = `
                    <div class="lisa-map-4grid">
                        ${['rainfall', 'rice', 'tmax', 'tmin'].map((vk) => `<div class="lisa-map-panel">${buildMapSvg(vk, activeKnn, true)}</div>`).join('')}
                    </div>
                `;
            } else {
                const rows = Object.values(mapData[activeKnn]?.[activeMode] || {});
                rows.sort((a, b) => Number(b.sigBh) - Number(a.sigBh) || a.p - b.p);
                stage.innerHTML = `
                    <div class="lisa-map-split">
                        <div class="lisa-map-panel lisa-map-panel--single">${buildMapSvg(activeMode, activeKnn, true)}</div>
                        <div class="lisa-map-sidebar">
                            <h4 class="table-caption" style="margin-bottom:8px;">${VARS[activeMode]} Regions (${knnLabel}, 2023 Q1)</h4>
                            <div class="table-scroll" style="max-height: 360px;">
                                <table class="data-table data-table--compact">
                                    <thead>
                                        <tr>
                                            <th>Region</th>
                                            <th>Quadrant</th>
                                            <th class="num">Local I</th>
                                            <th class="num">p<sub>BH</sub></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${rows.map((r) => `
                                            <tr>
                                                <td class="cell-region">${r.region.replace(' CALABARZON', '').replace(' MIMAROPA', '')}</td>
                                                <td>${r.sigBh ? `<strong>${r.quadrant} ★</strong>` : r.quadrant}</td>
                                                <td class="num">${r.localI.toFixed(3)}</td>
                                                <td class="num ${r.sigBh ? 'cell-peak' : ''}">${r.pBh.toFixed(4)}</td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                `;
            }

            stage.querySelectorAll('.s4m-region').forEach((el) => {
                el.addEventListener('mousemove', (e) => {
                    const rec = mapData[el.dataset.knn]?.[el.dataset.vk]?.[el.dataset.lisa];
                    if (!rec) return;
                    showTooltip(e.clientX, e.clientY, `
                        <div class="tt-head">${rec.region} &bull; ${VARS[el.dataset.vk]} (${el.dataset.knn.replace('KNN', 'KNN-')}, 2023 Q1)</div>
                        <div class="tt-row">Category: <strong>${rec.category}</strong></div>
                        <div class="tt-row">Local Moran's I: <strong>${rec.localI}</strong> &bull; Z = <strong>${rec.z}</strong></div>
                        <div class="tt-row">Permutation p = <strong>${rec.p}</strong> &bull; BH p = <strong>${rec.pBh}</strong></div>
                    `);
                });
                el.addEventListener('mouseleave', hideTooltip);
            });
        }

        modeBtns.forEach((btn) => btn.addEventListener('click', (e) => {
            e.stopPropagation();
            activeMode = btn.dataset.s4mMode;
            render();
        }));

        knnBtns.forEach((btn) => btn.addEventListener('click', (e) => {
            e.stopPropagation();
            activeKnn = btn.dataset.s4mKnn;
            render();
        }));

        render();
    };

    // ----------------------------------------------------------------------
    // Global Moran's I Spatial Weights & Mean I Philippine Visual Map (#sop4-t42)
    // ----------------------------------------------------------------------
    window.initSop4GlobalMap = function initSop4GlobalMap() {
        const geo = window.PH_REGION_MAP;
        const tbl = window.SOP4_DATA?.tables?.[1];
        const card = document.getElementById('sop4-t42');
        if (!geo || !tbl || !card) return;

        const tableWrap = card.querySelector('[data-role="s42-table-wrap"]');
        const mapStage = card.querySelector('[data-role="s42-map-stage"]');
        const captionEl = card.querySelector('[data-role="s42-caption"]');
        const knnGroup = card.querySelector('[data-role="s42-knn-group"]');
        const modeBtns = Array.from(card.querySelectorAll('[data-s42-mode]'));
        const knnBtns = Array.from(card.querySelectorAll('[data-s42-knn]'));
        if (!tableWrap || !mapStage) return;

        const SHORT_REG = {
            'BARMM': 'BARMM', 'CAR': 'CAR', 'Region I': 'I', 'Region II': 'II',
            'Region III': 'III', 'CALABARZON': 'IV-A', 'MIMAROPA': 'IV-B',
            'Region V': 'V', 'Region VI': 'VI', 'Region VII': 'VII',
            'Region VIII': 'VIII', 'Region IX': 'IX', 'Region X': 'X',
            'Region XI': 'XI', 'Region XII': 'XII', 'Region XIII': 'XIII'
        };

        const VARS_ORDER = [
            { key: 'Rainfall', label: 'Rainfall', accent: '#35A7D6' },
            { key: 'Rice_Production', label: 'Rice Production', accent: '#E2A23B' },
            { key: 'TMAX', label: 'TMAX', accent: '#8B83D9' },
            { key: 'TMIN', label: 'TMIN', accent: '#36B99A' }
        ];

        let activeMode = 'table';
        let activeKnn = 'KNN-2';

        function computeSymmetricKnn(kVal) {
            const entries = Object.entries(geo.regions);
            const adj = {};
            entries.forEach(([name]) => { adj[name] = new Set(); });
            entries.forEach(([r1, g1]) => {
                const dists = entries
                    .filter(([r2]) => r2 !== r1)
                    .map(([r2, g2]) => ({
                        r2,
                        d: Math.hypot(g1.cx - g2.cx, g1.cy - g2.cy)
                    }))
                    .sort((a, b) => a.d - b.d)
                    .slice(0, kVal);
                dists.forEach(({ r2 }) => {
                    adj[r1].add(r2);
                    adj[r2].add(r1);
                });
            });
            const edges = [];
            const seen = new Set();
            Object.entries(adj).forEach(([a, setB]) => {
                setB.forEach((b) => {
                    const pair = a < b ? `${a}|${b}` : `${b}|${a}`;
                    if (!seen.has(pair)) {
                        seen.add(pair);
                        edges.push([a, b]);
                    }
                });
            });
            return { adj, edges };
        }

        function styleForMeanI(meanI) {
            if (meanI < 0) {
                return { label: 'Negative', desc: 'Dissimilar neighboring values / dispersion tendency', fill: '#2166AC', op: 0.90, line: '#ffffff', edgeStroke: '#0b1b2e' };
            }
            if (meanI < 0.08) {
                return { label: 'Near zero', desc: 'Weak global spatial association', fill: '#D9D9D9', op: 0.88, line: '#1e293b', edgeStroke: '#334155' };
            }
            if (meanI < 0.28) {
                return { label: 'Positive', desc: 'Similar neighboring values / clustering tendency', fill: '#F4A261', op: 0.90, line: '#1e293b', edgeStroke: '#0f172a' };
            }
            return { label: 'Strong positive', desc: 'Stronger positive spatial association', fill: '#C44536', op: 0.92, line: '#ffffff', edgeStroke: '#0b1b2e' };
        }

        function buildPanel(varInfo, knnLabel, graph) {
            const row = tbl.rows.find((r) => r[0] === varInfo.key && r[1] === knnLabel);
            if (!row) return '';
            const totalTests = row[2];
            const rawSig = row[3];
            const bhSig = row[4];
            const meanI = parseFloat(row[5]);
            const minP = row[6];
            const minAdjP = row[7];
            const st = styleForMeanI(meanI);

            const paths = Object.entries(geo.regions).map(([geoName, g]) => `
                <path class="s42-region s4m-region" data-var="${varInfo.key}" data-vlabel="${varInfo.label}" data-knn="${knnLabel}" data-geo="${geoName}"
                    d="${g.d}" fill="${st.fill}" fill-opacity="${st.op}" stroke="${st.edgeStroke}" stroke-width="0.85" stroke-linejoin="round" style="cursor:pointer;"/>
            `).join('');

            const links = graph.edges.map(([a, b]) => {
                const ga = geo.regions[a], gb = geo.regions[b];
                return `<line x1="${ga.cx}" y1="${ga.cy}" x2="${gb.cx}" y2="${gb.cy}" stroke="${st.line}" stroke-opacity="0.76" stroke-width="1.35" pointer-events="none"/>`;
            }).join('');

            const nodes = Object.entries(geo.regions).map(([geoName, g]) => `
                <circle cx="${g.cx}" cy="${g.cy}" r="3.2" fill="#ffffff" stroke="#0b1b2e" stroke-width="1.15" pointer-events="none"/>
                <text x="${g.cx}" y="${g.cy - 6}" text-anchor="middle" fill="#ffffff" stroke="#0b1b2e" stroke-width="2.4" paint-order="stroke"
                    font-size="9.5" font-weight="700" font-family="Inter,sans-serif" pointer-events="none">${SHORT_REG[geoName] || geoName}</text>
            `).join('');

            return `
                <div class="lisa-map-panel" style="border-top: 4px solid ${varInfo.accent}; border-color: ${varInfo.accent}55; border-top-color: ${varInfo.accent};">
                    <svg class="hm-svg" viewBox="0 0 ${geo.width} ${geo.height}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Global Moran's I Philippine spatial map for ${varInfo.label} (${knnLabel})">
                        <text x="12" y="20" fill="${varInfo.accent}" font-size="14.5" font-weight="700" font-family="Outfit,sans-serif">${varInfo.label} (${knnLabel})</text>
                        <text x="12" y="37" fill="#ffffff" font-size="11" font-weight="700" font-family="Inter,sans-serif">Mean I = ${meanI.toFixed(4)} (${st.label})</text>
                        <text x="12" y="52" fill="#cbd5e1" font-size="10.2" font-weight="600" font-family="Inter,sans-serif">Raw Sig: ${rawSig}/${totalTests} &bull; BH Sig: ${bhSig}/${totalTests}</text>
                        ${paths}
                        ${links}
                        ${nodes}
                    </svg>
                </div>
            `;
        }

        function render() {
            hideTooltip();
            modeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s42Mode === activeMode));
            knnBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s42Knn === activeKnn));

            const isMap = activeMode === 'map';
            tableWrap.hidden = isMap;
            mapStage.hidden = !isMap;
            if (knnGroup) knnGroup.hidden = !isMap;

            if (captionEl) {
                captionEl.textContent = isMap
                    ? `Global Moran’s I Philippine Spatial Weights & Mean I Map — 16 Analytical Regions (${activeKnn})`
                    : 'Global Moran’s I Summary by Variable and Spatial Weights';
            }

            if (!isMap) return;

            const kVal = activeKnn === 'KNN-3' ? 3 : 2;
            const graph = computeSymmetricKnn(kVal);

            mapStage.innerHTML = `
                <div class="lisa-map-4grid">
                    ${VARS_ORDER.map((v) => buildPanel(v, activeKnn, graph)).join('')}
                </div>
                <div class="chart-legend" style="margin-top:10px;" aria-label="Global Moran's I Map Legend">
                    <div class="legend-items">
                        <span class="legend-item"><span class="legend-dot" style="background:#2166AC"></span>Negative (&lt; 0.00 &bull; Dispersion tendency)</span>
                        <span class="legend-item"><span class="legend-dot" style="background:#D9D9D9"></span>Near zero (0.00–0.08 &bull; Weak association)</span>
                        <span class="legend-item"><span class="legend-dot" style="background:#F4A261"></span>Positive (0.08–0.28 &bull; Clustering tendency)</span>
                        <span class="legend-item"><span class="legend-dot" style="background:#C44536"></span>Strong positive (&ge; 0.28 &bull; Stronger association)</span>
                        <span class="legend-item hm-leg-note">&bull; Panel bars: Rainfall (#35A7D6), Rice (#E2A23B), TMAX (#8B83D9), TMIN (#36B99A)</span>
                    </div>
                </div>
            `;

            mapStage.querySelectorAll('.s42-region').forEach((el) => {
                el.addEventListener('mousemove', (e) => {
                    const row = tbl.rows.find((r) => r[0] === el.dataset.var && r[1] === el.dataset.knn);
                    if (!row) return;
                    const st = styleForMeanI(parseFloat(row[5]));
                    const neighbors = Array.from(graph.adj[el.dataset.geo] || []).join(', ');
                    showTooltip(e.clientX, e.clientY, `
                        <div class="tt-head">${el.dataset.geo} &bull; ${el.dataset.vlabel} (${el.dataset.knn})</div>
                        <div class="tt-row">Mean Global Moran's I: <strong>${row[5]}</strong> (${st.label} &mdash; ${st.desc})</div>
                        <div class="tt-row">Raw Significant: <strong>${row[3]}/${row[2]}</strong> &bull; BH Significant: <strong>${row[4]}/${row[2]}</strong></div>
                        <div class="tt-row">Min p: <strong>${row[6]}</strong> &bull; Min Adjusted p: <strong>${row[7]}</strong></div>
                        <div class="tt-row">${el.dataset.knn} Neighbors: <strong>${neighbors}</strong></div>
                    `);
                });
                el.addEventListener('mouseleave', hideTooltip);
            });
        }

        modeBtns.forEach((btn) => btn.addEventListener('click', (e) => {
            e.stopPropagation();
            activeMode = btn.dataset.s42Mode;
            render();
        }));

        knnBtns.forEach((btn) => btn.addEventListener('click', (e) => {
            e.stopPropagation();
            activeKnn = btn.dataset.s42Knn;
            render();
        }));

        render();
    };
})();
