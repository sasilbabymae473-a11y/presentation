/**
 * SOP 5 Panel Fixed Effects & Distributed-Lag Results (2005-2024)
 * Order:
 *  1. Descriptive Statistics for the SOP5 Panel
 *  2. Quarterly Means Across the 16 Analytical Regions
 *  3. Within-Region Pearson Correlations
 *  4. Matched-Sample Model Fit Comparison
 *  5. Final Distributed-Lag Coefficients with Driscoll-Kraay Standard Errors
 *  6. Residual-Dependence Diagnostic Results
 */

window.initSop5 = function initSop5() {
    const d = window.SOP5_DATA;
    if (!d || !d.tables) return;

    const tooltip = document.getElementById('sop1ChartTooltip');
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

    function renderHtmlTable(tbl, numFromCol = 1, peakCols = []) {
        if (!tbl) return '';
        return `
            <table class="data-table data-table--compact">
                <thead>
                    <tr>${tbl.headers.map((h, i) => `<th class="${i >= numFromCol ? 'num' : ''}">${h}</th>`).join('')}</tr>
                </thead>
                <tbody>
                    ${tbl.rows.map((r) => `
                        <tr>${r.map((c, i) => {
                            const cls = [];
                            if (i === 0) cls.push('cell-region');
                            if (i >= numFromCol) cls.push('num');
                            if (peakCols.includes(i)) cls.push('cell-peak');
                            return `<td class="${cls.join(' ')}">${c}</td>`;
                        }).join('')}</tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    // 1. Descriptive Statistics for the SOP5 Panel (#sop5-desc)
    (function setupDesc() {
        const card = document.getElementById('sop5-desc');
        if (!card) return;
        const stage = card.querySelector('[data-role="s5d-stage"]');
        const btns = Array.from(card.querySelectorAll('[data-s5d-mode]'));
        let mode = 'table';
        let chartView = 'rice_log'; // 'rice_log' | 'all_vars'
        let quarterFilter = 'ALL'; // 'ALL' | 'Q1' | 'Q2' | 'Q3' | 'Q4'
        let regionFilter = 'ALL'; // 'ALL' | regionName

        // Build unified 1,280-observation panel dataset (16 regions x 20 years x 4 quarters)
        const hm = window.SOP2_HEATMAP;
        const s1 = window.SOP1_SERIES;
        const normName = (name) => String(name || '').toUpperCase().replace(/[()]/g, '').replace(/\s+/g, ' ').trim();
        const s1Lookup = {};
        if (s1 && s1.regions) {
            Object.keys(s1.regions).forEach((k) => { s1Lookup[normName(k)] = s1.regions[k]; });
        }

        const regionsList = hm && Array.isArray(hm.regions) ? hm.regions : [];
        const quartersList = ['Q1', 'Q2', 'Q3', 'Q4'];
        const panelObs = [];
        if (hm && hm.quarters && Array.isArray(hm.years)) {
            regionsList.forEach((reg) => {
                const climate = s1Lookup[normName(reg)] || null;
                hm.years.forEach((yr, yi) => {
                    quartersList.forEach((q, qi) => {
                        const arr = hm.quarters[q]?.[reg];
                        if (!arr || !arr[yi]) return;
                        const rice = arr[yi][1];
                        const pIdx = yi * 4 + qi;
                        panelObs.push({
                            region: reg,
                            quarter: q,
                            year: yr,
                            rice,
                            logRice: rice > 0 ? Math.log(rice) : NaN,
                            rain: climate ? climate.rain[pIdx] : NaN,
                            tmax: climate ? climate.tmax[pIdx] : NaN,
                            tmin: climate ? climate.tmin[pIdx] : NaN
                        });
                    });
                });
            });
        }

        function computeStats(vals) {
            const n = vals.length;
            if (!n) return null;
            const sorted = [...vals].sort((a, b) => a - b);
            const mean = vals.reduce((acc, v) => acc + v, 0) / n;
            let s2 = 0;
            let s3 = 0;
            for (let i = 0; i < n; i++) {
                const diff = vals[i] - mean;
                s2 += diff * diff;
                s3 += diff * diff * diff;
            }
            const m2 = s2 / n;
            const sd = n > 1 ? Math.sqrt(s2 / (n - 1)) : 0;
            const skew = m2 > 0 ? (s3 / n) / Math.pow(m2, 1.5) : 0;
            const mid = (n - 1) / 2;
            const median = (sorted[Math.floor(mid)] + sorted[Math.ceil(mid)]) / 2;
            return { n, min: sorted[0], max: sorted[n - 1], mean, median, sd, skew };
        }

        function niceStep(rawStep) {
            if (!Number.isFinite(rawStep) || rawStep <= 0) return 1;
            const pow = Math.pow(10, Math.floor(Math.log10(rawStep)));
            const frac = rawStep / pow;
            if (frac <= 1.15) return 1 * pow;
            if (frac <= 2.2) return 2 * pow;
            if (frac <= 3.2) return 2.5 * pow;
            if (frac <= 5.5) return 5 * pow;
            return 10 * pow;
        }

        function buildBins(obs, accessor, fixedStep, forceZeroStart, targetBins) {
            const valid = obs.filter((o) => Number.isFinite(accessor(o)));
            if (!valid.length) return { bins: [], step: 1, xMin: 0, xMax: 1 };
            const vals = valid.map(accessor);
            const minV = Math.min(...vals);
            const maxV = Math.max(...vals);
            const span = Math.max(maxV - minV, 1e-6);
            const step = fixedStep || niceStep(span / (targetBins || 14));
            const xMin = forceZeroStart ? 0 : Math.floor(minV / step) * step;
            let nBins = Math.max(1, Math.ceil((maxV - xMin) / step));
            if (xMin + nBins * step <= maxV + 1e-9) nBins += 1;
            const xMax = xMin + nBins * step;

            const bins = Array.from({ length: nBins }, (_, idx) => ({
                x0: xMin + idx * step,
                x1: xMin + (idx + 1) * step,
                count: 0,
                regCounts: new Map()
            }));

            valid.forEach((o) => {
                const v = accessor(o);
                let bi = Math.floor((v - xMin) / step);
                if (bi < 0) bi = 0;
                if (bi >= nBins) bi = nBins - 1;
                const b = bins[bi];
                b.count += 1;
                b.regCounts.set(o.region, (b.regCounts.get(o.region) || 0) + 1);
            });

            return { bins, step, xMin, xMax };
        }

        function buildHistPanelSvg(cfg, obs) {
            const H = cfg.H || 272;
            const W = 460;
            const m = { top: 46, right: 18, bottom: 44, left: 46 };
            const pw = W - m.left - m.right;
            const ph = H - m.top - m.bottom;

            const vals = obs.map(cfg.accessor).filter(Number.isFinite);
            const stats = computeStats(vals);
            if (!stats) {
                return `<svg class="hm-svg" viewBox="0 0 ${W} ${H}"><text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="#b8d0e8" font-size="12">No observations for this selection</text></svg>`;
            }

            const isAllReg = regionFilter === 'ALL';
            const fixedStep = isAllReg && quarterFilter === 'ALL' ? cfg.fixedStepFull : (isAllReg ? cfg.fixedStepAllReg : null);
            const { bins, step, xMin, xMax } = buildBins(obs, cfg.accessor, fixedStep, cfg.forceZeroStart && isAllReg, isAllReg ? 18 : 12);

            const maxBar = Math.max(1, ...bins.map((b) => b.count));
            const normalPeak = (cfg.showNormal && stats.sd > 0)
                ? (stats.n * step) / (stats.sd * Math.sqrt(2 * Math.PI))
                : 0;
            const rawYMax = Math.max(maxBar, normalPeak) * 1.22;
            const yStep = Math.max(1, niceStep(rawYMax / 4));
            const yMax = Math.max(yStep, Math.ceil(rawYMax / yStep) * yStep);

            const xAt = (v) => m.left + ((v - xMin) / Math.max(xMax - xMin, 1e-9)) * pw;
            const yAt = (c) => m.top + ph - (c / yMax) * ph;

            // Y gridlines
            let grid = '';
            for (let yv = 0; yv <= yMax + 1e-9; yv += yStep) {
                const yy = yAt(yv);
                grid += `<line x1="${m.left}" y1="${yy.toFixed(1)}" x2="${W - m.right}" y2="${yy.toFixed(1)}" stroke="rgba(255,255,255,${yv === 0 ? '0.28' : '0.10'})" stroke-width="1"/>`;
                grid += `<text x="${m.left - 7}" y="${(yy + 3.5).toFixed(1)}" text-anchor="end" fill="#b8d0e8" font-size="9.5" font-family="Inter,sans-serif">${Math.round(yv)}</text>`;
            }

            // Bars
            let barsSvg = '';
            let cum = 0;
            bins.forEach((b) => {
                cum += b.count;
                if (b.count === 0) return;
                const bx0 = xAt(b.x0);
                const bx1 = xAt(b.x1);
                const bw = Math.max(bx1 - bx0 - 1.2, 1.5);
                const by = yAt(b.count);
                const bh = Math.max(m.top + ph - by, 1.5);
                const pct = ((b.count / stats.n) * 100).toFixed(1);
                const cumPct = ((cum / stats.n) * 100).toFixed(1);
                const topRegs = Array.from(b.regCounts.entries())
                    .sort((a, c) => c[1] - a[1])
                    .slice(0, 3)
                    .map(([rName, cnt]) => `${rName.replace(/ \([^)]+\)/, '')} (${cnt})`)
                    .join(', ');
                const extraStr = cfg.extraInfo ? cfg.extraInfo(b.x0, b.x1) : '';
                barsSvg += `<rect class="s5d-bar" data-panel="${cfg.title}" data-range="${cfg.fmtRange(b.x0, b.x1)}" data-extra="${extraStr}" data-count="${b.count}" data-n="${stats.n}" data-pct="${pct}" data-cum="${cumPct}" data-top="${topRegs}" x="${(bx0 + 0.6).toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="2" fill="${cfg.color}" fill-opacity="0.78" stroke="${cfg.barStroke}" stroke-width="0.6"/>`;
            });

            // Optional normal distribution curve overlay
            let normalPath = '';
            const curveCol = cfg.curveColor || '#34d399';
            if (cfg.showNormal && stats.sd > 0) {
                const pts = [];
                const nPts = 64;
                for (let i = 0; i <= nPts; i++) {
                    const xv = xMin + (i / nPts) * (xMax - xMin);
                    const z = (xv - stats.mean) / stats.sd;
                    const density = Math.exp(-0.5 * z * z) / (stats.sd * Math.sqrt(2 * Math.PI));
                    const expectedFreq = stats.n * step * density;
                    pts.push(`${xAt(xv).toFixed(1)},${yAt(expectedFreq).toFixed(1)}`);
                }
                normalPath = `<polyline points="${pts.join(' ')}" fill="none" stroke="${curveCol}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
            }

            // Mean & Median reference lines with anti-overlap label offset
            const mx = xAt(stats.mean);
            const mdx = xAt(stats.median);
            const closeLines = Math.abs(mx - mdx) < 54;
            const meanLabelY = m.top + 9;
            const medLabelY = closeLines ? m.top + 20 : m.top + 9;
            const meanAnchor = mx > W - m.right - 46 ? 'end' : 'start';
            const medAnchor = mdx < m.left + 46 ? 'start' : (closeLines && mdx <= mx ? 'end' : 'start');
            const meanDx = meanAnchor === 'end' ? -4 : 4;
            const medDx = medAnchor === 'end' ? -4 : 4;

            const refLines = `
                <line x1="${mx.toFixed(1)}" y1="${m.top}" x2="${mx.toFixed(1)}" y2="${m.top + ph}" stroke="#78beff" stroke-width="1.5" stroke-dasharray="4 3"/>
                <text x="${(mx + meanDx).toFixed(1)}" y="${meanLabelY}" text-anchor="${meanAnchor}" fill="#9fd0ff" font-size="9" font-weight="700" font-family="Inter,sans-serif">Mean ${cfg.fmtVal(stats.mean)}</text>
                <line x1="${mdx.toFixed(1)}" y1="${m.top}" x2="${mdx.toFixed(1)}" y2="${m.top + ph}" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="2.5 2.5"/>
                <text x="${(mdx + medDx).toFixed(1)}" y="${medLabelY}" text-anchor="${medAnchor}" fill="#fcd34d" font-size="9" font-weight="700" font-family="Inter,sans-serif">Med ${cfg.fmtVal(stats.median)}</text>
            `;

            // X ticks
            const xSpan = xMax - xMin;
            const xTickStep = niceStep(xSpan / 4.5);
            const firstTick = Math.ceil(xMin / xTickStep) * xTickStep;
            let xTicks = '';
            for (let xv = firstTick; xv <= xMax + 1e-9; xv += xTickStep) {
                const xx = xAt(xv);
                if (xx < m.left - 4 || xx > W - m.right + 4) continue;
                xTicks += `<line x1="${xx.toFixed(1)}" y1="${m.top + ph}" x2="${xx.toFixed(1)}" y2="${m.top + ph + 4}" stroke="rgba(255,255,255,0.35)" stroke-width="1"/>`;
                xTicks += `<text x="${xx.toFixed(1)}" y="${m.top + ph + 15}" text-anchor="middle" fill="#cfe6ff" font-size="9.5" font-family="Inter,sans-serif">${cfg.fmtAxis(xv)}</text>`;
            }

            // Skewness badge
            const absSkew = Math.abs(stats.skew);
            const skewTag = absSkew <= 0.5 ? 'Approx. symmetric' : (stats.skew > 0 ? 'Right-skewed' : 'Left-skewed');
            const skewCol = absSkew <= 0.5 ? '#6ee7b7' : '#fbbf24';
            const skewBg = absSkew <= 0.5 ? 'rgba(52,211,153,0.16)' : 'rgba(251,191,36,0.16)';
            const skewStroke = absSkew <= 0.5 ? 'rgba(52,211,153,0.45)' : 'rgba(251,191,36,0.45)';
            const skewSign = stats.skew >= 0 ? '+' : '';

            return `
                <svg class="hm-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
                    <text x="${m.left}" y="17" fill="#ffffff" font-size="12" font-weight="700" font-family="Outfit,sans-serif">${cfg.title}</text>
                    <text x="${m.left}" y="32" fill="#b8d0e8" font-size="9.5" font-family="Inter,sans-serif">SD = ${cfg.fmtVal(stats.sd)} &bull; Range [${cfg.fmtVal(stats.min)} – ${cfg.fmtVal(stats.max)}]</text>
                    <rect x="${W - m.right - 144}" y="7" width="144" height="20" rx="10" fill="${skewBg}" stroke="${skewStroke}"/>
                    <text x="${W - m.right - 72}" y="20.5" text-anchor="middle" fill="${skewCol}" font-size="9" font-weight="700" font-family="Inter,sans-serif">Skew ${skewSign}${stats.skew.toFixed(2)} &bull; ${skewTag}</text>
                    ${grid}
                    ${barsSvg}
                    ${normalPath}
                    ${refLines}
                    ${xTicks}
                    <text x="${m.left + pw / 2}" y="${H - 7}" text-anchor="middle" fill="#9fd0ff" font-size="9.5" font-weight="600" font-family="Inter,sans-serif">${cfg.unit}${cfg.showNormal ? `  •  ${cfg.curveLabel || 'Emerald'} curve = Normal N(μ, σ) fit` : ''}</text>
                </svg>
            `;
        }

        const RICE_LOG_CONFIGS = [
            {
                key: 'rice',
                title: 'Quarterly Rice Production (Raw)',
                unit: 'Production (Metric Tons)',
                color: '#78beff',
                barStroke: 'rgba(205, 232, 255, 0.55)',
                fixedStepFull: 50000,
                fixedStepAllReg: 50000,
                forceZeroStart: true,
                showNormal: false,
                accessor: (o) => o.rice,
                fmtVal: (v) => v >= 1e6 ? `${(v / 1e6).toFixed(2)}M` : `${Math.round(v).toLocaleString()}`,
                fmtAxis: (v) => v === 0 ? '0' : v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : `${Math.round(v / 1000)}k`,
                fmtRange: (a, b) => `${Math.round(a).toLocaleString()} – ${Math.round(b).toLocaleString()} MT`,
                H: 274
            },
            {
                key: 'logRice',
                title: 'Log Quarterly Rice Production (ln)',
                unit: 'ln(Production in Metric Tons)',
                color: '#a78bfa',
                barStroke: 'rgba(224, 214, 255, 0.55)',
                fixedStepFull: 0.1,
                fixedStepAllReg: 0.15,
                forceZeroStart: false,
                showNormal: true,
                accessor: (o) => o.logRice,
                fmtVal: (v) => v.toFixed(2),
                fmtAxis: (v) => Number.isInteger(Number(v.toFixed(2))) ? v.toFixed(0) : v.toFixed(1),
                fmtRange: (a, b) => `${a.toFixed(2)} – ${b.toFixed(2)} ln(MT)`,
                extraInfo: (a, b) => `≈ ${Math.round(Math.exp(a)).toLocaleString()} – ${Math.round(Math.exp(b)).toLocaleString()} MT`,
                H: 274
            }
        ];

        const ALL_VARS_CONFIGS = [
            {
                ...RICE_LOG_CONFIGS[0],
                title: 'Rice Production (MT)',
                H: 222
            },
            {
                key: 'rain',
                title: 'Quarterly Rainfall (mm)',
                unit: 'Rainfall (mm)',
                color: '#38bdf8',
                barStroke: 'rgba(205, 240, 255, 0.55)',
                fixedStepFull: 150,
                fixedStepAllReg: 150,
                forceZeroStart: true,
                showNormal: false,
                accessor: (o) => o.rain,
                fmtVal: (v) => `${v.toFixed(1)}`,
                fmtAxis: (v) => `${Math.round(v)}`,
                fmtRange: (a, b) => `${a.toFixed(0)} – ${b.toFixed(0)} mm`,
                H: 222
            },
            {
                key: 'tmax',
                title: 'Mean Maximum Temp (TMAX)',
                unit: 'Temperature (°C)',
                color: '#ffb074',
                barStroke: 'rgba(255, 224, 194, 0.55)',
                fixedStepFull: 0.5,
                fixedStepAllReg: 0.5,
                forceZeroStart: false,
                showNormal: true,
                accessor: (o) => o.tmax,
                fmtVal: (v) => `${v.toFixed(2)}°C`,
                fmtAxis: (v) => `${v.toFixed(1)}`,
                fmtRange: (a, b) => `${a.toFixed(2)} – ${b.toFixed(2)} °C`,
                H: 222
            },
            {
                key: 'tmin',
                title: 'Mean Minimum Temp (TMIN)',
                unit: 'Temperature (°C)',
                color: '#34d399',
                barStroke: 'rgba(195, 250, 225, 0.55)',
                curveColor: '#f8fafc',
                curveLabel: 'White',
                fixedStepFull: 0.5,
                fixedStepAllReg: 0.5,
                forceZeroStart: false,
                showNormal: true,
                accessor: (o) => o.tmin,
                fmtVal: (v) => `${v.toFixed(2)}°C`,
                fmtAxis: (v) => `${v.toFixed(1)}`,
                fmtRange: (a, b) => `${a.toFixed(2)} – ${b.toFixed(2)} °C`,
                H: 222
            }
        ];

        const renderChart = () => {
            if (!panelObs.length) {
                stage.innerHTML = `<div class="table-scroll"><p>Panel observation data is unavailable.</p></div>`;
                return;
            }
            const filtered = panelObs.filter((o) =>
                (quarterFilter === 'ALL' || o.quarter === quarterFilter) &&
                (regionFilter === 'ALL' || o.region === regionFilter)
            );
            const cfgs = chartView === 'all_vars' ? ALL_VARS_CONFIGS : RICE_LOG_CONFIGS;

            const regOptions = [
                `<option value="ALL"${regionFilter === 'ALL' ? ' selected' : ''}>All 16 Regions</option>`,
                ...regionsList.map((r) => `<option value="${r}"${regionFilter === r ? ' selected' : ''}>${r}</option>`)
            ].join('');

            stage.innerHTML = `
                <div class="s5d-controls">
                    <div class="seg-group" role="tablist" aria-label="Distribution View">
                        <button type="button" class="seg-btn${chartView === 'rice_log' ? ' is-active' : ''}" data-s5d-view="rice_log">Rice vs. Log(Rice)</button>
                        <button type="button" class="seg-btn${chartView === 'all_vars' ? ' is-active' : ''}" data-s5d-view="all_vars">All 4 Variables</button>
                    </div>
                    <div class="seg-group" role="tablist" aria-label="Filter Quarter">
                        <button type="button" class="seg-btn${quarterFilter === 'ALL' ? ' is-active' : ''}" data-s5d-q="ALL">All Q</button>
                        ${quartersList.map((q) => `<button type="button" class="seg-btn${quarterFilter === q ? ' is-active' : ''}" data-s5d-q="${q}">${q}</button>`).join('')}
                    </div>
                    <select class="region-select" data-s5d-filter="region" aria-label="Filter Region">
                        ${regOptions}
                    </select>
                    <span class="s5d-count-badge">n = ${filtered.length.toLocaleString()} obs</span>
                </div>
                <div class="hm-grid-2x2">
                    ${cfgs.map((c) => `<div class="hm-panel">${buildHistPanelSvg(c, filtered)}</div>`).join('')}
                </div>
            `;

            stage.querySelectorAll('[data-s5d-view]').forEach((b) => {
                b.addEventListener('click', (e) => {
                    e.stopPropagation();
                    chartView = b.dataset.s5dView;
                    renderChart();
                });
            });
            stage.querySelectorAll('[data-s5d-q]').forEach((b) => {
                b.addEventListener('click', (e) => {
                    e.stopPropagation();
                    quarterFilter = b.dataset.s5dQ;
                    renderChart();
                });
            });
            const regSel = stage.querySelector('[data-s5d-filter="region"]');
            if (regSel) {
                regSel.addEventListener('click', (e) => e.stopPropagation());
                regSel.addEventListener('change', (e) => {
                    e.stopPropagation();
                    regionFilter = e.target.value;
                    renderChart();
                });
            }
            stage.querySelectorAll('.s5d-bar').forEach((el) => {
                el.addEventListener('mousemove', (e) => {
                    const extra = el.dataset.extra ? `<div class="tt-row">${el.dataset.extra}</div>` : '';
                    const topRow = regionFilter === 'ALL' && el.dataset.top
                        ? `<div class="tt-row">Top regions: <strong>${el.dataset.top}</strong></div>`
                        : '';
                    showTooltip(e.clientX, e.clientY, `
                        <div class="tt-head">${el.dataset.panel}</div>
                        <div class="tt-row">Bin: <strong>${el.dataset.range}</strong></div>
                        ${extra}
                        <div class="tt-row">Count: <strong>${el.dataset.count}</strong> of ${Number(el.dataset.n).toLocaleString()} (<strong>${el.dataset.pct}%</strong>) &bull; Cum: <strong>${el.dataset.cum}%</strong></div>
                        ${topRow}
                    `);
                });
                el.addEventListener('mouseleave', hideTooltip);
            });
        };

        const render = () => {
            hideTooltip();
            btns.forEach((b) => b.classList.toggle('is-active', b.dataset.s5dMode === mode));
            if (mode === 'r_img') {
                stage.innerHTML = `<div class="r-proof-stage"><img class="r-proof-img" src="assets/sop5/SOP5_Figure_01_Rice_Distribution.png" alt="Rice Production Distribution Before and After Log Transformation"></div>`;
            } else if (mode === 'chart') {
                renderChart();
            } else {
                stage.innerHTML = `<div class="table-scroll">${renderHtmlTable(d.tables[1], 1, [5])}</div>`;
            }
        };
        btns.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); mode = b.dataset.s5dMode; render(); }));
        render();
    })();

    // 2. Quarterly Means Across the 16 Analytical Regions (#sop5-qmeans)
    (function setupQMeans() {
        const card = document.getElementById('sop5-qmeans');
        if (!card) return;
        const stage = card.querySelector('[data-role="s5q-stage"]');
        const btns = Array.from(card.querySelectorAll('[data-s5q-mode]'));
        let mode = 'table';

        const buildPanelSvg = (title, unit, accessor, color, fmtFn) => {
            const W = 450, H = 205;
            const m = { top: 26, right: 16, bottom: 26, left: 52 };
            const pw = W - m.left - m.right;
            const ph = H - m.top - m.bottom;
            const vals = d.quarterlyMeans.map(accessor);
            const minV = Math.min(0, ...vals) * 0.9;
            const maxV = Math.max(...vals) * 1.15;
            const baseV = title.includes('TMAX') || title.includes('TMIN') ? Math.floor(Math.min(...vals) - 1) : 0;
            const span = Math.max(maxV - baseV, 1);
            const yAt = (v) => m.top + ph - ((v - baseV) / span) * ph;
            const grpW = pw / d.quarterlyMeans.length;
            const barW = Math.min(46, grpW * 0.56);

            let bars = '';
            d.quarterlyMeans.forEach((q, idx) => {
                const val = accessor(q);
                const cx = m.left + (idx + 0.5) * grpW;
                const y = yAt(val);
                const h = m.top + ph - y;
                bars += `<rect class="s5q-bar" data-q="${q.quarter}" data-title="${title}" data-val="${fmtFn(val)} ${unit}" x="${(cx - barW / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 2).toFixed(1)}" rx="4" fill="${color}" style="cursor:pointer;"/>`;
                bars += `<text x="${cx.toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" fill="#e6f0fb" font-size="9.5" font-weight="600" font-family="Inter,sans-serif">${fmtFn(val)}</text>`;
                bars += `<text x="${cx.toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="#cfe6ff" font-size="10.5" font-weight="700" font-family="Outfit,sans-serif">${q.quarter}</text>`;
            });

            return `
                <svg class="hm-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
                    <text x="${m.left}" y="16" fill="#ffffff" font-size="12" font-weight="700" font-family="Outfit,sans-serif">${title} (${unit})</text>
                    <line x1="${m.left}" y1="${m.top + ph}" x2="${W - m.right}" y2="${m.top + ph}" stroke="rgba(255,255,255,0.25)" stroke-width="1"/>
                    ${bars}
                </svg>
            `;
        };

        const render = () => {
            hideTooltip();
            btns.forEach((b) => b.classList.toggle('is-active', b.dataset.s5qMode === mode));
            if (mode === 'r_img') {
                stage.innerHTML = `<div class="r-proof-stage"><img class="r-proof-img" src="assets/sop5/SOP5_Figure_02_Quarterly_Means.png" alt="Quarterly Means of Rice Production, Rainfall, TMAX, and TMIN"></div>`;
            } else if (mode === 'chart') {
                stage.innerHTML = `
                    <div class="hm-grid-2x2">
                        <div class="hm-panel">${buildPanelSvg('Mean Rice Production', 'MT', (q) => q.rice, '#34d399', (v) => `${(v / 1000).toFixed(1)}k`)}</div>
                        <div class="hm-panel">${buildPanelSvg('Mean Rainfall', 'mm', (q) => q.rain, '#78beff', (v) => v.toFixed(1))}</div>
                        <div class="hm-panel">${buildPanelSvg('Mean TMAX', '°C', (q) => q.tmax, '#ffb074', (v) => v.toFixed(2))}</div>
                        <div class="hm-panel">${buildPanelSvg('Mean TMIN', '°C', (q) => q.tmin, '#a78bfa', (v) => v.toFixed(2))}</div>
                    </div>
                `;
                stage.querySelectorAll('.s5q-bar').forEach((el) => {
                    el.addEventListener('mousemove', (e) => showTooltip(e.clientX, e.clientY, `<div class="tt-head">${el.dataset.q} &bull; ${el.dataset.title}</div><div class="tt-row">Mean (320 obs): <strong>${el.dataset.val}</strong></div>`));
                    el.addEventListener('mouseleave', hideTooltip);
                });
            } else {
                stage.innerHTML = `<div class="table-scroll">${renderHtmlTable(d.tables[2], 1, [2, 3, 4, 5])}</div>`;
            }
        };
        btns.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); mode = b.dataset.s5qMode; render(); }));
        render();
    })();

    // 3. Within-Region Pearson Correlations (#sop5-corr)
    (function setupCorr() {
        const card = document.getElementById('sop5-corr');
        if (!card) return;
        const stage = card.querySelector('[data-role="s5c-stage"]');
        const btns = Array.from(card.querySelectorAll('[data-s5c-mode]'));
        let mode = 'table';

        const colorForR = (r) => {
            const mag = Math.min(Math.abs(r), 1);
            if (r >= 0) {
                const rr = Math.round(240 - mag * 200);
                const gg = Math.round(246 - mag * 140);
                const bb = Math.round(252 - mag * 12);
                return `rgb(${rr},${gg},${bb})`;
            }
            const rr = Math.round(244 - mag * 12);
            const gg = Math.round(240 - mag * 175);
            const bb = Math.round(240 - mag * 175);
            return `rgb(${rr},${gg},${bb})`;
        };

        const render = () => {
            hideTooltip();
            btns.forEach((b) => b.classList.toggle('is-active', b.dataset.s5cMode === mode));
            if (mode === 'r_img') {
                stage.innerHTML = `<div class="r-proof-stage"><img class="r-proof-img" src="assets/sop5/SOP5_Figure_03_Within_Region_Correlation.png" alt="Within-Region Pearson Correlation Matrix"></div>`;
            } else if (mode === 'heatmap') {
                const keys = ['log_rice', 'rainfall', 'tmax', 'tmin'];
                const labels = { log_rice: 'log(Rice)', rainfall: 'Rainfall', tmax: 'TMAX', tmin: 'TMIN' };
                const W = 500, H = 292, m = { top: 48, right: 16, bottom: 18, left: 82 };
                const cw = (W - m.left - m.right) / 4;
                const ch = (H - m.top - m.bottom) / 4;
                let cells = '';
                d.corrMatrix.forEach((row, ri) => {
                    cells += `<text x="${m.left - 8}" y="${(m.top + (ri + 0.5) * ch + 4).toFixed(1)}" text-anchor="end" fill="#e6f0fb" font-size="11" font-weight="700" font-family="Inter,sans-serif">${labels[row.varName] || row.varName}</text>`;
                    keys.forEach((ck, ci) => {
                        if (ri === 0) cells += `<text x="${(m.left + (ci + 0.5) * cw).toFixed(1)}" y="${m.top - 10}" text-anchor="middle" fill="#e6f0fb" font-size="11" font-weight="700" font-family="Inter,sans-serif">${labels[ck]}</text>`;
                        const v = row[ck];
                        const bg = colorForR(v);
                        const tc = Math.abs(v) > 0.45 ? '#ffffff' : '#0f172a';
                        const x = m.left + ci * cw, y = m.top + ri * ch;
                        cells += `<rect class="hm-cell s5c-cell" data-r1="${labels[row.varName]}" data-r2="${labels[ck]}" data-val="${v.toFixed(4)}" x="${(x + 2).toFixed(1)}" y="${(y + 2).toFixed(1)}" width="${(cw - 4).toFixed(1)}" height="${(ch - 4).toFixed(1)}" rx="6" fill="${bg}"/>`;
                        cells += `<text x="${(x + cw / 2).toFixed(1)}" y="${(y + ch / 2 + 4).toFixed(1)}" text-anchor="middle" fill="${tc}" font-size="11.5" font-weight="700" font-family="Inter,sans-serif" pointer-events="none">${v.toFixed(4)}</text>`;
                    });
                });
                const heatmapSvg = `
                    <svg class="hm-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
                        <text x="${m.left}" y="19" fill="#ffffff" font-size="12.5" font-weight="700" font-family="Outfit,sans-serif">Within-Region Pearson Correlation (r)</text>
                        ${cells}
                    </svg>
                `;

                const vifRows = d.vif || [];
                const VW = 500, VH = 292, vm = { top: 44, right: 56, bottom: 38, left: 118 };
                const vpw = VW - vm.left - vm.right;
                const vph = VH - vm.top - vm.bottom;
                const maxVif = 10.5;
                const vxAt = (v) => vm.left + (Math.max(0, v) / maxVif) * vpw;
                const vRowH = vph / Math.max(vifRows.length, 1);

                let vGrid = '';
                [0, 2, 4, 5, 6, 8, 10].forEach((xv) => {
                    const xx = vxAt(xv);
                    const isWarn = xv === 5;
                    const isCrit = xv === 10;
                    const strokeCol = isCrit ? 'rgba(251,113,133,0.68)' : isWarn ? 'rgba(251,191,36,0.65)' : 'rgba(255,255,255,0.11)';
                    const dash = isWarn || isCrit ? 'stroke-dasharray="4 3"' : '';
                    vGrid += `<line x1="${xx.toFixed(1)}" y1="${vm.top}" x2="${xx.toFixed(1)}" y2="${VH - vm.bottom}" stroke="${strokeCol}" stroke-width="${isWarn || isCrit ? 1.4 : 1}" ${dash}/>`;
                    vGrid += `<text x="${xx.toFixed(1)}" y="${VH - 18}" text-anchor="middle" fill="${isCrit ? '#fda4af' : isWarn ? '#fcd34d' : '#b8d0e8'}" font-size="9.5" font-weight="${isWarn || isCrit ? 700 : 500}" font-family="Inter,sans-serif">${xv}</text>`;
                });

                let vBars = '';
                vifRows.forEach((item, idx) => {
                    const cy = vm.top + (idx + 0.5) * vRowH;
                    const barH = Math.min(22, vRowH * 0.58);
                    const bw = Math.max(vxAt(item.vif) - vm.left, 2);
                    const isMod = item.vif >= 5;
                    const col = isMod ? '#fbbf24' : '#34d399';
                    const status = item.vif >= 10 ? 'High multicollinearity (>= 10)' : isMod ? 'Moderate (5–10, acceptable < 10)' : 'Low collinearity (< 5)';
                    vBars += `<g class="s5c-vif-row" data-pred="${item.predictor}" data-vif="${item.vif.toFixed(3)}" data-status="${status}" style="cursor:pointer;">`;
                    vBars += `<rect x="0" y="${(cy - vRowH / 2).toFixed(1)}" width="${VW}" height="${vRowH.toFixed(1)}" fill="transparent"/>`;
                    vBars += `<text x="${vm.left - 8}" y="${(cy + 4).toFixed(1)}" text-anchor="end" fill="#e6f0fb" font-size="11" font-weight="600" font-family="Inter,sans-serif">${item.predictor}</text>`;
                    vBars += `<rect x="${vm.left}" y="${(cy - barH / 2).toFixed(1)}" width="${bw.toFixed(1)}" height="${barH.toFixed(1)}" rx="5" fill="${col}" fill-opacity="0.88"/>`;
                    vBars += `<text x="${(vm.left + bw + 7).toFixed(1)}" y="${(cy + 4).toFixed(1)}" fill="${col}" font-size="11" font-weight="700" font-family="Inter,sans-serif">${item.vif.toFixed(3)}</text>`;
                    vBars += `</g>`;
                });

                const vifSvg = `
                    <svg class="hm-svg" viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="xMidYMid meet">
                        <text x="${vm.left}" y="19" fill="#ffffff" font-size="12.5" font-weight="700" font-family="Outfit,sans-serif">Variance Inflation Factors (VIF)</text>
                        <text x="${vm.left}" y="33" fill="#b8d0e8" font-size="9.5" font-family="Inter,sans-serif">All predictors &lt; 10 threshold (max = 6.080)</text>
                        ${vGrid}${vBars}
                        <text x="${vm.left + vpw / 2}" y="${VH - 4}" text-anchor="middle" fill="#9fd0ff" font-size="9.2" font-weight="600" font-family="Inter,sans-serif">VIF (Dashed: 5 = Moderate, 10 = High)</text>
                    </svg>
                `;

                stage.innerHTML = `
                    <div class="hm-grid-2x2">
                        <div class="hm-panel">${heatmapSvg}</div>
                        <div class="hm-panel">${vifSvg}</div>
                    </div>
                `;
                stage.querySelectorAll('.s5c-cell').forEach((el) => {
                    el.addEventListener('mousemove', (e) => showTooltip(e.clientX, e.clientY, `<div class="tt-head">${el.dataset.r1} &times; ${el.dataset.r2}</div><div class="tt-row">Within-Region Pearson r: <strong>${el.dataset.val}</strong></div>`));
                    el.addEventListener('mouseleave', hideTooltip);
                });
                stage.querySelectorAll('.s5c-vif-row').forEach((el) => {
                    el.addEventListener('mousemove', (e) => showTooltip(e.clientX, e.clientY, `<div class="tt-head">${el.dataset.pred}</div><div class="tt-row">VIF: <strong>${el.dataset.vif}</strong></div><div class="tt-row">${el.dataset.status}</div>`));
                    el.addEventListener('mouseleave', hideTooltip);
                });
            } else {
                const vifBlock = d.vifTable
                    ? `<div class="table-scroll" style="margin-top:14px;">${renderHtmlTable(d.vifTable, 1, [1])}</div>`
                    : '';
                stage.innerHTML = `
                    <div class="table-scroll">${renderHtmlTable(d.tables[3], 1, [1])}</div>
                    ${vifBlock}
                `;
            }
        };
        btns.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); mode = b.dataset.s5cMode; render(); }));
        render();
    })();

    // 4. Matched-Sample Model Fit Comparison (#sop5-fit)
    (function setupFit() {
        const card = document.getElementById('sop5-fit');
        if (!card) return;
        const stage = card.querySelector('[data-role="s5f-stage"]');
        const btns = Array.from(card.querySelectorAll('[data-s5f-mode]'));
        let mode = 'table';

        const render = () => {
            hideTooltip();
            btns.forEach((b) => b.classList.toggle('is-active', b.dataset.s5fMode === mode));
            if (mode === 'r_img') {
                stage.innerHTML = `<div class="r-proof-stage"><img class="r-proof-img" src="assets/sop5/SOP5_Figure_05_Model_Fit_Comparison.png" alt="Matched-Sample Within R2 Comparison"></div>`;
            } else if (mode === 'chart') {
                const W = 900, H = 310, m = { top: 28, right: 145, bottom: 32, left: 210 };
                const pw = W - m.left - m.right, ph = H - m.top - m.bottom;
                const maxR = 0.25;
                const xAt = (v) => m.left + (Math.max(0, v) / maxR) * pw;
                const rowH = ph / d.modelFit.length;
                let grid = '';
                [0, 0.05, 0.10, 0.15, 0.20, 0.25].forEach((xv) => {
                    const xx = xAt(xv);
                    grid += `<line x1="${xx.toFixed(1)}" y1="${m.top}" x2="${xx.toFixed(1)}" y2="${H - m.bottom}" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>`;
                    grid += `<text x="${xx.toFixed(1)}" y="${H - 12}" text-anchor="middle" fill="#b8d0e8" font-size="10" font-family="Inter,sans-serif">${xv.toFixed(2)}</text>`;
                });
                let bars = '';
                d.modelFit.forEach((r, i) => {
                    const cy = m.top + (i + 0.5) * rowH;
                    const barH = Math.min(24, rowH * 0.58);
                    const spec = r.type || (r.model.startsWith('Current_') ? 'Contemporaneous' : 'Distributed lag');
                    const isLag = spec === 'Distributed lag';
                    const col = r.model === 'Rainfall_TMAX_TMIN' ? '#34d399' : isLag ? '#78beff' : '#94a3b8';
                    const w = xAt(r.r2) - m.left;
                    const adjStr = Number.isFinite(r.adjR2) ? r.adjR2.toFixed(5) : 'N/A';
                    bars += `<g class="s5f-row" data-model="${r.model}" data-type="${spec}" data-r2="${r.r2.toFixed(5)}" data-adj="${adjStr}" style="cursor:pointer;">`;
                    bars += `<text x="${m.left - 10}" y="${(cy + 4).toFixed(1)}" text-anchor="end" fill="#e6f0fb" font-size="11" font-weight="600" font-family="Inter,sans-serif">${r.model.replace(/_/g, ' ')}</text>`;
                    bars += `<rect x="${m.left}" y="${(cy - barH / 2).toFixed(1)}" width="${Math.max(w, 2).toFixed(1)}" height="${barH.toFixed(1)}" rx="5" fill="${col}" fill-opacity="${isLag ? 0.92 : 0.68}"/>`;
                    bars += `<text x="${(m.left + w + 8).toFixed(1)}" y="${(cy + 4).toFixed(1)}" fill="${col}" font-size="10.8" font-weight="700" font-family="Inter,sans-serif">${r.r2.toFixed(4)} (${spec})</text>`;
                    bars += `</g>`;
                });
                stage.innerHTML = `<div class="hm-single-wrap" style="height:clamp(260px,42vh,350px);"><svg class="hm-svg" viewBox="0 0 ${W} ${H}"><text x="${m.left}" y="17" fill="#ffffff" font-size="13" font-weight="700" font-family="Outfit,sans-serif">Within R² Across Matched Specifications (N = 1,264)</text>${grid}${bars}</svg></div>`;
                stage.querySelectorAll('.s5f-row').forEach((el) => {
                    el.addEventListener('mousemove', (e) => showTooltip(e.clientX, e.clientY, `<div class="tt-head">${el.dataset.model} (${el.dataset.type})</div><div class="tt-row">Within R²: <strong>${el.dataset.r2}</strong></div><div class="tt-row">Adjusted Within R²: <strong>${el.dataset.adj}</strong></div>`));
                    el.addEventListener('mouseleave', hideTooltip);
                });
            } else {
                stage.innerHTML = `<div class="table-scroll">${renderHtmlTable(d.tables[4], 2, [3])}</div>`;
            }
        };
        btns.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); mode = b.dataset.s5fMode; render(); }));
        render();
    })();

    // 5. Final Distributed-Lag Coefficients with Driscoll-Kraay Standard Errors (#sop5-coef)
    (function setupCoef() {
        const card = document.getElementById('sop5-coef');
        if (!card) return;
        const stage = card.querySelector('[data-role="s5k-stage"]');
        const btns = Array.from(card.querySelectorAll('[data-s5k-mode]'));
        let mode = 'table';

        const render = () => {
            hideTooltip();
            btns.forEach((b) => b.classList.toggle('is-active', b.dataset.s5kMode === mode));
            if (mode === 'r_img') {
                stage.innerHTML = `<div class="r-proof-stage"><img class="r-proof-img" src="assets/sop5/SOP5_Figure_04_Final_Model_Coefficients.png" alt="Final Distributed-Lag Coefficient Estimates"></div>`;
            } else if (mode === 'forest') {
                const W = 900, H = 330, m = { top: 28, right: 168, bottom: 34, left: 130 };
                const pw = W - m.left - m.right, ph = H - m.top - m.bottom;
                const minX = -30, maxX = 44;
                const xAt = (v) => m.left + ((v - minX) / (maxX - minX)) * pw;
                const rowH = ph / d.finalCoefficients.length;
                let grid = '';
                [-20, -10, 0, 10, 20, 30, 40].forEach((xv) => {
                    const xx = xAt(xv);
                    const isZ = xv === 0;
                    grid += `<line x1="${xx.toFixed(1)}" y1="${m.top}" x2="${xx.toFixed(1)}" y2="${H - m.bottom}" stroke="${isZ ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.1)'}" stroke-width="${isZ ? 1.3 : 1}" ${isZ ? 'stroke-dasharray="4 3"' : ''}/>`;
                    grid += `<text x="${xx.toFixed(1)}" y="${H - 12}" text-anchor="middle" fill="#b8d0e8" font-size="10" font-family="Inter,sans-serif">${xv}%</text>`;
                });
                let rows = '';
                d.finalCoefficients.forEach((c, i) => {
                    const cy = m.top + (i + 0.5) * rowH;
                    const col = c.sig === '.' ? '#fbbf24' : c.pct >= 0 ? '#34d399' : '#fb7185';
                    const lox = xAt(c.loPct), hix = xAt(c.hiPct), px = xAt(c.pct);
                    rows += `<g class="stl-dumb-row s5k-row" data-idx="${i}" style="cursor:pointer;">`;
                    rows += `<rect x="${m.left}" y="${(cy - rowH / 2).toFixed(1)}" width="${W - m.left}" height="${rowH.toFixed(1)}" fill="transparent"/>`;
                    rows += `<text x="${m.left - 10}" y="${(cy + 4).toFixed(1)}" text-anchor="end" fill="#e6f0fb" font-size="11.5" font-weight="700" font-family="Inter,sans-serif">${c.variable}</text>`;
                    rows += `<line x1="${lox.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${hix.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${col}" stroke-width="2.2" opacity="0.82"/>`;
                    rows += `<circle cx="${px.toFixed(1)}" cy="${cy.toFixed(1)}" r="5" fill="${col}" stroke="#0d2238" stroke-width="1.2"/>`;
                    const sign = c.pct >= 0 ? '+' : '';
                    rows += `<text x="${W - m.right + 10}" y="${(cy + 4).toFixed(1)}" fill="${col}" font-size="10.8" font-weight="700" font-family="Inter,sans-serif">${sign}${c.pct.toFixed(3)}% ${c.sig}</text>`;
                    rows += `</g>`;
                });
                stage.innerHTML = `<div class="hm-single-wrap" style="height:clamp(270px,44vh,360px);"><svg class="hm-svg" viewBox="0 0 ${W} ${H}"><text x="${m.left}" y="18" fill="#ffffff" font-size="13" font-weight="700" font-family="Outfit,sans-serif">Percentage Effect on Regional Rice Production per Unit Change (95% DK CI)</text>${grid}${rows}</svg></div>`;
                stage.querySelectorAll('.s5k-row').forEach((el) => {
                    const c = d.finalCoefficients[Number(el.dataset.idx)];
                    el.addEventListener('mousemove', (e) => showTooltip(e.clientX, e.clientY, `
                        <div class="tt-head">${c.variable} (${c.sig})</div>
                        <div class="tt-row">Estimate (log): <strong>${c.est.toFixed(6)}</strong> &bull; DK SE: <strong>${c.se.toFixed(6)}</strong></div>
                        <div class="tt-row">% Effect: <strong>${c.pct >= 0 ? '+' : ''}${c.pct.toFixed(4)}%</strong> &bull; 95% CI: <strong>[${c.loPct.toFixed(4)}%, ${c.hiPct.toFixed(4)}%]</strong></div>
                        <div class="tt-row">t = <strong>${c.stat.toFixed(3)}</strong> &bull; p = <strong>${c.p.toExponential(3)}</strong></div>
                    `));
                    el.addEventListener('mouseleave', hideTooltip);
                });
            } else {
                stage.innerHTML = `<div class="table-scroll">${renderHtmlTable(d.tables[5], 1, [1, 7])}</div>`;
            }
        };
        btns.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); mode = b.dataset.s5kMode; render(); }));
        render();
    })();

    // 6. Residual-Dependence Diagnostic Results (#sop5-diag)
    (function setupDiag() {
        const card = document.getElementById('sop5-diag');
        if (!card) return;
        const stage = card.querySelector('[data-role="s5g-stage"]');
        const btns = Array.from(card.querySelectorAll('[data-s5g-mode]'));
        let mode = 'table';
        const render = () => {
            hideTooltip();
            btns.forEach((b) => b.classList.toggle('is-active', b.dataset.s5gMode === mode));
            if (mode === 'r_img') {
                stage.innerHTML = `<div class="r-proof-stage"><img class="r-proof-img" src="assets/sop5/SOP5_Figure_06_Residual_Diagnostics.png" alt="Residual Diagnostic Plots for Final Distributed-Lag Model"></div>`;
            } else if (mode === 'chart') {
                const resRows = d.tables[7]?.rows || [];
                const diagRows = d.tables[6]?.rows || [];
                const getRes = (name) => {
                    const hit = resRows.find((r) => r[0] === name);
                    return hit ? parseFloat(hit[1]) : 0;
                };
                const N = Math.round(getRes('N')) || 1264;
                const mean = getRes('Mean');
                const sd = getRes('SD');
                const minV = getRes('Minimum');
                const med = getRes('Median');
                const maxV = getRes('Maximum');
                const skew = getRes('Skewness');
                const kurt = getRes('Excess kurtosis');
                const beyond2 = Math.round(getRes('Count beyond +/-2 SD'));
                const beyond3 = Math.round(getRes('Count beyond +/-3 SD'));
                const within2 = N - beyond2;
                const band23 = beyond2 - beyond3;

                const W = 920, H = 336;
                const px0 = 36, px1 = 532, pw = px1 - px0;
                const minX = -2.0, maxX = 1.6;
                const xAt = (v) => px0 + ((v - minX) / (maxX - minX)) * pw;

                const ticks = [-1.5, -1.0, -0.5, 0, 0.5, 1.0, 1.5].map((xv) => {
                    const xx = xAt(xv);
                    const isZ = xv === 0;
                    return `
                        <line x1="${xx.toFixed(1)}" y1="48" x2="${xx.toFixed(1)}" y2="152" stroke="${isZ ? 'rgba(255,255,255,0.48)' : 'rgba(255,255,255,0.1)'}" stroke-width="${isZ ? 1.3 : 1}" ${isZ ? 'stroke-dasharray="4 3"' : ''}/>
                        <text x="${xx.toFixed(1)}" y="168" text-anchor="middle" fill="#b8d0e8" font-size="10" font-family="Inter,sans-serif">${xv.toFixed(1)}</text>
                    `;
                }).join('');

                const xMin = xAt(minV), xMax = xAt(maxV);
                const x3L = xAt(-3 * sd), x3R = xAt(3 * sd);
                const x2L = xAt(-2 * sd), x2R = xAt(2 * sd);
                const x1L = xAt(-sd), x1R = xAt(sd);
                const xMean = xAt(mean), xMed = xAt(med);

                const barX = 36, barW = 496, barY = 216, barH = 26;
                const wIn2 = (within2 / N) * barW;
                const w23 = (band23 / N) * barW;
                const wOut3 = (beyond3 / N) * barW;

                const bgStat = diagRows[0] ? parseFloat(diagRows[0][1]) : 939.45106;
                const cdStat = diagRows[1] ? parseFloat(diagRows[1][1]) : -6.089646;

                stage.innerHTML = `
                    <div class="hm-single-wrap" style="height:clamp(280px,45vh,370px);">
                        <svg class="hm-svg" viewBox="0 0 ${W} ${H}">
                            <text x="36" y="20" fill="#ffffff" font-size="12.5" font-weight="700" font-family="Outfit,sans-serif">Residual Distribution and Standard-Deviation Thresholds (N = ${N.toLocaleString()})</text>
                            <text x="36" y="37" fill="#b8d0e8" font-size="10.5" font-family="Inter,sans-serif">SD = ${sd.toFixed(5)} &bull; Skewness = ${skew.toFixed(5)} &bull; Excess Kurtosis = +${kurt.toFixed(5)}</text>

                            ${ticks}

                            <!-- SD Bands -->
                            <g class="s5g-tip" data-head="&plusmn;3 SD Band ([${(-3 * sd).toFixed(4)}, ${(3 * sd).toFixed(4)}])" data-body="Covers ${((N - beyond3) / N * 100).toFixed(2)}% (${N - beyond3}/${N}) of residuals; ${beyond3} beyond &plusmn;3 SD" style="cursor:pointer;">
                                <rect x="${x3L.toFixed(1)}" y="68" width="${(x3R - x3L).toFixed(1)}" height="60" rx="6" fill="rgba(251,113,133,0.16)" stroke="rgba(251,113,133,0.45)" stroke-width="1"/>
                            </g>
                            <g class="s5g-tip" data-head="&plusmn;2 SD Band ([${(-2 * sd).toFixed(4)}, ${(2 * sd).toFixed(4)}])" data-body="Covers ${(within2 / N * 100).toFixed(2)}% (${within2}/${N}) of residuals; ${beyond2} beyond &plusmn;2 SD" style="cursor:pointer;">
                                <rect x="${x2L.toFixed(1)}" y="75" width="${(x2R - x2L).toFixed(1)}" height="46" rx="5" fill="rgba(120,190,255,0.20)" stroke="rgba(120,190,255,0.52)" stroke-width="1"/>
                            </g>
                            <g class="s5g-tip" data-head="&plusmn;1 SD Band ([${(-sd).toFixed(4)}, ${sd.toFixed(4)}])" data-body="Central &plusmn;1 SD dispersion around Mean = ${mean.toFixed(5)}" style="cursor:pointer;">
                                <rect x="${x1L.toFixed(1)}" y="83" width="${(x1R - x1L).toFixed(1)}" height="30" rx="4" fill="rgba(52,211,153,0.28)" stroke="rgba(52,211,153,0.72)" stroke-width="1.2"/>
                            </g>

                            <!-- Min-Max Range Whisker -->
                            <g class="s5g-tip" data-head="Observed Min–Max Range" data-body="Minimum: <strong>${minV.toFixed(5)}</strong> &bull; Maximum: <strong>${maxV.toFixed(5)}</strong> &bull; Median: <strong>${med.toFixed(5)}</strong>" style="cursor:pointer;">
                                <line x1="${xMin.toFixed(1)}" y1="98" x2="${xMax.toFixed(1)}" y2="98" stroke="#ffffff" stroke-width="2"/>
                                <line x1="${xMin.toFixed(1)}" y1="88" x2="${xMin.toFixed(1)}" y2="108" stroke="#ffffff" stroke-width="2.2"/>
                                <line x1="${xMax.toFixed(1)}" y1="88" x2="${xMax.toFixed(1)}" y2="108" stroke="#ffffff" stroke-width="2.2"/>
                                <circle cx="${xMean.toFixed(1)}" cy="98" r="4.5" fill="#9fd0ff" stroke="#0d2238" stroke-width="1.2"/>
                                <polygon points="${xMed.toFixed(1)},91 ${(xMed + 6).toFixed(1)},98 ${xMed.toFixed(1)},105 ${(xMed - 6).toFixed(1)},98" fill="#fbbf24" stroke="#0d2238" stroke-width="1"/>
                            </g>

                            <text x="${xMin.toFixed(1)}" y="59" text-anchor="middle" fill="#e6f0fb" font-size="9.5" font-weight="600" font-family="Inter,sans-serif">Min ${minV.toFixed(3)}</text>
                            <text x="${xMax.toFixed(1)}" y="59" text-anchor="middle" fill="#e6f0fb" font-size="9.5" font-weight="600" font-family="Inter,sans-serif">Max ${maxV.toFixed(3)}</text>
                            <text x="${xMed.toFixed(1)}" y="142" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="600" font-family="Inter,sans-serif">Median ${med.toFixed(4)}</text>

                            <!-- Stacked Outlier Share Bar -->
                            <text x="36" y="204" fill="#ffffff" font-size="11.5" font-weight="700" font-family="Outfit,sans-serif">Observation Share by SD Threshold</text>
                            <g class="s5g-tip" data-head="Within &plusmn;2 SD" data-body="<strong>${within2.toLocaleString()}</strong> of ${N.toLocaleString()} observations (<strong>${(within2 / N * 100).toFixed(2)}%</strong>)" style="cursor:pointer;">
                                <rect x="${barX}" y="${barY}" width="${wIn2.toFixed(1)}" height="${barH}" rx="4" fill="#34d399" fill-opacity="0.88"/>
                            </g>
                            <g class="s5g-tip" data-head="Between 2 SD and 3 SD" data-body="<strong>${band23}</strong> of ${N.toLocaleString()} observations (<strong>${(band23 / N * 100).toFixed(2)}%</strong>)" style="cursor:pointer;">
                                <rect x="${(barX + wIn2).toFixed(1)}" y="${barY}" width="${w23.toFixed(1)}" height="${barH}" fill="#fbbf24" fill-opacity="0.92"/>
                            </g>
                            <g class="s5g-tip" data-head="Extreme residual observations (beyond &plusmn;3 SD)" data-body="<strong>${beyond3}</strong> of ${N.toLocaleString()} observations (<strong>${(beyond3 / N * 100).toFixed(2)}%</strong>)" style="cursor:pointer;">
                                <rect x="${(barX + wIn2 + w23).toFixed(1)}" y="${barY}" width="${Math.max(wOut3, 4).toFixed(1)}" height="${barH}" rx="2" fill="#fb7185"/>
                            </g>
                            <text x="${(barX + wIn2 / 2).toFixed(1)}" y="${barY + 17}" text-anchor="middle" fill="#091b2e" font-size="10.5" font-weight="700" font-family="Inter,sans-serif">${within2.toLocaleString()} (${(within2 / N * 100).toFixed(1)}%)</text>

                            <!-- Legend -->
                            <rect x="36" y="256" width="10" height="10" rx="2" fill="#34d399"/>
                            <text x="50" y="265" fill="#e6f0fb" font-size="9.5" font-family="Inter,sans-serif">Within &plusmn;2 SD (${within2.toLocaleString()})</text>
                            <rect x="168" y="256" width="10" height="10" rx="2" fill="#fbbf24"/>
                            <text x="182" y="265" fill="#e6f0fb" font-size="9.5" font-family="Inter,sans-serif">2–3 SD (${band23})</text>
                            <rect x="256" y="256" width="10" height="10" rx="2" fill="#fb7185"/>
                            <text x="270" y="265" fill="#e6f0fb" font-size="9.5" font-family="Inter,sans-serif">Extreme residual observations (beyond &plusmn;3 SD) (${beyond3})</text>

                            <rect x="36" y="282" width="496" height="36" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)"/>
                            <text x="50" y="304" fill="#9fd0ff" font-size="10.5" font-weight="600" font-family="Inter,sans-serif">Band Legend:  Green = &plusmn;1 SD  &bull;  Blue = &plusmn;2 SD  &bull;  Rose = &plusmn;3 SD  &bull;  Diamond = Median</text>

                            <!-- Right Panel: Dependence Diagnostics -->
                            <line x1="556" y1="16" x2="556" y2="320" stroke="rgba(255,255,255,0.14)" stroke-width="1"/>
                            <text x="576" y="20" fill="#ffffff" font-size="13" font-weight="700" font-family="Outfit,sans-serif">Residual-Dependence Tests</text>
                            <text x="576" y="37" fill="#b8d0e8" font-size="10.5" font-family="Inter,sans-serif">Recomputed on Final Distributed-Lag Model</text>

                            <!-- Breusch-Godfrey Card -->
                            <g class="s5g-tip" data-head="Panel Serial Correlation (Breusch–Godfrey, Order 4)" data-body="Statistic = <strong>${bgStat.toFixed(6)}</strong> &bull; p-value = <strong>0 (&lt; 0.001)</strong> &bull; Strong serial correlation detected" style="cursor:pointer;">
                                <rect x="576" y="54" width="320" height="92" rx="10" fill="rgba(20,46,74,0.58)" stroke="rgba(251,113,133,0.45)" stroke-width="1.2"/>
                                <text x="592" y="76" fill="#e6f0fb" font-size="11" font-weight="700" font-family="Inter,sans-serif">Breusch–Godfrey (Order 4)</text>
                                <text x="592" y="92" fill="#b8d0e8" font-size="9.8" font-family="Inter,sans-serif">Panel serial correlation test</text>
                                <text x="592" y="122" fill="#fb7185" font-size="22" font-weight="700" font-family="Outfit,sans-serif">${bgStat.toFixed(2)}</text>
                                <rect x="780" y="103" width="100" height="22" rx="11" fill="rgba(251,113,133,0.2)" stroke="rgba(251,113,133,0.55)"/>
                                <text x="830" y="118" text-anchor="middle" fill="#fecdd3" font-size="10" font-weight="700" font-family="Inter,sans-serif">p &lt; 0.001</text>
                                <rect x="592" y="132" width="288" height="3" rx="1.5" fill="#fb7185" fill-opacity="0.85"/>
                            </g>

                            <!-- Pesaran CD Card -->
                            <g class="s5g-tip" data-head="Cross-Sectional Dependence (Pesaran CD)" data-body="Statistic = <strong>${cdStat.toFixed(6)}</strong> &bull; p-value = <strong>0 (&lt; 0.001)</strong> &bull; Cross-sectional dependence detected" style="cursor:pointer;">
                                <rect x="576" y="160" width="320" height="92" rx="10" fill="rgba(20,46,74,0.58)" stroke="rgba(120,190,255,0.45)" stroke-width="1.2"/>
                                <text x="592" y="182" fill="#e6f0fb" font-size="11" font-weight="700" font-family="Inter,sans-serif">Pesaran CD Test</text>
                                <text x="592" y="198" fill="#b8d0e8" font-size="9.8" font-family="Inter,sans-serif">Cross-sectional dependence across regions</text>
                                <text x="592" y="228" fill="#78beff" font-size="22" font-weight="700" font-family="Outfit,sans-serif">${cdStat.toFixed(3)}</text>
                                <rect x="780" y="209" width="100" height="22" rx="11" fill="rgba(120,190,255,0.2)" stroke="rgba(120,190,255,0.55)"/>
                                <text x="830" y="224" text-anchor="middle" fill="#dbeafe" font-size="10" font-weight="700" font-family="Inter,sans-serif">p &lt; 0.001</text>
                                <rect x="592" y="238" width="288" height="3" rx="1.5" fill="#78beff" fill-opacity="0.85"/>
                            </g>

                            <!-- Takeaway Box -->
                            <rect x="576" y="266" width="320" height="52" rx="8" fill="rgba(52,211,153,0.14)" stroke="rgba(52,211,153,0.45)"/>
                            <text x="590" y="287" fill="#6ee7b7" font-size="10.5" font-weight="700" font-family="Inter,sans-serif">Driscoll–Kraay Standard Errors Used</text>
                            <text x="590" y="304" fill="#e6f0fb" font-size="10" font-family="Inter,sans-serif">Driscoll–Kraay SE accounts for both forms of dependence.</text>
                        </svg>
                    </div>
                `;
                stage.querySelectorAll('.s5g-tip').forEach((el) => {
                    el.addEventListener('mousemove', (e) => showTooltip(e.clientX, e.clientY, `<div class="tt-head">${el.dataset.head}</div><div class="tt-row">${el.dataset.body}</div>`));
                    el.addEventListener('mouseleave', hideTooltip);
                });
            } else {
                stage.innerHTML = `
                    <div class="table-scroll" style="margin-bottom:14px;">${renderHtmlTable(d.tables[6], 1, [1])}</div>
                    <div class="table-scroll">${renderHtmlTable(d.tables[7], 1, [1])}</div>
                `;
            }
        };
        btns.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); mode = b.dataset.s5gMode; render(); }));
        render();
    })();
};
