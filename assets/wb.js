window.APEX_WB_CONFIG = {
  "schema_version": "1.8.0",
  "operator": "APEX FLIGHT ACADEMY",
  "revision": "Rev 2.3",
  "aircraft_configs": {
    "da40": {
      "title": "DA40-NG W&B Calculator (Rev 2.3)",
      "fleet_file": "da40_fleet.json",
      "fuel_constants": {
        "liters_per_usg": 3.785,
        "kg_per_usg_jet_a1": 3.18,
        "tank_limits_kg": {
          "Standard": 89,
          "Long Range": 124
        },
        "excluded_auto_fill_tails": [
          "B-88008"
        ],
        "local_gph": 6.1,
        "pattern_gph": 5.1,
        "accelerate_stop_add_m": 70
      },
      "payload_rows": [
        {
          "key": "front_seats",
          "label": "Front Seats",
          "arm_m": 2.3,
          "default_mass_kg": 160
        },
        {
          "key": "rear_seats",
          "label": "Rear Seats",
          "arm_m": 3.25,
          "default_mass_kg": 0
        },
        {
          "key": "std_bag",
          "label": "Std. Baggage",
          "arm_m": 3.65,
          "default_mass_kg": 0
        },
        {
          "key": "short_ext",
          "label": "Short Extension",
          "arm_m": 3.97,
          "default_mass_kg": 0
        },
        {
          "key": "ext_fwd",
          "label": "FWD Baggage",
          "arm_m": 3.89,
          "default_mass_kg": 0
        },
        {
          "key": "ext_aft",
          "label": "AFT Baggage",
          "arm_m": 4.54,
          "default_mass_kg": 0
        }
      ],
      "fuel_rows": [
        {
          "key": "fuel_carried",
          "label": "Fuel Carried",
          "arm_m": 2.63,
          "default_mass_kg": 124,
          "sign": 1
        },
        {
          "key": "taxi_fuel",
          "label": "Taxi Fuel (-)",
          "arm_m": 2.63,
          "default_mass_kg": 0.64,
          "sign": -1
        }
      ],
      "trip_rows": [
        {
          "key": "trip_fuel",
          "label": "Trip Fuel Used (-)",
          "arm_m": 2.63,
          "default_mass_kg": 29.1,
          "sign": -1
        }
      ],
      "baggage_rules": {
        "Standard": [
          "std_bag"
        ],
        "Short Extension": [
          "std_bag",
          "short_ext"
        ],
        "Extended": [
          "ext_fwd",
          "ext_aft"
        ]
      },
      "limits": {
        "single_kg": {
          "std_bag": 30,
          "short_ext": 15,
          "ext_fwd": 45,
          "ext_aft": 18
        },
        "combined_kg": [
          {
            "keys": [
              "ext_fwd",
              "ext_aft"
            ],
            "max_kg": 45,
            "label": "Cockpit + Extended Baggage (OÄM 40-164)"
          }
        ],
        "mass_kg": {
          "min_flight": 940,
          "max_zfw": 1200,
          "max_zfw_mam_40_574": 1265,
          "max_tow": 1280,
          "max_tow_mam_40_662": 1310,
          "max_ldw": 1216,
          "max_ldw_mam_40_574": 1280
        }
      },
      "vspeed_tables": {
        "vr": [
          [
            940,
            56
          ],
          [
            1000,
            58
          ],
          [
            1100,
            61
          ],
          [
            1200,
            65
          ],
          [
            1280,
            67
          ]
        ],
        "v50": [
          [
            940,
            62
          ],
          [
            1000,
            65
          ],
          [
            1100,
            67
          ],
          [
            1200,
            70
          ],
          [
            1280,
            72
          ]
        ],
        "vref_table": {
          "up": [
            [
              940,
              66
            ],
            [
              1000,
              72
            ],
            [
              1100,
              76
            ],
            [
              1200,
              76
            ],
            [
              1280,
              77
            ]
          ],
          "ldg": [
            [
              940,
              66
            ],
            [
              1000,
              72
            ],
            [
              1100,
              76
            ],
            [
              1200,
              76
            ],
            [
              1280,
              77
            ]
          ]
        },
        "vy_table": {
          "to": [
            [
              940,
              72
            ],
            [
              1280,
              72
            ]
          ],
          "cruise": [
            [
              940,
              88
            ],
            [
              1280,
              88
            ]
          ]
        },
        "vs_up_kias": [
          [
            1000,
            58
          ],
          [
            1100,
            61
          ],
          [
            1200,
            64
          ],
          [
            1310,
            66
          ]
        ],
        "vs_up_kcas": [
          [
            1000,
            56
          ],
          [
            1100,
            59
          ],
          [
            1200,
            61
          ],
          [
            1310,
            63
          ]
        ],
        "vs_to_kias": [
          [
            1000,
            54
          ],
          [
            1100,
            56
          ],
          [
            1200,
            60
          ],
          [
            1310,
            62
          ]
        ],
        "vs_to_kcas": [
          [
            1000,
            53
          ],
          [
            1100,
            55
          ],
          [
            1200,
            57
          ],
          [
            1310,
            59
          ]
        ],
        "vs_ldg_kias": [
          [
            1000,
            55
          ],
          [
            1100,
            57
          ],
          [
            1200,
            59
          ],
          [
            1310,
            60
          ]
        ],
        "vs_ldg_kcas": [
          [
            1000,
            52
          ],
          [
            1100,
            54
          ],
          [
            1200,
            56
          ],
          [
            1310,
            58
          ]
        ],
        "vy_kias": 72,
        "cruise_climb_kias": 88
      },
      "envelope": [
        {
          "x": 2.4,
          "y": 940
        },
        {
          "x": 2.4,
          "y": 1080
        },
        {
          "x": 2.47,
          "y": 1310
        },
        {
          "x": 2.53,
          "y": 1310
        },
        {
          "x": 2.53,
          "y": 940
        },
        {
          "x": 2.4,
          "y": 940
        }
      ],
      "chart_axes": {
        "x": {
          "min": 2.39,
          "max": 2.56,
          "label": "Center of Gravity Position [m]"
        },
        "y": {
          "min": 940,
          "max": 1325,
          "label": "Flight Mass [kg]"
        }
      }
    },
    "da42": {
      "title": "DA42-NG W&B Calculator (Rev 2.3)",
      "fleet_file": "da42_fleet.json",
      "fuel_constants": {
        "liters_per_usg": 3.785,
        "kg_per_usg_jet_a1": 3.18,
        "tank_limits_kg": {
          "Main": 159,
          "Aux": 84
        },
        "excluded_auto_fill_tails": [],
        "local_gph": 10.4,
        "pattern_gph": 9.6,
        "accelerate_stop_add_m": 85
      },
      "payload_rows": [
        {
          "key": "front_seats",
          "label": "Front Seats",
          "arm_m": 2.3,
          "default_mass_kg": 160
        },
        {
          "key": "rear_seats",
          "label": "Rear Seats",
          "arm_m": 3.25,
          "default_mass_kg": 0
        },
        {
          "key": "nose_bag",
          "label": "Nose Baggage",
          "arm_m": 0.6,
          "default_mass_kg": 0
        },
        {
          "key": "cabin_bag",
          "label": "Cabin Baggage",
          "arm_m": 3.89,
          "default_mass_kg": 0
        },
        {
          "key": "ext_bag",
          "label": "Baggage Extension",
          "arm_m": 4.54,
          "default_mass_kg": 0
        },
        {
          "key": "de_ice",
          "label": "De-Icing Fluid",
          "arm_m": 1.0,
          "default_mass_kg": 0
        }
      ],
      "fuel_rows": [
        {
          "key": "main_fuel",
          "label": "Main Fuel",
          "arm_m": 2.63,
          "default_mass_kg": 159,
          "sign": 1
        },
        {
          "key": "aux_fuel",
          "label": "Aux Fuel",
          "arm_m": 3.2,
          "default_mass_kg": 84,
          "sign": 1
        },
        {
          "key": "taxi_fuel",
          "label": "Taxi Fuel (-)",
          "arm_m": 2.63,
          "default_mass_kg": 1.28,
          "sign": -1
        }
      ],
      "trip_rows": [
        {
          "key": "trip_main",
          "label": "Trip Fuel Used (Main) (-)",
          "arm_m": 2.63,
          "default_mass_kg": 40,
          "sign": -1
        },
        {
          "key": "trip_aux",
          "label": "Trip Fuel Used (Aux) (-)",
          "arm_m": 3.2,
          "default_mass_kg": 0,
          "sign": -1
        }
      ],
      "baggage_rules": {
        "Standard": [
          "cabin_bag"
        ],
        "Short Extension": [
          "cabin_bag",
          "ext_bag"
        ],
        "Extended": [
          "nose_bag",
          "cabin_bag",
          "ext_bag",
          "de_ice"
        ]
      },
      "limits": {
        "single_kg": {
          "nose_bag": 30,
          "cabin_bag": 45,
          "ext_bag": 18
        },
        "combined_kg": [
          {
            "keys": [
              "cabin_bag",
              "ext_bag"
            ],
            "max_kg": 45,
            "label": "Cabin + Baggage Extension"
          }
        ],
        "mass_kg": {
          "min_flight": 1450,
          "max_zfw": 1765,
          "max_zfw_mam_42_659": 1835,
          "max_tow": 1900,
          "max_tow_mam_42_678": 1999,
          "max_ldw": 1805,
          "max_ldw_mam_42_659": 1999
        }
      },
      "vspeed_profiles": {
        "B-89001": {
          "afm_rev": "Rev. 9 (02-Sep-2024)",
          "vr_table": {
            "up": [
              [
                1900,
                80
              ],
              [
                1999,
                80
              ]
            ],
            "app": [
              [
                1900,
                76
              ],
              [
                1999,
                76
              ]
            ]
          },
          "vx_table": {
            "app": [
              [
                1900,
                82
              ],
              [
                1999,
                82
              ]
            ]
          },
          "vy_table": {
            "up": [
              [
                1900,
                90
              ],
              [
                1999,
                92
              ]
            ],
            "app": [
              [
                1900,
                85
              ],
              [
                1999,
                85
              ]
            ]
          },
          "vo_table": [
            [
              1700,
              112
            ],
            [
              1800,
              119
            ],
            [
              1999,
              122
            ]
          ],
          "vmca_table": {
            "up": [
              [
                1900,
                76
              ],
              [
                1999,
                76
              ]
            ],
            "app": [
              [
                1900,
                73
              ],
              [
                1999,
                73
              ]
            ]
          },
          "stall_table": {
            "vs_up_kias": [
              [
                1510,
                61
              ],
              [
                1700,
                66
              ],
              [
                1900,
                69
              ],
              [
                1999,
                72
              ]
            ],
            "vs_up_kcas": [
              [
                1510,
                59
              ],
              [
                1700,
                64
              ],
              [
                1900,
                68
              ],
              [
                1999,
                70
              ]
            ],
            "vs_app_kias": [
              [
                1510,
                58
              ],
              [
                1700,
                64
              ],
              [
                1900,
                66
              ],
              [
                1999,
                68
              ]
            ],
            "vs_app_kcas": [
              [
                1510,
                57
              ],
              [
                1700,
                63
              ],
              [
                1900,
                65
              ],
              [
                1999,
                67
              ]
            ],
            "vs_ldg_kias": [
              [
                1510,
                54
              ],
              [
                1700,
                60
              ],
              [
                1900,
                62
              ],
              [
                1999,
                64
              ]
            ],
            "vs_ldg_kcas": [
              [
                1510,
                54
              ],
              [
                1700,
                59
              ],
              [
                1900,
                61
              ],
              [
                1999,
                62
              ]
            ]
          }
        },
        "B-89002": {
          "afm_rev": "Rev. 7 (02-Oct-2024)",
          "vr_table": {
            "up": [
              [
                1900,
                76
              ],
              [
                1999,
                76
              ]
            ],
            "app": [
              [
                1900,
                71
              ],
              [
                1999,
                74
              ]
            ]
          },
          "vx_table": {
            "app": [
              [
                1900,
                77
              ],
              [
                1999,
                79
              ]
            ]
          },
          "vy_table": {
            "up": [
              [
                1900,
                90
              ],
              [
                1999,
                92
              ]
            ],
            "app": [
              [
                1900,
                85
              ],
              [
                1999,
                85
              ]
            ]
          },
          "vo_table": [
            [
              1700,
              112
            ],
            [
              1800,
              119
            ],
            [
              1999,
              122
            ]
          ],
          "vmca_table": {
            "up": [
              [
                1900,
                71
              ],
              [
                1999,
                71
              ]
            ],
            "app": [
              [
                1900,
                68
              ],
              [
                1999,
                68
              ]
            ]
          },
          "stall_table": {
            "vs_up_kias": [
              [
                1510,
                61
              ],
              [
                1700,
                64
              ],
              [
                1900,
                68
              ],
              [
                1999,
                72
              ]
            ],
            "vs_up_kcas": [
              [
                1510,
                59
              ],
              [
                1700,
                62
              ],
              [
                1900,
                66
              ],
              [
                1999,
                70
              ]
            ],
            "vs_app_kias": [
              [
                1510,
                58
              ],
              [
                1700,
                62
              ],
              [
                1900,
                65
              ],
              [
                1999,
                68
              ]
            ],
            "vs_app_kcas": [
              [
                1510,
                57
              ],
              [
                1700,
                61
              ],
              [
                1900,
                64
              ],
              [
                1999,
                67
              ]
            ],
            "vs_ldg_kias": [
              [
                1510,
                54
              ],
              [
                1700,
                59
              ],
              [
                1900,
                62
              ],
              [
                1999,
                64
              ]
            ],
            "vs_ldg_kcas": [
              [
                1510,
                54
              ],
              [
                1700,
                58
              ],
              [
                1900,
                61
              ],
              [
                1999,
                62
              ]
            ]
          }
        }
      },
      "envelope": [
        {
          "x": 2.35,
          "y": 1450
        },
        {
          "x": 2.35,
          "y": 1465
        },
        {
          "x": 2.43,
          "y": 2000
        },
        {
          "x": 2.48,
          "y": 2000
        },
        {
          "x": 2.48,
          "y": 1700
        },
        {
          "x": 2.453,
          "y": 1450
        },
        {
          "x": 2.35,
          "y": 1450
        }
      ],
      "chart_axes": {
        "x": {
          "min": 2.34,
          "max": 2.5,
          "label": "Center of Gravity Position [m]"
        },
        "y": {
          "min": 1450,
          "max": 2020,
          "label": "Flight Mass [kg]"
        }
      }
    }
  },
  "instructor_filter_rules": {
    "da40": "all",
    "da42": "any_da42_qualification"
  }
};

