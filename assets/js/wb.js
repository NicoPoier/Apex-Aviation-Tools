window.APEX_WB_CONFIG = {
  "schema_version": "1.25.0",
  "operator": "APEX FLIGHT ACADEMY",
  "revision": "Rev 2.3",
  "aircraft_configs": {
    "da40": {
      "title": "DA40-NG W&B Calculator (Rev 2.3)",
      "fleet_file": "data/da40/fleet.json",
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
        "accelerate_stop_add_m": 70,
		"reserve_default_usg": 4,
		"reserve_mode": "fixed_default"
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
              68
            ],
            [
              1100,
              72
            ],
            [
              1200,
              76
            ],
            [
              1216,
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
              68
            ],
            [
              1100,
              72
            ],
            [
              1200,
              76
            ],
            [
              1216,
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
      "fleet_file": "data/da42/fleet.json",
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
        "accelerate_stop_add_m": 85,
		"reserve_default_usg": 9,
		"reserve_mode": "fixed_default"
      },
      "de_ice_fluid_density_kg_per_l": 1.1,
      "de_ice_fluid_lb_per_usg": 9.2,
      "de_ice_fluid_max_liters": 30,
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
      "tail_overrides": {
        "B-89001": {
          "de_ice_enabled": true,
          "baggage_keys": [
            "nose_bag",
            "cabin_bag",
            "ext_bag",
            "de_ice"
          ]
        },
        "B-89002": {
          "de_ice_enabled": false,
          "baggage_keys": [
            "nose_bag",
            "cabin_bag",
            "ext_bag"
          ],
          "mass_kg": {
            "max_tow": 1999,
            "max_ldw": 1999
          }
        }
      },
      "limits": {
        "single_kg": {
          "nose_bag": 30,
          "cabin_bag": 45,
          "ext_bag": 18,
          "de_ice": 33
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

	function toBool(val) {
		if (typeof val === 'boolean') return val;
		if (typeof val === 'string') {
			const v = val.trim().toLowerCase();
			if (v === 'true' || v === '1' || v === 'yes') return true;
			if (v === 'false' || v === '0' || v === 'no' || v === '') return false;
		}
		return Boolean(val);
	}
    
	function getEligibleInstructors(type, instructors) {
		if (type === 'da42') {
			return instructors.filter(ins => {
				const da42 = ins.da42 || {};
				return toBool(da42.instruct) || toBool(da42.check_stage) || toBool(da42.check_caa) || toBool(da42.chk) || toBool(da42.caa);
			});
		}
		return instructors;
	}

	function buildInstructorOptions(instructors, type = 'da40') {
		const list = Array.isArray(instructors) ? instructors : [];
		const options = ['<option value="">-- 教官 --</option>'];
		for (const ins of list) {
			if (!ins || typeof ins !== 'object') continue;
			const qual = type === 'da42' ? (ins.da42 || {}) : (ins.da40 || {});
			const tags = [];

			if (type === 'da42') {
				if (toBool(qual.check_stage) || toBool(qual.chk)) tags.push('CHK');
				if (toBool(qual.check_caa) || toBool(qual.caa)) tags.push('CAA');
			} else {
				if (toBool(qual.check_vfr) || toBool(qual.check_ir) || toBool(qual.check_stage) || toBool(qual.chk)) tags.push('CHK');
				if (toBool(qual.caa) || toBool(qual.check_caa)) tags.push('CAA');
			}

			const tagText = tags.length ? ` [${tags.join('/')}]` : '';
			const en = ins.english_name || ins.name || '';
			const zh = ins.chinese_name ? ` (${ins.chinese_name})` : '';
			const parsedWeight = parseFloat(ins.weight_kg);
			const kg = Number.isFinite(parsedWeight) ? parsedWeight : 0;
			options.push(`<option value="${kg}">${en}${zh} ${kg}kg${tagText}</option>`);
		}
		return options.join('');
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

    function getVoDa42ByLdw(table, ldw) {
        // DA42 AFM 2.2: each table mass is the upper limit of its Vo band.
        // <= 1700 kg: 112 KIAS; >1700 to <=1800 kg: 119 KIAS;
        // >1800 kg: 122 KIAS.
        if (!Array.isArray(table) || table.length === 0) return 0;
        const mass = Number(String(ldw ?? '').replace(/,/g, '').trim());
        if (!Number.isFinite(mass)) return 0;
        for (const row of table) {
            const massLimit = Number(row[0]);
            const speed = Number(row[1]);
            if (mass <= massLimit) return speed;
        }
        return Number(table[table.length - 1][1]) || 0;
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
            title.textContent = 'DA40-NG V-Speeds';
            const t = cfg.vspeed_tables;
            const vr = r(interpLinear(t.vr, towMass, extrapolate));
            const v50 = r(interpLinear(t.v50, towMass, extrapolate));

            const vyTable = t.vy_table || {
                to: [[940, t.vy_kias ?? 72], [1280, t.vy_kias ?? 72]],
                cruise: [[940, t.cruise_climb_kias ?? 88], [1280, t.cruise_climb_kias ?? 88]]
            };
            const vyTo = r(interpLinear(vyTable.to, towMass, extrapolate));
            const vyCruise = r(interpLinear(vyTable.cruise, towMass, extrapolate));

            const vrefTable = (t.vref_table && (t.vref_table.ldg || t.vref_table.up)) || [
                [940, 66], [1000, 68], [1100, 72], [1200, 76], [1216, 76], [1280, 77]
            ];
            const vrefTow = r(interpLinear(vrefTable, towMass, extrapolate));
            const vrefLdw = r(interpLinear(vrefTable, ldwMass, extrapolate));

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
                {
                    label: 'Vref',
                    value: `TOW ${vrefTow} / LDW ${vrefLdw} KIAS`,
                    sub: `TOW ${r(towMass)} kg / LDW ${r(ldwMass)} kg`
                }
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
        const vo = r(getVoDa42ByLdw(p.vo_table, ldwMass));

        const st = p.stall_table;
        const vs1Ias = r(interpLinear(st.vs_up_kias, towMass, extrapolate));
        const vs1Cas = r(interpLinear(st.vs_up_kcas, towMass, extrapolate));
        const vsAppIas = r(interpLinear(st.vs_app_kias, towMass, extrapolate));
        const vsAppCas = r(interpLinear(st.vs_app_kcas, towMass, extrapolate));
        const vs0Ias = r(interpLinear(st.vs_ldg_kias, towMass, extrapolate));
        const vs0Cas = r(interpLinear(st.vs_ldg_kcas, towMass, extrapolate));

        const vmcaUp = r(interpLinear(p.vmca_table.up, towMass, extrapolate));
        const vmcaApp = r(interpLinear(p.vmca_table.app, towMass, extrapolate));

        title.textContent = `DA42-NG/VI V-Speeds`;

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

    const renderRow = (row, group, isDa42) => {
        const isDeIce = isDa42 && row.key === 'de_ice';
        const maxL = Number(CONFIGS.da42?.de_ice_fluid_max_liters ?? 30);
        const factor = Number(CONFIGS.da42?.de_ice_fluid_density_kg_per_l ?? 1.1);
		const extraLInput = isDeIce ? `
            <div class="apex-wb-deice-l-wrap" style="display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-bottom:4px;">
                <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="${maxL}"
                    class="wb-input wb-deice-liters"
                    data-key="de_ice_l"
                    placeholder="L (max ${maxL})"
                    title="De-Icing Fluid (L, max ${maxL}L) × ${factor} = kg"
                    style="width:92px;min-width:92px;"
                >
                <span class="apex-wb-unit-hint" style="font-size:0.75rem;">L (max ${maxL}L, ×${factor})</span>
            </div>
        ` : '';
        return `
            <tr data-row-key="${row.key}">
                <td>${row.label}</td>
                <td>
                    ${extraLInput}
                    <input
                        type="number"
                        step="0.01"
						min="0"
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
    };

    containers.forEach(container => {
        const type = container.dataset.aircraft === 'da42' ? 'da42' : 'da40';
        const mamEnabled = container.dataset.mam === '1';
        const cfg = CONFIGS[type];
        const fleet = (fleetData[type] && fleetData[type].aircraft) || [];
        if (!cfg || !fleet.length) return;

        const eligibleInstructors = getEligibleInstructors(type, fleetData.instructors);
        const fleetOptions = fleet.map((ac, idx) => `<option value="${idx}">${ac.tail_number}</option>`).join('');
        const instructorOptions = buildInstructorOptions(eligibleInstructors, type);
        const isDa42 = type === 'da42';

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
                <label>Bags (kg)
                    <input type="number" step="0.1" min="0" class="wb-bags apex-wb-weight-input" placeholder="0.0">
                </label>
                <div style="display:inline-flex;gap:8px;">
					<button type="button" class="apex-wb-btn-export">Export PDF</button>
					<button type="button" class="apex-wb-btn-print">Print Form</button>
				</div>
            </div>
            <div class="apex-wb-badges">
                <span class="apex-wb-badge wb-fuel-tank">Fuel Tank: -</span>
                <span class="apex-wb-badge wb-fuel-max">Fuel Max: -</span>
                <span class="apex-wb-badge wb-baggage-cfg">Baggage: -</span>
                <span class="apex-wb-badge wb-modes">Mode-S: -</span>
                <span class="apex-wb-badge wb-equipment">Equipment: -</span>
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
                            ${cfg.payload_rows.map(r => renderRow(r, 'payload', isDa42)).join('')}
                            <tr class="apex-wb-summary-row">
                                <td>ZFW</td>
                                <td class="wb-zfw-mass">0.00</td>
                                <td class="wb-zfw-cg">0.000</td>
                                <td class="wb-zfw-moment">0.000</td>
                            </tr>
                            ${cfg.fuel_rows.map(r => renderRow(r, 'fuel', isDa42)).join('')}
                            <tr class="apex-wb-summary-row">
                                <td>TOW</td>
                                <td class="wb-tow-mass">0.00</td>
                                <td class="wb-tow-cg">0.000</td>
                                <td class="wb-tow-moment">0.000</td>
                            </tr>
                            ${cfg.trip_rows.map(r => renderRow(r, 'trip', isDa42)).join('')}
                            <tr class="apex-wb-summary-row">
                                <td>LDW</td>
                                <td class="wb-ldw-mass">0.00</td>
                                <td class="wb-ldw-cg">0.000</td>
                                <td class="wb-ldw-moment">0.000</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="apex-wb-chart-box" style="display:flex;flex-direction:column;gap:12px;height:auto;">
                    <div style="position:relative;height:280px;width:100%;">
                        <canvas class="wb-chart"></canvas>
                    </div>
                    <div class="apex-wb-fuel-calc" style="border:1px solid #cbd5e1;border-radius:6px;overflow:hidden;font-size:12px;">
                        <div class="wb-fc-header" style="display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-bottom:1px solid #cbd5e1;flex-wrap:wrap;gap:6px;">
                            <span style="font-weight:700;">Fuel Calculations</span>
                            <select class="wb-fc-mode" style="font-size:11px;padding:2px 6px;border:1px solid #cbd5e1;border-radius:4px;">
                                ${type === 'da42'
                                    ? `<option value="local">Local - 60% @ 10.4 GPH (2 Engines)</option>
                                       <option value="pattern">Traffic Pattern - 55% @ 9.6 GPH (2 Engines)</option>`
                                    : `<option value="local">Local - 70% @ 6.1 GPH</option>
                                       <option value="pattern">Traffic Pattern - 60% @ 5.1 GPH</option>`
                                }
                            </select>
                        </div>
                        <table style="width:100%;border-collapse:collapse;text-align:center;margin:0;">
                            <thead>
                                <tr>
                                    <th style="padding:4px;border:1px solid #cbd5e1;width:16%;"></th>
                                    <th style="padding:4px;border:1px solid #cbd5e1;width:21%;">Trip<br><span style="font-weight:400;font-size:10px;">(Block Time)</span></th>
                                    <th style="padding:4px;border:1px solid #cbd5e1;width:21%;">Reserve<br><span style="font-weight:400;font-size:10px;">(FOM Def.)</span></th>
                                    <th style="padding:4px;border:1px solid #cbd5e1;width:21%;">Extra</th>
                                    <th style="padding:4px;border:1px solid #cbd5e1;width:21%;">Minimum Fuel<br><span style="font-weight:400;font-size:10px;">Required</span></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="padding:4px;border:1px solid #cbd5e1;font-weight:600;">Time</td>
                                    <td style="padding:4px;border:1px solid #cbd5e1;">
                                        <input type="number" step="0.1" min="0" class="wb-fc-time" value="1.5" placeholder="hr" style="width:48px;text-align:center;padding:2px;border:1px solid #cbd5e1;border-radius:4px;"> hr
                                    </td>
                                    <td class="wb-fc-disabled" style="padding:4px;border:1px solid #cbd5e1;"></td>
                                    <td class="wb-fc-disabled" style="padding:4px;border:1px solid #cbd5e1;"></td>
                                    <td class="wb-fc-disabled" style="padding:4px;border:1px solid #cbd5e1;"></td>
                                </tr>
                                <tr>
                                    <td style="padding:4px;border:1px solid #cbd5e1;font-weight:600;">USG</td>
                                    <td style="padding:4px;border:1px solid #cbd5e1;" class="wb-fc-trip-usg">-</td>
                                    <td style="padding:4px;border:1px solid #cbd5e1;">
										<input type="number" step="0.1" min="0" class="wb-fc-res-usg-input" style="width:56px;text-align:center;padding:2px;border:1px solid #cbd5e1;border-radius:4px;">
									</td>
                                    <td style="padding:4px;border:1px solid #cbd5e1;">
                                        <input type="number" step="0.1" min="0" class="wb-fc-extra-usg" value="0" style="width:52px;text-align:center;padding:2px;border:1px solid #cbd5e1;border-radius:4px;">
                                    </td>
                                    <td style="padding:4px;border:1px solid #cbd5e1;font-weight:700;" class="wb-fc-min-usg">-</td>
                                </tr>
                                <tr>
                                    <td style="padding:4px;border:1px solid #cbd5e1;font-weight:600;">Kg</td>
                                    <td style="padding:4px;border:1px solid #cbd5e1;" class="wb-fc-trip-kg">-</td>
                                    <td style="padding:4px;border:1px solid #cbd5e1;" class="wb-fc-res-kg">-</td>
                                    <td style="padding:4px;border:1px solid #cbd5e1;" class="wb-fc-extra-kg">-</td>
                                    <td style="padding:4px;border:1px solid #cbd5e1;font-weight:700;" class="wb-fc-min-kg">-</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;

        const tailSelect = container.querySelector('.wb-tail');
        const instructorSelect = container.querySelector('.wb-instructor');
        const studentInput = container.querySelector('.wb-student');
        const observerInput = container.querySelector('.wb-observer');
		const bagsInput = container.querySelector('.wb-bags');
        const frontHint = container.querySelector('.wb-front-hint');
        const rearHint = container.querySelector('.wb-rear-hint');
        const alertBox = container.querySelector('.apex-wb-alerts');
        const fuelMaxBadge = container.querySelector('.wb-fuel-max');
        const inputs = Array.from(container.querySelectorAll('.wb-input[data-group]'));
        const frontSeatInput = container.querySelector('.wb-input[data-key="front_seats"]');
        const rearSeatInput = container.querySelector('.wb-input[data-key="rear_seats"]');
        const deIceKgInput = container.querySelector('.wb-input[data-key="de_ice"]');
        const deIceLInput = container.querySelector('.wb-deice-liters');
        const deIceLWrap = container.querySelector('.apex-wb-deice-l-wrap');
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
		function confirmIfWarning() {
			if (alertBox.style.display === 'block') {
				return window.confirm('目前有 AFM 上限或燃油警告，確定要繼續匯出 / 列印嗎？');
			}
			return true;
		}

	// 統一收集目前畫面所有計算結果（純數字、去負號、拆開分隔欄位與雙重速度）
	function collectFormSnapshot() {
		const ac = fleet[parseInt(tailSelect.value, 10)] || fleet[0];
		const getTxt = (sel) => container.querySelector(sel)?.textContent.trim() || '';
		// 移除開頭負號（用於 Trip Fuel Used）
		const absStr = (val) => String(val ?? '').trim().replace(/^-\s*/, '');
		// 抓取純數字（去掉 m / fpm / * / Climb Gradient）
		const firstNum = (sel) => {
			const t = getTxt(sel);
			if (!t || t === '-' || /OUT OF AFM/i.test(t)) return t;
			const m = t.split('|')[0].match(/-?\d+(\.\d+)?/);
			return m ? m[0] : '';
		};
		// 拆開有 "|" 的兩組距離數字 (Ground roll | 50ft)
		const splitPair = (sel) => {
			const t = getTxt(sel);
			if (!t || t === '-' || /OUT OF AFM/i.test(t)) return [t, ''];
			const parts = t.split('|').map(p => {
				const m = p.match(/-?\d+(\.\d+)?/);
				return m ? m[0] : '';
			});
			return [parts[0] || '', parts[1] || ''];
		};
		// 把 "UP 90 / APP 85 KIAS" 或 "TOW 75 / LDW 74 KIAS" 拆成兩個純數字 ["90", "85"]
		const splitSpeedPair = (str) => {
			if (!str) return ['', ''];
			const nums = str.match(/\d+(\.\d+)?/g) || [];
			return [nums[0] || '', nums[1] || ''];
		};
		// 單一速度只留純數字（例如 "64 KIAS" -> "64"）
		const singleSpeed = (str) => {
			if (!str) return '';
			const m = str.match(/\d+(\.\d+)?/);
			return m ? m[0] : '';
		};

		const vsLeft = Array.from(container.querySelectorAll('.apex-wb-vspeeds-left .apex-wb-vspeed-value'))
			.map(el => el.textContent.trim());
		const vsRight = Array.from(container.querySelectorAll('.apex-wb-vspeeds-right .apex-wb-vspeed-value'))
			.map(el => el.textContent.trim());

		const instOpt = instructorSelect.selectedOptions[0];
		const instName = instructorSelect.value ? instOpt.textContent.split('(')[0].trim() : '';

		const [toGr, to50] = type === 'da42' ? splitPair('.wb42-out-to') : splitPair('.wb-perf-to');
		const [ldgGr, ldg50] = type === 'da42' ? splitPair('.wb42-out-ldg') : splitPair('.wb-perf-ldg');

		return {
			date: new Date().toISOString().slice(0, 10),
			tail: ac.tail_number,
			emptyMass: getTxt('.wb-empty-mass'),
			emptyArm: getTxt('.wb-empty-arm'),
			emptyMoment: getTxt('.wb-empty-moment'),
			zfwMass: getTxt('.wb-zfw-mass'),
			zfwCg: getTxt('.wb-zfw-cg'),
			zfwMoment: getTxt('.wb-zfw-moment'),
			towMass: getTxt('.wb-tow-mass'),
			towCg: getTxt('.wb-tow-cg'),
			towMoment: getTxt('.wb-tow-moment'),
			ldwMass: getTxt('.wb-ldw-mass'),
			ldwCg: getTxt('.wb-ldw-cg'),
			ldwMoment: getTxt('.wb-ldw-moment'),
			instructorName: instName,
			instructorWeight: instructorSelect.value || '',
			studentWeight: studentInput.value || '',
			observerWeight: observerInput.value || '',
			bagsWeight: bagsInput?.value || '',
			rows: inputs.reduce((acc, el) => {
				const k = el.dataset.key;
				const isTrip = k === 'trip_fuel' || k === 'trip_main' || k === 'trip_aux';
				const rawMass = el.disabled ? '0' : (el.value || '0');
				const rawMoment = getTxt(`.wb-moment[data-for="${k}"]`);
				acc[k] = {
					mass: isTrip
						? absStr(rawMass)
						: String(Math.max(0, parseFloat(rawMass) || 0)),
					moment: isTrip ? absStr(rawMoment) : rawMoment
				};
				return acc;
			}, {}),
			perf: type === 'da42' ? {
				toGr,
				to50,
				aeo: firstNum('.wb42-out-aeo'),
				oei1000: firstNum('.wb42-out-oei0'),
				oei5000: firstNum('.wb42-out-oei1'),
				oei8000: firstNum('.wb42-out-oei2'),
				ldgGr,
				ldg50,
				as: firstNum('.wb42-out-as')
			} : {
				toGr,
				to50,
				icl: firstNum('.wb-perf-icl'),
				ccl: firstNum('.wb-perf-ccl'),
				ldgGr,
				ldg50,
				as: firstNum('.wb-perf-as')
			},
			vspeeds: type === 'da42' ? (() => {
				const [vrUp, vrApp] = splitSpeedPair(vsLeft[0]);
				const [vyUp, vyApp] = splitSpeedPair(vsLeft[2]);
				const [vmcaUp, vmcaApp] = splitSpeedPair(vsRight[3]);
				return {
					vrUp, vrApp,
					vx: singleSpeed(vsLeft[1]),
					vyUp, vyApp,
					vo: singleSpeed(vsLeft[3]),
					vs1: singleSpeed(vsRight[0]),
					vs: singleSpeed(vsRight[1]),
					vso: singleSpeed(vsRight[2]),
					vmcaUp, vmcaApp
				};
			})() : (() => {
				const [vyTo, vyCrz] = splitSpeedPair(vsLeft[2]);
				const [vrefTow, vrefLdw] = splitSpeedPair(vsLeft[3]);
				return {
					vr: singleSpeed(vsLeft[0]),
					v50: singleSpeed(vsLeft[1]),
					vyTo, vyCrz,
					vrefTow, vrefLdw,
					vo: singleSpeed(vsRight[0]),
					vs_up: singleSpeed(vsRight[1]),
					vs_to: singleSpeed(vsRight[2]),
					vso: singleSpeed(vsRight[3])
				};
			})()
		};
	}

	// 兩份官方 PDF 的欄位座標表 (原點在左下角，已依 A4 橫向紅線格線對齊)
	const PDF_TEMPLATES = {
		da40: {
			file: 'da40_wb_template.pdf',
			fields: (s) => [
				// 頂部標題欄 (Date / Tail Number)
				{ text: s.date, x: 95, y: 531 },
				{ text: s.tail, x: 295, y: 531 },

				// W&B 主表格 - Empty Mass
				{ text: s.emptyMass, x: 152, y: 482 },
				{ text: s.emptyArm, x: 218, y: 482 },
				{ text: s.emptyMoment, x: 325, y: 482 },

				// W&B 主表格 - Payload (Lever Arm 表格已有印刷)
				{ text: s.rows.front_seats?.mass, x: 152, y: 465 },
				{ text: s.rows.front_seats?.moment, x: 325, y: 465 },
				{ text: s.rows.rear_seats?.mass, x: 152, y: 448 },
				{ text: s.rows.rear_seats?.moment, x: 325, y: 448 },
				{ text: s.rows.std_bag?.mass, x: 152, y: 431 },
				{ text: s.rows.std_bag?.moment, x: 325, y: 431 },
				{ text: s.rows.short_ext?.mass, x: 152, y: 414 },
				{ text: s.rows.short_ext?.moment, x: 325, y: 414 },
				{ text: s.rows.ext_fwd?.mass, x: 152, y: 397 },
				{ text: s.rows.ext_fwd?.moment, x: 325, y: 397 },
				{ text: s.rows.ext_aft?.mass, x: 152, y: 380 },
				{ text: s.rows.ext_aft?.moment, x: 325, y: 380 },

				// Zero Fuel Mass (ZFW)
				{ text: s.zfwMass, x: 152, y: 363 },
				{ text: s.zfwCg, x: 218, y: 363 },
				{ text: s.zfwMoment, x: 325, y: 363 },

				// Fuel Carried (Taxi Fuel 表格已印刷 -0.64 / -1.683)
				{ text: s.rows.fuel_carried?.mass, x: 152, y: 345 },
				{ text: s.rows.fuel_carried?.moment, x: 325, y: 345 },

				// Takeoff Mass (TOW)
				{ text: s.towMass, x: 152, y: 311 },
				{ text: s.towCg, x: 218, y: 311 },
				{ text: s.towMoment, x: 325, y: 311 },

				// Trip Fuel Used
				{ text: s.rows.trip_fuel?.mass, x: 152, y: 294 },
				{ text: s.rows.trip_fuel?.moment, x: 325, y: 294 },

				// Landing Mass (LDW)
				{ text: s.ldwMass, x: 152, y: 277 },
				{ text: s.ldwCg, x: 218, y: 277 },
				{ text: s.ldwMoment, x: 325, y: 277 },

				// 下方 Performance 區（已拆開 Ground roll | 50ft）
				{ text: s.perf.toGr, x: 168, y: 217 },
				{ text: s.perf.to50, x: 235, y: 217 },
				{ text: s.perf.icl, x: 195, y: 199 },
				{ text: s.perf.ccl, x: 195, y: 181 },
				{ text: s.perf.ldgGr, x: 168, y: 163 },
				{ text: s.perf.ldg50, x: 235, y: 163 },
				{ text: s.perf.as, x: 195, y: 145 },
				
				// V Speeds (DA40 - Vy 與 Vref 已拆開至分隔線兩側)
				{ text: s.vspeeds.vr, x: 642, y: 199 },
				{ text: s.vspeeds.v50, x: 642, y: 181 },
				{ text: s.vspeeds.vyTo, x: 632, y: 163 },
				{ text: s.vspeeds.vyCrz, x: 668, y: 163 },
				{ text: s.vspeeds.vrefTow, x: 632, y: 145 },
				{ text: s.vspeeds.vrefLdw, x: 668, y: 145 },
				{ text: s.vspeeds.vo, x: 745, y: 199 },
				{ text: s.vspeeds.vs_up, x: 745, y: 181 },
				{ text: s.vspeeds.vs_to, x: 745, y: 163 },
				{ text: s.vspeeds.vso, x: 745, y: 145 },
				
				// Instructor / Student / Observer (DA40 與 DA42 下方表格位置相同)
				{ text: s.instructorName, x: 405, y: 102 },
				{ text: s.instructorWeight, x: 545, y: 102 },
				{ text: s.studentWeight, x: 545, y: 83 },
				{ text: s.observerWeight, x: 545, y: 65 },
				{ text: s.bagsWeight, x: 545, y: 47 }
			]
		},
		da42: {
			file: 'da42_wb_template.pdf',
			fields: (s) => [
				// 頂部標題欄 (Date / Tail Number)
				{ text: s.date, x: 100, y: 535 },
				{ text: s.tail, x: 295, y: 535 },

				// W&B 主表格 - Empty Mass
				{ text: s.emptyMass, x: 152, y: 485 },
				{ text: s.emptyArm, x: 218, y: 485 },
				{ text: s.emptyMoment, x: 325, y: 485 },

				// W&B 主表格 - Payload
				{ text: s.rows.front_seats?.mass, x: 152, y: 467 },
				{ text: s.rows.front_seats?.moment, x: 325, y: 467 },
				{ text: s.rows.rear_seats?.mass, x: 152, y: 449 },
				{ text: s.rows.rear_seats?.moment, x: 325, y: 449 },
				{ text: s.rows.nose_bag?.mass, x: 152, y: 432 },
				{ text: s.rows.nose_bag?.moment, x: 325, y: 432 },
				{ text: s.rows.cabin_bag?.mass, x: 152, y: 415 },
				{ text: s.rows.cabin_bag?.moment, x: 325, y: 415 },
				{ text: s.rows.ext_bag?.mass, x: 152, y: 398 },
				{ text: s.rows.ext_bag?.moment, x: 325, y: 398 },
				{ text: s.rows.de_ice?.mass, x: 152, y: 380 },
				{ text: s.rows.de_ice?.moment, x: 325, y: 380 },

				// Zero Fuel Mass (ZFW)
				{ text: s.zfwMass, x: 152, y: 363 },
				{ text: s.zfwCg, x: 250, y: 363 },
				{ text: s.zfwMoment, x: 325, y: 363 },

				// Main / Aux Fuel (Taxi Fuel 表格已印刷 -1.28 / -3.366)
				{ text: s.rows.main_fuel?.mass, x: 152, y: 345 },
				{ text: s.rows.main_fuel?.moment, x: 325, y: 345 },
				{ text: s.rows.aux_fuel?.mass, x: 152, y: 328 },
				{ text: s.rows.aux_fuel?.moment, x: 325, y: 328 },

				// Takeoff Mass (TOW)
				{ text: s.towMass, x: 152, y: 294 },
				{ text: s.towCg, x: 250, y: 294 },
				{ text: s.towMoment, x: 325, y: 294 },

				// Trip Fuel Used (Main / Aux)
				{ text: s.rows.trip_main?.mass, x: 160, y: 277 },
				{ text: s.rows.trip_main?.moment, x: 340, y: 277 },
				{ text: s.rows.trip_aux?.mass, x: 152, y: 260 },
				{ text: s.rows.trip_aux?.moment, x: 325, y: 260 },

				// Landing Mass (LDW)
				{ text: s.ldwMass, x: 152, y: 243 },
				{ text: s.ldwCg, x: 250, y: 243 },
				{ text: s.ldwMoment, x: 325, y: 243 },

				// 下方 Performance 區（已拆開 Ground roll | 50ft 與 OEI 三個高度）
				{ text: s.perf.toGr, x: 168, y: 201 },
				{ text: s.perf.to50, x: 235, y: 201 },
				{ text: s.perf.aeo, x: 195, y: 183 },
				{ text: s.perf.oei1000, x: 160, y: 165 },
				{ text: s.perf.oei5000, x: 205, y: 165 },
				{ text: s.perf.oei8000, x: 250, y: 165 },
				{ text: s.perf.ldgGr, x: 168, y: 147 },
				{ text: s.perf.ldg50, x: 235, y: 147 },
				{ text: s.perf.as, x: 195, y: 129 },
				
				// V Speeds (DA42 - Vr / Vy / Vmca 已拆開至分隔線兩側)
				{ text: s.vspeeds.vrUp, x: 638, y: 183 },
				{ text: s.vspeeds.vrApp, x: 676, y: 183 },
				{ text: s.vspeeds.vx, x: 648, y: 165 },
				{ text: s.vspeeds.vyUp, x: 638, y: 147 },
				{ text: s.vspeeds.vyApp, x: 676, y: 147 },
				{ text: s.vspeeds.vo, x: 648, y: 129 },
				{ text: s.vspeeds.vs1, x: 748, y: 183 },
				{ text: s.vspeeds.vs, x: 748, y: 165 },
				{ text: s.vspeeds.vso, x: 748, y: 147 },
				{ text: s.vspeeds.vmcaUp, x: 738, y: 129 },
				{ text: s.vspeeds.vmcaApp, x: 776, y: 129 },
				
				// Instructor / Student / Observer (DA40 與 DA42 下方表格位置相同)
				{ text: s.instructorName, x: 405, y: 102 },
				{ text: s.instructorWeight, x: 545, y: 102 },
				{ text: s.studentWeight, x: 545, y: 83 },
				{ text: s.observerWeight, x: 545, y: 65 },
				{ text: s.bagsWeight, x: 545, y: 47 }
			]
		}
	};

	// 產生一張強制淺色配色的 Chart.js 圖片（完全不影響原本畫面）
	function renderLightChartImage(sourceChart) {
		const srcCanvas = sourceChart.canvas;
		const width = srcCanvas.width;
		const height = srcCanvas.height;

		const tmpCanvas = document.createElement('canvas');
		tmpCanvas.width = width;
		tmpCanvas.height = height;
		const tmpCtx = tmpCanvas.getContext('2d');

		// 深拷貝圖表設定與資料
		const lightOptions = {
			...sourceChart.options,
			animation: false,
			responsive: false,
			maintainAspectRatio: false,
			plugins: {
				...(sourceChart.options.plugins || {}),
				legend: {
					...(sourceChart.options.plugins?.legend || {}),
					labels: {
						...(sourceChart.options.plugins?.legend?.labels || {}),
						color: '#0f172a'
					}
				}
			},
			scales: {
				x: {
					...(sourceChart.options.scales?.x || {}),
					ticks: { ...(sourceChart.options.scales?.x?.ticks || {}), color: '#334155' },
					grid: { ...(sourceChart.options.scales?.x?.grid || {}), color: 'rgba(15, 23, 42, 0.12)' },
					title: { ...(sourceChart.options.scales?.x?.title || {}), color: '#0f172a' }
				},
				y: {
					...(sourceChart.options.scales?.y || {}),
					ticks: { ...(sourceChart.options.scales?.y?.ticks || {}), color: '#334155' },
					grid: { ...(sourceChart.options.scales?.y?.grid || {}), color: 'rgba(15, 23, 42, 0.12)' },
					title: { ...(sourceChart.options.scales?.y?.title || {}), color: '#0f172a' }
				}
			}
		};

		const lightData = {
			datasets: sourceChart.data.datasets.map((ds, idx) => ({
				...ds,
				data: ds.data ? ds.data.map(pt => ({ ...pt })) : [],
				// 第 0 條線是 Normal 包絡線，強制改為深色
				borderColor: idx === 0 ? '#111111' : ds.borderColor
			}))
		};

		const tempChart = new Chart(tmpCtx, {
			type: sourceChart.config.type,
			data: lightData,
			options: lightOptions
		});
		const dataUrl = tmpCanvas.toDataURL('image/png');
		tempChart.destroy();
		return dataUrl;
	}

	container.querySelector('.apex-wb-btn-export').addEventListener('click', async () => {
		if (!confirmIfWarning()) return;
		const btn = container.querySelector('.apex-wb-btn-export');
		const oldText = btn.textContent;
		btn.textContent = 'Generating...';
		btn.disabled = true;

		try {
			// 先在記憶體中畫一張淺色版圖表圖片
			const lightChartDataUrl = renderLightChartImage(chart);

			const canvas = await window.html2canvas(container, {
				scale: 2,
				backgroundColor: '#ffffff',
				useCORS: true,
				ignoreElements: (el) => el.classList && (
					el.classList.contains('apex-wb-btn-export') ||
					el.classList.contains('apex-wb-btn-print')
				),
				onclone: (clonedDoc) => {
					// 1. 移除暗色主題屬性與 class
					clonedDoc.documentElement.setAttribute('data-theme', 'light');
					clonedDoc.documentElement.classList.remove('dark');
					clonedDoc.body.classList.remove('dark');
					clonedDoc.body.style.background = '#ffffff';
					clonedDoc.body.style.color = '#0f172a';

					// 2. 針對複製出來的計算機容器，用 JS 強制覆蓋所有行內樣式 (inline style)
					const clonedContainer = clonedDoc.querySelector('.apex-wb-container');
					if (clonedContainer) {
						clonedContainer.style.setProperty('background', '#ffffff', 'important');
						clonedContainer.style.setProperty('background-color', '#ffffff', 'important');
						clonedContainer.style.setProperty('color', '#0f172a', 'important');

						// 逐一強制設定所有子元素為淺色
						clonedContainer.querySelectorAll('*').forEach((el) => {
							const tag = el.tagName.toLowerCase();
							// 保留右側圖表替換成 img，不干擾它
							if (tag === 'img' || tag === 'canvas') return;

							el.style.setProperty('color', '#0f172a', 'important');
							el.style.setProperty('text-shadow', 'none', 'important');
							el.style.setProperty('box-shadow', 'none', 'important');
							el.style.setProperty('border-color', '#cbd5e1', 'important');

							// 表格標題列與 ZFW/TOW/LDW 摘要列給淺灰底，其餘全部純白底
							if (el.classList.contains('apex-wb-summary-row') || tag === 'th') {
								el.style.setProperty('background', '#f1f5f9', 'important');
								el.style.setProperty('background-color', '#f1f5f9', 'important');
							} else if (el.closest('.apex-wb-summary-row')) {
								el.style.setProperty('background', '#f1f5f9', 'important');
								el.style.setProperty('background-color', '#f1f5f9', 'important');
							} else if (tag === 'span' && el.classList.contains('apex-wb-badge')) {
								el.style.setProperty('background', '#f1f5f9', 'important');
								el.style.setProperty('background-color', '#f1f5f9', 'important');
							} else {
								el.style.setProperty('background', '#ffffff', 'important');
								el.style.setProperty('background-color', '#ffffff', 'important');
							}
						});
					}

					// 3. 將克隆畫面中的圖表 canvas 替換成剛畫好的淺色圖表圖片
					const clonedCanvas = clonedDoc.querySelector('.wb-chart');
					if (clonedCanvas && clonedCanvas.parentNode) {
						const img = clonedDoc.createElement('img');
						img.src = lightChartDataUrl;
						img.style.width = '100%';
						img.style.height = '100%';
						img.style.objectFit = 'contain';
						clonedCanvas.parentNode.replaceChild(img, clonedCanvas);
					}
				}
			});

			const { jsPDF } = window.jspdf;
			const imgData = canvas.toDataURL('image/jpeg', 0.95);
			const orientation = canvas.width > canvas.height ? 'l' : 'p';
			const pdf = new jsPDF({ orientation, unit: 'mm', format: 'a4' });
			const pageW = pdf.internal.pageSize.getWidth();
			const pageH = pdf.internal.pageSize.getHeight();
			const margin = 8;
			const maxW = pageW - margin * 2;
			const maxH = pageH - margin * 2;

			const ratio = Math.min(maxW / canvas.width, maxH / canvas.height);
			const w = canvas.width * ratio;
			const h = canvas.height * ratio;
			const x = (pageW - w) / 2;
			const y = (pageH - h) / 2;

			pdf.addImage(imgData, 'JPEG', x, y, w, h);
			const ac = fleet[parseInt(tailSelect.value, 10)] || fleet[0];
			pdf.save(`WB_${ac.tail_number}_${new Date().toISOString().slice(0, 10)}.pdf`);
		} catch (err) {
			alert('匯出 PDF 失敗：' + err.message);
		} finally {
			btn.textContent = oldText;
			btn.disabled = false;
		}
	});
	
	container.querySelector('.apex-wb-btn-print').addEventListener('click', async () => {
		if (!confirmIfWarning()) return;
		const btn = container.querySelector('.apex-wb-btn-print');
		const oldText = btn.textContent;
		btn.textContent = 'Generating...';
		btn.disabled = true;

		try {
			if (!window.PDFLib) {
				throw new Error('pdf-lib 尚未載入（window.PDFLib 不存在）');
			}

			const tpl = PDF_TEMPLATES[type];
			let base = (window.APEX_WB_ASSETS_URL || '').replace(/\/$/, '');
			if (!base) {
				const scripts = document.getElementsByTagName('script');
				for (let i = scripts.length - 1; i >= 0; i--) {
					const s = scripts[i].src || '';
					if (s.includes('wb.js') || s.includes('wb-v') || s.includes('wb_2.js')) {
						base = s.replace(/\/[^/?#]+([?#].*)?$/, '');
						break;
					}
				}
			}
			const candidates = base
				? [`${base}/../templates/${tpl.file}`, `${base}/templates/${tpl.file}`, `assets/templates/${tpl.file}`]
				: [`assets/templates/${tpl.file}`, `templates/${tpl.file}`];

			let existingPdfBytes = null;
			for (const u of candidates) {
				try {
					const r = await fetch(u);
					if (r.ok) {
						existingPdfBytes = await r.arrayBuffer();
						break;
					}
				} catch (_) {}
			}
			if (!existingPdfBytes) {
				throw new Error(`找不到 PDF 模板，已嘗試路徑：${candidates.join(', ')}`);
			}

			const { PDFDocument, StandardFonts, rgb } = window.PDFLib;
			const pdfDoc = await PDFDocument.load(existingPdfBytes);
			const page = pdfDoc.getPages()[0];
			const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
			
			// ===== 暫時開啟座標格線（對齊完成後整段刪除或改 false）=====
			const DEBUG_GRID = false;
			if (DEBUG_GRID) {
				const { width, height } = page.getSize();
				const gridColor = rgb(0.85, 0.2, 0.2);
				for (let x = 0; x <= width; x += 50) {
					page.drawLine({ start: { x, y: 0 }, end: { x, y: height }, thickness: 0.4, color: gridColor, opacity: 0.4 });
					page.drawText(String(x), { x: x + 2, y: 8, size: 6, font, color: gridColor });
					page.drawText(String(x), { x: x + 2, y: height - 12, size: 6, font, color: gridColor });
				}
				for (let y = 0; y <= height; y += 20) {
					page.drawLine({ start: { x: 0, y }, end: { x: width, y }, thickness: 0.3, color: gridColor, opacity: 0.35 });
					page.drawText(String(y), { x: 4, y: y + 2, size: 6, font, color: gridColor });
					page.drawText(String(y), { x: width - 22, y: y + 2, size: 6, font, color: gridColor });
				}
			}
			// ================================================================

			const snap = collectFormSnapshot();
			for (const f of tpl.fields(snap)) {
				if (!f.text) continue;
				page.drawText(String(f.text), {
					x: f.x,
					y: f.y,
					size: 8.5,
					font,
					color: rgb(0, 0, 0)
				});
			}
			
			// ===== 將 ZFW / TOW / LDW 畫進右側 CG Envelope 圖表 =====
			const CG_BOX = {
				da40: {
					// PDF 上 CG 圖表框的四條邊界座標 (原點左下角，單位 pt)
					xMin: 2.40, xMax: 2.56,
					yMin: 940,  yMax: 1310,
					left: 484,  right: 726,
					bottom: 277, top: 472
				},
				da42: {
					xMin: 2.35, xMax: 2.50,
					yMin: 1450, yMax: 2000,
					left: 484,  right: 738,
					bottom: 274, top: 465
				}
			}[type];

			if (CG_BOX) {
				const toPdfXY = (cgVal, massVal) => {
					const cg = parseFloat(cgVal);
					const mass = parseFloat(massVal);
					if (!Number.isFinite(cg) || !Number.isFinite(mass)) return null;
					const px = CG_BOX.left + ((cg - CG_BOX.xMin) / (CG_BOX.xMax - CG_BOX.xMin)) * (CG_BOX.right - CG_BOX.left);
					const py = CG_BOX.bottom + ((mass - CG_BOX.yMin) / (CG_BOX.yMax - CG_BOX.yMin)) * (CG_BOX.top - CG_BOX.bottom);
					return { x: px, y: py };
				};

				const pts = [
					{ label: 'ZFW', p: toPdfXY(snap.zfwCg, snap.zfwMass), color: rgb(0.90, 0.32, 0.29) }, // 紅
					{ label: 'TOW', p: toPdfXY(snap.towCg, snap.towMass), color: rgb(0.85, 0.51, 0.17) }, // 橘
					{ label: 'LDW', p: toPdfXY(snap.ldwCg, snap.ldwMass), color: rgb(0.18, 0.64, 0.31) }  // 綠
				].filter(item => item.p);

				// 1. 先畫連線 (ZFW -> TOW -> LDW)
				for (let i = 0; i < pts.length - 1; i++) {
					page.drawLine({
						start: pts[i].p,
						end: pts[i + 1].p,
						thickness: 1,
						color: rgb(0.2, 0.2, 0.2),
						opacity: 0.6
					});
				}

				// 2. 再畫彩色圓點與小標籤
				pts.forEach((item, idx) => {
					page.drawCircle({
						x: item.p.x,
						y: item.p.y,
						size: 3.2,
						color: item.color,
						borderColor: rgb(1, 1, 1),
						borderWidth: 0.6
					});
					page.drawText(item.label, {
						x: item.p.x + 4,
						y: item.p.y + (idx === 1 ? 3 : -3), // 避免標籤重疊
						size: 5.5,
						font,
						color: item.color
					});
				});
			}
			// ==========================================================

			const pdfBytes = await pdfDoc.save();
			const blobUrl = URL.createObjectURL(new Blob([pdfBytes], { type: 'application/pdf' }));

			const a = document.createElement('a');
			a.href = blobUrl;
			a.download = `WB_Form_${snap.tail}_${snap.date}.pdf`;
			document.body.appendChild(a);
			a.click();
			a.remove();
			setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
		} catch (err) {
			alert('產生官方表格 PDF 失敗：' + err.message);
		} finally {
			btn.textContent = oldText;
			btn.disabled = false;
		}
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

        function syncBaggageAndDeIceRows(ac) {
            const tailUpper = String(ac.tail_number || '').trim().toUpperCase();
            const overrides = (cfg.tail_overrides && cfg.tail_overrides[tailUpper]) || {};
            const rules = cfg.baggage_rules || {};
            const allowed = new Set(overrides.baggage_keys || rules[ac.baggage] || []);
            const deIceEnabled = type === 'da42' && (overrides.de_ice_enabled ?? (tailUpper === 'B-89001'));

            inputs.forEach(input => {
                const key = input.dataset.key;
                if (!BAGGAGE_KEYS.has(key)) return;
                const enabled = key === 'de_ice' ? deIceEnabled : allowed.has(key);
                input.disabled = !enabled;
                if (!enabled) input.value = '0';
                const row = input.closest('tr');
                if (row) row.classList.toggle('apex-wb-row-disabled', !enabled);
            });

            if (deIceLInput && deIceLWrap) {
                deIceLInput.disabled = !deIceEnabled;
                deIceLWrap.style.display = deIceEnabled ? 'inline-flex' : 'none';
                if (!deIceEnabled) deIceLInput.value = '';
            }
        }

        function clampNonNegativeInput(el) {
			if (!el || el.value === '') return;
			const v = parseFloat(el.value);
			if (Number.isFinite(v) && v < 0) {
				el.value = '0';
			}
		}
		
		function syncFrontSeats() {
            if (frontManual) return;
			clampNonNegativeInput(studentInput);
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
			clampNonNegativeInput(observerInput);
			clampNonNegativeInput(bagsInput);
            const obsW = parseFloat(observerInput.value);
            const bagsW = parseFloat(bagsInput?.value);
            const hasObs = !isNaN(obsW) && observerInput.value !== '';
            const hasBags = !isNaN(bagsW) && bagsInput && bagsInput.value !== '';

            if (!hasObs && !hasBags) {
                rearHint.textContent = '';
                return;
            }
            const total = (hasObs ? obsW : 0) + (hasBags ? bagsW : 0);
            rearSeatInput.value = total.toFixed(1);

            const parts = [];
            if (hasObs) parts.push(`Observer ${obsW.toFixed(1)}`);
            if (hasBags) parts.push(`Bags ${bagsW.toFixed(1)}`);
            rearHint.textContent = `Rear: ${parts.join(' + ')} kg`;
        }

        function isPointInEnvelope(x, y, polygon) {
			if (!Array.isArray(polygon) || polygon.length < 3) return true;
			const eps = 1e-6; // 容許極小浮點數誤差
			let inside = false;

			for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
				const xi = polygon[i].x, yi = polygon[i].y;
				const xj = polygon[j].x, yj = polygon[j].y;

				// 檢查點是否剛好落在邊界線上（視為合規）
				const cross = (y - yi) * (xj - xi) - (x - xi) * (yj - yi);
				if (Math.abs(cross) < eps &&
					x >= Math.min(xi, xj) - eps && x <= Math.max(xi, xj) + eps &&
					y >= Math.min(yi, yj) - eps && y <= Math.max(yi, yj) + eps) {
					return true;
				}

				const intersect = ((yi > y) !== (yj > y)) &&
					(x < ((xj - xi) * (y - yi)) / (yj - yi) + xi);
				if (intersect) inside = !inside;
			}
			return inside;
		}
		
		function validateLimits(ac, totals) {
            const limits = cfg.limits || {};
            const single = Object.assign({}, limits.single_kg || {});
            const massLim = Object.assign({}, limits.mass_kg || {});
            const combined = limits.combined_kg || [];

            const tailUpper = String(ac.tail_number || '').trim().toUpperCase();
            const overrides = (cfg.tail_overrides && cfg.tail_overrides[tailUpper]) || {};
            if (overrides.single_kg) Object.assign(single, overrides.single_kg);
            if (overrides.mass_kg) Object.assign(massLim, overrides.mass_kg);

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

            if (type === 'da42' && deIceLInput && !deIceLInput.disabled) {
                const maxL = Number(cfg.de_ice_fluid_max_liters ?? 30);
                const curL = parseFloat(deIceLInput.value);
                const overL = !isNaN(curL) && curL > maxL;
                deIceLInput.classList.toggle('apex-wb-input-over', overL);
                if (overL) {
                    warnings.push(`De-Icing Fluid 容量超標 (${curL.toFixed(1)} / ${maxL} L)`);
                }
            }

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

            const maxZfw = mamEnabled ? (massLim.max_zfw_mam_42_659 || massLim.max_zfw_mam_40_574 || massLim.max_zfw) : massLim.max_zfw;
            const maxTow = (type === 'da42' && tailUpper === 'B-89002')
                ? 1999
                : (mamEnabled ? (massLim.max_tow_mam_42_678 || massLim.max_tow_mam_40_662 || massLim.max_tow) : massLim.max_tow);
            const maxLdw = (type === 'da42' && tailUpper === 'B-89002')
                ? 1999
                : (mamEnabled ? (massLim.max_ldw_mam_42_659 || massLim.max_ldw_mam_40_574 || massLim.max_ldw) : massLim.max_ldw);

            if (maxZfw && totals.zfw > maxZfw) warnings.push(`ZFW 超標 (${totals.zfw.toFixed(1)} / ${maxZfw} kg)`);
            if (maxTow && totals.tow > maxTow) warnings.push(`TOW 超標 (${totals.tow.toFixed(1)} / ${maxTow} kg)`);
            if (maxLdw && totals.ldw > maxLdw) warnings.push(`LDW 超標 (${totals.ldw.toFixed(1)} / ${maxLdw} kg)`);

            // 檢查 ZFW / TOW / LDW 是否在 CG Envelope 內
			if (Array.isArray(cfg.envelope) && cfg.envelope.length >= 3) {
				const cgChecks = [
					{ label: 'ZFW', cg: totals.zfwCg, mass: totals.zfw, rowClass: '.wb-zfw-cg' },
					{ label: 'TOW', cg: totals.towCg, mass: totals.tow, rowClass: '.wb-tow-cg' },
					{ label: 'LDW', cg: totals.ldwCg, mass: totals.ldw, rowClass: '.wb-ldw-cg' }
				];

				cgChecks.forEach(item => {
					const cell = container.querySelector(item.rowClass);
					const inEnv = isPointInEnvelope(item.cg, item.mass, cfg.envelope);
					if (cell) {
						cell.style.color = inEnv ? '' : '#dc2626';
						cell.style.fontWeight = inEnv ? '' : '700';
					}
					if (!inEnv) {
						warnings.push(`${item.label} CG 超出包絡線 (${item.cg.toFixed(3)} m @ ${item.mass.toFixed(1)} kg)`);
					}
				});
			}
			
			if (warnings.length) {
                alertBox.innerHTML = `<strong>AFM Limit Warning:</strong> ${warnings.join(' | ')}`;
                alertBox.style.display = 'block';
            } else {
                alertBox.innerHTML = '';
                alertBox.style.display = 'none';
            }
        }


        // ============================================================
        // DA40-NG Performance Module (data/da40/perf.json)
        // ============================================================
        let da40PerfData = null;
        let da40PerfLoading = false;

        function perfLerp(a, b, t) {
            return a + (b - a) * t;
        }

        function perfFindBracket(arr, x) {
            if (!arr || !arr.length) return null;
            if (x <= arr[0]) return { i0: 0, i1: 0, t: 0, clamped: x < arr[0] };
            const last = arr.length - 1;
            if (x >= arr[last]) return { i0: last, i1: last, t: 0, clamped: x > arr[last] };
            for (let i = 0; i < last; i++) {
                if (x >= arr[i] && x <= arr[i + 1]) {
                    const span = arr[i + 1] - arr[i];
                    return { i0: i, i1: i + 1, t: span === 0 ? 0 : (x - arr[i]) / span, clamped: false };
                }
            }
            return { i0: last, i1: last, t: 0, clamped: true };
        }

        function perfInterp2D(table, paFt, oatC, field) {
            const alts = table.entries.map(e => e.press_alt_ft);
            const oats = table.oat_c_columns;
            // 超出上限直接視為 OUT OF AFM
            if (paFt > alts[alts.length - 1] || oatC > oats[oats.length - 1]) {
                return { value: null, outOfLimits: true, clamped: false, reason: 'over_limit' };
            }
            const aB = perfFindBracket(alts, paFt);
            const oB = perfFindBracket(oats, oatC);
            if (!aB || !oB) return { value: null, outOfLimits: true, clamped: false, reason: 'invalid_axes' };

            const getVal = (ai, oi) => {
                const entry = table.entries[ai];
                const v = entry && entry[field] ? entry[field][String(oats[oi])] : null;
                return typeof v === 'number' ? v : null;
            };

            const v00 = getVal(aB.i0, oB.i0);
            const v01 = getVal(aB.i0, oB.i1);
            const v10 = getVal(aB.i1, oB.i0);
            const v11 = getVal(aB.i1, oB.i1);

            if (v00 === null || v01 === null || v10 === null || v11 === null) {
                return { value: null, outOfLimits: true, clamped: false, reason: 'afm_blank_cell' };
            }

            const v0 = perfLerp(v00, v01, oB.t);
            const v1 = perfLerp(v10, v11, oB.t);
            return {
                value: perfLerp(v0, v1, aB.t),
                outOfLimits: aB.clamped || oB.clamped,
                clamped: aB.clamped || oB.clamped // 只會是低於下限
            };
        }

        function perfInterp3D(tablesByWeightKg, weightKg, paFt, oatC, field) {
            const weights = Object.keys(tablesByWeightKg).map(Number).sort((a, b) => a - b);
            // 重量超出上限直接視為 OUT OF AFM
            if (!weights.length || weightKg > weights[weights.length - 1]) {
                return { value: null, outOfLimits: true, clamped: false, reason: 'over_weight_limit' };
            }
            const wB = perfFindBracket(weights, weightKg);
            if (!wB) return { value: null, outOfLimits: true, clamped: false, reason: 'invalid_weight' };

            const r0 = perfInterp2D(tablesByWeightKg[String(weights[wB.i0])], paFt, oatC, field);
            if (r0.value === null) {
                return { value: null, outOfLimits: true, clamped: false, reason: r0.reason || 'afm_blank_cell' };
            }
            if (wB.i0 === wB.i1) {
                return { ...r0, outOfLimits: r0.outOfLimits || wB.clamped, clamped: r0.clamped || wB.clamped };
            }
            const r1 = perfInterp2D(tablesByWeightKg[String(weights[wB.i1])], paFt, oatC, field);
            if (r1.value === null) {
                return { value: null, outOfLimits: true, clamped: false, reason: r1.reason || 'afm_blank_cell' };
            }
            return {
                value: perfLerp(r0.value, r1.value, wB.t),
                outOfLimits: r0.outOfLimits || r1.outOfLimits || wB.clamped,
                clamped: r0.clamped || r1.clamped || wB.clamped
            };
        }

        function perfHeadwind(rwyHdg, windDir, windSpd) {
            if (!windSpd || isNaN(rwyHdg) || isNaN(windDir)) return 0;
            const diffRad = ((windDir - rwyHdg) * Math.PI) / 180;
            return windSpd * Math.cos(diffRad);
        }
		
		function calcClimbGradient(rocFpm, casKt, paFt, oatC) {
            if (!Number.isFinite(rocFpm) || !Number.isFinite(casKt) || casKt <= 0) return null;
            const pa = Math.max(0, paFt || 0);
            const tK = (Number.isFinite(oatC) ? oatC : 15) + 273.15;
            const delta = Math.pow(1 - 6.87535e-6 * pa, 5.2561);
            const theta = tK / 288.15;
            const sigma = delta / theta;
            const tasKt = casKt / Math.sqrt(Math.max(0.1, sigma));

            const gradPct = (rocFpm / tasKt) * 0.98;
            const ftPerNm = (rocFpm / tasKt) * 60;
            return { tasKt, gradPct, ftPerNm };
        }

        function formatClimbGradientText(grad) {
            if (!grad) return '';
            return ` | ${grad.gradPct.toFixed(1)}% (${Math.round(grad.ftPerNm)} ft/NM)`;
        }

        function ensureDa40PerfPanel() {
            if (type !== 'da40') return null;
            let panel = container.querySelector('.apex-wb-perf');
            if (panel) return panel;

            const anchor = container.querySelector('.apex-wb-vspeeds') || container.querySelector('.apex-wb-grid') || container;
            panel = document.createElement('div');
            panel.className = 'apex-wb-perf';
            panel.style.cssText = 'margin-top:16px;padding:12px 14px;border:1px solid #d9dee7;border-radius:8px;background:#fafbfd;';
            const addM = (cfg.fuel_constants && Number(cfg.fuel_constants.accelerate_stop_add_m)) || 70;
            panel.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                    <div style="font-weight:700;font-size:14px;">DA40-NG Performance</div>
                    <span class="wb-perf-status" style="font-size:12px;color:#64748b;">載入效能表中...</span>
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:10px;font-size:12px;">
                    <label style="display:inline-flex;align-items:center;gap:4px;"><input type="checkbox" class="wb-perf-nofairing" checked> No Wheel Fairings</label>
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;">
                    <!-- Row 1: T/O Distance (with independent PA, OAT, RWY HDG, W. Dir, W. Spd, Slope, RWY Condition) -->
                    <div style="padding:8px 10px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
                            <span style="font-size:12px;font-weight:700;color:#334155;">T/O Distance (Ground | 50ft)</span>
                            <span class="wb-perf-to" style="font-weight:700;font-size:14px;color:#0f172a;">-</span>
                        </div>
                        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:11px;color:#475569;">
                            <label>PA (ft) <input type="number" class="wb-to-pa" value="0" step="100" style="width:68px;padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;"></label>
                            <label>OAT (°C) <input type="number" class="wb-to-oat" value="15" step="1" style="width:56px;padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;"></label>
                            <label>RWY HDG <input type="number" class="wb-to-rwy" value="040" step="10" style="width:56px;padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;"></label>
                            <label>W. Dir <input type="number" class="wb-to-wdir" value="040" step="10" style="width:56px;padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;"></label>
                            <label>W. Spd (kt) <input type="number" class="wb-to-wspd" value="10" min="0" step="1" style="width:52px;padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;"></label>
                            <label>Slope (%) <input type="number" class="wb-to-slope" value="0" step="0.1" style="width:54px;padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;"></label>
                            <label>RWY Cond.
                                <select class="wb-to-cond" style="padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;background:#fff;">
                                    <option value="paved_dry">Dry Paved</option>
                                    <option value="grass_dry_5cm">Dry Grass (5cm)</option>
                                    <option value="grass_dry_10cm">Dry Grass (5-10cm)</option>
                                    <option value="grass_dry_25cm">Dry Grass (25cm)</option>
                                    <option value="grass_wet">Wet Grass</option>
                                    <option value="soft_ground">Soft Ground</option>
                                </select>
                            </label>
                        </div>
                    </div>

                    <!-- Row 2: Init. CLB Rate (independent PA default 2000, OAT default 15) -->
                    <div style="padding:8px 10px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
                            <span style="font-size:12px;font-weight:700;color:#334155;">Init. CLB Rate (T/O)</span>
                            <span class="wb-perf-icl" style="font-weight:700;font-size:14px;color:#0f172a;">-</span>
                        </div>
                        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:11px;color:#475569;">
                            <label>PA (ft) <input type="number" class="wb-icl-pa" value="2000" step="100" style="width:68px;padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;"></label>
                            <label>OAT (°C) <input type="number" class="wb-icl-oat" value="15" step="1" style="width:56px;padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;"></label>
                        </div>
                    </div>

                    <!-- Row 3: CRZ CLB Rate (independent PA default 2000, OAT default 15) -->
                    <div style="padding:8px 10px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
                            <span style="font-size:12px;font-weight:700;color:#334155;">CRZ CLB Rate (UP)</span>
                            <span class="wb-perf-ccl" style="font-weight:700;font-size:14px;color:#0f172a;">-</span>
                        </div>
                        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:11px;color:#475569;">
                            <label>PA (ft) <input type="number" class="wb-ccl-pa" value="2000" step="100" style="width:68px;padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;"></label>
                            <label>OAT (°C) <input type="number" class="wb-ccl-oat" value="15" step="1" style="width:56px;padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;"></label>
                        </div>
                    </div>

                    <!-- Row 4: LDG Distance (with independent PA, OAT, RWY HDG, W. Dir, W. Spd, Slope, RWY Condition) -->
                    <div style="padding:8px 10px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
                            <span style="font-size:12px;font-weight:700;color:#334155;">LDG Distance (Ground | 50ft)</span>
                            <span class="wb-perf-ldg" style="font-weight:700;font-size:14px;color:#0f172a;">-</span>
                        </div>
                        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:11px;color:#475569;">
                            <label>PA (ft) <input type="number" class="wb-ldg-pa" value="0" step="100" style="width:68px;padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;"></label>
                            <label>OAT (°C) <input type="number" class="wb-ldg-oat" value="15" step="1" style="width:56px;padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;"></label>
                            <label>RWY HDG <input type="number" class="wb-ldg-rwy" value="040" step="10" style="width:56px;padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;"></label>
                            <label>W. Dir <input type="number" class="wb-ldg-wdir" value="040" step="10" style="width:56px;padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;"></label>
                            <label>W. Spd (kt) <input type="number" class="wb-ldg-wspd" value="10" min="0" step="1" style="width:52px;padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;"></label>
                            <label>Slope (%) <input type="number" class="wb-ldg-slope" value="0" step="0.1" style="width:54px;padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;"></label>
                            <label>RWY Cond.
                                <select class="wb-ldg-cond" style="padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;background:#fff;">
                                    <option value="paved_dry">Dry Paved</option>
                                    <option value="paved_wet">Wet Paved</option>
                                    <option value="grass_dry_5cm">Dry Grass (5cm)</option>
                                    <option value="grass_dry_over_5cm">Dry Grass (&gt;5cm)</option>
                                    <option value="grass_wet_or_soft">Wet Grass / Soft</option>
                                </select>
                            </label>
                        </div>
                    </div>

                    <!-- Row 5: Acc-Stop (T/O + 70m + LDG) -->
                    <div style="padding:8px 10px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;display:flex;justify-content:space-between;align-items:center;">
                        <span style="font-size:12px;font-weight:700;color:#334155;">Acc-Stop (T/O + ${addM}m + LDG)</span>
                        <span class="wb-perf-as" style="font-weight:700;font-size:14px;color:#0f172a;">-</span>
                    </div>
					
					</div>
					<div style="font-size:11px;color:#64748b;margin-top:8px;">* 有輸入值低於 AFM 表格下限，以最低格數值計算。</div>
			`;
            anchor.insertAdjacentElement('afterend', panel);

            panel.querySelectorAll('input, select').forEach(el => {
                el.addEventListener('input', calculate);
                el.addEventListener('change', calculate);
            });

            if (!da40PerfData && !da40PerfLoading) {
                da40PerfLoading = true;
                let base = (window.APEX_WB_ASSETS_URL || '').replace(/\/$/, '');
                if (!base) {
                    const scripts = document.getElementsByTagName('script');
                    for (let i = scripts.length - 1; i >= 0; i--) {
                        const s = scripts[i].src || '';
                        if (s.includes('wb.js') || s.includes('wb-v')) {
                            base = s.replace(/\/[^/?#]+([?#].*)?$/, '');
                            break;
                        }
                    }
                }
                const candidates = base
                    ? [`${base}/../data/da40/perf.json`, `${base}/data/da40/perf.json`, 'assets/data/da40/perf.json']
					: ['assets/data/da40/perf.json', 'data/da40/perf.json'];
                const tryFetch = (idx) => {
                    if (idx >= candidates.length) return Promise.reject(new Error('da40_perf-v4.json not found'));
                    return fetch(candidates[idx]).then(r => {
                        if (!r.ok) return tryFetch(idx + 1);
                        return r.json();
                    }).catch(() => tryFetch(idx + 1));
                };
                tryFetch(0)
                    .then(json => {
                        da40PerfData = json;
                        const st = panel.querySelector('.wb-perf-status');
                        if (st) st.textContent = `AFM ${json.afm_doc || ''} ${json.afm_revision || ''}`.trim();
                        calculate();
                    })
                    .catch(() => {
                        const st = panel.querySelector('.wb-perf-status');
                        if (st) {
                            st.textContent = '找不到 assets/data/da40/perf.json';
                            st.style.color = '#b91c1c';
                        }
                    });
            }
            return panel;
        }

        function updateDa40Performance(towMass, ldwMass) {
            if (type !== 'da40') return;
            const panel = ensureDa40PerfPanel();
            if (!panel || !da40PerfData) return;

			const isDark =
				document.documentElement.getAttribute('data-theme') === 'dark' ||
				(document.documentElement.getAttribute('data-theme') !== 'light' &&
					window.matchMedia('(prefers-color-scheme: dark)').matches);
			const okColor = isDark ? '#f8fafc' : '#0f172a';
			const warnColor = isDark ? '#fbbf24' : '#b45309';
			const errColor = isDark ? '#f87171' : '#b91c1c';

            const noFairing = !!panel.querySelector('.wb-perf-nofairing').checked;

            // T/O independent inputs
            const toPa = parseFloat(panel.querySelector('.wb-to-pa').value) || 0;
            const toOatRaw = parseFloat(panel.querySelector('.wb-to-oat').value);
            const toOat = isNaN(toOatRaw) ? 15 : toOatRaw;
            const toRwy = parseFloat(panel.querySelector('.wb-to-rwy').value) || 0;
            const toWdir = parseFloat(panel.querySelector('.wb-to-wdir').value) || 0;
            const toWspd = parseFloat(panel.querySelector('.wb-to-wspd').value) || 0;
            const toSlope = parseFloat(panel.querySelector('.wb-to-slope').value) || 0;
            const toCond = panel.querySelector('.wb-to-cond').value || 'paved_dry';
            const toHw = perfHeadwind(toRwy, toWdir, toWspd);

            // Take-Off Distance (5.3.7)
            const toTables = da40PerfData.takeoff_distances.tables_by_weight_kg;
            const toGrR = perfInterp3D(toTables, towMass, toPa, toOat, 'ground_roll_m');
            const toObR = perfInterp3D(toTables, towMass, toPa, toOat, 'obstacle_50ft_m');
            const toEl = panel.querySelector('.wb-perf-to');
            const asEl = panel.querySelector('.wb-perf-as');
            const addM = (cfg.fuel_constants && Number(cfg.fuel_constants.accelerate_stop_add_m)) || 70;
            let toGrAdj = null;
            let toClamped = false;

            if (toGrR.value === null || toObR.value === null) {
                toEl.textContent = 'OUT OF AFM';
                toEl.style.color = errColor;
            } else {
                const windF = toHw >= 0 ? Math.max(0.5, 1 - (toHw / 12) * 0.1) : 1 + (Math.abs(toHw) / 2) * 0.1;
                const slopeF = toSlope > 0 ? 1 + toSlope * 0.15 : 1;
                let grMult = 1;
                let softMult = 1;
                if (toCond === 'grass_dry_5cm') grMult = 1.10;
                else if (toCond === 'grass_dry_10cm') grMult = 1.30;
                else if (toCond === 'grass_dry_25cm') grMult = 1.45;
                else if (toCond === 'grass_wet') grMult = 1.10 * 1.20;
                else if (toCond === 'soft_ground') softMult = 1.50;

                let gr = toGrR.value * windF * slopeF * grMult * softMult + (noFairing ? 20 : 0);
                let ob = toObR.value * windF + (noFairing ? 30 : 0);
                toGrAdj = gr;
                toClamped = !!(toGrR.clamped || toObR.clamped);
                const mark = toClamped ? ' *' : '';
                toEl.textContent = `${Math.ceil(gr)} | ${Math.ceil(ob)} m${mark}`;
                toEl.style.color = mark ? warnColor : okColor;
            }

			const vyTbl = (cfg.vspeed_tables && cfg.vspeed_tables.vy_table) || {};
            const da40ToVy = interpLinear(vyTbl.to || [[940, 72], [1280, 72]], towMass, false);
            const da40CrzVy = interpLinear(vyTbl.cruise || [[940, 88], [1280, 88]], towMass, false);

            // Init. CLB Rate (5.3.8) - independent PA (default 2000) & OAT
            const iclPaRaw = parseFloat(panel.querySelector('.wb-icl-pa').value);
            const iclPa = isNaN(iclPaRaw) ? 2000 : iclPaRaw;
            const iclOatRaw = parseFloat(panel.querySelector('.wb-icl-oat').value);
            const iclOat = isNaN(iclOatRaw) ? 15 : iclOatRaw;
            const iclR = perfInterp3D(da40PerfData.takeoff_climb.tables_by_weight_kg, towMass, iclPa, iclOat, 'roc_ft_min');
            const iclEl = panel.querySelector('.wb-perf-icl');
            if (iclR.value === null) {
                iclEl.textContent = 'OUT OF AFM';
                iclEl.style.color = errColor;
            } else {
                const mark = iclR.clamped ? ' *' : '';
                const val = Math.round(iclR.value + (noFairing ? -20 : 0));
                const grad = calcClimbGradient(val, da40ToVy, iclPa, iclOat);
                iclEl.textContent = `${val} fpm${formatClimbGradientText(grad)}${mark}`;
                iclEl.style.color = mark ? warnColor : okColor;
            }

            // CRZ CLB Rate (5.3.9) - independent PA (default 2000) & OAT
            const cclPaRaw = parseFloat(panel.querySelector('.wb-ccl-pa').value);
            const cclPa = isNaN(cclPaRaw) ? 2000 : cclPaRaw;
            const cclOatRaw = parseFloat(panel.querySelector('.wb-ccl-oat').value);
            const cclOat = isNaN(cclOatRaw) ? 15 : cclOatRaw;
            const cclR = perfInterp3D(da40PerfData.cruise_climb.tables_by_weight_kg, towMass, cclPa, cclOat, 'roc_ft_min');
            const cclEl = panel.querySelector('.wb-perf-ccl');
            if (cclR.value === null) {
                cclEl.textContent = 'OUT OF AFM';
                cclEl.style.color = errColor;
            } else {
                const mark = cclR.clamped ? ' *' : '';
                const val = Math.round(cclR.value + (noFairing ? -40 : 0));
                const grad = calcClimbGradient(val, da40CrzVy, cclPa, cclOat);
                cclEl.textContent = `${val} fpm${formatClimbGradientText(grad)}${mark}`;
                cclEl.style.color = mark ? warnColor : okColor;
            }

            // LDG independent inputs
            const ldgPa = parseFloat(panel.querySelector('.wb-ldg-pa').value) || 0;
            const ldgOatRaw = parseFloat(panel.querySelector('.wb-ldg-oat').value);
            const ldgOat = isNaN(ldgOatRaw) ? 15 : ldgOatRaw;
            const ldgRwy = parseFloat(panel.querySelector('.wb-ldg-rwy').value) || 0;
            const ldgWdir = parseFloat(panel.querySelector('.wb-ldg-wdir').value) || 0;
            const ldgWspd = parseFloat(panel.querySelector('.wb-ldg-wspd').value) || 0;
            const ldgSlope = parseFloat(panel.querySelector('.wb-ldg-slope').value) || 0;
            const ldgCond = panel.querySelector('.wb-ldg-cond').value || 'paved_dry';
            const ldgHw = perfHeadwind(ldgRwy, ldgWdir, ldgWspd);

            // Landing Distance (5.3.12)
            const ldgTables = da40PerfData.landing_distances.tables_by_weight_kg;
            const ldgGrR = perfInterp3D(ldgTables, ldwMass, ldgPa, ldgOat, 'ground_roll_m');
            const ldgObR = perfInterp3D(ldgTables, ldwMass, ldgPa, ldgOat, 'obstacle_50ft_m');
            const ldgEl = panel.querySelector('.wb-perf-ldg');
            if (ldgGrR.value === null || ldgObR.value === null) {
                ldgEl.textContent = 'OUT OF AFM';
                ldgEl.style.color = errColor;
            } else {
                const windF = ldgHw >= 0 ? Math.max(0.5, 1 - (ldgHw / 20) * 0.1) : 1 + (Math.abs(ldgHw) / 3) * 0.1;
                const wetF = ldgCond === 'paved_wet' ? 1.15 : 1;
                let grCondF = 1;
                if (ldgCond === 'grass_dry_5cm') grCondF = 1.30;
                else if (ldgCond === 'grass_dry_over_5cm') grCondF = 1.45;
                else if (ldgCond === 'grass_wet_or_soft') grCondF = 1.15;
                const slopeF = ldgSlope < 0 ? 1 + Math.abs(ldgSlope) * 0.1 : 1;
                const gr = ldgGrR.value * windF * wetF * grCondF * slopeF;
                const ob = ldgObR.value * windF * wetF;
                const ldgClamped = !!(ldgGrR.clamped || ldgObR.clamped);
                const mark = ldgClamped ? ' *' : '';
                ldgEl.textContent = `${Math.ceil(gr)} | ${Math.ceil(ob)} m${mark}`;
                ldgEl.style.color = mark ? warnColor : okColor;

                if (toGrAdj === null) {
                    asEl.textContent = 'OUT OF AFM';
                    asEl.style.color = errColor;
                } else {
                    const accStop = toGrAdj + addM + gr;
                    const asMark = (toClamped || ldgClamped) ? ' *' : '';
                    asEl.textContent = `${Math.ceil(accStop)} m${asMark}`;
                    asEl.style.color = asMark ? warnColor : okColor;
                }
            }
            if (ldgGrR.value === null || ldgObR.value === null) {
                asEl.textContent = 'OUT OF AFM';
                asEl.style.color = errColor;
            }
        }

        // ============================================================
        // DA42 Performance Module (AFM 5.3, 依機號查表)
        // ============================================================
        const DA42_PERF_FILES = {
            'B-89001': 'data/da42/perf_b89001.json',
            'B-89002': 'data/da42/perf_b89002.json'
        };
        const da42PerfCache = {}; // tail -> JSON | 'loading' | 'error'

        // 三維內插 (重量 × 壓力高度 × OAT)。超出上限或遇 AFM 空格回傳 null；低於下限取最低格並標記
        function da42Lookup(tables, weight, pa, oat, field) {
            const axis = (arr, x) => {
                if (x > arr[arr.length - 1]) return null;
                const b = perfFindBracket(arr, x);
                const pts = [[b.i0, 1 - b.t], [b.i1, b.t]].filter(p => p[1] > 1e-9);
                return { pts, low: x < arr[0] };
            };
            const sorted = tables.slice().sort((a, b) => a.weight_kg - b.weight_kg);
            if (!sorted.length) return null;
            const w = axis(sorted.map(t => t.weight_kg), weight);
            if (!w) return null;
            let value = 0, low = w.low;
            for (const [wi, wf] of w.pts) {
                const rows = sorted[wi].rows;
                const oats = Object.keys(rows[0][field]).filter(k => k !== 'isa').map(Number).sort((a, b) => a - b);
                const p = axis(rows.map(r => r.press_alt_ft), pa);
                const o = axis(oats, oat);
                if (!p || !o) return null;
                low = low || p.low || o.low;
                for (const [pi, pf] of p.pts) {
                    for (const [oi, of] of o.pts) {
                        const v = rows[pi][field][String(oats[oi])];
                        if (typeof v !== 'number') return null;
                        value += v * wf * pf * of;
                    }
                }
            }
            return { value, low };
        }

        function da42WindFactor(f, hw) {
            const w = hw >= 0 ? f.headwind : f.tailwind;
            return Math.max(0.5, 1 + (w.pct_change / 100) * (Math.abs(hw) / w.per_kt));
        }

        // AFM 百分比只加在 Ground Roll；增加的公尺數同步加到 50 ft 距離
        function da42Distance(tables, weight, c, factors, groundPcts) {
            const gr = da42Lookup(tables, weight, c.pa, c.oat, 'ground_roll');
            const ob = da42Lookup(tables, weight, c.pa, c.oat, 'over_15m');
            if (!gr || !ob) return null;
            const wind = da42WindFactor(factors, c.hw);
            const base = gr.value * wind;
            const adj = groundPcts.reduce((v, pct) => v * (1 + pct / 100), base);
            return { gr: adj, ob: ob.value * wind + (adj - base), low: gr.low || ob.low };
        }

        function da42Takeoff(data, weight, c, flaps) {
            const f = data.takeoff_distance_factors;
            const grass = { g5: 'up_to_5cm', g10: '5cm_to_10cm', g25: '25cm' }[c.surface];
            const pcts = [];
            if (grass) pcts.push(f.grass_runway_dry[grass].ground_roll_pct_increase);
            if (grass && c.wet) pcts.push(f.grass_runway_wet_additional_pct);
            if (c.soft) pcts.push(f.soft_ground_additional_ground_roll_pct);
            if (c.slope > 0) pcts.push(c.slope * f.uphill_slope.ground_roll_pct_increase_per_1pct);
            const tables = data.takeoff_distance_tables.filter(t => t.flaps === flaps);
            return da42Distance(tables, weight, c, f, pcts);
        }

        function da42Landing(data, weight, c, flaps) {
            const ld = data.landing_distance;
            const f = ld.factors;
            const abnormal = ld.abnormal_flap_tables || ld.abnormal_flap_position_tables;
            const g = f.grass_runway_dry;
            const pcts = [];
            if (c.surface === 'g5') pcts.push((g.up_to_5cm || g['5cm']).ground_roll_pct_increase);
            if (c.surface === 'g10') pcts.push(g['5cm_to_10cm'].ground_roll_pct_increase);
            if (c.surface === 'g25') pcts.push((g.over_10cm || g.longer_than_10cm).ground_roll_min_pct_increase);
            if (c.soft || (c.wet && c.surface !== 'paved')) pcts.push(f.grass_runway_wet_or_soft_ground_roll_pct_increase);
            if (c.slope < 0) pcts.push(-c.slope * f.downhill_slope.ground_roll_pct_increase_per_1pct);
            const res = da42Distance(flaps === 'LDG' ? ld.tables : abnormal, weight, c, f, pcts);
            if (res && c.wet && c.surface === 'paved' && !c.soft) {
                const k = 1 + f.paved_runway_wet_pct_increase / 100;
                res.gr *= k;
                res.ob *= k;
            }
            return res;
        }

        function da42ReadCond(panel, p) {
            const el = n => panel.querySelector(`.wb42-${p}-${n}`);
            const num = (n, d) => { const v = parseFloat(el(n).value); return isNaN(v) ? d : v; };
            return {
                pa: num('pa', 0), oat: num('oat', 15), slope: num('slope', 0),
                hw: perfHeadwind(num('rwy', 0), num('wdir', 0), num('wspd', 0)),
                surface: el('surface').value, wet: el('wet').checked, soft: el('soft').checked
            };
        }

        function ensureDa42PerfPanel() {
            let panel = container.querySelector('.apex-wb-perf');
            if (panel) return panel;
            const css = 'padding:2px 4px;border:1px solid #cbd5e1;border-radius:4px;background:#fff;';
            const num = (cls, label, val, step) => `<label>${label} <input type="number" class="${cls}" value="${val}" step="${step}" style="width:64px;${css}"></label>`;
            const sel = (cls, label, opts) => `<label>${label} <select class="${cls}" style="${css}">${opts.map(o => `<option value="${o[0]}">${o[1]}</option>`).join('')}</select></label>`;
            const check = (cls, label) => `<label><input type="checkbox" class="${cls}"> ${label}</label>`;
            const runway = p => num(`wb42-${p}-pa`, 'PA (ft)', 0, 100) + num(`wb42-${p}-oat`, 'OAT (°C)', 15, 1)
                + num(`wb42-${p}-rwy`, 'RWY HDG', '040', 10) + num(`wb42-${p}-wdir`, 'W. Dir', '040', 10)
                + num(`wb42-${p}-wspd`, 'W. Spd (kt)', 10, 1) + num(`wb42-${p}-slope`, 'Slope (%, 上坡+)', 0, 0.1)
                + sel(`wb42-${p}-surface`, 'Surface', [['paved', 'Paved'], ['g5', 'Grass ≤5cm'], ['g10', 'Grass 5-10cm'], ['g25', p === 'to' ? 'Grass 10-25cm' : 'Grass >10cm']])
                + check(`wb42-${p}-wet`, 'Wet') + check(`wb42-${p}-soft`, 'Soft ground');
            const air = p => num(`wb42-${p}-pa`, 'PA (ft)', 2000, 100) + num(`wb42-${p}-oat`, 'OAT (°C)', 15, 1);
            const row = (title, out, inputs) => `
                <div style="padding:8px 10px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;">
                    <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
                        <span style="font-size:12px;font-weight:700;color:#334155;">${title}</span>
                        <span class="${out}" style="font-weight:700;font-size:14px;">-</span>
                    </div>
                    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:11px;color:#475569;">${inputs}</div>
                </div>`;
            const addM = Number(cfg.fuel_constants.accelerate_stop_add_m) || 85;

            panel = document.createElement('div');
            panel.className = 'apex-wb-perf';
            panel.style.cssText = 'margin-top:16px;padding:12px 14px;border:1px solid #d9dee7;border-radius:8px;background:#fafbfd;';
            panel.innerHTML = `
                <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                    <div style="font-weight:700;font-size:14px;">DA42 Performance</div>
                    <span class="wb42-status" style="font-size:12px;color:#64748b;"></span>
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;">
                    ${row('T/O Distance (Ground | 50ft)', 'wb42-out-to', sel('wb42-to-flaps', 'Flaps', [['UP', 'UP (Normal)'], ['APP', 'APP (Short field)']]) + runway('to'))}
                    ${row('All Engines Climb', 'wb42-out-aeo', sel('wb42-aeo-flaps', 'Flaps', [['UP', 'UP'], ['APP', 'APP']]) + air('aeo'))}
                    ${row('1 Engine Inop. Climb (Flaps UP)', 'wb42-out-oei', ['1000', '5000', '8000'].map((alt, i) => `<div style="flex-basis:100%;display:flex;flex-wrap:wrap;gap:8px;align-items:center;">`
                        + num(`wb42-oei${i}-pa`, 'PA (ft)', alt, 100) + num(`wb42-oei${i}-oat`, 'OAT (°C)', 15, 1)
                        + `<span class="wb42-out-oei${i}" style="margin-left:auto;font-weight:700;font-size:14px;">-</span></div>`).join(''))}
                    ${row('LDG Distance (Ground | 50ft)', 'wb42-out-ldg', sel('wb42-ldg-flaps', 'Flaps', [['LDG', 'LDG'], ['ABN', 'APP / UP']]) + runway('ldg'))}
                    ${row(`Accelerate-Stop (T/O GR + ${addM}m + LDG GR)`, 'wb42-out-as', 'LDG GR 取自上方 LDG Distance')}
                </div>
                <div style="font-size:11px;color:#64748b;margin-top:8px;">* 有輸入值低於 AFM 表格下限，以最低格數值計算。</div>`;
            const anchor = container.querySelector('.apex-wb-vspeeds') || container.querySelector('.apex-wb-grid') || container;
            anchor.insertAdjacentElement('afterend', panel);
            panel.querySelectorAll('input, select').forEach(el => {
                el.addEventListener('input', calculate);
                el.addEventListener('change', calculate);
            });
            return panel;
        }

        function da42LoadData(tail) {
            if (da42PerfCache[tail]) return;
            da42PerfCache[tail] = 'loading';
            const file = DA42_PERF_FILES[tail];
            const script = Array.from(document.getElementsByTagName('script')).map(s => s.src || '')
                .find(s => s.includes('wb.js') || s.includes('wb-v'));
            const base = (window.APEX_WB_ASSETS_URL || (script ? script.replace(/\/[^/?#]+([?#].*)?$/, '') : '')).replace(/\/$/, '');
            const urls = base ? [`${base}/../${file}`, `${base}/${file}`, `assets/${file}`] : [`assets/${file}`, file];
            const tryFetch = i => i >= urls.length ? Promise.reject(new Error(file))
                : fetch(urls[i]).then(r => r.ok ? r.json() : Promise.reject(new Error(file))).catch(() => tryFetch(i + 1));
            tryFetch(0)
                .then(json => { da42PerfCache[tail] = json; calculate(); })
                .catch(() => { da42PerfCache[tail] = 'error'; calculate(); });
        }

        function updateDa42Performance(towMass, ldwMass, ac) {
            if (type !== 'da42') return;
            const panel = ensureDa42PerfPanel();
            const q = s => panel.querySelector(s);
            const show = (name, text, color) => {
                const el = q(`.wb42-out-${name}`);
                el.textContent = text;
                if (color) {
					el.style.color = color;
				} else {
					el.style.removeProperty('color');
				}	
            };
            const tail = String(ac.tail_number || '').trim().toUpperCase();
            if (DA42_PERF_FILES[tail]) da42LoadData(tail);
            const data = da42PerfCache[tail];
            const status = q('.wb42-status');
            if (!data || typeof data === 'string') {
                status.textContent = !DA42_PERF_FILES[tail] ? `${tail} 無性能資料`
                    : data === 'error' ? `找不到 ${DA42_PERF_FILES[tail]}` : '載入效能表中...';
                ['to', 'aeo', 'oei0', 'oei1', 'oei2', 'ldg', 'as'].forEach(n => show(n, '-'));
                return;
            }
            status.textContent = `${tail}｜AFM ${data.document.doc_no} Rev. ${data.document.rev}`;

            const amber = '#b45309', red = '#b91c1c';
            const dist = (name, r) => r
                ? show(name, `${Math.ceil(r.gr)} | ${Math.ceil(r.ob)} m${r.low ? ' *' : ''}`, r.low ? amber : '')
                : show(name, 'OUT OF AFM', red);

            const toC = da42ReadCond(panel, 'to');
            const to = da42Takeoff(data, towMass, toC, q('.wb42-to-flaps').value);
            dist('to', to);
            const ldg = da42Landing(data, ldwMass, da42ReadCond(panel, 'ldg'), q('.wb42-ldg-flaps').value);
            dist('ldg', ldg);

            const vsProfile = (cfg.vspeed_profiles && (cfg.vspeed_profiles[tail] || cfg.vspeed_profiles['B-89001'])) || null;

            const climb = (name, tables, flapsKey) => {
                const paVal = parseFloat(q(`.wb42-${name}-pa`).value);
                const oatVal = parseFloat(q(`.wb42-${name}-oat`).value);
                const pa = isNaN(paVal) ? 2000 : paVal;
                const oat = isNaN(oatVal) ? 15 : oatVal;
                const r = da42Lookup(tables, towMass, pa, oat, 'roc');
                if (!r) return show(name, 'OUT OF AFM', red);
                const roc = Math.floor(r.value);

                let vyKt = 90;
				if (name.startsWith('oei')) {
					vyKt = 85; // Vyse (Single-Engine Best Rate of Climb)
				} else if (vsProfile && vsProfile.vy_table) {
					const vyArr = flapsKey === 'APP' ? vsProfile.vy_table.app : vsProfile.vy_table.up;
					if (vyArr) vyKt = interpLinear(vyArr, towMass, false);
				}
                const grad = calcClimbGradient(roc, vyKt, pa, oat);

                const weak = name.startsWith('oei') && roc < data.climb_performance.one_engine_inoperative.caution_low_climb_threshold_fpm;
                show(name, `${roc} fpm${formatClimbGradientText(grad)}${r.low ? ' *' : ''}${weak ? ' (LOW CLIMB)' : ''}`, weak ? red : r.low ? amber : '');
            };
            const aeoFlaps = q('.wb42-aeo-flaps').value;
            climb('aeo', data.climb_performance.all_engines_operating.tables.filter(t => t.flaps === aeoFlaps), aeoFlaps);
            [0, 1, 2].forEach(i => climb(`oei${i}`, data.climb_performance.one_engine_inoperative.tables, 'UP'));
            show('oei', '');

            if (!to || !ldg) return show('as', 'OUT OF AFM', red);
            const low = to.low || ldg.low;
            const addM = Number(cfg.fuel_constants.accelerate_stop_add_m) || 85;
            show('as', `${Math.ceil(to.gr) + addM + Math.ceil(ldg.gr)} m${low ? ' *' : ''}`, low ? amber : '');
        }

        function calculate() {
            const ac = fleet[parseInt(tailSelect.value, 10)] || fleet[0];
            container.querySelector('.wb-fuel-tank').textContent = `Fuel Tank: ${ac.fuel_tank}`;
            container.querySelector('.wb-baggage-cfg').textContent = `Baggage: ${ac.baggage}`;
            container.querySelector('.wb-modes').textContent = `Mode-S: ${ac.mode_s}`;
            const eqBadge = container.querySelector('.wb-equipment');
            if (eqBadge) {
                let eqList = [];
                if (Array.isArray(ac.equipment) && ac.equipment.length) {
                    eqList = ac.equipment.map(item => String(item).trim()).filter(Boolean);
                } else if (typeof ac.equipment === 'string' && ac.equipment.trim()) {
                    eqList = ac.equipment.split(',').map(s => s.trim()).filter(Boolean);
                } else {
                    const tailKey = String(ac.tail_number || '').trim().toUpperCase();
                    if (type === 'da42') {
                        if (ac.de_icing || tailKey === 'B-89001') eqList.push('De-Icing Fluid');
                        if (ac.baggage) eqList.push(`Baggage: ${ac.baggage}`);
                        if (ac.fuel_tank) eqList.push(`Tank: ${ac.fuel_tank}`);
                        if (ac.mode_s) eqList.push(`Mode-S: ${ac.mode_s}`);
                    } else {
                        if (ac.fuel_tank) eqList.push(`Tank: ${ac.fuel_tank}`);
                        if (ac.baggage) eqList.push(`Baggage: ${ac.baggage}`);
                        if (ac.mode_s) eqList.push(`Mode-S: ${ac.mode_s}`);
                    }
                }
                eqBadge.textContent = `Equipment: ${eqList.length ? eqList.join(' / ') : '-'}`;
            }

            syncFuelWithAircraft(ac, false);
            syncBaggageAndDeIceRows(ac);

            container.querySelector('.wb-empty-mass').textContent = ac.mass_kg.toFixed(1);
            container.querySelector('.wb-empty-arm').textContent = ac.lever_arm_m.toFixed(5);
            container.querySelector('.wb-empty-moment').textContent = ac.moment_kg_m.toFixed(3);

            let zfwMass = ac.mass_kg;
            let zfwMoment = ac.moment_kg_m;
            let fuelMass = 0, fuelMoment = 0;
            let tripMass = 0, tripMoment = 0;

            inputs.forEach(input => {
                let raw = input.disabled ? 0 : (parseFloat(input.value) || 0);
				if (raw < 0) {
					raw = 0;
					input.value = '0';
				}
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
            updateDa40Performance(towMass, ldwMass);
            updateDa42Performance(towMass, ldwMass, ac);
            validateLimits(ac, { 
				zfw: zfwMass, zfwCg,
				tow: towMass, towCg,
				ldw: ldwMass, ldwCg 
			});
        }

        if (deIceLInput && deIceKgInput) {
            deIceLInput.addEventListener('input', () => {
                clampNonNegativeInput(deIceLInput);
				const factor = Number(cfg.de_ice_fluid_density_kg_per_l ?? 1.1);
                const liters = parseFloat(deIceLInput.value);
                if (isNaN(liters) || deIceLInput.value === '') {
                    return;
                }
                deIceKgInput.value = (liters * factor).toFixed(2);
                calculate();
            });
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
		
		if (bagsInput) {
            bagsInput.addEventListener('input', () => {
                rearManual = false;
                syncRearSeats();
                calculate();
            });
        }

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
		
		function applyChartTheme() {
            const isDark =
                document.documentElement.getAttribute('data-theme') === 'dark' ||
                (document.documentElement.getAttribute('data-theme') !== 'light' &&
                    window.matchMedia('(prefers-color-scheme: dark)').matches);

            const textColor = isDark ? '#f1f5f9' : '#0f172a';
            const mutedColor = isDark ? '#cbd5e1' : '#475569';
            const gridColor = isDark ? 'rgba(148, 163, 184, 0.25)' : 'rgba(15, 23, 42, 0.12)';
            const envelopeColor = isDark ? '#38bdf8' : '#111111';

            if (chart.data.datasets[0]) {
                chart.data.datasets[0].borderColor = envelopeColor;
                chart.data.datasets[0].borderWidth = 3;
            }
            if (chart.options.plugins?.legend?.labels) {
                chart.options.plugins.legend.labels.color = textColor;
            }
            ['x', 'y'].forEach((axis) => {
                if (chart.options.scales?.[axis]) {
                    chart.options.scales[axis].ticks = {
                        ...(chart.options.scales[axis].ticks || {}),
                        color: mutedColor
                    };
                    chart.options.scales[axis].grid = {
                        ...(chart.options.scales[axis].grid || {}),
                        color: gridColor
                    };
                    if (chart.options.scales[axis].title) {
                        chart.options.scales[axis].title.color = textColor;
                    }
                }
            });
            chart.update();

            container.querySelectorAll('.apex-wb-unit-hint').forEach((el) => {
                el.style.color = mutedColor;
            });

            const perfPanel = container.querySelector('.apex-wb-perf');
			if (perfPanel) {
				if (isDark) {
				perfPanel.style.background = '#0f172a';
				perfPanel.style.borderColor = '#334155';
				perfPanel.style.color = textColor;
			} else {
				perfPanel.style.removeProperty('background');
				perfPanel.style.removeProperty('border-color');
				perfPanel.style.removeProperty('color');
			}

			perfPanel.querySelectorAll('div').forEach((el) => {
				if (isDark) {
					const bg = el.style.backgroundColor || el.style.background;
					if (bg === 'rgb(255, 255, 255)' || bg === '#fff' || bg === '#ffffff') {
						el.style.backgroundColor = '#1e293b';
						el.style.borderColor = '#334155';
					}
				} else {
					el.style.removeProperty('background-color');
					el.style.removeProperty('border-color');
				}
			});

			perfPanel.querySelectorAll('label, span').forEach((el) => {
				if (
					el.classList.contains('wb42-out-oei0') ||
					el.classList.contains('wb42-out-oei1') ||
					el.classList.contains('wb42-out-oei2') ||
					el.classList.contains('wb-perf-to') ||
					el.classList.contains('wb-perf-icl') ||
					el.classList.contains('wb-perf-ccl') ||
					el.classList.contains('wb-perf-ldg') ||
					el.classList.contains('wb-perf-as')					
				) {
					return; // 保留 LOW CLIMB / OUT OF AFM 行內警示色
				}
				if (isDark) {
					el.style.color = '#e2e8f0';
				} else {
					el.style.removeProperty('color');
				}
			});

			perfPanel.querySelectorAll('input, select').forEach((ctrl) => {
				if (ctrl.type === 'checkbox') return;
				if (isDark) {
					ctrl.style.backgroundColor = '#0b1220';
					ctrl.style.color = textColor;
					ctrl.style.borderColor = '#475569';
				} else {
					ctrl.style.removeProperty('background-color');
					ctrl.style.removeProperty('color');
					ctrl.style.removeProperty('border-color');
				}
			});
		}
		
			const fcBox = container.querySelector('.apex-wb-fuel-calc');
            if (fcBox) {
                fcBox.style.color = textColor;
                fcBox.style.borderColor = isDark ? '#334155' : '#cbd5e1';
                fcBox.style.backgroundColor = isDark ? '#0f172a' : '#ffffff';

                fcBox.querySelectorAll('.wb-fc-header').forEach(el => {
                    el.style.backgroundColor = isDark ? '#1e293b' : '#f1f5f9';
                    el.style.borderColor = isDark ? '#334155' : '#cbd5e1';
                    el.style.color = textColor;
                });
                fcBox.querySelectorAll('th').forEach(el => {
                    el.style.backgroundColor = isDark ? '#0f172a' : '#f8fafc';
                    el.style.borderColor = isDark ? '#334155' : '#cbd5e1';
                    el.style.color = textColor;
                });
                fcBox.querySelectorAll('td').forEach(el => {
                    el.style.borderColor = isDark ? '#334155' : '#cbd5e1';
                    el.style.color = textColor;
                    if (el.classList.contains('wb-fc-disabled')) {
                        el.style.backgroundColor = isDark ? '#334155' : '#e2e8f0';
                    } else {
                        el.style.backgroundColor = isDark ? '#0f172a' : '#ffffff';
                    }
                });
                fcBox.querySelectorAll('input, select').forEach(ctrl => {
                    ctrl.style.backgroundColor = isDark ? '#0b1220' : '#ffffff';
                    ctrl.style.color = textColor;
                    ctrl.style.borderColor = isDark ? '#475569' : '#cbd5e1';
                });
            }
        }

        // Fuel Calculations 自動計算
        const fcModeSel = container.querySelector('.wb-fc-mode');
		const fcTimeInput = container.querySelector('.wb-fc-time');
		const fcExtraUsgInput = container.querySelector('.wb-fc-extra-usg');
		const fcResUsgInput = container.querySelector('.wb-fc-res-usg-input');
		let reserveManual = false;

		function syncDefaultReserveUsg() {
			if (!fcResUsgInput || reserveManual) return;
			const fc = cfg.fuel_constants || {};
			const defaultRes = Number(fc.reserve_default_usg ?? (type === 'da42' ? 9 : 4));
			fcResUsgInput.value = defaultRes.toFixed(1);
		}

		function updateFuelCalc() {
			if (!fcModeSel || !fcTimeInput || !fcExtraUsgInput) return;
			const fc = cfg.fuel_constants || {};
			const gph = fcModeSel.value === 'pattern'
				? Number(fc.pattern_gph || 5.1)
				: Number(fc.local_gph || 6.1);
			const kgPerUsg = Number(fc.kg_per_usg_jet_a1 || 3.18);

			const tripHr = Math.max(0, parseFloat(fcTimeInput.value) || 0);
			const extraUsg = Math.max(0, parseFloat(fcExtraUsgInput.value) || 0);

			const tripUsg = tripHr * gph;
			const fallbackResUsg = Number(fc.reserve_default_usg ?? (type === 'da42' ? 9 : 4));
			const resUsg = fcResUsgInput
				? Math.max(0, parseFloat(fcResUsgInput.value) || 0)
				: fallbackResUsg;

			const minUsg = tripUsg + resUsg + extraUsg;
			const tripKg = tripUsg * kgPerUsg;
			const resKg = resUsg * kgPerUsg;
			const extraKg = extraUsg * kgPerUsg;
			const minKg = minUsg * kgPerUsg;

			container.querySelector('.wb-fc-trip-usg').textContent = tripUsg.toFixed(1);
			container.querySelector('.wb-fc-res-kg').textContent = resKg.toFixed(1);
			container.querySelector('.wb-fc-extra-kg').textContent = extraKg.toFixed(1);
			container.querySelector('.wb-fc-min-usg').textContent = minUsg.toFixed(1);
			container.querySelector('.wb-fc-trip-kg').textContent = tripKg.toFixed(1);
			container.querySelector('.wb-fc-min-kg').textContent = minKg.toFixed(1);
		}

		if (fcResUsgInput) {
			fcResUsgInput.addEventListener('input', () => {
				reserveManual = true;
				updateFuelCalc();
			});
		}

        [fcModeSel, fcTimeInput, fcExtraUsgInput].forEach(el => {
            if (!el) return;
            el.addEventListener('input', updateFuelCalc);
            el.addEventListener('change', updateFuelCalc);
        });
        syncDefaultReserveUsg();
		updateFuelCalc();
		
		const origCalculate = calculate;
        calculate = function () {
            origCalculate();
            applyChartTheme();
        };

        window.addEventListener('apex-theme-change', applyChartTheme);

		window.addEventListener('beforeprint', () => {
            const perfPanel = container.querySelector('.apex-wb-perf');
            if (!perfPanel) return;
            perfPanel.querySelectorAll('div, label, span, input, select').forEach((el) => {
                if (el.type === 'checkbox') return;
                el.style.removeProperty('background');
                el.style.removeProperty('background-color');
                el.style.removeProperty('border-color');
                el.style.removeProperty('color');
            });
        });

        window.addEventListener('afterprint', applyChartTheme);
        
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