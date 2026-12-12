/**
 * SOP 3 Quarter-Specific Mann-Kendall & Sen's Slope Forest / CI Graph (All 16 Regions, 2005-2024)
 * Driven directly by window.SOP3_DATA.quarterSpecificMannKendallResults (Table 13 dataset)
 * Plus Original R Quarterly Trends plot toggle per variable.
 */

window.initSop3QmkChart = function initSop3QmkChart() {
    const rowsAll = window.SOP3_DATA?.quarterSpecificMannKendallResults;
    const card = document.getElementById('sop3-qmk-chart');
    if (!rowsAll || !card) return;

    const stage = card.querySelector('[data-role="s3c-stage"]');
    const captionEl = card.querySelector('[data-role="s3c-caption"]');
    const legendEl = card.querySelector('[data-role="s3c-legend"]');
    const varBtns = Array.from(card.querySelectorAll('[data-s3c-var]'));
    const modeBtns = Array.from(card.querySelectorAll('[data-s3c-mode]'));
    const tooltip = document.getElementById('sop1ChartTooltip');
    if (!stage) return;

    const REGION_ORDER = [
        'BARMM', 'CAR', 'REGION I', 'REGION II', 'REGION III',
        'REGION IV-A', 'REGION IV-B', 'REGION V', 'REGION VI', 'REGION VII',
        'REGION VIII', 'REGION IX', 'REGION X', 'REGION XI', 'REGION XII', 'REGION XIII'
    ];

    const VARS = {
        rainfall: {
            label: 'Rainfall',
            unit: 'mm/year',
            rImg: 'assets/sop3/SOP3_Rainfall_Quarterly_Trends.png',
            rTitle: 'Original R Quarterly Trends — Rainfall (2005–2024)'
        },
        rice: {
            label: 'Rice Production',
            unit: 'MT/year',
            rImg: 'assets/sop3/SOP3_Rice_Production_Quarterly_Trends.png',
            rTitle: 'Original R Quarterly Trends — Rice Production (2005–2024)'
        },
        tmax: {
            label: 'TMAX',
            unit: '°C/year',
            rImg: 'assets/sop3/SOP3_TMAX_Quarterly_Trends.png',
            rTitle: 'Original R Quarterly Trends — TMAX (2005–2024)'
        },
        tmin: {
            label: 'TMIN',
            unit: '°C/year',
            rImg: 'assets/sop3/SOP3_TMIN_Quarterly_Trends.png',
            rTitle: 'Original R Quarterly Trends — TMIN (2005–2024)'
        }
    };

    let activeVar = 'rainfall';
    let activeMode = 'ALL'; // 'ALL' | 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'R_IMG'

    function shortRegion(r) {
        return r.replace('REGION ', 'Reg. ');
    }

    function fmtNum(v, decimals = 3) {
        const n = Number(v);
        if (!Number.isFinite(n)) return String(v);
        if (Math.abs(n) >= 100) return n.toLocaleString('en-US', { maximumFractionDigits: 1 });
        if (Math.abs(n) < 0.05 && n !== 0) return n.toFixed(4);
        return n.toFixed(decimals);
    }

    function fmtTick(v, isLarge) {
        if (Math.abs(v) < 1e-9) return '0';
        if (isLarge) {
            if (Math.abs(v) >= 1000) return `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k`;
            return String(Math.round(v));
        }
        if (Math.abs(v) < 0.1) return v.toFixed(3);
        if (Math.abs(v) < 2) return v.toFixed(2);
        return v.toFixed(1);
    }

    function statusMeta(r) {
        const isBh = r.sigBh === 'Significant';
        const isRaw = r.sigRaw === 'Significant';
        const isInc = r.direction === 'Increasing';
        if (isBh && isInc) {
            return { color: '#34d399', ciColor: 'rgba(52, 211, 153, 0.58)', badge: 'BH-Significant (+)', tag: '* BH', opacity: 1 };
        }
        if (isBh && !isInc) {
            return { color: '#fb7185', ciColor: 'rgba(251, 113, 133, 0.58)', badge: 'BH-Significant (−)', tag: '* BH', opacity: 1 };
        }
        if (isRaw) {
            return { color: '#fbbf24', ciColor: 'rgba(251, 191, 36, 0.52)', badge: 'Raw Sig. Only', tag: '† Raw', opacity: 0.96 };
        }
        return { color: '#8ab0d5', ciColor: 'rgba(138, 176, 213, 0.34)', badge: 'Not Significant', tag: '', opacity: 0.72 };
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

    function computeDomain(varRows) {
        let minV = 0;
        let maxV = 0;
        for (const r of varRows) {
            const lo = Number(r.ciLower);
            const hi = Number(r.ciUpper);
            const s = Number(r.senSlope);
            if (Number.isFinite(lo)) minV = Math.min(minV, lo);
            if (Number.isFinite(hi)) maxV = Math.max(maxV, hi);
            if (Number.isFinite(s)) {
                minV = Math.min(minV, s);
                maxV = Math.max(maxV, s);
            }
        }
        const span = Math.max(maxV - minV, 1e-6);
        return { min: minV - span * 0.06, max: maxV + span * 0.06 };
    }

    function buildQuarterSvg(qKey, varRows, domain, varMeta, compact) {
        const W = compact ? 470 : 940;
        const H = compact ? 268 : 406;
        const m = compact
            ? { top: 22, right: 16, bottom: 26, left: 74 }
            : { top: 28, right: 138, bottom: 34, left: 102 };
        const pw = W - m.left - m.right;
        const ph = H - m.top - m.bottom;

        const qRowsMap = new Map();
        varRows.filter((r) => r.quarter === qKey).forEach((r) => qRowsMap.set(r.region, r));
        const ordered = REGION_ORDER.map((reg) => qRowsMap.get(reg)).filter(Boolean);

        const rowH = ph / Math.max(ordered.length, 1);
        const span = Math.max(domain.max - domain.min, 1e-9);
        const xScale = (v) => m.left + ((v - domain.min) / span) * pw;
        const isLarge = Math.max(Math.abs(domain.min), Math.abs(domain.max)) >= 100;

        // Build X grid ticks
        const nTicks = compact ? 4 : 6;
        let gridSvg = '';
        for (let i = 0; i <= nTicks; i++) {
            const val = domain.min + (span * i) / nTicks;
            const gx = xScale(val);
            gridSvg += `<line x1="${gx.toFixed(1)}" y1="${m.top}" x2="${gx.toFixed(1)}" y2="${(H - m.bottom).toFixed(1)}" stroke="rgba(255,255,255,0.10)" stroke-width="1"/>`;
            gridSvg += `<text x="${gx.toFixed(1)}" y="${(H - m.bottom + (compact ? 14 : 18)).toFixed(1)}" text-anchor="middle" fill="#b8d0e8" font-size="${compact ? 8.5 : 10.5}" font-family="Inter,sans-serif">${fmtTick(val, isLarge)}</text>`;
        }

        // Zero reference vertical line
        if (domain.min <= 0 && domain.max >= 0) {
            const zx = xScale(0);
            gridSvg += `<line x1="${zx.toFixed(1)}" y1="${m.top - 2}" x2="${zx.toFixed(1)}" y2="${(H - m.bottom + 2).toFixed(1)}" stroke="rgba(255,255,255,0.48)" stroke-width="1.2" stroke-dasharray="4 3"/>`;
        }

        const qCounts = {
            bh: ordered.filter((r) => r.sigBh === 'Significant').length,
            raw: ordered.filter((r) => r.sigRaw === 'Significant').length
        };

        let rowsSvg = '';
        ordered.forEach((r, idx) => {
            const cy = m.top + (idx + 0.5) * rowH;
            const sVal = Number(r.senSlope);
            const loVal = Number(r.ciLower);
            const hiVal = Number(r.ciUpper);
            const sx = xScale(sVal);
            const lox = xScale(loVal);
            const hix = xScale(hiVal);
            const st = statusMeta(r);
            const capH = compact ? 3 : 4;

            rowsSvg += `<g class="stl-dumb-row" data-q="${qKey}" data-region="${r.region}" style="cursor:pointer;">`;
            rowsSvg += `<rect x="${m.left}" y="${(cy - rowH / 2).toFixed(1)}" width="${(W - m.left - 4).toFixed(1)}" height="${rowH.toFixed(1)}" fill="transparent"/>`;
            rowsSvg += `<line x1="${m.left}" y1="${cy.toFixed(1)}" x2="${(W - m.right).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>`;
            rowsSvg += `<text x="${m.left - 8}" y="${(cy + 3.2).toFixed(1)}" text-anchor="end" fill="#e6f0fb" font-size="${compact ? 8.5 : 10.8}" font-weight="600" font-family="Inter,sans-serif">${shortRegion(r.region)}</text>`;
            rowsSvg += `<line x1="${lox.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${hix.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${st.ciColor}" stroke-width="${compact ? 1.5 : 2.1}" opacity="${st.opacity}"/>`;
            rowsSvg += `<line x1="${lox.toFixed(1)}" y1="${(cy - capH).toFixed(1)}" x2="${lox.toFixed(1)}" y2="${(cy + capH).toFixed(1)}" stroke="${st.ciColor}" stroke-width="1.3" opacity="${st.opacity}"/>`;
            rowsSvg += `<line x1="${hix.toFixed(1)}" y1="${(cy - capH).toFixed(1)}" x2="${hix.toFixed(1)}" y2="${(cy + capH).toFixed(1)}" stroke="${st.ciColor}" stroke-width="1.3" opacity="${st.opacity}"/>`;
            rowsSvg += `<circle cx="${sx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${compact ? 3.5 : 4.7}" fill="${st.color}" stroke="#0d2238" stroke-width="1.1" opacity="${st.opacity}"/>`;

            if (!compact) {
                const sign = sVal > 0 ? '+' : '';
                const tagStr = st.tag ? ` (${st.tag})` : '';
                rowsSvg += `<text x="${(W - m.right + 10).toFixed(1)}" y="${(cy + 3.4).toFixed(1)}" fill="${st.color}" font-size="10.2" font-weight="600" font-family="Inter,sans-serif">${sign}${fmtNum(sVal)}${tagStr}</text>`;
            }
            rowsSvg += `</g>`;
        });

        const subtitle = `${qCounts.bh}/16 BH-sig • ${qCounts.raw}/16 raw-sig`;
        return `
            <svg class="hm-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${qKey} Quarter-Specific Sen's Slope for ${varMeta.label}">
                <text x="${m.left}" y="${compact ? 14 : 18}" fill="#ffffff" font-size="${compact ? 11.5 : 14}" font-weight="700" font-family="Outfit,sans-serif">${qKey} — Sen's Slope (${varMeta.unit})</text>
                <text x="${W - (compact ? 10 : m.right)}" y="${compact ? 14 : 18}" text-anchor="end" fill="#9fd0ff" font-size="${compact ? 9 : 11}" font-weight="600" font-family="Inter,sans-serif">${subtitle}</text>
                ${!compact ? `<text x="${W - m.right + 10}" y="18" fill="#c7dcf2" font-size="10.5" font-weight="700" font-family="Outfit,sans-serif">Slope (95% CI sig.)</text>` : ''}
                ${gridSvg}
                ${rowsSvg}
                <text x="${(m.left + pw / 2).toFixed(1)}" y="${H - 4}" text-anchor="middle" fill="#b8d0e8" font-size="${compact ? 8.5 : 10.5}" font-family="Inter,sans-serif">Quarter-Specific Sen's Slope (${varMeta.unit}) with 95% CI</text>
            </svg>
        `;
    }

    function wireInteractions(varRows, varMeta) {
        const rowMap = new Map();
        varRows.forEach((r) => rowMap.set(`${r.quarter}|${r.region}`, r));

        stage.querySelectorAll('.stl-dumb-row').forEach((g) => {
            g.addEventListener('mousemove', (e) => {
                const r = rowMap.get(`${g.dataset.q}|${g.dataset.region}`);
                if (!r) return;
                const st = statusMeta(r);
                const sign = Number(r.senSlope) > 0 ? '+' : '';
                showTooltip(e.clientX, e.clientY, `
                    <div class="tt-head">${r.region} &bull; ${r.quarter} (${varMeta.label})</div>
                    <div class="tt-row"><span class="tt-dot" style="background:${st.color}"></span>Sen's Slope: <strong>${sign}${r.senSlope}</strong> ${varMeta.unit}</div>
                    <div class="tt-row">95% CI: <strong>[${r.ciLower}, ${r.ciUpper}]</strong></div>
                    <div class="tt-row">Kendall &tau;: <strong>${r.tau}</strong> &bull; S = <strong>${r.s}</strong></div>
                    <div class="tt-row">p = <strong>${r.pValue}</strong> &bull; p<sub>BH</sub> = <strong>${r.pBh}</strong></div>
                    <div class="tt-row">Status: <strong>${r.direction}</strong> (${st.badge})</div>
                `);
            });
            g.addEventListener('mouseleave', hideTooltip);
        });
    }

    function renderLegend(varRows, varMeta) {
        if (!legendEl) return;
        const bhSig = varRows.filter((r) => r.sigBh === 'Significant').length;
        const rawSig = varRows.filter((r) => r.sigRaw === 'Significant').length;
        const inc = varRows.filter((r) => r.direction === 'Increasing').length;
        legendEl.innerHTML = `
            <div class="legend-items">
                <span class="legend-item"><span class="legend-dot" style="background:#34d399"></span>BH-Significant (+)</span>
                <span class="legend-item"><span class="legend-dot" style="background:#fb7185"></span>BH-Significant (&minus;)</span>
                <span class="legend-item"><span class="legend-dot" style="background:#fbbf24"></span>Raw Sig. Only</span>
                <span class="legend-item"><span class="legend-dot" style="background:#8ab0d5"></span>Not Significant</span>
                <span class="legend-item hm-leg-note">&mdash; Horizontal whisker: 95% CI</span>
            </div>
            <span class="r-proof-badge">${varMeta.label}: ${bhSig}/64 BH-sig &bull; ${rawSig}/64 Raw-sig &bull; ${inc}/64 Increasing</span>
        `;
    }

    function render() {
        hideTooltip();
        const varMeta = VARS[activeVar];
        const varRows = rowsAll.filter((r) => r.key === activeVar);

        varBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s3cVar === activeVar));
        modeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.s3cMode === activeMode));

        const modeText = activeMode === 'ALL'
            ? 'All 4 Quarters (Q1–Q4)'
            : activeMode === 'R_IMG'
                ? 'Original R Output'
                : `${activeMode} Zoom`;

        if (captionEl) {
            captionEl.textContent = activeMode === 'R_IMG'
                ? varMeta.rTitle
                : `Quarter-Specific Mann–Kendall & Sen's Slope Across All 16 Regions — ${varMeta.label} (${modeText})`;
        }

        renderLegend(varRows, varMeta);

        if (activeMode === 'R_IMG') {
            stage.innerHTML = `
                <div class="r-proof-stage">
                    <img class="r-proof-img" src="${varMeta.rImg}" alt="${varMeta.rTitle}">
                </div>
            `;
            return;
        }

        const domain = computeDomain(varRows);

        if (activeMode === 'ALL') {
            stage.innerHTML = `
                <div class="hm-grid-2x2">
                    ${['Q1', 'Q2', 'Q3', 'Q4'].map((q) => `
                        <div class="hm-panel">
                            ${buildQuarterSvg(q, varRows, domain, varMeta, true)}
                        </div>
                    `).join('')}
                </div>
            `;
        } else {
            stage.innerHTML = `
                <div class="hm-single-wrap">
                    ${buildQuarterSvg(activeMode, varRows, domain, varMeta, false)}
                </div>
            `;
        }

        wireInteractions(varRows, varMeta);
    }

    varBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            activeVar = btn.dataset.s3cVar;
            render();
        });
    });

    modeBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            activeMode = btn.dataset.s3cMode;
            render();
        });
    });

    render();
};
