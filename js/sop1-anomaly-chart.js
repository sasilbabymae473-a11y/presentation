/**
 * SOP 1 Regional Climate Anomaly Summary Interactive SVG Chart Renderer
 * Strictly derived from window.SOP1_DATA.table6 (SOP1_Regional_Climate_Anomaly_Summary_2005_2024.csv).
 * Renders:
 *  1) 3-in-1 Anomaly Dispersion (SD) Chart across 16 regions (Rainfall mm + TMAX °C + TMIN °C)
 *  2) Per-Variable Diverging Anomaly Range (Min..0..Max), ±1 SD Band & Positive/Negative Quarter Counts
 */

window.initSop1AnomalyChart = function initSop1AnomalyChart() {
    const rows = window.SOP1_DATA?.table6;
    const card = document.getElementById('sop1-anomaly-graphs');
    if (!rows || !card) return;

    const stage = card.querySelector('[data-role="anom-stage"]');
    const captionEl = card.querySelector('[data-role="anom-caption"]');
    const modeButtons = Array.from(card.querySelectorAll('[data-anom-mode]'));
    const sortSelect = card.querySelector('[data-role="anom-sort"]');
    const seriesToggles = Array.from(card.querySelectorAll('[data-anom-toggle]'));
    const combinedControls = card.querySelector('[data-role="anom-combined-controls"]');
    const tooltip = document.getElementById('sop1ChartTooltip');

    if (!stage) return;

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
            mean: parseFloat(r.mean),
            min: parseFloat(r.min),
            max: parseFloat(r.max),
            sd: parseFloat(r.sd),
            pos: Number(r.pos),
            neg: Number(r.neg),
            zero: Number(r.zero)
        };
    });

    const META = {
        rainfall: { label: 'Rainfall Anomaly', unit: 'mm', color: '#78beff', negColor: '#ffb870', decimals: 4 },
        tmax: { label: 'TMAX Anomaly', unit: '°C', color: '#ffb074', negColor: '#78beff', decimals: 4 },
        tmin: { label: 'TMIN Anomaly', unit: '°C', color: '#6ee7b7', negColor: '#78beff', decimals: 4 }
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
        if (sortBy === 'sd_desc' || sortBy === 'rainfall' || sortBy === 'tmax' || sortBy === 'tmin') {
            list.sort((a, b) => byRegion[b][key].sd - byRegion[a][key].sd);
        }
        return list;
    }

    function renderCombinedSdChart() {
        captionEl.textContent = 'Regional Climate Anomaly Dispersion (SD) Across 16 Regions — Rainfall (mm), TMAX (°C) & TMIN (°C)';
        const regions = getSortedRegions('combined');

        const W = 980;
        const H = 370;
        const m = { top: 24, right: 64, bottom: 54, left: 68 };
        const pw = W - m.left - m.right;
        const ph = H - m.top - m.bottom;

        const maxRainSd = Math.max(...regions.map((r) => byRegion[r].rainfall.sd));
        const rainHi = Math.ceil((maxRainSd + 25) / 50) * 50;

        const tempSds = [];
        regions.forEach((r) => {
            if (visible.tmax) tempSds.push(byRegion[r].tmax.sd);
            if (visible.tmin) tempSds.push(byRegion[r].tmin.sd);
        });
        if (tempSds.length === 0) {
            regions.forEach((r) => tempSds.push(byRegion[r].tmax.sd, byRegion[r].tmin.sd));
        }
        const tempHi = Math.ceil((Math.max(...tempSds) + 0.04) * 10) / 10;

        const yRain = (v) => m.top + ph - (v / rainHi) * ph;
        const yTemp = (v) => m.top + ph - (v / tempHi) * ph;
        const slotW = pw / regions.length;
        const xCenter = (i) => m.left + (i + 0.5) * slotW;

        const steps = 5;
        let gridSvg = '';
        for (let s = 0; s <= steps; s++) {
            const frac = s / steps;
            const y = m.top + ph - frac * ph;
            const rTick = (rainHi * frac).toFixed(0);
            const tTick = (tempHi * frac).toFixed(2);
            gridSvg += `<line x1="${m.left}" y1="${y.toFixed(1)}" x2="${W - m.right}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,0.11)" stroke-dasharray="${s === 0 ? '' : '3 4'}"/>`;
            if (visible.rainfall) {
                gridSvg += `<text x="${m.left - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#9fd0ff" font-size="10.5">${rTick}</text>`;
            }
            if (visible.tmax || visible.tmin) {
                gridSvg += `<text x="${W - m.right + 10}" y="${(y + 4).toFixed(1)}" text-anchor="start" fill="#dbeafe" font-size="10.5">${tTick}°</text>`;
            }
        }

        const barW = Math.min(26, slotW * 0.44);
        const barsSvg = visible.rainfall
            ? regions.map((r, i) => {
                const sd = byRegion[r].rainfall.sd;
                const yVal = yRain(sd);
                const h = Math.max(2, m.top + ph - yVal);
                return `<rect x="${(xCenter(i) - barW / 2).toFixed(1)}" y="${yVal.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="rgba(120, 190, 255, 0.36)" stroke="#78beff" stroke-width="1"/>`;
            }).join('')
            : '';

        const tmaxPts = regions.map((r, i) => `${xCenter(i).toFixed(1)},${yTemp(byRegion[r].tmax.sd).toFixed(1)}`).join(' ');
        const tminPts = regions.map((r, i) => `${xCenter(i).toFixed(1)},${yTemp(byRegion[r].tmin.sd).toFixed(1)}`).join(' ');

        const tmaxSvg = visible.tmax
            ? `<polyline fill="none" stroke="${META.tmax.color}" stroke-width="2.4" points="${tmaxPts}"/>` +
              regions.map((r, i) => `<circle cx="${xCenter(i).toFixed(1)}" cy="${yTemp(byRegion[r].tmax.sd).toFixed(1)}" r="4.2" fill="${META.tmax.color}" stroke="#0f253d" stroke-width="1.4"/>`).join('')
            : '';

        const tminSvg = visible.tmin
            ? `<polyline fill="none" stroke="${META.tmin.color}" stroke-width="2.4" points="${tminPts}"/>` +
              regions.map((r, i) => `<circle cx="${xCenter(i).toFixed(1)}" cy="${yTemp(byRegion[r].tmin.sd).toFixed(1)}" r="4.2" fill="${META.tmin.color}" stroke="#0f253d" stroke-width="1.4"/>`).join('')
            : '';

        const xLabelsSvg = regions.map((r, i) => {
            const x = xCenter(i);
            return `<text x="${x.toFixed(1)}" y="${m.top + ph + 18}" text-anchor="end" transform="rotate(-28 ${x.toFixed(1)} ${m.top + ph + 18})" fill="rgba(240,246,255,0.85)" font-size="10.2" font-weight="600">${shortRegion(r)}</text>`;
        }).join('');

        const leftAxisLabel = visible.rainfall
            ? `<text x="16" y="${m.top + ph / 2}" transform="rotate(-90 16 ${m.top + ph / 2})" text-anchor="middle" fill="#78beff" font-size="11.5" font-weight="600">Rainfall Anomaly SD (mm)</text>`
            : '';
        const rightAxisLabel = (visible.tmax || visible.tmin)
            ? `<text x="${W - 14}" y="${m.top + ph / 2}" transform="rotate(90 ${W - 14} ${m.top + ph / 2})" text-anchor="middle" fill="#ffd8b4" font-size="11.5" font-weight="600">Temp. Anomaly SD (°C)</text>`
            : '';

        const hitsSvg = regions.map((r, i) => {
            const x = m.left + i * slotW;
            return `<rect class="chart-hit-col" data-reg="${r}" x="${x.toFixed(1)}" y="${m.top}" width="${slotW.toFixed(1)}" height="${ph}" fill="transparent"/>`;
        }).join('');

        stage.innerHTML = `
            <div class="combined-chart-wrap">
                <svg class="combined-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Regional Climate Anomaly SD Chart">
                    ${gridSvg}
                    <line x1="${m.left}" y1="${m.top}" x2="${m.left}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.35)"/>
                    <line x1="${W - m.right}" y1="${m.top}" x2="${W - m.right}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.35)"/>
                    <line x1="${m.left}" y1="${m.top + ph}" x2="${W - m.right}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.45)"/>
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
                const dR = byRegion[reg].rainfall;
                const dTx = byRegion[reg].tmax;
                const dTn = byRegion[reg].tmin;
                showTooltip(e.clientX, e.clientY, `
                    <div class="tt-head"><strong>${reg}</strong> &bull; Anomaly SD &amp; Range</div>
                    ${visible.rainfall ? `<div class="tt-row"><span class="tt-dot" style="background:${META.rainfall.color}"></span>Rain SD: <strong>${dR.sd.toFixed(2)} mm</strong> (${dR.pos}+ / ${dR.neg}&minus;)</div>` : ''}
                    ${visible.tmax ? `<div class="tt-row"><span class="tt-dot" style="background:${META.tmax.color}"></span>TMAX SD: <strong>${dTx.sd.toFixed(4)} °C</strong> (${dTx.pos}+ / ${dTx.neg}&minus;)</div>` : ''}
                    ${visible.tmin ? `<div class="tt-row"><span class="tt-dot" style="background:${META.tmin.color}"></span>TMIN SD: <strong>${dTn.sd.toFixed(4)} °C</strong> (${dTn.pos}+ / ${dTn.neg}&minus;)</div>` : ''}
                `);
            });
            col.addEventListener('mouseleave', hideTooltip);
        });
    }

    function renderDivergingRangeChart(varKey) {
        const meta = META[varKey];
        captionEl.textContent = `${meta.label} Range (Min … 0 … Max), ±1 SD & Quarter Counts — 16 Regions (2005–2024)`;

        const regions = [...regionOrder];
        if (sortBy !== 'default') {
            regions.sort((a, b) => byRegion[b][varKey].sd - byRegion[a][varKey].sd);
        }

        const W = 980;
        const H = 408;
        const m = { top: 26, right: 112, bottom: 26, left: 172 };
        const pw = W - m.left - m.right;
        const ph = H - m.top - m.bottom;

        const allLo = Math.min(...regions.map((r) => byRegion[r][varKey].min));
        const allHi = Math.max(...regions.map((r) => byRegion[r][varKey].max));
        const pad = (allHi - allLo) * 0.06;
        const xLo = varKey === 'rainfall' ? Math.floor((allLo - pad) / 200) * 200 : Math.floor((allLo - pad) * 4) / 4;
        const xHi = varKey === 'rainfall' ? Math.ceil((allHi + pad) / 200) * 200 : Math.ceil((allHi + pad) * 4) / 4;
        const xAt = (v) => m.left + ((v - xLo) / (xHi - xLo)) * pw;
        const xZero = xAt(0);

        const steps = 6;
        let gridSvg = '';
        for (let s = 0; s <= steps; s++) {
            const frac = s / steps;
            const x = m.left + frac * pw;
            const tick = (xLo + (xHi - xLo) * frac).toFixed(varKey === 'rainfall' ? 0 : 2);
            gridSvg += `<line x1="${x.toFixed(1)}" y1="${m.top}" x2="${x.toFixed(1)}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.1)" stroke-dasharray="3 4"/>`;
            gridSvg += `<text x="${x.toFixed(1)}" y="${m.top + ph + 16}" text-anchor="middle" fill="rgba(220,234,248,0.78)" font-size="10.2">${tick} ${meta.unit}</text>`;
        }

        const rowH = ph / regions.length;
        const rowsSvg = regions.map((r, i) => {
            const d = byRegion[r][varKey];
            const y = m.top + (i + 0.5) * rowH;
            const xMin = xAt(d.min);
            const xMax = xAt(d.max);
            const xSdLo = xAt(-d.sd);
            const xSdHi = xAt(d.sd);

            return `
                <g class="stl-dumb-row" data-reg="${r}">
                    <rect x="${m.left}" y="${(y - rowH / 2).toFixed(1)}" width="${pw}" height="${rowH.toFixed(1)}" fill="transparent"/>
                    <text x="${m.left - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#ffffff" font-size="10.5" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">${r}</text>
                    <line x1="${xMin.toFixed(1)}" y1="${y.toFixed(1)}" x2="${xZero.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(255, 184, 112, 0.72)" stroke-width="3.2" stroke-linecap="round"/>
                    <line x1="${xZero.toFixed(1)}" y1="${y.toFixed(1)}" x2="${xMax.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(110, 231, 183, 0.78)" stroke-width="3.2" stroke-linecap="round"/>
                    <rect x="${xSdLo.toFixed(1)}" y="${(y - 5).toFixed(1)}" width="${Math.max(2, xSdHi - xSdLo).toFixed(1)}" height="10" rx="3" fill="rgba(159, 208, 255, 0.32)" stroke="rgba(159, 208, 255, 0.7)" stroke-width="0.8"/>
                    <circle cx="${xMin.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#ffb870" stroke="#0f253d" stroke-width="1.3"/>
                    <circle cx="${xMax.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#6ee7b7" stroke="#0f253d" stroke-width="1.3"/>
                    <text x="${W - m.right + 10}" y="${(y + 4).toFixed(1)}" text-anchor="start" fill="#dbeafe" font-size="10.2" font-weight="600">${d.pos}+ / ${d.neg}&minus;</text>
                </g>
            `;
        }).join('');

        const legendSvg = `
            <g font-size="10.5" font-family="Inter, sans-serif" fill="rgba(240,246,255,0.85)">
                <circle cx="${m.left + 8}" cy="12" r="4" fill="#ffb870"/>
                <text x="${m.left + 17}" y="15">Minimum</text>
                <rect x="${m.left + 85}" y="7" width="18" height="10" rx="2" fill="rgba(159, 208, 255, 0.35)" stroke="rgba(159, 208, 255, 0.75)"/>
                <text x="${m.left + 109}" y="15">&plusmn;1 SD</text>
                <circle cx="${m.left + 162}" cy="12" r="4" fill="#6ee7b7"/>
                <text x="${m.left + 171}" y="15">Maximum</text>
                <text x="${W - m.right + 10}" y="15" fill="#9fd0ff" font-weight="700">Pos / Neg (N=80)</text>
            </g>
        `;

        stage.innerHTML = `
            <div class="stl-dumbbell-wrap">
                <svg class="combined-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Regional Climate Anomaly Range Chart">
                    ${legendSvg}
                    ${gridSvg}
                    <line x1="${xZero.toFixed(1)}" y1="${m.top}" x2="${xZero.toFixed(1)}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.65)" stroke-width="1.4"/>
                    ${rowsSvg}
                </svg>
            </div>
        `;

        stage.querySelectorAll('.stl-dumb-row').forEach((rowEl) => {
            rowEl.addEventListener('mousemove', (e) => {
                const reg = rowEl.dataset.reg;
                const d = byRegion[reg][varKey];
                showTooltip(e.clientX, e.clientY, `
                    <div class="tt-head"><strong>${reg}</strong> &bull; ${meta.label}</div>
                    <div class="tt-row">Min Anomaly: <strong>${d.min.toFixed(4)} ${meta.unit}</strong></div>
                    <div class="tt-row">Max Anomaly: <strong>${d.max.toFixed(4)} ${meta.unit}</strong></div>
                    <div class="tt-row">SD: <strong>${d.sd.toFixed(4)} ${meta.unit}</strong> (Mean: 0)</div>
                    <div class="tt-row">Counts (N=80): <strong>${d.pos} Pos / ${d.neg} Neg / ${d.zero} Zero</strong></div>
                `);
            });
            rowEl.addEventListener('mouseleave', hideTooltip);
        });
    }

    function render() {
        modeButtons.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.anomMode === activeMode));
        if (combinedControls) {
            combinedControls.hidden = activeMode !== 'combined';
        }
        hideTooltip();
        if (activeMode === 'combined') {
            renderCombinedSdChart();
        } else {
            renderDivergingRangeChart(activeMode);
        }
    }

    modeButtons.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            activeMode = btn.dataset.anomMode;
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
            const key = btn.dataset.anomToggle;
            const activeCount = Object.values(visible).filter(Boolean).length;
            if (visible[key] && activeCount <= 1) return;
            visible[key] = !visible[key];
            btn.classList.toggle('is-off', !visible[key]);
            render();
        });
    });

    render();
};
