/**
 * SOP 1 STL Trend Summary Interactive SVG Chart Renderer
 * Strictly derived from window.SOP1_DATA.table4 (SOP1_Regional_STL_Trend_Summary_2005_2024.csv).
 * Renders:
 *  1) 3-in-1 Combined Trend Difference Chart (Rainfall Δ mm + TMAX Δ °C + TMIN Δ °C across 16 regions)
 *  2) Per-Variable 16-Region Dumbbell + Min-Max Range Chart (Trend 2005 Q1 -> Trend 2024 Q4)
 */

window.initSop1StlSummaryChart = function initSop1StlSummaryChart() {
    const rows = window.SOP1_DATA?.table4;
    const card = document.getElementById('sop1-stl-graphs');
    if (!rows || !card) return;

    const stage = card.querySelector('[data-role="stl-stage"]');
    const captionEl = card.querySelector('[data-role="stl-caption"]');
    const modeButtons = Array.from(card.querySelectorAll('[data-stl-mode]'));
    const sortSelect = card.querySelector('[data-role="stl-sort"]');
    const seriesToggles = Array.from(card.querySelectorAll('[data-stl-toggle]'));
    const combinedControls = card.querySelector('[data-role="stl-combined-controls"]');
    const tooltip = document.getElementById('sop1ChartTooltip');

    if (!stage) return;

    // Group Table 4 rows by region (preserving Table 4's 16-region order)
    const regionOrder = [];
    const byRegion = {};
    rows.forEach((r) => {
        if (!byRegion[r.region]) {
            regionOrder.push(r.region);
            byRegion[r.region] = {};
        }
        byRegion[r.region][r.key] = {
            region: r.region,
            key: r.key,
            variable: r.variable,
            n: r.n,
            t2005: parseFloat(r.t2005),
            t2024: parseFloat(r.t2024),
            diff: parseFloat(r.diff),
            mean: parseFloat(r.mean),
            min: parseFloat(r.min),
            max: parseFloat(r.max),
            dir: r.dir
        };
    });

    const META = {
        rainfall: { label: 'Rainfall', unit: 'mm', color: '#78beff', negColor: '#ffb870', decimals: 2 },
        tmax: { label: 'TMAX', unit: '°C', color: '#ffb074', negColor: '#ff8a8a', decimals: 4 },
        tmin: { label: 'TMIN', unit: '°C', color: '#6ee7b7', negColor: '#ff8a8a', decimals: 4 }
    };

    let activeMode = 'combined'; // 'combined' | 'rainfall' | 'tmax' | 'tmin'
    let sortBy = 'default';
    const visible = { rainfall: true, tmax: true, tmin: true };

    function shortRegion(name) {
        return name
            .replace('REGION IV-A CALABARZON', 'R-IV-A')
            .replace('REGION IV-B MIMAROPA', 'R-IV-B')
            .replace('REGION ', 'R-');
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

    function getSortedRegions(modeKey) {
        const list = [...regionOrder];
        if (sortBy === 'default') return list;
        const key = modeKey === 'combined' ? sortBy : modeKey;
        if (sortBy === 'diff_desc' || sortBy === 'rainfall' || sortBy === 'tmax' || sortBy === 'tmin') {
            list.sort((a, b) => byRegion[b][key].diff - byRegion[a][key].diff);
        }
        return list;
    }

    function renderCombinedDiffChart() {
        captionEl.textContent = 'STL Trend Difference (2024 Q4 − 2005 Q1) Across 16 Regions — Rainfall (mm), TMAX (°C) & TMIN (°C)';
        const regions = getSortedRegions('combined');

        const W = 980;
        const H = 370;
        const m = { top: 24, right: 64, bottom: 54, left: 68 };
        const pw = W - m.left - m.right;
        const ph = H - m.top - m.bottom;

        // Dual Y-axis ranges directly from Table 4 Trend Difference values
        const rainDiffs = regions.map((r) => byRegion[r].rainfall.diff);
        const rMin = Math.min(0, ...rainDiffs);
        const rMax = Math.max(0, ...rainDiffs);
        const rainLo = Math.floor((rMin - 30) / 50) * 50;
        const rainHi = Math.ceil((rMax + 35) / 50) * 50;

        const tempDiffs = [];
        regions.forEach((r) => {
            if (visible.tmax) tempDiffs.push(byRegion[r].tmax.diff);
            if (visible.tmin) tempDiffs.push(byRegion[r].tmin.diff);
        });
        if (tempDiffs.length === 0) {
            regions.forEach((r) => tempDiffs.push(byRegion[r].tmax.diff, byRegion[r].tmin.diff));
        }
        const tMin = Math.min(0, ...tempDiffs);
        const tMax = Math.max(0.2, ...tempDiffs);
        let tempLo = Math.floor(tMin * 5) / 5;
        const tempHi = Math.ceil((tMax + 0.1) * 5) / 5;

        // Align 0 °C baseline with 0 mm baseline whenever rainfall is visible
        if (visible.rainfall && rainLo < 0 && rainHi > 0) {
            tempLo = -tempHi * (-rainLo / rainHi);
        }

        // Map zero-aligned if possible, or clean independent linear scales with explicit zero lines
        const yRain = (v) => m.top + ph - ((v - rainLo) / (rainHi - rainLo)) * ph;
        const yTemp = (v) => m.top + ph - ((v - tempLo) / (tempHi - tempLo)) * ph;
        const slotW = pw / regions.length;
        const xCenter = (i) => m.left + (i + 0.5) * slotW;

        const steps = 5;
        let gridSvg = '';
        for (let s = 0; s <= steps; s++) {
            const frac = s / steps;
            const y = m.top + ph - frac * ph;
            const rTick = (rainLo + (rainHi - rainLo) * frac).toFixed(0);
            const tTick = (tempLo + (tempHi - tempLo) * frac).toFixed(2);
            gridSvg += `<line x1="${m.left}" y1="${y.toFixed(1)}" x2="${W - m.right}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,0.11)" stroke-dasharray="3 4"/>`;
            if (visible.rainfall) {
                gridSvg += `<text x="${m.left - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#9fd0ff" font-size="10.5">${rTick}</text>`;
            }
            if (visible.tmax || visible.tmin) {
                gridSvg += `<text x="${W - m.right + 10}" y="${(y + 4).toFixed(1)}" text-anchor="start" fill="#dbeafe" font-size="10.5">${tTick}°</text>`;
            }
        }

        const rainZeroY = yRain(0);
        const zeroLineSvg = visible.rainfall
            ? `<line x1="${m.left}" y1="${rainZeroY.toFixed(1)}" x2="${W - m.right}" y2="${rainZeroY.toFixed(1)}" stroke="rgba(255,255,255,0.48)" stroke-width="1.2"/>`
            : `<line x1="${m.left}" y1="${yTemp(0).toFixed(1)}" x2="${W - m.right}" y2="${yTemp(0).toFixed(1)}" stroke="rgba(255,255,255,0.48)" stroke-width="1.2"/>`;

        const barW = Math.min(26, slotW * 0.44);
        const barsSvg = visible.rainfall
            ? regions.map((r, i) => {
                const d = byRegion[r].rainfall.diff;
                const yVal = yRain(d);
                const topY = Math.min(yVal, rainZeroY);
                const h = Math.max(2, Math.abs(rainZeroY - yVal));
                const fill = d < 0 ? 'rgba(255, 184, 112, 0.5)' : 'rgba(120, 190, 255, 0.38)';
                const stroke = d < 0 ? '#ffb870' : '#78beff';
                return `<rect x="${(xCenter(i) - barW / 2).toFixed(1)}" y="${topY.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`;
            }).join('')
            : '';

        const tmaxPts = regions.map((r, i) => `${xCenter(i).toFixed(1)},${yTemp(byRegion[r].tmax.diff).toFixed(1)}`).join(' ');
        const tminPts = regions.map((r, i) => `${xCenter(i).toFixed(1)},${yTemp(byRegion[r].tmin.diff).toFixed(1)}`).join(' ');

        const tmaxSvg = visible.tmax
            ? `<polyline fill="none" stroke="${META.tmax.color}" stroke-width="2.4" points="${tmaxPts}"/>` +
              regions.map((r, i) => `<circle cx="${xCenter(i).toFixed(1)}" cy="${yTemp(byRegion[r].tmax.diff).toFixed(1)}" r="4.2" fill="${META.tmax.color}" stroke="#0f253d" stroke-width="1.4"/>`).join('')
            : '';

        const tminSvg = visible.tmin
            ? `<polyline fill="none" stroke="${META.tmin.color}" stroke-width="2.4" points="${tminPts}"/>` +
              regions.map((r, i) => `<circle cx="${xCenter(i).toFixed(1)}" cy="${yTemp(byRegion[r].tmin.diff).toFixed(1)}" r="4.2" fill="${META.tmin.color}" stroke="#0f253d" stroke-width="1.4"/>`).join('')
            : '';

        const xLabelsSvg = regions.map((r, i) => {
            const x = xCenter(i);
            return `<text x="${x.toFixed(1)}" y="${m.top + ph + 18}" text-anchor="end" transform="rotate(-28 ${x.toFixed(1)} ${m.top + ph + 18})" fill="rgba(240,246,255,0.85)" font-size="10.2" font-weight="600">${shortRegion(r)}</text>`;
        }).join('');

        const leftAxisLabel = visible.rainfall
            ? `<text x="16" y="${m.top + ph / 2}" transform="rotate(-90 16 ${m.top + ph / 2})" text-anchor="middle" fill="#78beff" font-size="11.5" font-weight="600">Rainfall Trend Shift (mm)</text>`
            : '';
        const rightAxisLabel = (visible.tmax || visible.tmin)
            ? `<text x="${W - 14}" y="${m.top + ph / 2}" transform="rotate(90 ${W - 14} ${m.top + ph / 2})" text-anchor="middle" fill="#ffd8b4" font-size="11.5" font-weight="600">Temperature Trend Shift (°C)</text>`
            : '';

        const hitsSvg = regions.map((r, i) => {
            const x = m.left + i * slotW;
            return `<rect class="chart-hit-col" data-reg="${r}" x="${x.toFixed(1)}" y="${m.top}" width="${slotW.toFixed(1)}" height="${ph}" fill="transparent"/>`;
        }).join('');

        stage.innerHTML = `
            <div class="combined-chart-wrap">
                <svg class="combined-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="STL Trend Difference Across 16 Regions">
                    ${gridSvg}
                    <line x1="${m.left}" y1="${m.top}" x2="${m.left}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.35)"/>
                    <line x1="${W - m.right}" y1="${m.top}" x2="${W - m.right}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.35)"/>
                    ${zeroLineSvg}
                    ${leftAxisLabel}
                    ${rightAxisLabel}
                    ${barsSvg}
                    ${tmaxSvg}
                    ${tminSvg}
                    ${xLabelsSvg}
                    ${hitsSvg}
                </svg>
            </div>
        `;

        stage.querySelectorAll('.chart-hit-col').forEach((col) => {
            col.addEventListener('mousemove', (e) => {
                const reg = col.dataset.reg;
                const dRain = byRegion[reg].rainfall;
                const dTmax = byRegion[reg].tmax;
                const dTmin = byRegion[reg].tmin;
                const fmtDiff = (v, dec) => `${v >= 0 ? '+' : ''}${v.toFixed(dec)}`;

                showTooltip(e.clientX, e.clientY, `
                    <div class="tt-head"><strong>${reg}</strong> &bull; STL Trend Shift</div>
                    ${visible.rainfall ? `<div class="tt-row"><span class="tt-dot" style="background:${dRain.diff < 0 ? META.rainfall.negColor : META.rainfall.color}"></span>Rainfall &Delta;: <strong>${fmtDiff(dRain.diff, 2)} mm</strong> (${dRain.t2005.toFixed(1)} &rarr; ${dRain.t2024.toFixed(1)})</div>` : ''}
                    ${visible.tmax ? `<div class="tt-row"><span class="tt-dot" style="background:${META.tmax.color}"></span>TMAX &Delta;: <strong>${fmtDiff(dTmax.diff, 4)} °C</strong> (${dTmax.t2005.toFixed(2)} &rarr; ${dTmax.t2024.toFixed(2)})</div>` : ''}
                    ${visible.tmin ? `<div class="tt-row"><span class="tt-dot" style="background:${META.tmin.color}"></span>TMIN &Delta;: <strong>${fmtDiff(dTmin.diff, 4)} °C</strong> (${dTmin.t2005.toFixed(2)} &rarr; ${dTmin.t2024.toFixed(2)})</div>` : ''}
                `);
            });
            col.addEventListener('mouseleave', hideTooltip);
        });
    }

    function renderDumbbellChart(varKey) {
        const meta = META[varKey];
        captionEl.textContent = `STL Trend Range & Shift (2005 Q1 → 2024 Q4) — ${meta.label} (${meta.unit}) Across 16 Regions`;

        const regions = [...regionOrder];
        if (sortBy !== 'default') {
            regions.sort((a, b) => byRegion[b][varKey].diff - byRegion[a][varKey].diff);
        }

        const W = 980;
        const H = 408;
        const m = { top: 26, right: 108, bottom: 26, left: 172 };
        const pw = W - m.left - m.right;
        const ph = H - m.top - m.bottom;

        const allLo = Math.min(...regions.map((r) => byRegion[r][varKey].min));
        const allHi = Math.max(...regions.map((r) => byRegion[r][varKey].max));
        const span = allHi - allLo;
        const xLo = varKey === 'rainfall' ? Math.floor((allLo - span * 0.06) / 50) * 50 : Math.floor((allLo - span * 0.06) * 2) / 2;
        const xHi = varKey === 'rainfall' ? Math.ceil((allHi + span * 0.06) / 50) * 50 : Math.ceil((allHi + span * 0.06) * 2) / 2;
        const xAt = (v) => m.left + ((v - xLo) / (xHi - xLo)) * pw;

        const steps = 5;
        let gridSvg = '';
        for (let s = 0; s <= steps; s++) {
            const frac = s / steps;
            const x = m.left + frac * pw;
            const tick = (xLo + (xHi - xLo) * frac).toFixed(varKey === 'rainfall' ? 0 : 1);
            gridSvg += `<line x1="${x.toFixed(1)}" y1="${m.top}" x2="${x.toFixed(1)}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.1)" stroke-dasharray="3 4"/>`;
            gridSvg += `<text x="${x.toFixed(1)}" y="${m.top + ph + 16}" text-anchor="middle" fill="rgba(220,234,248,0.78)" font-size="10.5">${tick} ${meta.unit}</text>`;
        }

        const rowH = ph / regions.length;
        const rowsSvg = regions.map((r, i) => {
            const d = byRegion[r][varKey];
            const y = m.top + (i + 0.5) * rowH;
            const xMin = xAt(d.min);
            const xMax = xAt(d.max);
            const xStart = xAt(d.t2005);
            const xEnd = xAt(d.t2024);
            const isNeg = d.diff < 0;
            const accent = isNeg ? meta.negColor : meta.color;
            const diffTxt = `${d.diff >= 0 ? '+' : ''}${d.diff.toFixed(meta.decimals)} ${meta.unit}`;

            return `
                <g class="stl-dumb-row" data-reg="${r}">
                    <rect x="${m.left}" y="${(y - rowH / 2).toFixed(1)}" width="${pw}" height="${rowH.toFixed(1)}" fill="transparent"/>
                    <text x="${m.left - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#ffffff" font-size="10.5" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">${r}</text>
                    <line x1="${xMin.toFixed(1)}" y1="${y.toFixed(1)}" x2="${xMax.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,0.22)" stroke-width="6" stroke-linecap="round"/>
                    <line x1="${xStart.toFixed(1)}" y1="${y.toFixed(1)}" x2="${xEnd.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${accent}" stroke-width="2.6"/>
                    <circle cx="${xStart.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#132e4b" stroke="#ffffff" stroke-width="2"/>
                    <circle cx="${xEnd.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${accent}" stroke="#0f253d" stroke-width="1.5"/>
                    <text x="${W - m.right + 10}" y="${(y + 4).toFixed(1)}" text-anchor="start" fill="${accent}" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">${diffTxt}</text>
                </g>
            `;
        }).join('');

        // Legend header inside top of SVG
        const legendSvg = `
            <g font-size="10.5" font-family="Inter, sans-serif" fill="rgba(240,246,255,0.85)">
                <line x1="${m.left}" y1="12" x2="${m.left + 22}" y2="12" stroke="rgba(255,255,255,0.28)" stroke-width="6" stroke-linecap="round"/>
                <text x="${m.left + 28}" y="15">Min–Max Range</text>
                <circle cx="${m.left + 135}" cy="12" r="4.2" fill="#132e4b" stroke="#ffffff" stroke-width="1.8"/>
                <text x="${m.left + 145}" y="15">2005 Q1</text>
                <circle cx="${m.left + 215}" cy="12" r="4.6" fill="${meta.color}" stroke="#0f253d" stroke-width="1.4"/>
                <text x="${m.left + 225}" y="15">2024 Q4</text>
                <text x="${W - m.right + 10}" y="15" fill="#9fd0ff" font-weight="700">&Delta; (2024 Q4 &minus; 2005 Q1)</text>
            </g>
        `;

        stage.innerHTML = `
            <div class="stl-dumbbell-wrap">
                <svg class="combined-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="STL Trend Dumbbell Chart">
                    ${legendSvg}
                    ${gridSvg}
                    <line x1="${m.left}" y1="${m.top}" x2="${m.left}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.32)"/>
                    ${rowsSvg}
                </svg>
            </div>
        `;

        stage.querySelectorAll('.stl-dumb-row').forEach((rowEl) => {
            rowEl.addEventListener('mousemove', (e) => {
                const reg = rowEl.dataset.reg;
                const d = byRegion[reg][varKey];
                showTooltip(e.clientX, e.clientY, `
                    <div class="tt-head"><strong>${reg}</strong> &bull; ${meta.label} STL Trend</div>
                    <div class="tt-row">2005 Q1: <strong>${d.t2005.toFixed(5)}</strong></div>
                    <div class="tt-row">2024 Q4: <strong>${d.t2024.toFixed(5)}</strong></div>
                    <div class="tt-row">Difference: <strong>${d.diff >= 0 ? '+' : ''}${d.diff.toFixed(5)} (${d.dir})</strong></div>
                    <div class="tt-row">Mean: <strong>${d.mean.toFixed(5)}</strong></div>
                    <div class="tt-row">Range: <strong>${d.min.toFixed(3)} – ${d.max.toFixed(3)}</strong></div>
                `);
            });
            rowEl.addEventListener('mouseleave', hideTooltip);
        });
    }

    function render() {
        modeButtons.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.stlMode === activeMode));
        if (combinedControls) {
            combinedControls.hidden = activeMode !== 'combined';
        }
        hideTooltip();
        if (activeMode === 'combined') {
            renderCombinedDiffChart();
        } else {
            renderDumbbellChart(activeMode);
        }
    }

    modeButtons.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            activeMode = btn.dataset.stlMode;
            render();
        });
    });

    sortSelect?.addEventListener('change', (e) => {
        sortBy = e.target.value;
        render();
    });

    sortSelect?.addEventListener('click', (e) => e.stopPropagation());

    seriesToggles.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const key = btn.dataset.stlToggle;
            const activeCount = Object.values(visible).filter(Boolean).length;
            if (visible[key] && activeCount <= 1) return;
            visible[key] = !visible[key];
            btn.classList.toggle('is-off', !visible[key]);
            render();
        });
    });

    render();
};
