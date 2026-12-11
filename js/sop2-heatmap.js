/**
 * SOP 2 Interactive Diverging Production Variation Heatmap (2005-2024)
 * Derived from SOP2_Quarterly_Production_Variation_2005_2024.csv (window.SOP2_HEATMAP)
 * Supports Q1-Q4 single view, All 4 Quarters (2x2), Uniform/Quarter scale, and Original R PNG proof.
 */

window.initSop2Heatmap = function initSop2Heatmap() {
    const data = window.SOP2_HEATMAP;
    const card = document.getElementById('sop2-heatmap');
    if (!data || !card) return;

    const stage = card.querySelector('[data-role="hm-stage"]');
    const captionEl = card.querySelector('[data-role="hm-caption"]');
    const modeBtns = Array.from(card.querySelectorAll('[data-hm-mode]'));
    const scaleBtns = Array.from(card.querySelectorAll('[data-hm-scale]'));
    const scaleGroup = card.querySelector('[data-role="hm-scale-group"]');
    const tooltip = document.getElementById('sop1ChartTooltip');

    if (!stage) return;

    let activeMode = 'ALL'; // 'ALL' | 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'R_IMG'
    let scaleMode = 'uniform'; // 'uniform' | 'quarter'

    const fmtMt = (n) => Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    // Compute uniform max |variation| across all 1,280 cells (~440k MT)
    let globalAbsMax = 0;
    const quarterAbsMax = {};
    for (const q of ['Q1', 'Q2', 'Q3', 'Q4']) {
        let qMax = 0;
        for (const reg of data.regions) {
            for (const cell of data.quarters[q][reg]) {
                const a = Math.abs(cell[0]);
                if (a > qMax) qMax = a;
                if (a > globalAbsMax) globalAbsMax = a;
            }
        }
        quarterAbsMax[q] = qMax;
    }

    function shortLabel(name) {
        return name
            .replace('Region IV-A (CALABARZON)', 'Region IV-A')
            .replace('Region IV-B (MIMAROPA)', 'Region IV-B');
    }

    // Diverging palette matching R plot: Red-Coral (negative) -> Soft Off-White (0) -> Royal/Electric Blue (positive)
    function colorFor(val, absLimit) {
        const t = Math.max(-1, Math.min(1, val / absLimit));
        const mag = Math.pow(Math.abs(t), 0.82); // Slight perceptual boost for mid-range variations
        if (t >= 0) {
            const r = Math.round(244 - mag * (244 - 36));
            const g = Math.round(247 - mag * (247 - 92));
            const b = Math.round(252 - mag * (252 - 255));
            return `rgb(${r},${g},${b})`;
        } else {
            const r = Math.round(244 - mag * (244 - 239));
            const g = Math.round(247 - mag * (247 - 48));
            const b = Math.round(252 - mag * (252 - 36));
            return `rgb(${r},${g},${b})`;
        }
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

    function buildHeatmapSvg(qKey, absLimit, compact = false) {
        const W = compact ? 470 : 940;
        const H = compact ? 250 : 390;
        const m = compact
            ? { top: 22, right: 10, bottom: 26, left: 86 }
            : { top: 28, right: 16, bottom: 38, left: 130 };
        const pw = W - m.left - m.right;
        const ph = H - m.top - m.bottom;

        const nCols = data.years.length; // 20
        const nRows = data.regions.length; // 16
        const cellW = pw / nCols;
        const cellH = ph / nRows;

        let rectsSvg = '';
        for (let rIdx = 0; rIdx < nRows; rIdx++) {
            const reg = data.regions[rIdx];
            const rowCells = data.quarters[qKey][reg];
            for (let yIdx = 0; yIdx < nCols; yIdx++) {
                const [diff] = rowCells[yIdx];
                const x = m.left + yIdx * cellW;
                const y = m.top + rIdx * cellH;
                const fill = colorFor(diff, absLimit);
                rectsSvg += `<rect class="hm-cell" data-q="${qKey}" data-r="${rIdx}" data-y="${yIdx}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(cellW - 0.8).toFixed(1)}" height="${(cellH - 0.8).toFixed(1)}" rx="${compact ? 1.5 : 2.2}" fill="${fill}"/>`;
            }
        }

        const yLabels = data.regions.map((reg, rIdx) => {
            const y = m.top + (rIdx + 0.5) * cellH + (compact ? 2.8 : 3.6);
            return `<text x="${m.left - 6}" y="${y.toFixed(1)}" text-anchor="end" fill="#e2eeff" font-size="${compact ? 8 : 10.2}" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">${shortLabel(reg)}</text>`;
        }).join('');

        const xLabels = data.years.map((yr, yIdx) => {
            if (compact && yr % 3 !== 2 && yr !== 2005 && yr !== 2024) return '';
            const x = m.left + (yIdx + 0.5) * cellW;
            const y = m.top + ph + (compact ? 14 : 18);
            return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" fill="rgba(220,234,248,0.8)" font-size="${compact ? 7.8 : 10}" font-family="Inter, sans-serif">${compact ? String(yr).slice(2) : yr}</text>`;
        }).join('');

        const titleSvg = compact
            ? `<text x="${m.left + pw / 2}" y="14" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Quarter ${qKey}</text>`
            : '';

        return `
            <svg class="hm-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Production Variation Heatmap ${qKey}">
                ${titleSvg}
                ${rectsSvg}
                ${yLabels}
                ${xLabels}
            </svg>
        `;
    }

    function bindCellTooltips() {
        stage.querySelectorAll('.hm-cell').forEach((cellEl) => {
            cellEl.addEventListener('mousemove', (e) => {
                const qKey = cellEl.dataset.q;
                const reg = data.regions[Number(cellEl.dataset.r)];
                const yr = data.years[Number(cellEl.dataset.y)];
                const [diff, obs, mean] = data.quarters[qKey][reg][Number(cellEl.dataset.y)];
                const sign = diff >= 0 ? '+' : '';
                const clsColor = diff >= 0 ? '#9fd0ff' : '#ffb870';
                showTooltip(e.clientX, e.clientY, `
                    <div class="tt-head"><strong>${reg}</strong> &bull; ${yr} ${qKey}</div>
                    <div class="tt-row">Variation: <strong style="color:${clsColor}">${sign}${fmtMt(diff)} MT</strong></div>
                    <div class="tt-row">Observed: <strong>${fmtMt(obs)} MT</strong></div>
                    <div class="tt-row">20-Yr Mean: <strong>${fmtMt(mean)} MT</strong></div>
                `);
            });
            cellEl.addEventListener('mouseleave', hideTooltip);
        });
    }

    function buildLegendBar(absLimit) {
        const kFmt = (v) => `${v >= 0 ? '+' : ''}${Math.round(v / 1000)}k MT`;
        return `
            <div class="hm-legend-bar">
                <span class="hm-leg-val hm-neg">${kFmt(-absLimit)}</span>
                <div class="hm-leg-grad" aria-hidden="true"></div>
                <span class="hm-leg-val hm-zero">0</span>
                <div class="hm-leg-grad hm-leg-grad-pos" aria-hidden="true"></div>
                <span class="hm-leg-val hm-pos">${kFmt(absLimit)}</span>
                <span class="hm-leg-note">(Observed &minus; 20-Yr Quarterly Mean)</span>
            </div>
        `;
    }

    function render() {
        modeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.hmMode === activeMode));
        scaleBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.hmScale === scaleMode));
        if (scaleGroup) {
            scaleGroup.hidden = activeMode === 'R_IMG';
        }
        hideTooltip();

        if (activeMode === 'R_IMG') {
            captionEl.textContent = 'Original R Output — Quarterly Production Variation Across the 16 Regions, 2005–2024';
            stage.innerHTML = `
                <div class="r-proof-stage">
                    <img class="r-proof-img" src="assets/sop2/SOP2_R_Heatmap.png" alt="Original R Heatmap: Quarterly Production Variation Across the 16 Regions, 2005-2024">
                </div>
            `;
            return;
        }

        if (activeMode === 'ALL') {
            const absLimit = scaleMode === 'uniform' ? globalAbsMax : globalAbsMax;
            captionEl.textContent = 'Quarterly Production Variation Across the 16 Regions, 2005–2024 — All Quarters (Q1–Q4)';
            stage.innerHTML = `
                ${buildLegendBar(absLimit)}
                <div class="hm-grid-2x2">
                    ${['Q1', 'Q2', 'Q3', 'Q4'].map((q) => {
                        const qLim = scaleMode === 'uniform' ? globalAbsMax : quarterAbsMax[q];
                        return `<div class="hm-panel">${buildHeatmapSvg(q, qLim, true)}</div>`;
                    }).join('')}
                </div>
            `;
            bindCellTooltips();
            return;
        }

        const absLimit = scaleMode === 'uniform' ? globalAbsMax : quarterAbsMax[activeMode];
        captionEl.textContent = `Quarterly Production Variation Across the 16 Regions, 2005–2024 — Quarter ${activeMode}`;
        stage.innerHTML = `
            ${buildLegendBar(absLimit)}
            <div class="hm-single-wrap">
                ${buildHeatmapSvg(activeMode, absLimit, false)}
            </div>
        `;
        bindCellTooltips();
    }

    modeBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            activeMode = btn.dataset.hmMode;
            render();
        });
    });

    scaleBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            scaleMode = btn.dataset.hmScale;
            render();
        });
    });

    render();
};