document.addEventListener('DOMContentLoaded', async () => {
    const containers = document.querySelectorAll('.apex-wb-container');
    if (!containers.length || typeof APEX_WB_DATA === 'undefined') return;

    const CONFIGS = window.APEX_WB_CONFIG ? window.APEX_WB_CONFIG.aircraft_configs : null;
    if (!CONFIGS) return;

    let fleetData;
    try {
        const [da40Json, da42Json, instructorsJson] = await Promise.all([
            fetch(APEX_WB_DATA.da40Url).then(r => {
                if (!r.ok) throw new Error('Failed to load da40_fleet.json');
                return r.json();
            }),
            fetch(APEX_WB_DATA.da42Url).then(r => {
                if (!r.ok) throw new Error('Failed to load da42_fleet.json');
                return r.json();
            }),
            fetch(APEX_WB_DATA.instructorsUrl).then(r => {
                if (!r.ok) throw new Error('Failed to load flight_instructors.json');
                return r.json();
            })
        ]);
        fleetData = {
            da40: da40Json,
            da42: da42Json,
            instructors: instructorsJson.instructors || []
        };
    } catch (err) {
        containers.forEach(c => {
            c.innerHTML = `<p class="apex-wb-alerts" style="display:block;">資料載入失敗：${err.message}</p>`;
        });
        return;
    }

    const BAGGAGE_KEYS = new Set([
        'std_bag', 'short_ext', 'ext_fwd', 'ext_aft',
        'nose_bag', 'cabin_bag', 'ext_bag', 'de_ice'
    ]);

    function getEligibleInstructors(type, instructors) {
        if (type === 'da42') {
            return instructors.filter(ins => {
                const da42 = ins.da42 || {};
                return Boolean(da42.instruct || da42.check_stage || da42.check_caa);
            });
        }
        return instructors;
    }

    function buildInstructorOptions(list) {
        return `<option value="">-- 教官 --</option>` +
            list.map(ins => {
                const tags = [];
                if (ins.da42?.instruct) tags.push('INS');
                if (ins.da42?.check_stage) tags.push('CHK');
                if (ins.da42?.check_caa) tags.push('CAA');
                const tagText = tags.length ? ` [${tags.join('/')}]` : '';
                return `<option value="${ins.weight_kg}">${ins.english_name} (${ins.chinese_name}) ${ins.weight_kg}kg${tagText}</option>`;
            }).join('');
    }

    function interpLinear(table, mass, extrapolate = false) {
        if (!Array.isArray(table) || table.length === 0) return 0;
        if (mass <= table[0][0]) {
            if (!extrapolate || table.length < 2) return table[0][1];
            const [m0, v0] = table[0];
            const [m1, v1] = table[1];
            return v0 + ((mass - m0) / (m1 - m0)) * (v1 - v0);
        }
        for (let i = 0; i < table.length - 1; i++) {
            const [m0, v0] = table[i];
            const [m1, v1] = table[i + 1];
            if (mass <= m1) {
                const t = (mass - m0) / (m1 - m0);
                return v0 + t * (v1 - v0);
            }
        }
        const last = table[table.length - 1];
        if (!extrapolate || table.length < 2) return last[1];
        const [mPrev, vPrev] = table[table.length - 2];
        const [mLast, vLast] = last;
        return vLast + ((mass - mLast) / (mLast - mPrev)) * (vLast - vPrev);
    }

    function getVoDa40ByLdw(ldw) {
        if (ldw <= 1080) return 101;
        if (ldw <= 1180) return 108;
        return 113;
    }

    function ensureVspeedBox(container) {
        let box = container.querySelector('.apex-wb-vspeeds');
        if (!box) {
            box = document.createElement('div');
            box.className = 'apex-wb-vspeeds';
            box.innerHTML = `
                <div class="apex-wb-vspeeds-title">V-Speeds (四捨五入 KIAS)</div>
                <div class="apex-wb-vspeeds-columns">
                    <div class="apex-wb-vspeeds-col apex-wb-vspeeds-left"></div>
                    <div class="apex-wb-vspeeds-col apex-wb-vspeeds-right"></div>
                </div>
            `;
            container.appendChild(box);
        }
        return {
            title: box.querySelector('.apex-wb-vspeeds-title'),
            left: box.querySelector('.apex-wb-vspeeds-left'),
            right: box.querySelector('.apex-wb-vspeeds-right')
        };
    }

    function renderVspeedItems(items) {
        return items.map(c => `
            <div class="apex-wb-vspeed-item">
                <div>
                    <div class="apex-wb-vspeed-label">${c.label}</div>
                    <div class="apex-wb-vspeed-sub">${c.sub}</div>
                </div>
                <div class="apex-wb-vspeed-value">${c.value}</div>
            </div>
        `).join('');
    }

    function updateVspeeds(container, type, cfg, ac, towMass, ldwMass, extrapolate = false) {
        const { title, left, right } = ensureVspeedBox(container);
        const r = (v) => Math.round(v);

        if (type === 'da40' && cfg.vspeed_tables) {
            title.textContent = 'DA40-NG V-Speeds (四捨五入與線性內插 KIAS) — 左列: Vr, V50, Vy (2 configs), Vref (2 configs) | 右列: Vo, Vs UP, Vs T/O, Vs0';
            const t = cfg.vspeed_tables;
            const vr = r(interpLinear(t.vr, towMass, extrapolate));
            const v50 = r(interpLinear(t.v50, towMass, extrapolate));

            const vyTable = t.vy_table || {
                to: [[940, t.vy_kias ?? 72], [1280, t.vy_kias ?? 72]],
                cruise: [[940, t.cruise_climb_kias ?? 88], [1280, t.cruise_climb_kias ?? 88]]
            };
            const vyTo = r(interpLinear(vyTable.to, towMass, extrapolate));
            const vyCruise = r(interpLinear(vyTable.cruise, towMass, extrapolate));

            const vrefTable = t.vref_table || {
                up: t.vref,
                ldg: t.vref
            };
            const vrefTowUp = r(interpLinear(vrefTable.up, towMass, extrapolate));
            const vrefTowLdg = r(interpLinear(vrefTable.ldg, towMass, extrapolate));
            const vrefLdwUp = r(interpLinear(vrefTable.up, ldwMass, extrapolate));
            const vrefLdwLdg = r(interpLinear(vrefTable.ldg, ldwMass, extrapolate));

            const vo = r(getVoDa40ByLdw(ldwMass));
            const vsUpIas = r(interpLinear(t.vs_up_kias, towMass, extrapolate));
            const vsUpCas = r(interpLinear(t.vs_up_kcas, towMass, extrapolate));
            const vsToIas = r(interpLinear(t.vs_to_kias, towMass, extrapolate));
            const vsToCas = r(interpLinear(t.vs_to_kcas, towMass, extrapolate));
            const vsLdgIas = r(interpLinear(t.vs_ldg_kias, towMass, extrapolate));
            const vsLdgCas = r(interpLinear(t.vs_ldg_kcas, towMass, extrapolate));

            left.innerHTML = renderVspeedItems([
                { label: 'Vr', value: `${vr} KIAS`, sub: `TOW ${r(towMass)} kg (Flaps T/O)` },
                { label: 'V50', value: `${v50} KIAS`, sub: `TOW ${r(towMass)} kg (Flaps T/O)` },
                { label: 'Vy', value: `T/O ${vyTo} / CRZ ${vyCruise} KIAS`, sub: `TOW ${r(towMass)} kg (2 configs)` },
                { label: 'Vref (TOW)', value: `UP ${vrefTowUp} / LDG ${vrefTowLdg} KIAS`, sub: `TOW ${r(towMass)} kg (2 configs)` },
                { label: 'Vref (LDW)', value: `UP ${vrefLdwUp} / LDG ${vrefLdwLdg} KIAS`, sub: `LDW ${r(ldwMass)} kg (2 configs)` }
            ]);
            right.innerHTML = renderVspeedItems([
                { label: 'Vo', value: `${vo} KIAS`, sub: `LDW ${r(ldwMass)} kg` },
                { label: 'Vs UP', value: `${vsUpIas} KIAS`, sub: `${vsUpCas} KCAS (TOW, 0° Bank)` },
                { label: 'Vs T/O', value: `${vsToIas} KIAS`, sub: `${vsToCas} KCAS (TOW, 0° Bank)` },
                { label: 'Vs0', value: `${vsLdgIas} KIAS`, sub: `${vsLdgCas} KCAS (TOW, 0° Bank)` }
            ]);
            return;
        }

        const profiles = cfg.vspeed_profiles || {};
        const tailKey = String(ac.tail_number || '').trim().toUpperCase();
        const p = profiles[tailKey] || profiles['B-89001'];
        if (!p) {
            left.innerHTML = renderVspeedItems([{ label: 'DA42 V-Speeds', value: '無資料', sub: tailKey }]);
            right.innerHTML = '';
            return;
        }

        const vrUp = r(interpLinear(p.vr_table.up, towMass, extrapolate));
        const vrApp = r(interpLinear(p.vr_table.app, towMass, extrapolate));
        const vxApp = r(interpLinear(p.vx_table.app, towMass, extrapolate));
        const vyUp = r(interpLinear(p.vy_table.up, towMass, extrapolate));
        const vyApp = r(interpLinear(p.vy_table.app, towMass, extrapolate));
        const vo = r(interpLinear(p.vo_table, ldwMass, extrapolate));

        const st = p.stall_table;
        const vs1Ias = r(interpLinear(st.vs_up_kias, towMass, extrapolate));
        const vs1Cas = r(interpLinear(st.vs_up_kcas, towMass, extrapolate));
        const vsAppIas = r(interpLinear(st.vs_app_kias, towMass, extrapolate));
        const vsAppCas = r(interpLinear(st.vs_app_kcas, towMass, extrapolate));
        const vs0Ias = r(interpLinear(st.vs_ldg_kias, towMass, extrapolate));
        const vs0Cas = r(interpLinear(st.vs_ldg_kcas, towMass, extrapolate));

        const vmcaUp = r(interpLinear(p.vmca_table.up, towMass, extrapolate));
        const vmcaApp = r(interpLinear(p.vmca_table.app, towMass, extrapolate));

        title.textContent = `DA42-NG V-Speeds (${tailKey} · ${p.afm_rev}) — 四捨五入與線性內插 | Vo: LDW | Vs: TOW`;

        left.innerHTML = renderVspeedItems([
            { label: 'Vr', value: `UP ${vrUp} / APP ${vrApp} KIAS`, sub: `TOW ${r(towMass)} kg (2 configs)` },
            { label: 'Vx', value: `APP ${vxApp} KIAS`, sub: `TOW ${r(towMass)} kg (AFM 4A.2)` },
            { label: 'Vy', value: `UP ${vyUp} / APP ${vyApp} KIAS`, sub: `TOW ${r(towMass)} kg (2 configs)` },
            { label: 'Vo', value: `${vo} KIAS`, sub: `LDW ${r(ldwMass)} kg (Landing Mass)` }
        ]);

        right.innerHTML = renderVspeedItems([
            { label: 'Vs1 (Flaps UP)', value: `${vs1Ias} KIAS`, sub: `${vs1Cas} KCAS (TOW, 0° Bank)` },
            { label: 'Vs (Flaps APP, Gear DN)', value: `${vsAppIas} KIAS`, sub: `${vsAppCas} KCAS (TOW, 0° Bank)` },
            { label: 'Vs0 (Flaps LDG, Gear DN)', value: `${vs0Ias} KIAS`, sub: `${vs0Cas} KCAS (TOW, 0° Bank)` },
            { label: 'Vmca', value: `UP ${vmcaUp} / APP ${vmcaApp} KIAS`, sub: 'One Engine Inoperative (AFM 2.2)' }
        ]);
    }

    const renderRow = (row, group) => `
        <tr>
            <td>${row.label}</td>
            <td>
                <input
                    type="number"
                    step="0.01"
                    class="wb-input"
                    data-group="${group}"
                    data-key="${row.key}"
                    data-arm="${row.arm_m}"
                    data-sign="${row.sign || 1}"
                    value="${row.default_mass_kg}"
                >
            </td>
            <td>${Number(row.arm_m).toFixed(3)}</td>
            <td class="wb-moment" data-for="${row.key}">0.000</td>
        </tr>
    `;

    containers.forEach(container => {
        const type = container.dataset.aircraft === 'da42' ? 'da42' : 'da40';
        const mamEnabled = container.dataset.mam === '1';
        const cfg = CONFIGS[type];
        const fleet = (fleetData[type] && fleetData[type].aircraft) || [];
        if (!cfg || !fleet.length) return;

        const eligibleInstructors = getEligibleInstructors(type, fleetData.instructors);
        const fleetOptions = fleet.map((ac, idx) => `<option value="${idx}">${ac.tail_number}</option>`).join('');
        const instructorOptions = buildInstructorOptions(eligibleInstructors);

        container.innerHTML = `
            <div class="apex-wb-header">
                <span class="apex-wb-title">${cfg.title}</span>
                <label>Tail Number
                    <select class="wb-tail">${fleetOptions}</select>
                </label>
                <label>教官
                    <select class="wb-instructor">${instructorOptions}</select>
                </label>
                <label>學生 (kg)
                    <input type="number" step="0.1" min="0" class="wb-student apex-wb-weight-input" placeholder="0.0">
                </label>
                <label>Observer (kg)
                    <input type="number" step="0.1" min="0" class="wb-observer apex-wb-weight-input" placeholder="0.0">
                </label>
                <button type="button" class="apex-wb-btn-export">Export / Print</button>
            </div>
            <div class="apex-wb-badges">
                <span class="apex-wb-badge wb-fuel-tank">Fuel Tank: -</span>
                <span class="apex-wb-badge wb-fuel-max">Fuel Max: -</span>
                <span class="apex-wb-badge wb-baggage-cfg">Baggage: -</span>
                <span class="apex-wb-badge wb-modes">Mode-S: -</span>
                <span class="apex-wb-badge wb-mam-status">MÄM: ${mamEnabled ? 'ON' : 'OFF'}</span>
                <span class="apex-wb-hint wb-front-hint"></span>
                <span class="apex-wb-hint wb-rear-hint"></span>
            </div>
            <div class="apex-wb-alerts"></div>
            <div class="apex-wb-grid">
                <div>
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
                            <tr>
                                <td>Empty Weight</td>
                                <td class="wb-empty-mass">0.0</td>
                                <td class="wb-empty-arm">0.00000</td>
                                <td class="wb-empty-moment">0.000</td>
                            </tr>
                            ${cfg.payload_rows.map(r => renderRow(r, 'payload')).join('')}
                            <tr class="apex-wb-summary-row">
                                <td>ZFW</td>
                                <td class="wb-zfw-mass">0.00</td>
                                <td class="wb-zfw-cg">0.000</td>
                                <td class="wb-zfw-moment">0.000</td>
                            </tr>
                            ${cfg.fuel_rows.map(r => renderRow(r, 'fuel')).join('')}
                            <tr class="apex-wb-summary-row">
                                <td>TOW</td>
                                <td class="wb-tow-mass">0.00</td>
                                <td class="wb-tow-cg">0.000</td>
                                <td class="wb-tow-moment">0.000</td>
                            </tr>
                            ${cfg.trip_rows.map(r => renderRow(r, 'trip')).join('')}
                            <tr class="apex-wb-summary-row">
                                <td>LDW</td>
                                <td class="wb-ldw-mass">0.00</td>
                                <td class="wb-ldw-cg">0.000</td>
                                <td class="wb-ldw-moment">0.000</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="apex-wb-chart-box">
                    <canvas class="wb-chart"></canvas>
                </div>
            </div>
        `;

        const tailSelect = container.querySelector('.wb-tail');
        const instructorSelect = container.querySelector('.wb-instructor');
        const studentInput = container.querySelector('.wb-student');
        const observerInput = container.querySelector('.wb-observer');
        const frontHint = container.querySelector('.wb-front-hint');
        const rearHint = container.querySelector('.wb-rear-hint');
        const alertBox = container.querySelector('.apex-wb-alerts');
        const fuelMaxBadge = container.querySelector('.wb-fuel-max');
        const inputs = Array.from(container.querySelectorAll('.wb-input'));
        const frontSeatInput = container.querySelector('.wb-input[data-key="front_seats"]');
        const rearSeatInput = container.querySelector('.wb-input[data-key="rear_seats"]');
        const fuelCarriedInput = container.querySelector('.wb-input[data-key="fuel_carried"]');
        const mainFuelInput = container.querySelector('.wb-input[data-key="main_fuel"]');
        const auxFuelInput = container.querySelector('.wb-input[data-key="aux_fuel"]');
        const taxiFuelInput = container.querySelector('.wb-input[data-key="taxi_fuel"]');
        const tripFuelInput = container.querySelector('.wb-input[data-key="trip_fuel"]');
        const tripMainInput = container.querySelector('.wb-input[data-key="trip_main"]');
        const tripAuxInput = container.querySelector('.wb-input[data-key="trip_aux"]');
        const ctx = container.querySelector('.wb-chart').getContext('2d');

        let frontManual = false;
        let rearManual = false;

        container.querySelector('.apex-wb-btn-export').addEventListener('click', () => {
            if (alertBox.style.display === 'block') {
                const proceed = window.confirm('目前有 AFM 上限或燃油警告，確定要繼續列印 / 匯出嗎？');
                if (!proceed) return;
            }
            window.print();
        });

        const chart = new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [
                    {
                        label: 'Normal',
                        data: cfg.envelope,
                        showLine: true,
                        fill: false,
                        borderColor: '#111111',
                        borderWidth: 2.5,
                        pointRadius: 0
                    },
                    { label: 'ZFW', data: [], backgroundColor: '#e5534b', pointRadius: 6 },
                    { label: 'TOW', data: [], backgroundColor: '#d9822b', pointRadius: 6 },
                    { label: 'LDW', data: [], backgroundColor: '#2da44e', pointRadius: 6 }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        title: { display: true, text: cfg.chart_axes.x.label },
                        min: cfg.chart_axes.x.min,
                        max: cfg.chart_axes.x.max
                    },
                    y: {
                        title: { display: true, text: cfg.chart_axes.y.label },
                        min: cfg.chart_axes.y.min,
                        max: cfg.chart_axes.y.max
                    }
                }
            }
        });

        function getDa40FuelMaxKg(ac) {
            const tankLimits = (cfg.fuel_constants && cfg.fuel_constants.tank_limits_kg) || {};
            const tankStr = String(ac.fuel_tank || '').toLowerCase();
            if (tankStr.includes('long') || tankStr.includes('lr')) {
                return Number(tankLimits['Long Range'] ?? 124);
            }
            return Number(tankLimits['Standard'] ?? 89);
        }

        function syncFuelWithAircraft(ac, applyDefaultFill = false) {
            const tankLimits = (cfg.fuel_constants && cfg.fuel_constants.tank_limits_kg) || {};
            const excludedTails = new Set(
                ((cfg.fuel_constants && cfg.fuel_constants.excluded_auto_fill_tails) || [])
                    .map(t => String(t).trim().toUpperCase())
            );
            const tailUpper = String(ac.tail_number || '').trim().toUpperCase();
            const isExcluded = excludedTails.has(tailUpper);

            if (type === 'da40') {
                const maxKg = getDa40FuelMaxKg(ac);
                if (fuelCarriedInput) {
                    fuelCarriedInput.max = String(maxKg);
                    if (applyDefaultFill && !isExcluded) {
                        fuelCarriedInput.value = String(maxKg);
                    }
                }
                fuelMaxBadge.textContent = isExcluded
                    ? `Fuel Max: ${maxKg} kg (自訂保留)`
                    : `Fuel Max: ${maxKg} kg`;
            } else if (type === 'da42') {
                const mainMax = Number(tankLimits.Main ?? 159);
                const auxMax = Number(tankLimits.Aux ?? 84);
                if (mainFuelInput) {
                    mainFuelInput.max = String(mainMax);
                    if (applyDefaultFill && !isExcluded) mainFuelInput.value = String(mainMax);
                }
                if (auxFuelInput) {
                    auxFuelInput.max = String(auxMax);
                    if (applyDefaultFill && !isExcluded) auxFuelInput.value = String(auxMax);
                }
                fuelMaxBadge.textContent = `Fuel Max: Main ${mainMax} / Aux ${auxMax} kg`;
            }
        }

        function syncBaggageRows(ac) {
            const rules = cfg.baggage_rules || {};
            const allowed = new Set(rules[ac.baggage] || []);
            inputs.forEach(input => {
                const key = input.dataset.key;
                if (!BAGGAGE_KEYS.has(key)) return;
                const enabled = allowed.has(key);
                input.disabled = !enabled;
                if (!enabled) input.value = '0';
                const row = input.closest('tr');
                if (row) row.classList.toggle('apex-wb-row-disabled', !enabled);
            });
        }

        function syncFrontSeats() {
            if (frontManual) return;
            const instW = parseFloat(instructorSelect.value);
            const studW = parseFloat(studentInput.value);
            const hasInst = !isNaN(instW);
            const hasStud = !isNaN(studW) && studW >= 0 && studentInput.value !== '';

            if (!hasInst && !hasStud) {
                frontHint.textContent = '';
                return;
            }
            const total = (hasInst ? instW : 0) + (hasStud ? studW : 0);
            frontSeatInput.value = total.toFixed(1);
            const parts = [];
            if (hasInst) parts.push(`教官 ${instW.toFixed(1)}`);
            if (hasStud) parts.push(`學生 ${studW.toFixed(1)}`);
            frontHint.textContent = `Front: ${parts.join(' + ')} kg`;
        }

        function syncRearSeats() {
            if (rearManual) return;
            const obsW = parseFloat(observerInput.value);
            if (isNaN(obsW) || observerInput.value === '') {
                rearHint.textContent = '';
                return;
            }
            rearSeatInput.value = obsW.toFixed(1);
            rearHint.textContent = `Rear: Observer ${obsW.toFixed(1)} kg`;
        }

        function validateLimits(ac, totals) {
            const limits = cfg.limits || {};
            const single = limits.single_kg || {};
            const combined = limits.combined_kg || [];
            const massLim = limits.mass_kg || {};

            const warnings = [];
            const valueMap = {};

            inputs.forEach(input => {
                const key = input.dataset.key;
                const val = input.disabled ? 0 : (parseFloat(input.value) || 0);
                valueMap[key] = val;

                const maxSingle = single[key];
                const exceeded = typeof maxSingle === 'number' && val > maxSingle;
                input.classList.toggle('apex-wb-input-over', exceeded);
                if (exceeded) {
                    warnings.push(`${key} 超出上限 (${val.toFixed(1)} / ${maxSingle} kg)`);
                }
            });

            if (type === 'da40' && fuelCarriedInput) {
                const maxFuel = getDa40FuelMaxKg(ac);
                const curFuel = parseFloat(fuelCarriedInput.value) || 0;
                if (curFuel > maxFuel) {
                    fuelCarriedInput.classList.add('apex-wb-input-over');
                    warnings.push(`Fuel Carried 超出上限 (${curFuel.toFixed(1)} / ${maxFuel} kg)`);
                }

                const usedFuel = (parseFloat(taxiFuelInput?.value) || 0) + (parseFloat(tripFuelInput?.value) || 0);
                if (usedFuel > curFuel) {
                    [taxiFuelInput, tripFuelInput, fuelCarriedInput].forEach(el => {
                        if (el) el.classList.add('apex-wb-input-over');
                    });
                    warnings.push(`燃油消耗超量：Taxi + Trip (${usedFuel.toFixed(2)} kg) > Fuel Carried (${curFuel.toFixed(2)} kg)`);
                }
            } else if (type === 'da42') {
                const tankLimits = (cfg.fuel_constants && cfg.fuel_constants.tank_limits_kg) || {};
                const mainMax = Number(tankLimits.Main ?? 159);
                const auxMax = Number(tankLimits.Aux ?? 84);
                const mainVal = parseFloat(mainFuelInput?.value) || 0;
                const auxVal = parseFloat(auxFuelInput?.value) || 0;
                if (mainVal > mainMax) {
                    mainFuelInput.classList.add('apex-wb-input-over');
                    warnings.push(`Main Fuel 超出上限 (${mainVal.toFixed(1)} / ${mainMax} kg)`);
                }
                if (auxVal > auxMax) {
                    auxFuelInput.classList.add('apex-wb-input-over');
                    warnings.push(`Aux Fuel 超出上限 (${auxVal.toFixed(1)} / ${auxMax} kg)`);
                }

                const carried = mainVal + auxVal;
                const usedFuel =
                    (parseFloat(taxiFuelInput?.value) || 0) +
                    (parseFloat(tripMainInput?.value) || 0) +
                    (parseFloat(tripAuxInput?.value) || 0);
                if (usedFuel > carried) {
                    [taxiFuelInput, tripMainInput, tripAuxInput, mainFuelInput, auxFuelInput].forEach(el => {
                        if (el) el.classList.add('apex-wb-input-over');
                    });
                    warnings.push(`燃油消耗超量：Taxi + Trip (${usedFuel.toFixed(2)} kg) > Main + Aux (${carried.toFixed(2)} kg)`);
                }
            }

            combined.forEach(rule => {
                const sum = (rule.keys || []).reduce((acc, k) => acc + (valueMap[k] || 0), 0);
                const exceeded = sum > rule.max_kg;
                (rule.keys || []).forEach(k => {
                    const el = container.querySelector(`.wb-input[data-key="${k}"]`);
                    if (el) el.classList.toggle('apex-wb-input-over', exceeded);
                });
                if (exceeded) {
                    warnings.push(`${rule.label} 合計超標 (${sum.toFixed(1)} / ${rule.max_kg} kg)`);
                }
            });

            const maxZfw = mamEnabled ? (massLim.max_zfw_mam_40_574 || massLim.max_zfw_mam_42_659 || massLim.max_zfw) : massLim.max_zfw;
            const maxTow = mamEnabled ? (massLim.max_tow_mam_40_662 || massLim.max_tow_mam_42_678 || massLim.max_tow) : massLim.max_tow;
            const maxLdw = mamEnabled ? (massLim.max_ldw_mam_40_574 || massLim.max_ldw_mam_42_659 || massLim.max_ldw) : massLim.max_ldw;

            if (maxZfw && totals.zfw > maxZfw) warnings.push(`ZFW 超標 (${totals.zfw.toFixed(1)} / ${maxZfw} kg)`);
            if (maxTow && totals.tow > maxTow) warnings.push(`TOW 超標 (${totals.tow.toFixed(1)} / ${maxTow} kg)`);
            if (maxLdw && totals.ldw > maxLdw) warnings.push(`LDW 超標 (${totals.ldw.toFixed(1)} / ${maxLdw} kg)`);

            if (warnings.length) {
                alertBox.innerHTML = `<strong>AFM Limit Warning:</strong> ${warnings.join(' | ')}`;
                alertBox.style.display = 'block';
            } else {
                alertBox.innerHTML = '';
                alertBox.style.display = 'none';
            }
        }

        function calculate() {
            const ac = fleet[parseInt(tailSelect.value, 10)] || fleet[0];
            container.querySelector('.wb-fuel-tank').textContent = `Fuel Tank: ${ac.fuel_tank}`;
            container.querySelector('.wb-baggage-cfg').textContent = `Baggage: ${ac.baggage}`;
            container.querySelector('.wb-modes').textContent = `Mode-S: ${ac.mode_s}`;

            syncFuelWithAircraft(ac, false);
            syncBaggageRows(ac);

            container.querySelector('.wb-empty-mass').textContent = ac.mass_kg.toFixed(1);
            container.querySelector('.wb-empty-arm').textContent = ac.lever_arm_m.toFixed(5);
            container.querySelector('.wb-empty-moment').textContent = ac.moment_kg_m.toFixed(3);

            let zfwMass = ac.mass_kg;
            let zfwMoment = ac.moment_kg_m;
            let fuelMass = 0, fuelMoment = 0;
            let tripMass = 0, tripMoment = 0;

            inputs.forEach(input => {
                const raw = input.disabled ? 0 : (parseFloat(input.value) || 0);
                const sign = parseFloat(input.dataset.sign) || 1;
                const arm = parseFloat(input.dataset.arm) || 0;
                const mass = raw * sign;
                const moment = mass * arm;

                const momentCell = container.querySelector(`.wb-moment[data-for="${input.dataset.key}"]`);
                if (momentCell) momentCell.textContent = moment.toFixed(3);

                if (input.dataset.group === 'payload') {
                    zfwMass += mass;
                    zfwMoment += moment;
                } else if (input.dataset.group === 'fuel') {
                    fuelMass += mass;
                    fuelMoment += moment;
                } else if (input.dataset.group === 'trip') {
                    tripMass += mass;
                    tripMoment += moment;
                }
            });

            const towMass = zfwMass + fuelMass;
            const towMoment = zfwMoment + fuelMoment;
            const ldwMass = towMass + tripMass;
            const ldwMoment = towMoment + tripMoment;

            const zfwCg = zfwMass ? zfwMoment / zfwMass : 0;
            const towCg = towMass ? towMoment / towMass : 0;
            const ldwCg = ldwMass ? ldwMoment / ldwMass : 0;

            container.querySelector('.wb-zfw-mass').textContent = zfwMass.toFixed(2);
            container.querySelector('.wb-zfw-cg').textContent = zfwCg.toFixed(3);
            container.querySelector('.wb-zfw-moment').textContent = zfwMoment.toFixed(3);

            container.querySelector('.wb-tow-mass').textContent = towMass.toFixed(2);
            container.querySelector('.wb-tow-cg').textContent = towCg.toFixed(3);
            container.querySelector('.wb-tow-moment').textContent = towMoment.toFixed(3);

            container.querySelector('.wb-ldw-mass').textContent = ldwMass.toFixed(2);
            container.querySelector('.wb-ldw-cg').textContent = ldwCg.toFixed(3);
            container.querySelector('.wb-ldw-moment').textContent = ldwMoment.toFixed(3);

            chart.data.datasets[1].data = [{ x: zfwCg, y: zfwMass }];
            chart.data.datasets[2].data = [{ x: towCg, y: towMass }];
            chart.data.datasets[3].data = [{ x: ldwCg, y: ldwMass }];
            chart.update();

            updateVspeeds(container, type, cfg, ac, towMass, ldwMass, false);
            validateLimits(ac, { zfw: zfwMass, tow: towMass, ldw: ldwMass });
        }

        tailSelect.addEventListener('change', () => {
            const ac = fleet[parseInt(tailSelect.value, 10)] || fleet[0];
            syncFuelWithAircraft(ac, true);
            calculate();
        });

        instructorSelect.addEventListener('change', () => {
            frontManual = false;
            syncFrontSeats();
            calculate();
        });

        studentInput.addEventListener('input', () => {
            frontManual = false;
            syncFrontSeats();
            calculate();
        });

        observerInput.addEventListener('input', () => {
            rearManual = false;
            syncRearSeats();
            calculate();
        });

        frontSeatInput.addEventListener('input', () => {
            frontManual = true;
            frontHint.textContent = 'Front: 手動修改';
            calculate();
        });

        rearSeatInput.addEventListener('input', () => {
            rearManual = true;
            rearHint.textContent = 'Rear: 手動修改';
            calculate();
        });

        inputs.forEach(input => {
            if (input !== frontSeatInput && input !== rearSeatInput) {
                input.addEventListener('input', calculate);
            }
        });

        const initialAc = fleet[parseInt(tailSelect.value, 10)] || fleet[0];
        syncFuelWithAircraft(initialAc, false);
        calculate();
    });
});
