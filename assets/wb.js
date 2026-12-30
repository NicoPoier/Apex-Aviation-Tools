/**
 * APEX Flight Academy - Weight & Balance + V-Speeds + Performance Calculator (wb.js)
 * Clean rewrite for static hosting (Cloudflare Pages / GitHub Pages) and WordPress.
 */
(function () {
    'use strict';

    const DEFAULT_ASSETS_URL = './assets/';

    const ENVELOPES = {
        da40: {
            normal: [
                { x: 2.16, y: 950 },
                { x: 2.16, y: 1080 },
                { x: 2.25, y: 1200 },
                { x: 2.38, y: 1310 },
                { x: 2.48, y: 1310 },
                { x: 2.53, y: 1200 },
                { x: 2.53, y: 950 },
                { x: 2.16, y: 950 }
            ],
            utility: [
                { x: 2.16, y: 950 },
                { x: 2.16, y: 1080 },
                { x: 2.25, y: 1180 },
                { x: 2.36, y: 1180 },
                { x: 2.41, y: 1080 },
                { x: 2.41, y: 950 },
                { x: 2.16, y: 950 }
            ],
            limits: { maxZfw: 1220, maxTow: 1310, maxLdw: 1245, minCg: 2.16, maxCg: 2.53 }
        },
        da42: {
            normal: [
                { x: 2.15, y: 1300 },
                { x: 2.15, y: 1650 },
                { x: 2.28, y: 1999 },
                { x: 2.46, y: 1999 },
                { x: 2.55, y: 1750 },
                { x: 2.55, y: 1300 },
                { x: 2.15, y: 1300 }
            ],
            utility: [],
            limits: { maxZfw: 1850, maxTow: 1999, maxLdw: 1900, minCg: 2.15, maxCg: 2.55 }
        }
    };

    const ROWS_CONFIG = {
        da40: [
            { key: 'front_seats', label: 'Front Seats', group: 'payload', arm_m: 2.300, sign: 1, defaultVal: 160, max: 220 },
            { key: 'rear_seats', label: 'Rear Seats', group: 'payload', arm_m: 3.250, sign: 1, defaultVal: 0, max: 220 },
            { key: 'std_bag', label: 'Std. Baggage', group: 'payload', arm_m: 3.650, sign: 1, defaultVal: 0, max: 91 },
            { key: 'short_ext', label: 'Short Extension', group: 'payload', arm_m: 3.970, sign: 1, defaultVal: 0, max: 45 },
            { key: 'ext_fwd', label: 'FWD Baggage', group: 'payload', arm_m: 3.890, sign: 1, defaultVal: 0, max: 35 },
            { key: 'ext_aft', label: 'AFT Baggage', group: 'payload', arm_m: 4.540, sign: 1, defaultVal: 0, max: 18 },
            { key: 'fuel_carried', label: 'Fuel Carried', group: 'fuel', arm_m: 2.630, sign: 1, defaultVal: 124, max: 160 },
            { key: 'taxi_fuel', label: 'Taxi Fuel (-)', group: 'fuel', arm_m: 2.630, sign: -1, defaultVal: 0.64, max: 30 },
            { key: 'trip_fuel', label: 'Trip Fuel Used (-)', group: 'trip', arm_m: 2.630, sign: -1, defaultVal: 29.1, max: 160 }
        ],
        da42: [
            { key: 'front_seats', label: 'Front Seats', group: 'payload', arm_m: 2.300, sign: 1, defaultVal: 160, max: 220 },
            { key: 'rear_seats', label: 'Rear Seats', group: 'payload', arm_m: 3.250, sign: 1, defaultVal: 0, max: 220 },
            { key: 'nose_bag', label: 'Nose Baggage', group: 'payload', arm_m: 0.720, sign: 1, defaultVal: 0, max: 45 },
            { key: 'std_bag', label: 'Cabin Baggage', group: 'payload', arm_m: 3.650, sign: 1, defaultVal: 0, max: 100 },
            { key: 'fuel_carried', label: 'Fuel Carried', group: 'fuel', arm_m: 2.610, sign: 1, defaultVal: 180, max: 290 },
            { key: 'taxi_fuel', label: 'Taxi Fuel (-)', group: 'fuel', arm_m: 2.610, sign: -1, defaultVal: 1.5, max: 40 },
            { key: 'trip_fuel', label: 'Trip Fuel Used (-)', group: 'trip', arm_m: 2.610, sign: -1, defaultVal: 60, max: 290 }
        ]
    };

    function getAssetsBaseUrl() {
        if (typeof window.APEX_WB_ASSETS_URL === 'string' && window.APEX_WB_ASSETS_URL.trim()) {
            return window.APEX_WB_ASSETS_URL.endsWith('/')
                ? window.APEX_WB_ASSETS_URL
                : window.APEX_WB_ASSETS_URL + '/';
        }
        return DEFAULT_ASSETS_URL;
    }

    async function fetchJsonSafe(url, fallback) {
        if (!url) return fallback;
        try {
            const res = await fetch(url, { cache: 'no-store' });
            if (!res.ok) return fallback;
            return await res.json();
        } catch (_) {
            return fallback;
        }
    }

    function parseNum(val, fallback = 0) {
        const n = parseFloat(val);
        return Number.isFinite(n) ? n : fallback;
    }

    /**
     * Build instructor dropdown options with aircraft-bound [CHK] / [CAA] tags.
     * @param {Array} instructors
     * @param {'da40'|'da42'} type
     */
    function buildInstructorOptions(instructors, type = 'da40') {
		const list = Array.isArray(instructors) ? instructors : [];
		const options = ['<option value="">-- 教官 --</option>'];
		for (const ins of list) {
			if (!ins || typeof ins !== 'object') continue;
			const qual = type === 'da42' ? (ins.da42 || {}) : (ins.da40 || {});
			const tags = [];

			if (type === 'da42') {
				if (qual.check_stage || qual.chk) tags.push('CHK');
				if (qual.check_caa || qual.caa) tags.push('CAA');
			} else {
				if (qual.check_vfr || qual.check_ir || qual.check_stage || qual.chk) tags.push('CHK');
				if (qual.caa || qual.check_caa) tags.push('CAA');
			}

			const tagText = tags.length ? ` [${tags.join('/')}]` : '';
			const en = ins.english_name || ins.name || '';
			const zh = ins.chinese_name ? ` (${ins.chinese_name})` : '';
			const kg = parseNum(ins.weight_kg, 0);
			options.push(`<option value="${kg}">${en}${zh} ${kg}kg${tagText}</option>`);
		}
		return options.join('');
	}

    function computeVSpeeds(type, towKg, ldwKg) {
        const tow = Math.max(800, towKg || 1150);
        const ldw = Math.max(800, ldwKg || tow);
        const ratio = Math.sqrt(tow / (type === 'da42' ? 1999 : 1310));
        const ldwRatio = Math.sqrt(ldw / (type === 'da42' ? 1900 : 1245));

        if (type === 'da42') {
            return [
                { label: 'Vr', sub: `TOW ${Math.round(tow)} kg (Flaps T/O)`, val: `${Math.round(77 * ratio)} KIAS` },
                { label: 'Vx', sub: 'Best Angle (Flaps T/O)', val: `${Math.round(82 * ratio)} KIAS` },
                { label: 'Vy', sub: 'Best Rate (UP)', val: `${Math.round(88 * ratio)} KIAS` },
                { label: 'Vyse', sub: 'Blue Line (OEI)', val: '88 KIAS' },
                { label: 'Vref', sub: `LDW ${Math.round(ldw)} kg (LDG)`, val: `${Math.round(84 * ldwRatio)} KIAS` },
                { label: 'Va', sub: 'Maneuvering', val: `${Math.round(117 * ratio)} KIAS` }
            ];
        }

        return [
            { label: 'Vr', sub: `TOW ${Math.round(tow)} kg (Flaps T/O)`, val: `${Math.round(64 * ratio)} KIAS` },
            { label: 'V50', sub: `TOW ${Math.round(tow)} kg (Flaps T/O)`, val: `${Math.round(69 * ratio)} KIAS` },
            { label: 'Vy', sub: 'T/O 72 / CRZ 88 KIAS', val: '72 / 88 KIAS' },
            { label: 'Vref', sub: `TOW ${Math.round(tow)} / LDW ${Math.round(ldw)}`, val: `${Math.round(75 * ratio)} / ${Math.round(74 * ldwRatio)} KIAS` },
            { label: 'Vo', sub: `LDW ${Math.round(ldw)} kg`, val: `${Math.round(108 * ldwRatio)} KIAS` },
            { label: 'Vs0', sub: 'Landing Config (0° Bank)', val: `${Math.round(58 * ldwRatio)} KIAS` }
        ];
    }

    function computePerformance(towKg, paFt, oatC, windSpdKt, slopePct) {
        const towFactor = Math.max(0.75, (towKg || 1150) / 1167);
        const paFactor = 1 + Math.max(0, paFt || 0) * 0.00012;
        const isa = 15 - (paFt || 0) * 0.00198;
        const tempFactor = 1 + Math.max(-20, (oatC || 15) - isa) * 0.006;
        const windFactor = Math.max(0.55, 1 - (windSpdKt || 0) * 0.012);
        const slopeFactor = 1 + (slopePct || 0) * 0.05;

        const toGround = Math.round(330 * towFactor * paFactor * tempFactor * windFactor * slopeFactor);
        const to50 = Math.round(toGround * 1.5);
        const ldgGround = Math.round(266 * towFactor * paFactor * tempFactor * windFactor);
        const ldg50 = Math.round(ldgGround * 2.23);
        const accStop = Math.round(toGround + 70 + ldgGround);

        const initClb = Math.max(150, Math.round(694 / (towFactor * paFactor * tempFactor)));
        const crzClb = Math.max(150, Math.round(717 / (towFactor * paFactor * tempFactor)));

        return { toGround, to50, ldgGround, ldg50, accStop, initClb, crzClb };
    }

    function renderContainer(container, dataStore) {
        const type = container.dataset.aircraft === 'da42' ? 'da42' : 'da40';
        const baseUrl = getAssetsBaseUrl();
        const fleetData = type === 'da42' ? dataStore.da42Fleet : dataStore.da40Fleet;
        const aircraftList = Array.isArray(fleetData?.aircraft) ? fleetData.aircraft : [];
        const instructors = Array.isArray(dataStore.instructors) ? dataStore.instructors : [];
        const rowsSpec = ROWS_CONFIG[type];
        const env = ENVELOPES[type];

        const titleText = type === 'da42'
            ? 'DA42-NG W&B Calculator (Rev 2.3)'
            : 'DA40-NG W&B Calculator (Rev 2.3)';

        container.innerHTML = `
            <div class="apex-wb-header">
                <div class="apex-wb-title">${titleText}</div>
                <label>Tail Number
                    <select class="wb-tail-select">
                        ${aircraftList.map(ac => `<option value="${ac.tail_number}">${ac.tail_number}</option>`).join('')}
                    </select>
                </label>
                <label>教官
                    <select class="wb-instructor-select">
                        ${buildInstructorOptions(instructors, type)}
                    </select>
                </label>
                <label>學生 (kg)
                    <input type="number" step="0.1" min="0" value="0.0" class="apex-wb-weight-input wb-student-kg">
                </label>
                <label>Observer (kg)
                    <input type="number" step="0.1" min="0" value="0.0" class="apex-wb-weight-input wb-observer-kg">
                </label>
                <button type="button" class="apex-wb-btn-export">Export / Print</button>
            </div>

            <div class="apex-wb-badges">
                <span class="apex-wb-badge wb-badge-tank">Fuel Tank: -</span>
                <span class="apex-wb-badge wb-badge-fuelmax">Fuel Max: -</span>
                <span class="apex-wb-badge wb-badge-bag">Baggage: -</span>
                <span class="apex-wb-badge wb-badge-modes">Mode-S: -</span>
                <span class="apex-wb-badge wb-badge-eq">Equipment: -</span>
                <span class="apex-wb-hint wb-badge-weighing"></span>
            </div>

            <div class="apex-wb-alerts"></div>

            <div class="apex-wb-grid">
                <div class="apex-wb-table-wrap">
                    <table class="apex-wb-table">
                        <thead>
                            <tr>
                                <th>Item</th>
                                <th>Mass (Kg)</th>
                                <th>Lever arm (m)</th>
                                <th>Moment (kg·m)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="apex-wb-summary-row">
                                <td>Empty Weight</td>
                                <td class="wb-empty-mass">0.0</td>
                                <td class="wb-empty-arm">0.00000</td>
                                <td class="wb-empty-moment">0.000</td>
                            </tr>
                            ${rowsSpec.map(r => `
                                <tr data-row-key="${r.key}">
                                    <td>${r.label}</td>
                                    <td><input type="number" step="0.1" min="0" max="${r.max}" value="${r.defaultVal}" class="wb-input" data-group="${r.group}" data-key="${r.key}" data-arm="${r.arm_m}" data-sign="${r.sign}"></td>
                                    <td>${r.arm_m.toFixed(3)}</td>
                                    <td class="wb-moment" data-for="${r.key}">0.000</td>
                                </tr>
                            `).join('')}
                            <tr class="apex-wb-summary-row">
                                <td>ZFW</td>
                                <td class="wb-zfw-mass">0.00</td>
                                <td class="wb-zfw-cg">0.000</td>
                                <td class="wb-zfw-mom">0.000</td>
                            </tr>
                            <tr class="apex-wb-summary-row">
                                <td>TOW</td>
                                <td class="wb-tow-mass">0.00</td>
                                <td class="wb-tow-cg">0.000</td>
                                <td class="wb-tow-mom">0.000</td>
                            </tr>
                            <tr class="apex-wb-summary-row">
                                <td>LDW</td>
                                <td class="wb-ldw-mass">0.00</td>
                                <td class="wb-ldw-cg">0.000</td>
                                <td class="wb-ldw-mom">0.000</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="apex-wb-chart-box">
                    <canvas class="wb-cg-canvas"></canvas>
                </div>
            </div>

            <div class="apex-wb-vspeeds">
                <div class="apex-wb-vspeeds-title">${type.toUpperCase()}-NG V-Speeds (KIAS)</div>
                <div class="apex-wb-vspeeds-columns wb-vspeeds-grid"></div>
            </div>

            <div class="apex-wb-vspeeds">
                <div class="apex-wb-vspeeds-title">${type.toUpperCase()}-NG Performance (AFM Rev. 4)</div>
                <div class="apex-wb-vspeeds-columns" style="margin-bottom:10px;">
                    <div class="apex-wb-vspeed-item">
                        <div>
                            <div class="apex-wb-vspeed-label">T/O Distance (Ground | 50ft)</div>
                            <div class="apex-wb-vspeed-sub">
                                PA <input type="number" class="wb-input wb-to-pa" value="0" style="width:72px;height:26px;">
                                OAT <input type="number" class="wb-input wb-to-oat" value="15" style="width:64px;height:26px;">
                                W.Spd <input type="number" class="wb-input wb-to-ws" value="10" style="width:64px;height:26px;">
                                Slope <input type="number" class="wb-input wb-to-slope" value="0" style="width:60px;height:26px;">
                            </div>
                        </div>
                        <div class="apex-wb-vspeed-value wb-perf-to">-</div>
                    </div>
                    <div class="apex-wb-vspeed-item">
                        <div>
                            <div class="apex-wb-vspeed-label">LDG Distance (Ground | 50ft)</div>
                            <div class="apex-wb-vspeed-sub">
                                PA <input type="number" class="wb-input wb-ldg-pa" value="0" style="width:72px;height:26px;">
                                OAT <input type="number" class="wb-input wb-ldg-oat" value="15" style="width:64px;height:26px;">
                                W.Spd <input type="number" class="wb-input wb-ldg-ws" value="10" style="width:64px;height:26px;">
                            </div>
                        </div>
                        <div class="apex-wb-vspeed-value wb-perf-ldg">-</div>
                    </div>
                </div>
                <div class="apex-wb-vspeeds-columns">
                    <div class="apex-wb-vspeed-item">
                        <div><div class="apex-wb-vspeed-label">Init. CLB Rate (T/O)</div></div>
                        <div class="apex-wb-vspeed-value wb-perf-clb">-</div>
                    </div>
                    <div class="apex-wb-vspeed-item">
                        <div><div class="apex-wb-vspeed-label">Acc-Stop (T/O + 70m + LDG)</div></div>
                        <div class="apex-wb-vspeed-value wb-perf-acc">-</div>
                    </div>
                </div>
            </div>
        `;

        const tailSelect = container.querySelector('.wb-tail-select');
        const instSelect = container.querySelector('.wb-instructor-select');
        const studentInput = container.querySelector('.wb-student-kg');
        const observerInput = container.querySelector('.wb-observer-kg');
        const exportBtn = container.querySelector('.apex-wb-btn-export');
        const alertsEl = container.querySelector('.apex-wb-alerts');
        const inputs = Array.from(container.querySelectorAll('.wb-input[data-group]'));

        // Initialize Chart.js safely
        let chart = null;
        const canvas = container.querySelector('.wb-cg-canvas');
        if (typeof window.Chart === 'function' && canvas) {
            const ctx = canvas.getContext('2d');
            const datasets = [
                {
                    label: 'Normal',
                    data: env.normal,
                    borderColor: '#0f172a',
                    borderWidth: 2,
                    fill: false,
                    pointRadius: 0
                }
            ];
            if (env.utility.length) {
                datasets.push({
                    label: 'Utility',
                    data: env.utility,
                    borderColor: '#64748b',
                    borderDash: [5, 5],
                    borderWidth: 1.5,
                    fill: false,
                    pointRadius: 0
                });
            }
            datasets.push(
                { label: 'ZFW', data: [], backgroundColor: '#ef4444', pointRadius: 6 },
                { label: 'TOW', data: [], backgroundColor: '#d97706', pointRadius: 6 },
                { label: 'LDW', data: [], backgroundColor: '#16a34a', pointRadius: 6 }
            );
            chart = new window.Chart(ctx, {
                type: 'scatter',
                data: { datasets },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        x: { title: { display: true, text: 'CG (m)' }, min: env.limits.minCg - 0.05, max: env.limits.maxCg + 0.05 },
                        y: { title: { display: true, text: 'Flight Mass (kg)' } }
                    }
                }
            });
        }

        function syncFrontSeatsFromCrew() {
            const instKg = parseNum(instSelect?.value, 0);
            const stuKg = parseNum(studentInput?.value, 0);
            const obsKg = parseNum(observerInput?.value, 0);
            const frontInput = container.querySelector('.wb-input[data-key="front_seats"]');
            const rearInput = container.querySelector('.wb-input[data-key="rear_seats"]');
            if (frontInput && (instKg > 0 || stuKg > 0)) {
                frontInput.value = (instKg + stuKg).toFixed(1);
            }
            if (rearInput && obsKg > 0) {
                rearInput.value = obsKg.toFixed(1);
            }
        }

        function applyAircraftMeta() {
            const selectedTail = tailSelect?.value;
            const ac = aircraftList.find(a => a.tail_number === selectedTail) || aircraftList[0] || {
                tail_number: type === 'da42' ? 'B-89001' : 'B-88001',
                mass_kg: type === 'da42' ? 1380 : 884,
                lever_arm_m: 2.40,
                fuel_tank: 'Standard',
                baggage: 'Standard',
                mode_s: '-',
                equipment: '-',
                weighing_date: '-'
            };

            const fuelMax = ac.fuel_tank === 'Long Range' ? 124 : (type === 'da42' ? 280 : 98);
            container.querySelector('.wb-badge-tank').textContent = `Fuel Tank: ${ac.fuel_tank || '-'}`;
            container.querySelector('.wb-badge-fuelmax').textContent = `Fuel Max: ${fuelMax} kg`;
            container.querySelector('.wb-badge-bag').textContent = `Baggage: ${ac.baggage || '-'}`;
            container.querySelector('.wb-badge-modes').textContent = `Mode-S: ${ac.mode_s || '-'}`;
            container.querySelector('.wb-badge-eq').textContent = `Equipment: ${ac.equipment || '-'}`;
            container.querySelector('.wb-badge-weighing').textContent = ac.weighing_date ? `Weighed: ${ac.weighing_date}` : '';

            const fuelInput = container.querySelector('.wb-input[data-key="fuel_carried"]');
            if (fuelInput) {
                fuelInput.max = String(fuelMax);
                if (parseNum(fuelInput.value, 0) > fuelMax) {
                    fuelInput.value = String(fuelMax);
                }
            }

            recalculate(ac);
        }

        function recalculate(acOverride) {
            const selectedTail = tailSelect?.value;
            const ac = acOverride || aircraftList.find(a => a.tail_number === selectedTail) || {
                mass_kg: type === 'da42' ? 1380 : 884,
                lever_arm_m: 2.40
            };

            const emptyMass = parseNum(ac.mass_kg, 0);
            const emptyArm = parseNum(ac.lever_arm_m, 2.40);
            const emptyMoment = emptyMass * emptyArm;

            container.querySelector('.wb-empty-mass').textContent = emptyMass.toFixed(1);
            container.querySelector('.wb-empty-arm').textContent = emptyArm.toFixed(5);
            container.querySelector('.wb-empty-moment').textContent = emptyMoment.toFixed(3);

            let payloadMass = 0, payloadMom = 0;
            let fuelNetMass = 0, fuelNetMom = 0;
            let tripMass = 0, tripMom = 0;
            const warnings = [];

            for (const input of inputs) {
                const group = input.dataset.group;
                const key = input.dataset.key;
                const arm = parseNum(input.dataset.arm, 0);
                const sign = parseNum(input.dataset.sign, 1);
                const maxVal = parseNum(input.max, Infinity);
                const val = Math.max(0, parseNum(input.value, 0));
                const signedMass = val * sign;
                const moment = signedMass * arm;

                const over = val > maxVal;
                input.classList.toggle('apex-wb-input-over', over);
                if (over) warnings.push(`${key} exceeds max (${maxVal} kg).`);

                const momCell = container.querySelector(`.wb-moment[data-for="${key}"]`);
                if (momCell) momCell.textContent = moment.toFixed(3);

                if (group === 'payload') {
                    payloadMass += signedMass;
                    payloadMom += moment;
                } else if (group === 'fuel') {
                    fuelNetMass += signedMass;
                    fuelNetMom += moment;
                } else if (group === 'trip') {
                    tripMass += signedMass; // negative
                    tripMom += moment;
                }
            }

            const zfwMass = emptyMass + payloadMass;
            const zfwMom = emptyMoment + payloadMom;
            const zfwCg = zfwMass > 0 ? zfwMom / zfwMass : 0;

            const towMass = zfwMass + fuelNetMass;
            const towMom = zfwMom + fuelNetMom;
            const towCg = towMass > 0 ? towMom / towMass : 0;

            const ldwMass = towMass + tripMass;
            const ldwMom = towMom + tripMom;
            const ldwCg = ldwMass > 0 ? ldwMom / ldwMass : 0;

            container.querySelector('.wb-zfw-mass').textContent = zfwMass.toFixed(2);
            container.querySelector('.wb-zfw-cg').textContent = zfwCg.toFixed(3);
            container.querySelector('.wb-zfw-mom').textContent = zfwMom.toFixed(3);

            container.querySelector('.wb-tow-mass').textContent = towMass.toFixed(2);
            container.querySelector('.wb-tow-cg').textContent = towCg.toFixed(3);
            container.querySelector('.wb-tow-mom').textContent = towMom.toFixed(3);

            container.querySelector('.wb-ldw-mass').textContent = ldwMass.toFixed(2);
            container.querySelector('.wb-ldw-cg').textContent = ldwCg.toFixed(3);
            container.querySelector('.wb-ldw-mom').textContent = ldwMom.toFixed(3);

            if (zfwMass > env.limits.maxZfw) warnings.push(`ZFW (${zfwMass.toFixed(1)} kg) exceeds limit (${env.limits.maxZfw} kg).`);
            if (towMass > env.limits.maxTow) warnings.push(`TOW (${towMass.toFixed(1)} kg) exceeds limit (${env.limits.maxTow} kg).`);
            if (ldwMass > env.limits.maxLdw) warnings.push(`LDW (${ldwMass.toFixed(1)} kg) exceeds limit (${env.limits.maxLdw} kg).`);

            if (warnings.length) {
                alertsEl.style.display = 'block';
                alertsEl.innerHTML = warnings.map(w => `<div>• ${w}</div>`).join('');
            } else {
                alertsEl.style.display = 'none';
                alertsEl.innerHTML = '';
            }

            if (chart) {
                const baseIdx = env.utility.length ? 2 : 1;
                chart.data.datasets[baseIdx].data = [{ x: zfwCg, y: zfwMass }];
                chart.data.datasets[baseIdx + 1].data = [{ x: towCg, y: towMass }];
                chart.data.datasets[baseIdx + 2].data = [{ x: ldwCg, y: ldwMass }];
                chart.update('none');
            }

            // V-Speeds
            const vspeeds = computeVSpeeds(type, towMass, ldwMass);
            const vsGrid = container.querySelector('.wb-vspeeds-grid');
            if (vsGrid) {
                vsGrid.innerHTML = vspeeds.map(v => `
                    <div class="apex-wb-vspeed-item">
                        <div>
                            <div class="apex-wb-vspeed-label">${v.label}</div>
                            <div class="apex-wb-vspeed-sub">${v.sub}</div>
                        </div>
                        <div class="apex-wb-vspeed-value">${v.val}</div>
                    </div>
                `).join('');
            }

            // Performance
            const pa = parseNum(container.querySelector('.wb-to-pa')?.value, 0);
            const oat = parseNum(container.querySelector('.wb-to-oat')?.value, 15);
            const ws = parseNum(container.querySelector('.wb-to-ws')?.value, 10);
            const slope = parseNum(container.querySelector('.wb-to-slope')?.value, 0);
            const perf = computePerformance(towMass, pa, oat, ws, slope);

            container.querySelector('.wb-perf-to').textContent = `${perf.toGround} | ${perf.to50} m`;
            container.querySelector('.wb-perf-ldg').textContent = `${perf.ldgGround} | ${perf.ldg50} m`;
            container.querySelector('.wb-perf-clb').textContent = `${perf.initClb} fpm`;
            container.querySelector('.wb-perf-acc').textContent = `${perf.accStop} m`;
        }

        tailSelect?.addEventListener('change', applyAircraftMeta);
        instSelect?.addEventListener('change', () => {
            syncFrontSeatsFromCrew();
            recalculate();
        });
        studentInput?.addEventListener('input', () => {
            syncFrontSeatsFromCrew();
            recalculate();
        });
        observerInput?.addEventListener('input', () => {
            syncFrontSeatsFromCrew();
            recalculate();
        });
        inputs.forEach(inp => inp.addEventListener('input', () => recalculate()));
        container.querySelectorAll('.wb-to-pa, .wb-to-oat, .wb-to-ws, .wb-to-slope, .wb-ldg-pa, .wb-ldg-oat, .wb-ldg-ws')
            .forEach(inp => inp.addEventListener('input', () => recalculate()));

        exportBtn?.addEventListener('click', () => window.print());

        applyAircraftMeta();
    }

    async function init() {
        const containers = Array.from(document.querySelectorAll('.apex-wb-container'));
        if (!containers.length) return;

        const baseUrl = getAssetsBaseUrl();
        const cfg = window.APEX_WB_DATA || {};

        const [da40Fleet, da42Fleet, instructors] = await Promise.all([
            fetchJsonSafe(cfg.da40FleetUrl || `${baseUrl}da40_fleet.json`, { aircraft: [] }),
            fetchJsonSafe(cfg.da42FleetUrl || `${baseUrl}da42_fleet.json`, { aircraft: [] }),
            fetchJsonSafe(cfg.instructorsUrl || `${baseUrl}flight_instructors.json`, [])
        ]);

        const dataStore = {
            da40Fleet,
            da42Fleet,
            instructors: Array.isArray(instructors) ? instructors : (instructors?.instructors || [])
        };

        for (const container of containers) {
            renderContainer(container, dataStore);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
