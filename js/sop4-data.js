/**
 * SOP 4 Data: Spatial Autocorrelation Analysis (Global Moran's I & LISA, 2005-2024)
 * Extracted directly from SOP4_Final_Thesis_Report_2005_2024.html (Tables 4.1-4.9) & spatial CSV outputs
 */
window.SOP4_DATA = {
    "tables": [
        {
            "caption": "Table 4.1. Spatial weights validation diagnostics",
            "headers": [
                "diagnostic",
                "KNN2",
                "KNN3"
            ],
            "rows": [
                [
                    "Number of regions",
                    "16",
                    "16"
                ],
                [
                    "Symmetric graph",
                    "TRUE",
                    "TRUE"
                ],
                [
                    "Minimum neighbors",
                    "2",
                    "3"
                ],
                [
                    "Mean neighbors",
                    "2.625",
                    "3.5"
                ],
                [
                    "Maximum neighbors",
                    "5",
                    "5"
                ],
                [
                    "Isolates",
                    "0",
                    "0"
                ],
                [
                    "Connected components",
                    "1",
                    "1"
                ],
                [
                    "Weight style",
                    "W",
                    "W"
                ],
                [
                    "All row sums equal 1",
                    "TRUE",
                    "TRUE"
                ]
            ]
        },
        {
            "caption": "Table 4.2. Global Moran’s I summary by variable and spatial weights",
            "headers": [
                "variable",
                "knn",
                "total_tests",
                "raw_significant",
                "BH_significant",
                "mean_morans_I",
                "minimum_p",
                "minimum_adjusted_p"
            ],
            "rows": [
                [
                    "Rainfall",
                    "KNN-2",
                    "80",
                    "18",
                    "0",
                    "0.2087",
                    "0.0008",
                    "0.1408"
                ],
                [
                    "Rainfall",
                    "KNN-3",
                    "80",
                    "25",
                    "0",
                    "0.2116",
                    "0.0002",
                    "0.0640"
                ],
                [
                    "Rice_Production",
                    "KNN-2",
                    "80",
                    "0",
                    "0",
                    "-0.0778",
                    "0.0958",
                    "0.2643"
                ],
                [
                    "Rice_Production",
                    "KNN-3",
                    "80",
                    "0",
                    "0",
                    "0.0402",
                    "0.0624",
                    "0.2036"
                ],
                [
                    "TMAX",
                    "KNN-2",
                    "80",
                    "6",
                    "0",
                    "0.1079",
                    "0.0112",
                    "0.1408"
                ],
                [
                    "TMAX",
                    "KNN-3",
                    "80",
                    "6",
                    "0",
                    "0.0311",
                    "0.0104",
                    "0.1349"
                ],
                [
                    "TMIN",
                    "KNN-2",
                    "80",
                    "41",
                    "0",
                    "0.3738",
                    "0.0028",
                    "0.1408"
                ],
                [
                    "TMIN",
                    "KNN-3",
                    "80",
                    "42",
                    "0",
                    "0.3251",
                    "0.0026",
                    "0.1349"
                ]
            ]
        },
        {
            "caption": "Table 4.3. Consolidated global and local Moran’s I results",
            "headers": [
                "variable",
                "global_tests",
                "global_raw_significant",
                "global_BH_significant",
                "mean_global_I",
                "local_tests",
                "local_raw_significant",
                "local_BH_significant",
                "knn"
            ],
            "rows": [
                [
                    "Rainfall",
                    "80",
                    "18",
                    "0",
                    "0.2087",
                    "1280",
                    "86",
                    "0",
                    "KNN-2"
                ],
                [
                    "Rainfall",
                    "80",
                    "25",
                    "0",
                    "0.2116",
                    "1280",
                    "144",
                    "3",
                    "KNN-3"
                ],
                [
                    "Rice_Production",
                    "80",
                    "0",
                    "0",
                    "-0.0778",
                    "1280",
                    "21",
                    "0",
                    "KNN-2"
                ],
                [
                    "Rice_Production",
                    "80",
                    "0",
                    "0",
                    "0.0402",
                    "1280",
                    "68",
                    "0",
                    "KNN-3"
                ],
                [
                    "TMAX",
                    "80",
                    "6",
                    "0",
                    "0.1079",
                    "1280",
                    "62",
                    "0",
                    "KNN-2"
                ],
                [
                    "TMAX",
                    "80",
                    "6",
                    "0",
                    "0.0311",
                    "1280",
                    "68",
                    "0",
                    "KNN-3"
                ],
                [
                    "TMIN",
                    "80",
                    "41",
                    "0",
                    "0.3738",
                    "1280",
                    "147",
                    "0",
                    "KNN-2"
                ],
                [
                    "TMIN",
                    "80",
                    "42",
                    "0",
                    "0.3251",
                    "1280",
                    "299",
                    "0",
                    "KNN-3"
                ]
            ]
        },
        {
            "caption": "Table 4.4. LISA quadrant distribution and local statistics",
            "headers": [
                "variable",
                "knn",
                "quadrant",
                "observations",
                "raw_significant",
                "BH_significant",
                "mean_local_I",
                "minimum_permutation_p",
                "minimum_adjusted_p",
                "total_observations",
                "quadrant_percentage"
            ],
            "rows": [
                [
                    "Rainfall",
                    "KNN2",
                    "High-High",
                    "307",
                    "17",
                    "0",
                    "0.5799",
                    "0.0098",
                    "0.1376",
                    "1280",
                    "23.9844"
                ],
                [
                    "Rainfall",
                    "KNN2",
                    "High-Low",
                    "212",
                    "4",
                    "0",
                    "-0.3065",
                    "0.0168",
                    "0.2688",
                    "1280",
                    "16.5625"
                ],
                [
                    "Rainfall",
                    "KNN2",
                    "Low-High",
                    "201",
                    "10",
                    "0",
                    "-0.3802",
                    "0.0156",
                    "0.1904",
                    "1280",
                    "15.7031"
                ],
                [
                    "Rainfall",
                    "KNN2",
                    "Low-Low",
                    "560",
                    "55",
                    "0",
                    "0.4115",
                    "0.0090",
                    "0.0971",
                    "1280",
                    "43.7500"
                ],
                [
                    "Rainfall",
                    "KNN3",
                    "High-High",
                    "364",
                    "21",
                    "0",
                    "0.5128",
                    "0.0068",
                    "0.0688",
                    "1280",
                    "28.4375"
                ],
                [
                    "Rainfall",
                    "KNN3",
                    "High-Low",
                    "155",
                    "7",
                    "0",
                    "-0.2890",
                    "0.0104",
                    "0.1664",
                    "1280",
                    "12.1094"
                ],
                [
                    "Rainfall",
                    "KNN3",
                    "Low-High",
                    "250",
                    "21",
                    "0",
                    "-0.3173",
                    "0.0076",
                    "0.1216",
                    "1280",
                    "19.5312"
                ],
                [
                    "Rainfall",
                    "KNN3",
                    "Low-Low",
                    "511",
                    "95",
                    "3",
                    "0.4077",
                    "0.0064",
                    "0.0459",
                    "1280",
                    "39.9219"
                ],
                [
                    "Rice_Production",
                    "KNN2",
                    "High-High",
                    "117",
                    "0",
                    "0",
                    "0.6930",
                    "0.0648",
                    "0.2931",
                    "1280",
                    "9.1406"
                ],
                [
                    "Rice_Production",
                    "KNN2",
                    "High-Low",
                    "307",
                    "0",
                    "0",
                    "-0.5357",
                    "0.0524",
                    "0.3730",
                    "1280",
                    "23.9844"
                ],
                [
                    "Rice_Production",
                    "KNN2",
                    "Low-High",
                    "320",
                    "12",
                    "0",
                    "-0.4328",
                    "0.0416",
                    "0.2421",
                    "1280",
                    "25.0000"
                ],
                [
                    "Rice_Production",
                    "KNN2",
                    "Low-Low",
                    "536",
                    "9",
                    "0",
                    "0.2282",
                    "0.0310",
                    "0.2421",
                    "1280",
                    "41.8750"
                ],
                [
                    "Rice_Production",
                    "KNN3",
                    "High-High",
                    "209",
                    "1",
                    "0",
                    "0.6183",
                    "0.0476",
                    "0.2160",
                    "1280",
                    "16.3281"
                ],
                [
                    "Rice_Production",
                    "KNN3",
                    "High-Low",
                    "215",
                    "0",
                    "0",
                    "-0.2688",
                    "0.0690",
                    "0.2571",
                    "1280",
                    "16.7969"
                ],
                [
                    "Rice_Production",
                    "KNN3",
                    "Low-High",
                    "330",
                    "55",
                    "0",
                    "-0.4245",
                    "0.0082",
                    "0.1312",
                    "1280",
                    "25.7812"
                ],
                [
                    "Rice_Production",
                    "KNN3",
                    "Low-Low",
                    "526",
                    "12",
                    "0",
                    "0.2284",
                    "0.0300",
                    "0.1701",
                    "1280",
                    "41.0938"
                ],
                [
                    "TMAX",
                    "KNN2",
                    "High-High",
                    "538",
                    "19",
                    "0",
                    "0.2797",
                    "0.0144",
                    "0.1424",
                    "1280",
                    "42.0312"
                ],
                [
                    "TMAX",
                    "KNN2",
                    "High-Low",
                    "267",
                    "0",
                    "0",
                    "-0.4103",
                    "0.0538",
                    "0.3110",
                    "1280",
                    "20.8594"
                ],
                [
                    "TMAX",
                    "KNN2",
                    "Low-High",
                    "157",
                    "4",
                    "0",
                    "-0.5919",
                    "0.0348",
                    "0.1424",
                    "1280",
                    "12.2656"
                ],
                [
                    "TMAX",
                    "KNN2",
                    "Low-Low",
                    "318",
                    "39",
                    "0",
                    "0.5979",
                    "0.0136",
                    "0.1424",
                    "1280",
                    "24.8438"
                ],
                [
                    "TMAX",
                    "KNN3",
                    "High-High",
                    "530",
                    "0",
                    "0",
                    "0.2387",
                    "0.0880",
                    "0.2311",
                    "1280",
                    "41.4062"
                ],
                [
                    "TMAX",
                    "KNN3",
                    "High-Low",
                    "275",
                    "0",
                    "0",
                    "-0.4113",
                    "0.0556",
                    "0.3352",
                    "1280",
                    "21.4844"
                ],
                [
                    "TMAX",
                    "KNN3",
                    "Low-High",
                    "176",
                    "20",
                    "0",
                    "-0.5989",
                    "0.0072",
                    "0.1141",
                    "1280",
                    "13.7500"
                ],
                [
                    "TMAX",
                    "KNN3",
                    "Low-Low",
                    "299",
                    "48",
                    "0",
                    "0.4409",
                    "0.0170",
                    "0.1141",
                    "1280",
                    "23.3594"
                ],
                [
                    "TMIN",
                    "KNN2",
                    "High-High",
                    "552",
                    "125",
                    "0",
                    "0.5148",
                    "0.0088",
                    "0.1408",
                    "1280",
                    "43.1250"
                ],
                [
                    "TMIN",
                    "KNN2",
                    "High-Low",
                    "215",
                    "0",
                    "0",
                    "-0.1792",
                    "0.0658",
                    "0.2688",
                    "1280",
                    "16.7969"
                ],
                [
                    "TMIN",
                    "KNN2",
                    "Low-High",
                    "115",
                    "0",
                    "0",
                    "-0.1651",
                    "0.4296",
                    "0.7778",
                    "1280",
                    "8.9844"
                ],
                [
                    "TMIN",
                    "KNN2",
                    "Low-Low",
                    "398",
                    "22",
                    "0",
                    "0.6327",
                    "0.0258",
                    "0.1901",
                    "1280",
                    "31.0938"
                ],
                [
                    "TMIN",
                    "KNN3",
                    "High-High",
                    "500",
                    "261",
                    "0",
                    "0.5741",
                    "0.0056",
                    "0.0640",
                    "1280",
                    "39.0625"
                ],
                [
                    "TMIN",
                    "KNN3",
                    "High-Low",
                    "267",
                    "0",
                    "0",
                    "-0.1629",
                    "0.0640",
                    "0.2048",
                    "1280",
                    "20.8594"
                ],
                [
                    "TMIN",
                    "KNN3",
                    "Low-High",
                    "91",
                    "0",
                    "0",
                    "-0.2449",
                    "0.4138",
                    "0.7230",
                    "1280",
                    "7.1094"
                ],
                [
                    "TMIN",
                    "KNN3",
                    "Low-Low",
                    "422",
                    "38",
                    "0",
                    "0.4617",
                    "0.0226",
                    "0.1304",
                    "1280",
                    "32.9688"
                ]
            ]
        },
        {
            "caption": "Table 4.5. Local Moran’s I significance summary",
            "headers": [
                "variable",
                "knn",
                "total_local_tests",
                "raw_significant",
                "BH_significant",
                "minimum_raw_p",
                "minimum_adjusted_p"
            ],
            "rows": [
                [
                    "Rainfall",
                    "KNN2",
                    "1280",
                    "86",
                    "0",
                    "0.0090",
                    "0.09707"
                ],
                [
                    "Rainfall",
                    "KNN3",
                    "1280",
                    "144",
                    "3",
                    "0.0064",
                    "0.04587"
                ],
                [
                    "Rice_Production",
                    "KNN2",
                    "1280",
                    "21",
                    "0",
                    "0.0310",
                    "0.24213"
                ],
                [
                    "Rice_Production",
                    "KNN3",
                    "1280",
                    "68",
                    "0",
                    "0.0082",
                    "0.13120"
                ],
                [
                    "TMAX",
                    "KNN2",
                    "1280",
                    "62",
                    "0",
                    "0.0136",
                    "0.14240"
                ],
                [
                    "TMAX",
                    "KNN3",
                    "1280",
                    "68",
                    "0",
                    "0.0072",
                    "0.11413"
                ],
                [
                    "TMIN",
                    "KNN2",
                    "1280",
                    "147",
                    "0",
                    "0.0088",
                    "0.14080"
                ],
                [
                    "TMIN",
                    "KNN3",
                    "1280",
                    "299",
                    "0",
                    "0.0056",
                    "0.06400"
                ]
            ]
        },
        {
            "caption": "Table 4.6. BH-significant local spatial association results",
            "headers": [
                "region_16",
                "variable",
                "year",
                "quarter",
                "knn",
                "quadrant",
                "local_morans_I",
                "z_score",
                "p_value_permutation",
                "p_adjusted_BH",
                "significant_raw",
                "significant_BH"
            ],
            "rows": [
                [
                    "CAR",
                    "Rainfall",
                    "2023",
                    "1",
                    "KNN3",
                    "Low-Low",
                    "0.977875",
                    "1.767321",
                    "0.0086",
                    "0.045867",
                    "TRUE",
                    "TRUE"
                ],
                [
                    "REGION I",
                    "Rainfall",
                    "2023",
                    "1",
                    "KNN3",
                    "Low-Low",
                    "1.065313",
                    "1.736988",
                    "0.0082",
                    "0.045867",
                    "TRUE",
                    "TRUE"
                ],
                [
                    "REGION II",
                    "Rainfall",
                    "2023",
                    "1",
                    "KNN3",
                    "Low-Low",
                    "0.802497",
                    "1.851936",
                    "0.0066",
                    "0.045867",
                    "TRUE",
                    "TRUE"
                ]
            ]
        },
        {
            "caption": "Table 4.7. Global Moran’s I comparison between KNN-2 and KNN-3",
            "headers": [
                "variable",
                "paired_tests",
                "mean_KNN2_I",
                "mean_KNN3_I",
                "mean_absolute_difference",
                "median_absolute_difference",
                "maximum_absolute_difference",
                "same_direction_count",
                "different_direction_count",
                "direction_agreement_pct",
                "correlation"
            ],
            "rows": [
                [
                    "Rainfall",
                    "80",
                    "0.20865",
                    "0.21160",
                    "0.07045",
                    "0.06114",
                    "0.23292",
                    "74",
                    "6",
                    "92.50",
                    "0.89760"
                ],
                [
                    "Rice_Production",
                    "80",
                    "-0.07777",
                    "0.04023",
                    "0.12378",
                    "0.11637",
                    "0.26936",
                    "58",
                    "22",
                    "72.50",
                    "0.87356"
                ],
                [
                    "TMAX",
                    "80",
                    "0.10790",
                    "0.03109",
                    "0.09699",
                    "0.08455",
                    "0.24568",
                    "47",
                    "33",
                    "58.75",
                    "0.84865"
                ],
                [
                    "TMIN",
                    "80",
                    "0.37380",
                    "0.32507",
                    "0.04873",
                    "0.04744",
                    "0.08278",
                    "80",
                    "0",
                    "100.00",
                    "0.98467"
                ]
            ]
        },
        {
            "caption": "Table 4.8. LISA quadrant agreement between KNN-2 and KNN-3",
            "headers": [
                "variable",
                "total_comparisons",
                "same_quadrant",
                "different_quadrant",
                "agreement_pct"
            ],
            "rows": [
                [
                    "Rainfall",
                    "1280",
                    "1100",
                    "180",
                    "85.9375"
                ],
                [
                    "Rice_Production",
                    "1280",
                    "1092",
                    "188",
                    "85.3125"
                ],
                [
                    "TMAX",
                    "1280",
                    "1175",
                    "105",
                    "91.7969"
                ],
                [
                    "TMIN",
                    "1280",
                    "1184",
                    "96",
                    "92.5000"
                ]
            ]
        },
        {
            "caption": "Table 4.9. Final statistical methodology audit",
            "headers": [
                "analysis",
                "total_assessments",
                "permutations_per_assessment",
                "alternative",
                "primary_p_value_method",
                "BH_method",
                "correction_families",
                "tests_per_family",
                "maximum_BH_recomputation_difference"
            ],
            "rows": [
                [
                    "Global Moran's I",
                    "640",
                    "9999",
                    "Two-sided",
                    "Custom two-sided equal-tail permutation p-value with plus-one correction",
                    "Benjamini-Hochberg",
                    "2",
                    "320",
                    "0"
                ],
                [
                    "Local Moran's I (LISA)",
                    "10240",
                    "9999",
                    "Two-sided",
                    "Pr(z != E(Ii)) Sim",
                    "Benjamini-Hochberg",
                    "640",
                    "16",
                    "0"
                ]
            ]
        }
    ],
    "globalSeries": {
        "rainfall": {
            "KNN2": [
                {
                    "yr": 2005,
                    "q": 1,
                    "label": "2005 Q1",
                    "I": 0.00157,
                    "p": 0.583,
                    "pBh": 0.71402,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 2,
                    "label": "2005 Q2",
                    "I": 0.38601,
                    "p": 0.0368,
                    "pBh": 0.20285,
                    "sigRaw": true
                },
                {
                    "yr": 2005,
                    "q": 3,
                    "label": "2005 Q3",
                    "I": 0.13215,
                    "p": 0.3442,
                    "pBh": 0.56196,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 4,
                    "label": "2005 Q4",
                    "I": 0.18423,
                    "p": 0.2184,
                    "pBh": 0.41467,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 1,
                    "label": "2006 Q1",
                    "I": 0.04932,
                    "p": 0.48,
                    "pBh": 0.66386,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 2,
                    "label": "2006 Q2",
                    "I": 0.58287,
                    "p": 0.0042,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2006,
                    "q": 3,
                    "label": "2006 Q3",
                    "I": 0.5054,
                    "p": 0.0132,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2006,
                    "q": 4,
                    "label": "2006 Q4",
                    "I": -0.10606,
                    "p": 0.9018,
                    "pBh": 0.94989,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 1,
                    "label": "2007 Q1",
                    "I": 0.14417,
                    "p": 0.1994,
                    "pBh": 0.39388,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 2,
                    "label": "2007 Q2",
                    "I": -0.04629,
                    "p": 0.8864,
                    "pBh": 0.94866,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 3,
                    "label": "2007 Q3",
                    "I": 0.15736,
                    "p": 0.2754,
                    "pBh": 0.4896,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 4,
                    "label": "2007 Q4",
                    "I": 0.10527,
                    "p": 0.3882,
                    "pBh": 0.58838,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 1,
                    "label": "2008 Q1",
                    "I": 0.27031,
                    "p": 0.113,
                    "pBh": 0.284,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 2,
                    "label": "2008 Q2",
                    "I": 0.50304,
                    "p": 0.0066,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2008,
                    "q": 3,
                    "label": "2008 Q3",
                    "I": 0.30354,
                    "p": 0.0834,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 4,
                    "label": "2008 Q4",
                    "I": 0.17202,
                    "p": 0.2576,
                    "pBh": 0.47104,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 1,
                    "label": "2009 Q1",
                    "I": 0.23645,
                    "p": 0.1112,
                    "pBh": 0.28241,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 2,
                    "label": "2009 Q2",
                    "I": 0.28434,
                    "p": 0.1046,
                    "pBh": 0.27436,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 3,
                    "label": "2009 Q3",
                    "I": 0.47192,
                    "p": 0.0168,
                    "pBh": 0.14517,
                    "sigRaw": true
                },
                {
                    "yr": 2009,
                    "q": 4,
                    "label": "2009 Q4",
                    "I": 0.17437,
                    "p": 0.2426,
                    "pBh": 0.44874,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 1,
                    "label": "2010 Q1",
                    "I": 0.16077,
                    "p": 0.1972,
                    "pBh": 0.39388,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 2,
                    "label": "2010 Q2",
                    "I": 0.464,
                    "p": 0.0172,
                    "pBh": 0.14517,
                    "sigRaw": true
                },
                {
                    "yr": 2010,
                    "q": 3,
                    "label": "2010 Q3",
                    "I": -0.03362,
                    "p": 0.8302,
                    "pBh": 0.91608,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 4,
                    "label": "2010 Q4",
                    "I": 0.21271,
                    "p": 0.184,
                    "pBh": 0.37503,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 1,
                    "label": "2011 Q1",
                    "I": 0.28396,
                    "p": 0.103,
                    "pBh": 0.2724,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 2,
                    "label": "2011 Q2",
                    "I": 0.03823,
                    "p": 0.599,
                    "pBh": 0.72332,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 3,
                    "label": "2011 Q3",
                    "I": 0.42746,
                    "p": 0.0266,
                    "pBh": 0.16816,
                    "sigRaw": true
                },
                {
                    "yr": 2011,
                    "q": 4,
                    "label": "2011 Q4",
                    "I": -0.06556,
                    "p": 0.9542,
                    "pBh": 0.96935,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 1,
                    "label": "2012 Q1",
                    "I": 0.23082,
                    "p": 0.1518,
                    "pBh": 0.33271,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 2,
                    "label": "2012 Q2",
                    "I": 0.0637,
                    "p": 0.5154,
                    "pBh": 0.69297,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 3,
                    "label": "2012 Q3",
                    "I": 0.55961,
                    "p": 0.0056,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2012,
                    "q": 4,
                    "label": "2012 Q4",
                    "I": 0.33912,
                    "p": 0.058,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 1,
                    "label": "2013 Q1",
                    "I": 0.26976,
                    "p": 0.0854,
                    "pBh": 0.24184,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 2,
                    "label": "2013 Q2",
                    "I": -0.26248,
                    "p": 0.3548,
                    "pBh": 0.57341,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 3,
                    "label": "2013 Q3",
                    "I": 0.58369,
                    "p": 0.0062,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2013,
                    "q": 4,
                    "label": "2013 Q4",
                    "I": 0.14282,
                    "p": 0.3152,
                    "pBh": 0.53367,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 1,
                    "label": "2014 Q1",
                    "I": 0.28231,
                    "p": 0.049,
                    "pBh": 0.23437,
                    "sigRaw": true
                },
                {
                    "yr": 2014,
                    "q": 2,
                    "label": "2014 Q2",
                    "I": -0.34371,
                    "p": 0.1562,
                    "pBh": 0.33632,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 3,
                    "label": "2014 Q3",
                    "I": 0.28033,
                    "p": 0.1028,
                    "pBh": 0.2724,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 4,
                    "label": "2014 Q4",
                    "I": 0.40863,
                    "p": 0.0286,
                    "pBh": 0.17067,
                    "sigRaw": true
                },
                {
                    "yr": 2015,
                    "q": 1,
                    "label": "2015 Q1",
                    "I": 0.10928,
                    "p": 0.319,
                    "pBh": 0.53445,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 2,
                    "label": "2015 Q2",
                    "I": 0.43446,
                    "p": 0.0232,
                    "pBh": 0.15467,
                    "sigRaw": true
                },
                {
                    "yr": 2015,
                    "q": 3,
                    "label": "2015 Q3",
                    "I": 0.25569,
                    "p": 0.1136,
                    "pBh": 0.284,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 4,
                    "label": "2015 Q4",
                    "I": 0.00359,
                    "p": 0.7086,
                    "pBh": 0.80124,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 1,
                    "label": "2016 Q1",
                    "I": -0.09895,
                    "p": 0.9174,
                    "pBh": 0.95362,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 2,
                    "label": "2016 Q2",
                    "I": 0.23516,
                    "p": 0.1632,
                    "pBh": 0.34585,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 3,
                    "label": "2016 Q3",
                    "I": 0.20509,
                    "p": 0.1926,
                    "pBh": 0.39008,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 4,
                    "label": "2016 Q4",
                    "I": 0.08454,
                    "p": 0.4564,
                    "pBh": 0.65787,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 1,
                    "label": "2017 Q1",
                    "I": 0.22958,
                    "p": 0.0986,
                    "pBh": 0.26676,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 2,
                    "label": "2017 Q2",
                    "I": 0.38507,
                    "p": 0.0438,
                    "pBh": 0.22813,
                    "sigRaw": true
                },
                {
                    "yr": 2017,
                    "q": 3,
                    "label": "2017 Q3",
                    "I": 0.24173,
                    "p": 0.1426,
                    "pBh": 0.32582,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 4,
                    "label": "2017 Q4",
                    "I": 0.23861,
                    "p": 0.1316,
                    "pBh": 0.31159,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 1,
                    "label": "2018 Q1",
                    "I": 0.32189,
                    "p": 0.0742,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 2,
                    "label": "2018 Q2",
                    "I": -0.0494,
                    "p": 0.9024,
                    "pBh": 0.94989,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 3,
                    "label": "2018 Q3",
                    "I": 0.49474,
                    "p": 0.0118,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2018,
                    "q": 4,
                    "label": "2018 Q4",
                    "I": 0.32983,
                    "p": 0.0612,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 1,
                    "label": "2019 Q1",
                    "I": 0.18846,
                    "p": 0.1436,
                    "pBh": 0.32582,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 2,
                    "label": "2019 Q2",
                    "I": 0.47742,
                    "p": 0.0066,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2019,
                    "q": 3,
                    "label": "2019 Q3",
                    "I": 0.55443,
                    "p": 0.008,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2019,
                    "q": 4,
                    "label": "2019 Q4",
                    "I": -0.03988,
                    "p": 0.846,
                    "pBh": 0.92712,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 1,
                    "label": "2020 Q1",
                    "I": 0.09287,
                    "p": 0.3872,
                    "pBh": 0.58838,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 2,
                    "label": "2020 Q2",
                    "I": -0.16579,
                    "p": 0.6712,
                    "pBh": 0.7782,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 3,
                    "label": "2020 Q3",
                    "I": -0.06029,
                    "p": 0.9522,
                    "pBh": 0.96935,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 4,
                    "label": "2020 Q4",
                    "I": 0.08395,
                    "p": 0.4712,
                    "pBh": 0.66358,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 1,
                    "label": "2021 Q1",
                    "I": 0.2321,
                    "p": 0.1566,
                    "pBh": 0.33632,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 2,
                    "label": "2021 Q2",
                    "I": 0.66797,
                    "p": 0.0008,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2021,
                    "q": 3,
                    "label": "2021 Q3",
                    "I": 0.2195,
                    "p": 0.1772,
                    "pBh": 0.36583,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 4,
                    "label": "2021 Q4",
                    "I": 0.35216,
                    "p": 0.0506,
                    "pBh": 0.23437,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 1,
                    "label": "2022 Q1",
                    "I": 0.17265,
                    "p": 0.2288,
                    "pBh": 0.43068,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 2,
                    "label": "2022 Q2",
                    "I": -0.00726,
                    "p": 0.758,
                    "pBh": 0.84516,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 3,
                    "label": "2022 Q3",
                    "I": 0.24389,
                    "p": 0.1542,
                    "pBh": 0.33567,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 4,
                    "label": "2022 Q4",
                    "I": -0.00262,
                    "p": 0.7186,
                    "pBh": 0.80969,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 1,
                    "label": "2023 Q1",
                    "I": 0.28586,
                    "p": 0.0838,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 2,
                    "label": "2023 Q2",
                    "I": 0.23884,
                    "p": 0.149,
                    "pBh": 0.33015,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 3,
                    "label": "2023 Q3",
                    "I": 0.39608,
                    "p": 0.0268,
                    "pBh": 0.16816,
                    "sigRaw": true
                },
                {
                    "yr": 2023,
                    "q": 4,
                    "label": "2023 Q4",
                    "I": 0.14426,
                    "p": 0.3146,
                    "pBh": 0.53367,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 1,
                    "label": "2024 Q1",
                    "I": 0.13521,
                    "p": 0.2574,
                    "pBh": 0.47104,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 2,
                    "label": "2024 Q2",
                    "I": 0.06616,
                    "p": 0.4832,
                    "pBh": 0.66386,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 3,
                    "label": "2024 Q3",
                    "I": 0.32839,
                    "p": 0.0768,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 4,
                    "label": "2024 Q4",
                    "I": 0.11256,
                    "p": 0.3626,
                    "pBh": 0.576,
                    "sigRaw": false
                }
            ],
            "KNN3": [
                {
                    "yr": 2005,
                    "q": 1,
                    "label": "2005 Q1",
                    "I": 0.10076,
                    "p": 0.1536,
                    "pBh": 0.30688,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 2,
                    "label": "2005 Q2",
                    "I": 0.39378,
                    "p": 0.0178,
                    "pBh": 0.13774,
                    "sigRaw": true
                },
                {
                    "yr": 2005,
                    "q": 3,
                    "label": "2005 Q3",
                    "I": 0.06539,
                    "p": 0.4058,
                    "pBh": 0.61541,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 4,
                    "label": "2005 Q4",
                    "I": 0.12562,
                    "p": 0.2636,
                    "pBh": 0.45843,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 1,
                    "label": "2006 Q1",
                    "I": 0.17314,
                    "p": 0.1376,
                    "pBh": 0.28226,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 2,
                    "label": "2006 Q2",
                    "I": 0.65134,
                    "p": 0.0008,
                    "pBh": 0.128,
                    "sigRaw": true
                },
                {
                    "yr": 2006,
                    "q": 3,
                    "label": "2006 Q3",
                    "I": 0.40604,
                    "p": 0.024,
                    "pBh": 0.14222,
                    "sigRaw": true
                },
                {
                    "yr": 2006,
                    "q": 4,
                    "label": "2006 Q4",
                    "I": -0.09479,
                    "p": 0.955,
                    "pBh": 0.96972,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 1,
                    "label": "2007 Q1",
                    "I": 0.28881,
                    "p": 0.0166,
                    "pBh": 0.13774,
                    "sigRaw": true
                },
                {
                    "yr": 2007,
                    "q": 2,
                    "label": "2007 Q2",
                    "I": 0.06619,
                    "p": 0.4114,
                    "pBh": 0.61541,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 3,
                    "label": "2007 Q3",
                    "I": 0.02505,
                    "p": 0.5506,
                    "pBh": 0.75945,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 4,
                    "label": "2007 Q4",
                    "I": 0.09813,
                    "p": 0.3288,
                    "pBh": 0.53957,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 1,
                    "label": "2008 Q1",
                    "I": 0.23169,
                    "p": 0.0994,
                    "pBh": 0.22288,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 2,
                    "label": "2008 Q2",
                    "I": 0.50101,
                    "p": 0.0028,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2008,
                    "q": 3,
                    "label": "2008 Q3",
                    "I": 0.29384,
                    "p": 0.0586,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 4,
                    "label": "2008 Q4",
                    "I": 0.16545,
                    "p": 0.1928,
                    "pBh": 0.36507,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 1,
                    "label": "2009 Q1",
                    "I": 0.25786,
                    "p": 0.052,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 2,
                    "label": "2009 Q2",
                    "I": 0.2635,
                    "p": 0.0832,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 3,
                    "label": "2009 Q3",
                    "I": 0.39238,
                    "p": 0.0236,
                    "pBh": 0.14222,
                    "sigRaw": true
                },
                {
                    "yr": 2009,
                    "q": 4,
                    "label": "2009 Q4",
                    "I": -0.00101,
                    "p": 0.627,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 1,
                    "label": "2010 Q1",
                    "I": 0.26681,
                    "p": 0.0378,
                    "pBh": 0.18327,
                    "sigRaw": true
                },
                {
                    "yr": 2010,
                    "q": 2,
                    "label": "2010 Q2",
                    "I": 0.58924,
                    "p": 0.0018,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2010,
                    "q": 3,
                    "label": "2010 Q3",
                    "I": -0.11681,
                    "p": 0.8296,
                    "pBh": 0.89085,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 4,
                    "label": "2010 Q4",
                    "I": 0.24979,
                    "p": 0.0952,
                    "pBh": 0.21897,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 1,
                    "label": "2011 Q1",
                    "I": 0.2577,
                    "p": 0.0664,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 2,
                    "label": "2011 Q2",
                    "I": -0.06228,
                    "p": 0.878,
                    "pBh": 0.91817,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 3,
                    "label": "2011 Q3",
                    "I": 0.38134,
                    "p": 0.025,
                    "pBh": 0.14545,
                    "sigRaw": true
                },
                {
                    "yr": 2011,
                    "q": 4,
                    "label": "2011 Q4",
                    "I": -0.04964,
                    "p": 0.8412,
                    "pBh": 0.89813,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 1,
                    "label": "2012 Q1",
                    "I": 0.22317,
                    "p": 0.116,
                    "pBh": 0.24913,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 2,
                    "label": "2012 Q2",
                    "I": 0.16417,
                    "p": 0.2028,
                    "pBh": 0.3773,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 3,
                    "label": "2012 Q3",
                    "I": 0.39331,
                    "p": 0.0196,
                    "pBh": 0.13774,
                    "sigRaw": true
                },
                {
                    "yr": 2012,
                    "q": 4,
                    "label": "2012 Q4",
                    "I": 0.29461,
                    "p": 0.0562,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 1,
                    "label": "2013 Q1",
                    "I": 0.33002,
                    "p": 0.0256,
                    "pBh": 0.14629,
                    "sigRaw": true
                },
                {
                    "yr": 2013,
                    "q": 2,
                    "label": "2013 Q2",
                    "I": -0.07286,
                    "p": 0.9302,
                    "pBh": 0.95405,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 3,
                    "label": "2013 Q3",
                    "I": 0.41374,
                    "p": 0.0198,
                    "pBh": 0.13774,
                    "sigRaw": true
                },
                {
                    "yr": 2013,
                    "q": 4,
                    "label": "2013 Q4",
                    "I": 0.06199,
                    "p": 0.4154,
                    "pBh": 0.61541,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 1,
                    "label": "2014 Q1",
                    "I": 0.36095,
                    "p": 0.0106,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2014,
                    "q": 2,
                    "label": "2014 Q2",
                    "I": -0.11079,
                    "p": 0.8762,
                    "pBh": 0.91817,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 3,
                    "label": "2014 Q3",
                    "I": 0.31324,
                    "p": 0.0524,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 4,
                    "label": "2014 Q4",
                    "I": 0.42374,
                    "p": 0.0128,
                    "pBh": 0.13653,
                    "sigRaw": true
                },
                {
                    "yr": 2015,
                    "q": 1,
                    "label": "2015 Q1",
                    "I": 0.13776,
                    "p": 0.1772,
                    "pBh": 0.34236,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 2,
                    "label": "2015 Q2",
                    "I": 0.49648,
                    "p": 0.009,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2015,
                    "q": 3,
                    "label": "2015 Q3",
                    "I": 0.14997,
                    "p": 0.2004,
                    "pBh": 0.37502,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 4,
                    "label": "2015 Q4",
                    "I": -0.00982,
                    "p": 0.6616,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 1,
                    "label": "2016 Q1",
                    "I": -0.01812,
                    "p": 0.6956,
                    "pBh": 0.82137,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 2,
                    "label": "2016 Q2",
                    "I": 0.2358,
                    "p": 0.1016,
                    "pBh": 0.22578,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 3,
                    "label": "2016 Q3",
                    "I": 0.16106,
                    "p": 0.1858,
                    "pBh": 0.3539,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 4,
                    "label": "2016 Q4",
                    "I": 0.09908,
                    "p": 0.3076,
                    "pBh": 0.51806,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 1,
                    "label": "2017 Q1",
                    "I": 0.30646,
                    "p": 0.0218,
                    "pBh": 0.13952,
                    "sigRaw": true
                },
                {
                    "yr": 2017,
                    "q": 2,
                    "label": "2017 Q2",
                    "I": 0.47593,
                    "p": 0.0108,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2017,
                    "q": 3,
                    "label": "2017 Q3",
                    "I": 0.07053,
                    "p": 0.3942,
                    "pBh": 0.60861,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 4,
                    "label": "2017 Q4",
                    "I": 0.27476,
                    "p": 0.06,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 1,
                    "label": "2018 Q1",
                    "I": 0.23837,
                    "p": 0.0884,
                    "pBh": 0.21206,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 2,
                    "label": "2018 Q2",
                    "I": 0.00207,
                    "p": 0.6134,
                    "pBh": 0.80777,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 3,
                    "label": "2018 Q3",
                    "I": 0.44069,
                    "p": 0.0118,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2018,
                    "q": 4,
                    "label": "2018 Q4",
                    "I": 0.24275,
                    "p": 0.0814,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 1,
                    "label": "2019 Q1",
                    "I": 0.30272,
                    "p": 0.0112,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2019,
                    "q": 2,
                    "label": "2019 Q2",
                    "I": 0.45197,
                    "p": 0.0048,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2019,
                    "q": 3,
                    "label": "2019 Q3",
                    "I": 0.50725,
                    "p": 0.0064,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2019,
                    "q": 4,
                    "label": "2019 Q4",
                    "I": -0.10582,
                    "p": 0.888,
                    "pBh": 0.92313,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 1,
                    "label": "2020 Q1",
                    "I": 0.1528,
                    "p": 0.1804,
                    "pBh": 0.34568,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 2,
                    "label": "2020 Q2",
                    "I": -0.01384,
                    "p": 0.6766,
                    "pBh": 0.81337,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 3,
                    "label": "2020 Q3",
                    "I": -0.1618,
                    "p": 0.6068,
                    "pBh": 0.80571,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 4,
                    "label": "2020 Q4",
                    "I": 0.15407,
                    "p": 0.2088,
                    "pBh": 0.38622,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 1,
                    "label": "2021 Q1",
                    "I": 0.22345,
                    "p": 0.1138,
                    "pBh": 0.24692,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 2,
                    "label": "2021 Q2",
                    "I": 0.75504,
                    "p": 0.0002,
                    "pBh": 0.064,
                    "sigRaw": true
                },
                {
                    "yr": 2021,
                    "q": 3,
                    "label": "2021 Q3",
                    "I": 0.0625,
                    "p": 0.4078,
                    "pBh": 0.61541,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 4,
                    "label": "2021 Q4",
                    "I": 0.32073,
                    "p": 0.0414,
                    "pBh": 0.19293,
                    "sigRaw": true
                },
                {
                    "yr": 2022,
                    "q": 1,
                    "label": "2022 Q1",
                    "I": 0.18948,
                    "p": 0.1322,
                    "pBh": 0.27832,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 2,
                    "label": "2022 Q2",
                    "I": 0.14615,
                    "p": 0.1982,
                    "pBh": 0.37308,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 3,
                    "label": "2022 Q3",
                    "I": 0.14748,
                    "p": 0.2332,
                    "pBh": 0.424,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 4,
                    "label": "2022 Q4",
                    "I": -0.01293,
                    "p": 0.6812,
                    "pBh": 0.81337,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 1,
                    "label": "2023 Q1",
                    "I": 0.27619,
                    "p": 0.057,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 2,
                    "label": "2023 Q2",
                    "I": 0.26419,
                    "p": 0.0818,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 3,
                    "label": "2023 Q3",
                    "I": 0.36646,
                    "p": 0.0286,
                    "pBh": 0.15003,
                    "sigRaw": true
                },
                {
                    "yr": 2023,
                    "q": 4,
                    "label": "2023 Q4",
                    "I": 0.15879,
                    "p": 0.2126,
                    "pBh": 0.38912,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 1,
                    "label": "2024 Q1",
                    "I": 0.31663,
                    "p": 0.0146,
                    "pBh": 0.13774,
                    "sigRaw": true
                },
                {
                    "yr": 2024,
                    "q": 2,
                    "label": "2024 Q2",
                    "I": 0.10209,
                    "p": 0.3168,
                    "pBh": 0.53076,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 3,
                    "label": "2024 Q3",
                    "I": 0.29115,
                    "p": 0.0716,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 4,
                    "label": "2024 Q4",
                    "I": 0.0141,
                    "p": 0.5684,
                    "pBh": 0.77399,
                    "sigRaw": false
                }
            ]
        },
        "rice": {
            "KNN2": [
                {
                    "yr": 2005,
                    "q": 1,
                    "label": "2005 Q1",
                    "I": -0.23156,
                    "p": 0.4468,
                    "pBh": 0.64989,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 2,
                    "label": "2005 Q2",
                    "I": -0.18937,
                    "p": 0.4394,
                    "pBh": 0.64499,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 3,
                    "label": "2005 Q3",
                    "I": -0.09014,
                    "p": 0.969,
                    "pBh": 0.97817,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 4,
                    "label": "2005 Q4",
                    "I": 0.28183,
                    "p": 0.0958,
                    "pBh": 0.26428,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 1,
                    "label": "2006 Q1",
                    "I": -0.22996,
                    "p": 0.4594,
                    "pBh": 0.65923,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 2,
                    "label": "2006 Q2",
                    "I": -0.20942,
                    "p": 0.3612,
                    "pBh": 0.576,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 3,
                    "label": "2006 Q3",
                    "I": -0.17116,
                    "p": 0.5732,
                    "pBh": 0.71191,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 4,
                    "label": "2006 Q4",
                    "I": 0.26062,
                    "p": 0.1496,
                    "pBh": 0.33015,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 1,
                    "label": "2007 Q1",
                    "I": -0.26477,
                    "p": 0.338,
                    "pBh": 0.55753,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 2,
                    "label": "2007 Q2",
                    "I": -0.14328,
                    "p": 0.7626,
                    "pBh": 0.84733,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 3,
                    "label": "2007 Q3",
                    "I": -0.18281,
                    "p": 0.5502,
                    "pBh": 0.70451,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 4,
                    "label": "2007 Q4",
                    "I": 0.26201,
                    "p": 0.1334,
                    "pBh": 0.31159,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 1,
                    "label": "2008 Q1",
                    "I": -0.2689,
                    "p": 0.3268,
                    "pBh": 0.54467,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 2,
                    "label": "2008 Q2",
                    "I": -0.17563,
                    "p": 0.5496,
                    "pBh": 0.70451,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 3,
                    "label": "2008 Q3",
                    "I": -0.22341,
                    "p": 0.354,
                    "pBh": 0.57341,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 4,
                    "label": "2008 Q4",
                    "I": 0.26343,
                    "p": 0.1424,
                    "pBh": 0.32582,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 1,
                    "label": "2009 Q1",
                    "I": -0.27616,
                    "p": 0.3086,
                    "pBh": 0.53367,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 2,
                    "label": "2009 Q2",
                    "I": -0.12456,
                    "p": 0.8616,
                    "pBh": 0.93414,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 3,
                    "label": "2009 Q3",
                    "I": -0.1806,
                    "p": 0.4494,
                    "pBh": 0.65071,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 4,
                    "label": "2009 Q4",
                    "I": 0.1959,
                    "p": 0.1982,
                    "pBh": 0.39388,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 1,
                    "label": "2010 Q1",
                    "I": -0.16829,
                    "p": 0.6366,
                    "pBh": 0.74894,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 2,
                    "label": "2010 Q2",
                    "I": -0.14801,
                    "p": 0.693,
                    "pBh": 0.7967,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 3,
                    "label": "2010 Q3",
                    "I": -0.23246,
                    "p": 0.3424,
                    "pBh": 0.56189,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 4,
                    "label": "2010 Q4",
                    "I": 0.22776,
                    "p": 0.1454,
                    "pBh": 0.32582,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 1,
                    "label": "2011 Q1",
                    "I": -0.21133,
                    "p": 0.5206,
                    "pBh": 0.69704,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 2,
                    "label": "2011 Q2",
                    "I": -0.15028,
                    "p": 0.68,
                    "pBh": 0.78556,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 3,
                    "label": "2011 Q3",
                    "I": -0.14964,
                    "p": 0.5676,
                    "pBh": 0.71191,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 4,
                    "label": "2011 Q4",
                    "I": 0.26624,
                    "p": 0.1226,
                    "pBh": 0.30178,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 1,
                    "label": "2012 Q1",
                    "I": -0.17161,
                    "p": 0.635,
                    "pBh": 0.74894,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 2,
                    "label": "2012 Q2",
                    "I": -0.16481,
                    "p": 0.6184,
                    "pBh": 0.73839,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 3,
                    "label": "2012 Q3",
                    "I": -0.20079,
                    "p": 0.4168,
                    "pBh": 0.61464,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 4,
                    "label": "2012 Q4",
                    "I": 0.24391,
                    "p": 0.1412,
                    "pBh": 0.32582,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 1,
                    "label": "2013 Q1",
                    "I": -0.18584,
                    "p": 0.5846,
                    "pBh": 0.71402,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 2,
                    "label": "2013 Q2",
                    "I": -0.14826,
                    "p": 0.6572,
                    "pBh": 0.76474,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 3,
                    "label": "2013 Q3",
                    "I": -0.22628,
                    "p": 0.3122,
                    "pBh": 0.53367,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 4,
                    "label": "2013 Q4",
                    "I": 0.24987,
                    "p": 0.1306,
                    "pBh": 0.31159,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 1,
                    "label": "2014 Q1",
                    "I": -0.20016,
                    "p": 0.5526,
                    "pBh": 0.70451,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 2,
                    "label": "2014 Q2",
                    "I": -0.13712,
                    "p": 0.7574,
                    "pBh": 0.84516,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 3,
                    "label": "2014 Q3",
                    "I": -0.24569,
                    "p": 0.315,
                    "pBh": 0.53367,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 4,
                    "label": "2014 Q4",
                    "I": 0.23764,
                    "p": 0.1288,
                    "pBh": 0.31038,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 1,
                    "label": "2015 Q1",
                    "I": -0.18296,
                    "p": 0.6092,
                    "pBh": 0.73085,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 2,
                    "label": "2015 Q2",
                    "I": -0.09293,
                    "p": 0.9354,
                    "pBh": 0.95938,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 3,
                    "label": "2015 Q3",
                    "I": -0.21439,
                    "p": 0.3974,
                    "pBh": 0.59703,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 4,
                    "label": "2015 Q4",
                    "I": 0.2002,
                    "p": 0.202,
                    "pBh": 0.39656,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 1,
                    "label": "2016 Q1",
                    "I": -0.16215,
                    "p": 0.6978,
                    "pBh": 0.7967,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 2,
                    "label": "2016 Q2",
                    "I": -0.04145,
                    "p": 0.642,
                    "pBh": 0.74978,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 3,
                    "label": "2016 Q3",
                    "I": -0.20291,
                    "p": 0.4632,
                    "pBh": 0.66171,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 4,
                    "label": "2016 Q4",
                    "I": 0.19086,
                    "p": 0.2056,
                    "pBh": 0.39865,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 1,
                    "label": "2017 Q1",
                    "I": -0.19144,
                    "p": 0.5908,
                    "pBh": 0.71884,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 2,
                    "label": "2017 Q2",
                    "I": -0.09914,
                    "p": 0.9252,
                    "pBh": 0.95362,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 3,
                    "label": "2017 Q3",
                    "I": -0.20664,
                    "p": 0.4026,
                    "pBh": 0.59922,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 4,
                    "label": "2017 Q4",
                    "I": 0.24464,
                    "p": 0.1258,
                    "pBh": 0.3073,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 1,
                    "label": "2018 Q1",
                    "I": -0.20203,
                    "p": 0.5486,
                    "pBh": 0.70451,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 2,
                    "label": "2018 Q2",
                    "I": -0.09224,
                    "p": 0.9186,
                    "pBh": 0.95362,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 3,
                    "label": "2018 Q3",
                    "I": -0.15787,
                    "p": 0.5932,
                    "pBh": 0.71903,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 4,
                    "label": "2018 Q4",
                    "I": 0.17391,
                    "p": 0.219,
                    "pBh": 0.41467,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 1,
                    "label": "2019 Q1",
                    "I": -0.18947,
                    "p": 0.5828,
                    "pBh": 0.71402,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 2,
                    "label": "2019 Q2",
                    "I": -0.08418,
                    "p": 0.8614,
                    "pBh": 0.93414,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 3,
                    "label": "2019 Q3",
                    "I": -0.24682,
                    "p": 0.3764,
                    "pBh": 0.5847,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 4,
                    "label": "2019 Q4",
                    "I": 0.21024,
                    "p": 0.184,
                    "pBh": 0.37503,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 1,
                    "label": "2020 Q1",
                    "I": -0.19873,
                    "p": 0.5692,
                    "pBh": 0.71191,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 2,
                    "label": "2020 Q2",
                    "I": -0.10156,
                    "p": 0.9948,
                    "pBh": 0.9948,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 3,
                    "label": "2020 Q3",
                    "I": -0.25942,
                    "p": 0.2846,
                    "pBh": 0.5004,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 4,
                    "label": "2020 Q4",
                    "I": 0.21213,
                    "p": 0.172,
                    "pBh": 0.3574,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 1,
                    "label": "2021 Q1",
                    "I": -0.2211,
                    "p": 0.4862,
                    "pBh": 0.66386,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 2,
                    "label": "2021 Q2",
                    "I": -0.09013,
                    "p": 0.8388,
                    "pBh": 0.92239,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 3,
                    "label": "2021 Q3",
                    "I": -0.2673,
                    "p": 0.2684,
                    "pBh": 0.47982,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 4,
                    "label": "2021 Q4",
                    "I": 0.24327,
                    "p": 0.129,
                    "pBh": 0.31038,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 1,
                    "label": "2022 Q1",
                    "I": -0.19859,
                    "p": 0.5384,
                    "pBh": 0.70451,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 2,
                    "label": "2022 Q2",
                    "I": -0.09632,
                    "p": 0.8958,
                    "pBh": 0.94989,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 3,
                    "label": "2022 Q3",
                    "I": -0.25501,
                    "p": 0.2642,
                    "pBh": 0.47497,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 4,
                    "label": "2022 Q4",
                    "I": 0.2445,
                    "p": 0.1456,
                    "pBh": 0.32582,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 1,
                    "label": "2023 Q1",
                    "I": -0.2172,
                    "p": 0.4852,
                    "pBh": 0.66386,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 2,
                    "label": "2023 Q2",
                    "I": -0.09682,
                    "p": 0.8712,
                    "pBh": 0.93552,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 3,
                    "label": "2023 Q3",
                    "I": -0.2838,
                    "p": 0.2638,
                    "pBh": 0.47497,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 4,
                    "label": "2023 Q4",
                    "I": 0.25631,
                    "p": 0.1326,
                    "pBh": 0.31159,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 1,
                    "label": "2024 Q1",
                    "I": -0.24042,
                    "p": 0.3898,
                    "pBh": 0.58838,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 2,
                    "label": "2024 Q2",
                    "I": -0.09268,
                    "p": 0.9006,
                    "pBh": 0.94989,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 3,
                    "label": "2024 Q3",
                    "I": -0.19833,
                    "p": 0.549,
                    "pBh": 0.70451,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 4,
                    "label": "2024 Q4",
                    "I": 0.19922,
                    "p": 0.1968,
                    "pBh": 0.39388,
                    "sigRaw": false
                }
            ],
            "KNN3": [
                {
                    "yr": 2005,
                    "q": 1,
                    "label": "2005 Q1",
                    "I": -0.01306,
                    "p": 0.6532,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 2,
                    "label": "2005 Q2",
                    "I": 0.06295,
                    "p": 0.3972,
                    "pBh": 0.60861,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 3,
                    "label": "2005 Q3",
                    "I": -0.04395,
                    "p": 0.7694,
                    "pBh": 0.84608,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 4,
                    "label": "2005 Q4",
                    "I": 0.27859,
                    "p": 0.0624,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 1,
                    "label": "2006 Q1",
                    "I": -0.02199,
                    "p": 0.7142,
                    "pBh": 0.8355,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 2,
                    "label": "2006 Q2",
                    "I": 0.05994,
                    "p": 0.3994,
                    "pBh": 0.60861,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 3,
                    "label": "2006 Q3",
                    "I": -0.13331,
                    "p": 0.7154,
                    "pBh": 0.8355,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 4,
                    "label": "2006 Q4",
                    "I": 0.19768,
                    "p": 0.1346,
                    "pBh": 0.27969,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 1,
                    "label": "2007 Q1",
                    "I": -0.03849,
                    "p": 0.777,
                    "pBh": 0.85151,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 2,
                    "label": "2007 Q2",
                    "I": 0.09138,
                    "p": 0.321,
                    "pBh": 0.53389,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 3,
                    "label": "2007 Q3",
                    "I": -0.12258,
                    "p": 0.785,
                    "pBh": 0.85734,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 4,
                    "label": "2007 Q4",
                    "I": 0.1956,
                    "p": 0.127,
                    "pBh": 0.26914,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 1,
                    "label": "2008 Q1",
                    "I": -0.07895,
                    "p": 0.9576,
                    "pBh": 0.96972,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 2,
                    "label": "2008 Q2",
                    "I": 0.08693,
                    "p": 0.348,
                    "pBh": 0.56528,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 3,
                    "label": "2008 Q3",
                    "I": -0.14703,
                    "p": 0.6672,
                    "pBh": 0.8118,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 4,
                    "label": "2008 Q4",
                    "I": 0.1872,
                    "p": 0.1578,
                    "pBh": 0.30979,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 1,
                    "label": "2009 Q1",
                    "I": -0.08116,
                    "p": 0.973,
                    "pBh": 0.97912,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 2,
                    "label": "2009 Q2",
                    "I": 0.12789,
                    "p": 0.267,
                    "pBh": 0.46184,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 3,
                    "label": "2009 Q3",
                    "I": -0.11738,
                    "p": 0.756,
                    "pBh": 0.84,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 4,
                    "label": "2009 Q4",
                    "I": 0.20391,
                    "p": 0.1142,
                    "pBh": 0.24692,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 1,
                    "label": "2010 Q1",
                    "I": -0.0549,
                    "p": 0.8546,
                    "pBh": 0.90487,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 2,
                    "label": "2010 Q2",
                    "I": 0.06092,
                    "p": 0.3784,
                    "pBh": 0.59639,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 3,
                    "label": "2010 Q3",
                    "I": -0.13447,
                    "p": 0.7316,
                    "pBh": 0.83649,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 4,
                    "label": "2010 Q4",
                    "I": 0.21387,
                    "p": 0.1034,
                    "pBh": 0.22819,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 1,
                    "label": "2011 Q1",
                    "I": -0.03028,
                    "p": 0.7338,
                    "pBh": 0.83649,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 2,
                    "label": "2011 Q2",
                    "I": 0.06913,
                    "p": 0.3574,
                    "pBh": 0.57471,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 3,
                    "label": "2011 Q3",
                    "I": -0.08802,
                    "p": 0.9386,
                    "pBh": 0.95959,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 4,
                    "label": "2011 Q4",
                    "I": 0.28258,
                    "p": 0.067,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 1,
                    "label": "2012 Q1",
                    "I": -0.03454,
                    "p": 0.745,
                    "pBh": 0.83649,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 2,
                    "label": "2012 Q2",
                    "I": 0.08691,
                    "p": 0.3674,
                    "pBh": 0.58202,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 3,
                    "label": "2012 Q3",
                    "I": -0.13871,
                    "p": 0.6616,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 4,
                    "label": "2012 Q4",
                    "I": 0.2539,
                    "p": 0.0766,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 1,
                    "label": "2013 Q1",
                    "I": 0.02576,
                    "p": 0.5148,
                    "pBh": 0.72571,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 2,
                    "label": "2013 Q2",
                    "I": 0.00408,
                    "p": 0.531,
                    "pBh": 0.73878,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 3,
                    "label": "2013 Q3",
                    "I": -0.15234,
                    "p": 0.5602,
                    "pBh": 0.76937,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 4,
                    "label": "2013 Q4",
                    "I": 0.27531,
                    "p": 0.0644,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 1,
                    "label": "2014 Q1",
                    "I": -0.02912,
                    "p": 0.7424,
                    "pBh": 0.83649,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 2,
                    "label": "2014 Q2",
                    "I": 0.05362,
                    "p": 0.3598,
                    "pBh": 0.57568,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 3,
                    "label": "2014 Q3",
                    "I": -0.15677,
                    "p": 0.6168,
                    "pBh": 0.80892,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 4,
                    "label": "2014 Q4",
                    "I": 0.25558,
                    "p": 0.0738,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 1,
                    "label": "2015 Q1",
                    "I": -0.00116,
                    "p": 0.6054,
                    "pBh": 0.80571,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 2,
                    "label": "2015 Q2",
                    "I": 0.10385,
                    "p": 0.257,
                    "pBh": 0.45436,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 3,
                    "label": "2015 Q3",
                    "I": -0.13506,
                    "p": 0.7244,
                    "pBh": 0.83649,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 4,
                    "label": "2015 Q4",
                    "I": 0.2377,
                    "p": 0.0996,
                    "pBh": 0.22288,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 1,
                    "label": "2016 Q1",
                    "I": 0.03687,
                    "p": 0.4984,
                    "pBh": 0.7057,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 2,
                    "label": "2016 Q2",
                    "I": 0.16471,
                    "p": 0.1648,
                    "pBh": 0.32156,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 3,
                    "label": "2016 Q3",
                    "I": -0.14688,
                    "p": 0.6576,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 4,
                    "label": "2016 Q4",
                    "I": 0.18251,
                    "p": 0.1576,
                    "pBh": 0.30979,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 1,
                    "label": "2017 Q1",
                    "I": -0.01303,
                    "p": 0.681,
                    "pBh": 0.81337,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 2,
                    "label": "2017 Q2",
                    "I": 0.14325,
                    "p": 0.2374,
                    "pBh": 0.4292,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 3,
                    "label": "2017 Q3",
                    "I": -0.17232,
                    "p": 0.4798,
                    "pBh": 0.6885,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 4,
                    "label": "2017 Q4",
                    "I": 0.27246,
                    "p": 0.0648,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 1,
                    "label": "2018 Q1",
                    "I": -0.00473,
                    "p": 0.6314,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 2,
                    "label": "2018 Q2",
                    "I": 0.11401,
                    "p": 0.2562,
                    "pBh": 0.45436,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 3,
                    "label": "2018 Q3",
                    "I": -0.15078,
                    "p": 0.5998,
                    "pBh": 0.80571,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 4,
                    "label": "2018 Q4",
                    "I": 0.17541,
                    "p": 0.1544,
                    "pBh": 0.30688,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 1,
                    "label": "2019 Q1",
                    "I": -0.00699,
                    "p": 0.658,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 2,
                    "label": "2019 Q2",
                    "I": 0.12037,
                    "p": 0.2592,
                    "pBh": 0.45574,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 3,
                    "label": "2019 Q3",
                    "I": -0.17852,
                    "p": 0.5226,
                    "pBh": 0.73027,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 4,
                    "label": "2019 Q4",
                    "I": 0.25173,
                    "p": 0.0834,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 1,
                    "label": "2020 Q1",
                    "I": -0.04705,
                    "p": 0.8102,
                    "pBh": 0.87574,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 2,
                    "label": "2020 Q2",
                    "I": 0.10525,
                    "p": 0.2752,
                    "pBh": 0.47093,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 3,
                    "label": "2020 Q3",
                    "I": -0.21381,
                    "p": 0.306,
                    "pBh": 0.51806,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 4,
                    "label": "2020 Q4",
                    "I": 0.23703,
                    "p": 0.0954,
                    "pBh": 0.21897,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 1,
                    "label": "2021 Q1",
                    "I": -0.07197,
                    "p": 0.9284,
                    "pBh": 0.95405,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 2,
                    "label": "2021 Q2",
                    "I": 0.15004,
                    "p": 0.2508,
                    "pBh": 0.45088,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 3,
                    "label": "2021 Q3",
                    "I": -0.19206,
                    "p": 0.4316,
                    "pBh": 0.63354,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 4,
                    "label": "2021 Q4",
                    "I": 0.27125,
                    "p": 0.0682,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 1,
                    "label": "2022 Q1",
                    "I": -0.05495,
                    "p": 0.8562,
                    "pBh": 0.90487,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 2,
                    "label": "2022 Q2",
                    "I": 0.14066,
                    "p": 0.2526,
                    "pBh": 0.45158,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 3,
                    "label": "2022 Q3",
                    "I": -0.19284,
                    "p": 0.3852,
                    "pBh": 0.60129,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 4,
                    "label": "2022 Q4",
                    "I": 0.2745,
                    "p": 0.0716,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 1,
                    "label": "2023 Q1",
                    "I": -0.07042,
                    "p": 0.9286,
                    "pBh": 0.95405,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 2,
                    "label": "2023 Q2",
                    "I": 0.14192,
                    "p": 0.2614,
                    "pBh": 0.45709,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 3,
                    "label": "2023 Q3",
                    "I": -0.19818,
                    "p": 0.4262,
                    "pBh": 0.6285,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 4,
                    "label": "2023 Q4",
                    "I": 0.2783,
                    "p": 0.068,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 1,
                    "label": "2024 Q1",
                    "I": -0.05286,
                    "p": 0.8568,
                    "pBh": 0.90487,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 2,
                    "label": "2024 Q2",
                    "I": 0.11584,
                    "p": 0.2706,
                    "pBh": 0.46555,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 3,
                    "label": "2024 Q3",
                    "I": -0.07898,
                    "p": 0.9622,
                    "pBh": 0.97131,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 4,
                    "label": "2024 Q4",
                    "I": 0.22672,
                    "p": 0.119,
                    "pBh": 0.25387,
                    "sigRaw": false
                }
            ]
        },
        "tmax": {
            "KNN2": [
                {
                    "yr": 2005,
                    "q": 1,
                    "label": "2005 Q1",
                    "I": 0.16112,
                    "p": 0.2408,
                    "pBh": 0.448,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 2,
                    "label": "2005 Q2",
                    "I": 0.33921,
                    "p": 0.0634,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 3,
                    "label": "2005 Q3",
                    "I": 0.02773,
                    "p": 0.6262,
                    "pBh": 0.74492,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 4,
                    "label": "2005 Q4",
                    "I": 0.10034,
                    "p": 0.3608,
                    "pBh": 0.576,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 1,
                    "label": "2006 Q1",
                    "I": 0.01605,
                    "p": 0.639,
                    "pBh": 0.74901,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 2,
                    "label": "2006 Q2",
                    "I": 0.4493,
                    "p": 0.0112,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2006,
                    "q": 3,
                    "label": "2006 Q3",
                    "I": -0.04671,
                    "p": 0.8558,
                    "pBh": 0.93414,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 4,
                    "label": "2006 Q4",
                    "I": 0.08917,
                    "p": 0.3836,
                    "pBh": 0.58838,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 1,
                    "label": "2007 Q1",
                    "I": 0.05075,
                    "p": 0.5284,
                    "pBh": 0.69926,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 2,
                    "label": "2007 Q2",
                    "I": 0.32232,
                    "p": 0.0726,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 3,
                    "label": "2007 Q3",
                    "I": 0.12339,
                    "p": 0.3654,
                    "pBh": 0.576,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 4,
                    "label": "2007 Q4",
                    "I": 0.05288,
                    "p": 0.4674,
                    "pBh": 0.66358,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 1,
                    "label": "2008 Q1",
                    "I": 0.02386,
                    "p": 0.5748,
                    "pBh": 0.71191,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 2,
                    "label": "2008 Q2",
                    "I": 0.35609,
                    "p": 0.0504,
                    "pBh": 0.23437,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 3,
                    "label": "2008 Q3",
                    "I": -0.00865,
                    "p": 0.737,
                    "pBh": 0.82751,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 4,
                    "label": "2008 Q4",
                    "I": 0.03866,
                    "p": 0.528,
                    "pBh": 0.69926,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 1,
                    "label": "2009 Q1",
                    "I": -0.01243,
                    "p": 0.6956,
                    "pBh": 0.7967,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 2,
                    "label": "2009 Q2",
                    "I": 0.05684,
                    "p": 0.5044,
                    "pBh": 0.68105,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 3,
                    "label": "2009 Q3",
                    "I": -0.09816,
                    "p": 0.9208,
                    "pBh": 0.95362,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 4,
                    "label": "2009 Q4",
                    "I": 0.16432,
                    "p": 0.2038,
                    "pBh": 0.39766,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 1,
                    "label": "2010 Q1",
                    "I": 0.03791,
                    "p": 0.5676,
                    "pBh": 0.71191,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 2,
                    "label": "2010 Q2",
                    "I": 0.40626,
                    "p": 0.0326,
                    "pBh": 0.18629,
                    "sigRaw": true
                },
                {
                    "yr": 2010,
                    "q": 3,
                    "label": "2010 Q3",
                    "I": 0.05385,
                    "p": 0.5302,
                    "pBh": 0.69926,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 4,
                    "label": "2010 Q4",
                    "I": 0.05429,
                    "p": 0.4722,
                    "pBh": 0.66358,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 1,
                    "label": "2011 Q1",
                    "I": 0.06029,
                    "p": 0.4432,
                    "pBh": 0.6476,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 2,
                    "label": "2011 Q2",
                    "I": 0.17332,
                    "p": 0.2594,
                    "pBh": 0.47164,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 3,
                    "label": "2011 Q3",
                    "I": -0.04868,
                    "p": 0.8978,
                    "pBh": 0.94989,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 4,
                    "label": "2011 Q4",
                    "I": 0.09802,
                    "p": 0.364,
                    "pBh": 0.576,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 1,
                    "label": "2012 Q1",
                    "I": -0.04224,
                    "p": 0.867,
                    "pBh": 0.93414,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 2,
                    "label": "2012 Q2",
                    "I": 0.36764,
                    "p": 0.0434,
                    "pBh": 0.22813,
                    "sigRaw": true
                },
                {
                    "yr": 2012,
                    "q": 3,
                    "label": "2012 Q3",
                    "I": -0.058,
                    "p": 0.9224,
                    "pBh": 0.95362,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 4,
                    "label": "2012 Q4",
                    "I": 0.03482,
                    "p": 0.5478,
                    "pBh": 0.70451,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 1,
                    "label": "2013 Q1",
                    "I": -0.00672,
                    "p": 0.6996,
                    "pBh": 0.7967,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 2,
                    "label": "2013 Q2",
                    "I": 0.3759,
                    "p": 0.045,
                    "pBh": 0.22857,
                    "sigRaw": true
                },
                {
                    "yr": 2013,
                    "q": 3,
                    "label": "2013 Q3",
                    "I": -0.06991,
                    "p": 0.9614,
                    "pBh": 0.97357,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 4,
                    "label": "2013 Q4",
                    "I": 0.15503,
                    "p": 0.239,
                    "pBh": 0.44725,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 1,
                    "label": "2014 Q1",
                    "I": 0.0942,
                    "p": 0.3838,
                    "pBh": 0.58838,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 2,
                    "label": "2014 Q2",
                    "I": 0.3121,
                    "p": 0.0822,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 3,
                    "label": "2014 Q3",
                    "I": -0.07469,
                    "p": 0.9896,
                    "pBh": 0.9927,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 4,
                    "label": "2014 Q4",
                    "I": 0.04196,
                    "p": 0.4848,
                    "pBh": 0.66386,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 1,
                    "label": "2015 Q1",
                    "I": 0.12909,
                    "p": 0.2918,
                    "pBh": 0.51025,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 2,
                    "label": "2015 Q2",
                    "I": 0.30959,
                    "p": 0.0774,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 3,
                    "label": "2015 Q3",
                    "I": 0.06515,
                    "p": 0.4896,
                    "pBh": 0.66386,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 4,
                    "label": "2015 Q4",
                    "I": 0.09242,
                    "p": 0.374,
                    "pBh": 0.5838,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 1,
                    "label": "2016 Q1",
                    "I": 0.20853,
                    "p": 0.1656,
                    "pBh": 0.34635,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 2,
                    "label": "2016 Q2",
                    "I": 0.27073,
                    "p": 0.121,
                    "pBh": 0.30016,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 3,
                    "label": "2016 Q3",
                    "I": -0.06202,
                    "p": 0.9454,
                    "pBh": 0.96654,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 4,
                    "label": "2016 Q4",
                    "I": -0.04359,
                    "p": 0.8278,
                    "pBh": 0.91608,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 1,
                    "label": "2017 Q1",
                    "I": 0.03886,
                    "p": 0.531,
                    "pBh": 0.69926,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 2,
                    "label": "2017 Q2",
                    "I": 0.34357,
                    "p": 0.0604,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 3,
                    "label": "2017 Q3",
                    "I": 0.04457,
                    "p": 0.5728,
                    "pBh": 0.71191,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 4,
                    "label": "2017 Q4",
                    "I": 0.08188,
                    "p": 0.4004,
                    "pBh": 0.59873,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 1,
                    "label": "2018 Q1",
                    "I": 0.0435,
                    "p": 0.4876,
                    "pBh": 0.66386,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 2,
                    "label": "2018 Q2",
                    "I": 0.13519,
                    "p": 0.3326,
                    "pBh": 0.55146,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 3,
                    "label": "2018 Q3",
                    "I": -0.11424,
                    "p": 0.8662,
                    "pBh": 0.93414,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 4,
                    "label": "2018 Q4",
                    "I": -0.00103,
                    "p": 0.636,
                    "pBh": 0.74894,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 1,
                    "label": "2019 Q1",
                    "I": 0.036,
                    "p": 0.5744,
                    "pBh": 0.71191,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 2,
                    "label": "2019 Q2",
                    "I": 0.21324,
                    "p": 0.2068,
                    "pBh": 0.39865,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 3,
                    "label": "2019 Q3",
                    "I": -0.05641,
                    "p": 0.9266,
                    "pBh": 0.95362,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 4,
                    "label": "2019 Q4",
                    "I": 0.18984,
                    "p": 0.1646,
                    "pBh": 0.34635,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 1,
                    "label": "2020 Q1",
                    "I": 0.11574,
                    "p": 0.3176,
                    "pBh": 0.53445,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 2,
                    "label": "2020 Q2",
                    "I": 0.23362,
                    "p": 0.163,
                    "pBh": 0.34585,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 3,
                    "label": "2020 Q3",
                    "I": 0.19399,
                    "p": 0.2156,
                    "pBh": 0.41313,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 4,
                    "label": "2020 Q4",
                    "I": 0.08077,
                    "p": 0.3866,
                    "pBh": 0.58838,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 1,
                    "label": "2021 Q1",
                    "I": 0.05414,
                    "p": 0.4728,
                    "pBh": 0.66358,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 2,
                    "label": "2021 Q2",
                    "I": 0.38318,
                    "p": 0.0374,
                    "pBh": 0.20285,
                    "sigRaw": true
                },
                {
                    "yr": 2021,
                    "q": 3,
                    "label": "2021 Q3",
                    "I": -0.0792,
                    "p": 0.9844,
                    "pBh": 0.99059,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 4,
                    "label": "2021 Q4",
                    "I": -0.0149,
                    "p": 0.7038,
                    "pBh": 0.79864,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 1,
                    "label": "2022 Q1",
                    "I": 0.03794,
                    "p": 0.5504,
                    "pBh": 0.70451,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 2,
                    "label": "2022 Q2",
                    "I": 0.28582,
                    "p": 0.0992,
                    "pBh": 0.26676,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 3,
                    "label": "2022 Q3",
                    "I": -0.06158,
                    "p": 0.9268,
                    "pBh": 0.95362,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 4,
                    "label": "2022 Q4",
                    "I": 0.04965,
                    "p": 0.4848,
                    "pBh": 0.66386,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 1,
                    "label": "2023 Q1",
                    "I": 0.02632,
                    "p": 0.5762,
                    "pBh": 0.71191,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 2,
                    "label": "2023 Q2",
                    "I": 0.2827,
                    "p": 0.1076,
                    "pBh": 0.27768,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 3,
                    "label": "2023 Q3",
                    "I": 0.1491,
                    "p": 0.3076,
                    "pBh": 0.53367,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 4,
                    "label": "2023 Q4",
                    "I": 0.01285,
                    "p": 0.6098,
                    "pBh": 0.73085,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 1,
                    "label": "2024 Q1",
                    "I": 0.10098,
                    "p": 0.3702,
                    "pBh": 0.58071,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 2,
                    "label": "2024 Q2",
                    "I": 0.45708,
                    "p": 0.0174,
                    "pBh": 0.14517,
                    "sigRaw": true
                },
                {
                    "yr": 2024,
                    "q": 3,
                    "label": "2024 Q3",
                    "I": 0.09882,
                    "p": 0.4136,
                    "pBh": 0.61274,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 4,
                    "label": "2024 Q4",
                    "I": 0.129,
                    "p": 0.2818,
                    "pBh": 0.49821,
                    "sigRaw": false
                }
            ],
            "KNN3": [
                {
                    "yr": 2005,
                    "q": 1,
                    "label": "2005 Q1",
                    "I": -0.01731,
                    "p": 0.6596,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 2,
                    "label": "2005 Q2",
                    "I": 0.3136,
                    "p": 0.055,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 3,
                    "label": "2005 Q3",
                    "I": 0.06844,
                    "p": 0.415,
                    "pBh": 0.61541,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 4,
                    "label": "2005 Q4",
                    "I": -0.00924,
                    "p": 0.6348,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 1,
                    "label": "2006 Q1",
                    "I": -0.15572,
                    "p": 0.6398,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 2,
                    "label": "2006 Q2",
                    "I": 0.43441,
                    "p": 0.0104,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2006,
                    "q": 3,
                    "label": "2006 Q3",
                    "I": 0.00813,
                    "p": 0.6038,
                    "pBh": 0.80571,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 4,
                    "label": "2006 Q4",
                    "I": -0.0109,
                    "p": 0.6506,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 1,
                    "label": "2007 Q1",
                    "I": -0.13402,
                    "p": 0.751,
                    "pBh": 0.83735,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 2,
                    "label": "2007 Q2",
                    "I": 0.27581,
                    "p": 0.0732,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 3,
                    "label": "2007 Q3",
                    "I": 0.15326,
                    "p": 0.2128,
                    "pBh": 0.38912,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 4,
                    "label": "2007 Q4",
                    "I": -0.02254,
                    "p": 0.6872,
                    "pBh": 0.81749,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 1,
                    "label": "2008 Q1",
                    "I": -0.14896,
                    "p": 0.6524,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 2,
                    "label": "2008 Q2",
                    "I": 0.30845,
                    "p": 0.0536,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 3,
                    "label": "2008 Q3",
                    "I": 0.03588,
                    "p": 0.4966,
                    "pBh": 0.7057,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 4,
                    "label": "2008 Q4",
                    "I": -0.06086,
                    "p": 0.8914,
                    "pBh": 0.92313,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 1,
                    "label": "2009 Q1",
                    "I": -0.1887,
                    "p": 0.4484,
                    "pBh": 0.65222,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 2,
                    "label": "2009 Q2",
                    "I": -0.0077,
                    "p": 0.643,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 3,
                    "label": "2009 Q3",
                    "I": -0.04696,
                    "p": 0.8128,
                    "pBh": 0.87574,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 4,
                    "label": "2009 Q4",
                    "I": 0.05155,
                    "p": 0.3802,
                    "pBh": 0.59639,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 1,
                    "label": "2010 Q1",
                    "I": -0.14987,
                    "p": 0.67,
                    "pBh": 0.81212,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 2,
                    "label": "2010 Q2",
                    "I": 0.39732,
                    "p": 0.0276,
                    "pBh": 0.1472,
                    "sigRaw": true
                },
                {
                    "yr": 2010,
                    "q": 3,
                    "label": "2010 Q3",
                    "I": 0.06793,
                    "p": 0.3978,
                    "pBh": 0.60861,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 4,
                    "label": "2010 Q4",
                    "I": -0.03436,
                    "p": 0.7482,
                    "pBh": 0.83715,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 1,
                    "label": "2011 Q1",
                    "I": -0.12571,
                    "p": 0.808,
                    "pBh": 0.87574,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 2,
                    "label": "2011 Q2",
                    "I": 0.09244,
                    "p": 0.3282,
                    "pBh": 0.53957,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 3,
                    "label": "2011 Q3",
                    "I": 0.00369,
                    "p": 0.6122,
                    "pBh": 0.80777,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 4,
                    "label": "2011 Q4",
                    "I": 0.0066,
                    "p": 0.5634,
                    "pBh": 0.77046,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 1,
                    "label": "2012 Q1",
                    "I": -0.20428,
                    "p": 0.3904,
                    "pBh": 0.60645,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 2,
                    "label": "2012 Q2",
                    "I": 0.35567,
                    "p": 0.0348,
                    "pBh": 0.174,
                    "sigRaw": true
                },
                {
                    "yr": 2012,
                    "q": 3,
                    "label": "2012 Q3",
                    "I": -0.00614,
                    "p": 0.6462,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 4,
                    "label": "2012 Q4",
                    "I": -0.08598,
                    "p": 0.998,
                    "pBh": 0.998,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 1,
                    "label": "2013 Q1",
                    "I": -0.19579,
                    "p": 0.4388,
                    "pBh": 0.64117,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 2,
                    "label": "2013 Q2",
                    "I": 0.3269,
                    "p": 0.0498,
                    "pBh": 0.20364,
                    "sigRaw": true
                },
                {
                    "yr": 2013,
                    "q": 3,
                    "label": "2013 Q3",
                    "I": -0.03398,
                    "p": 0.7664,
                    "pBh": 0.84568,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 4,
                    "label": "2013 Q4",
                    "I": 0.02883,
                    "p": 0.468,
                    "pBh": 0.67546,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 1,
                    "label": "2014 Q1",
                    "I": -0.13319,
                    "p": 0.7596,
                    "pBh": 0.84108,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 2,
                    "label": "2014 Q2",
                    "I": 0.26675,
                    "p": 0.0834,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 3,
                    "label": "2014 Q3",
                    "I": -0.02101,
                    "p": 0.6914,
                    "pBh": 0.81944,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 4,
                    "label": "2014 Q4",
                    "I": -0.0756,
                    "p": 0.9526,
                    "pBh": 0.96972,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 1,
                    "label": "2015 Q1",
                    "I": -0.0432,
                    "p": 0.7312,
                    "pBh": 0.83649,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 2,
                    "label": "2015 Q2",
                    "I": 0.23872,
                    "p": 0.1104,
                    "pBh": 0.24197,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 3,
                    "label": "2015 Q3",
                    "I": 0.08761,
                    "p": 0.366,
                    "pBh": 0.58202,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 4,
                    "label": "2015 Q4",
                    "I": -0.01585,
                    "p": 0.673,
                    "pBh": 0.81268,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 1,
                    "label": "2016 Q1",
                    "I": 0.02914,
                    "p": 0.4686,
                    "pBh": 0.67546,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 2,
                    "label": "2016 Q2",
                    "I": 0.2518,
                    "p": 0.0958,
                    "pBh": 0.21897,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 3,
                    "label": "2016 Q3",
                    "I": -0.00375,
                    "p": 0.6426,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 4,
                    "label": "2016 Q4",
                    "I": -0.1496,
                    "p": 0.6402,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 1,
                    "label": "2017 Q1",
                    "I": -0.16209,
                    "p": 0.5928,
                    "pBh": 0.8038,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 2,
                    "label": "2017 Q2",
                    "I": 0.27009,
                    "p": 0.0776,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 3,
                    "label": "2017 Q3",
                    "I": 0.06672,
                    "p": 0.4154,
                    "pBh": 0.61541,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 4,
                    "label": "2017 Q4",
                    "I": -0.0279,
                    "p": 0.7154,
                    "pBh": 0.8355,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 1,
                    "label": "2018 Q1",
                    "I": -0.17276,
                    "p": 0.5202,
                    "pBh": 0.73011,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 2,
                    "label": "2018 Q2",
                    "I": 0.0845,
                    "p": 0.3432,
                    "pBh": 0.56033,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 3,
                    "label": "2018 Q3",
                    "I": -0.04224,
                    "p": 0.8076,
                    "pBh": 0.87574,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 4,
                    "label": "2018 Q4",
                    "I": -0.13555,
                    "p": 0.739,
                    "pBh": 0.83649,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 1,
                    "label": "2019 Q1",
                    "I": -0.13436,
                    "p": 0.7372,
                    "pBh": 0.83649,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 2,
                    "label": "2019 Q2",
                    "I": 0.1956,
                    "p": 0.154,
                    "pBh": 0.30688,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 3,
                    "label": "2019 Q3",
                    "I": 0.00012,
                    "p": 0.6026,
                    "pBh": 0.80571,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 4,
                    "label": "2019 Q4",
                    "I": 0.05688,
                    "p": 0.3522,
                    "pBh": 0.56921,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 1,
                    "label": "2020 Q1",
                    "I": -0.06326,
                    "p": 0.874,
                    "pBh": 0.91817,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 2,
                    "label": "2020 Q2",
                    "I": 0.20217,
                    "p": 0.149,
                    "pBh": 0.30177,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 3,
                    "label": "2020 Q3",
                    "I": 0.21239,
                    "p": 0.1336,
                    "pBh": 0.27942,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 4,
                    "label": "2020 Q4",
                    "I": -0.0163,
                    "p": 0.667,
                    "pBh": 0.8118,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 1,
                    "label": "2021 Q1",
                    "I": -0.13839,
                    "p": 0.7232,
                    "pBh": 0.83649,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 2,
                    "label": "2021 Q2",
                    "I": 0.32223,
                    "p": 0.0496,
                    "pBh": 0.20364,
                    "sigRaw": true
                },
                {
                    "yr": 2021,
                    "q": 3,
                    "label": "2021 Q3",
                    "I": -0.03035,
                    "p": 0.744,
                    "pBh": 0.83649,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 4,
                    "label": "2021 Q4",
                    "I": -0.15189,
                    "p": 0.6434,
                    "pBh": 0.81116,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 1,
                    "label": "2022 Q1",
                    "I": -0.17402,
                    "p": 0.5404,
                    "pBh": 0.74861,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 2,
                    "label": "2022 Q2",
                    "I": 0.19761,
                    "p": 0.1452,
                    "pBh": 0.29595,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 3,
                    "label": "2022 Q3",
                    "I": -0.02833,
                    "p": 0.7222,
                    "pBh": 0.83649,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 4,
                    "label": "2022 Q4",
                    "I": -0.07937,
                    "p": 0.985,
                    "pBh": 0.98809,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 1,
                    "label": "2023 Q1",
                    "I": -0.21936,
                    "p": 0.322,
                    "pBh": 0.53389,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 2,
                    "label": "2023 Q2",
                    "I": 0.21509,
                    "p": 0.1356,
                    "pBh": 0.27995,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 3,
                    "label": "2023 Q3",
                    "I": 0.17699,
                    "p": 0.1776,
                    "pBh": 0.34236,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 4,
                    "label": "2023 Q4",
                    "I": -0.10304,
                    "p": 0.8914,
                    "pBh": 0.92313,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 1,
                    "label": "2024 Q1",
                    "I": -0.1167,
                    "p": 0.842,
                    "pBh": 0.89813,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 2,
                    "label": "2024 Q2",
                    "I": 0.41942,
                    "p": 0.0196,
                    "pBh": 0.13774,
                    "sigRaw": true
                },
                {
                    "yr": 2024,
                    "q": 3,
                    "label": "2024 Q3",
                    "I": 0.11689,
                    "p": 0.2874,
                    "pBh": 0.48919,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 4,
                    "label": "2024 Q4",
                    "I": 0.02459,
                    "p": 0.4854,
                    "pBh": 0.69343,
                    "sigRaw": false
                }
            ]
        },
        "tmin": {
            "KNN2": [
                {
                    "yr": 2005,
                    "q": 1,
                    "label": "2005 Q1",
                    "I": 0.50627,
                    "p": 0.0082,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2005,
                    "q": 2,
                    "label": "2005 Q2",
                    "I": 0.30757,
                    "p": 0.0658,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 3,
                    "label": "2005 Q3",
                    "I": 0.26387,
                    "p": 0.1104,
                    "pBh": 0.28241,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 4,
                    "label": "2005 Q4",
                    "I": 0.40354,
                    "p": 0.0168,
                    "pBh": 0.14517,
                    "sigRaw": true
                },
                {
                    "yr": 2006,
                    "q": 1,
                    "label": "2006 Q1",
                    "I": 0.44741,
                    "p": 0.011,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2006,
                    "q": 2,
                    "label": "2006 Q2",
                    "I": 0.27369,
                    "p": 0.0982,
                    "pBh": 0.26676,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 3,
                    "label": "2006 Q3",
                    "I": 0.30187,
                    "p": 0.0802,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 4,
                    "label": "2006 Q4",
                    "I": 0.40397,
                    "p": 0.0202,
                    "pBh": 0.14791,
                    "sigRaw": true
                },
                {
                    "yr": 2007,
                    "q": 1,
                    "label": "2007 Q1",
                    "I": 0.46179,
                    "p": 0.0094,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2007,
                    "q": 2,
                    "label": "2007 Q2",
                    "I": 0.33523,
                    "p": 0.052,
                    "pBh": 0.23437,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 3,
                    "label": "2007 Q3",
                    "I": 0.29238,
                    "p": 0.0948,
                    "pBh": 0.26379,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 4,
                    "label": "2007 Q4",
                    "I": 0.39672,
                    "p": 0.0182,
                    "pBh": 0.14517,
                    "sigRaw": true
                },
                {
                    "yr": 2008,
                    "q": 1,
                    "label": "2008 Q1",
                    "I": 0.46748,
                    "p": 0.008,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2008,
                    "q": 2,
                    "label": "2008 Q2",
                    "I": 0.29106,
                    "p": 0.0814,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 3,
                    "label": "2008 Q3",
                    "I": 0.30369,
                    "p": 0.0796,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 4,
                    "label": "2008 Q4",
                    "I": 0.39548,
                    "p": 0.0186,
                    "pBh": 0.14517,
                    "sigRaw": true
                },
                {
                    "yr": 2009,
                    "q": 1,
                    "label": "2009 Q1",
                    "I": 0.46119,
                    "p": 0.0094,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2009,
                    "q": 2,
                    "label": "2009 Q2",
                    "I": 0.33102,
                    "p": 0.051,
                    "pBh": 0.23437,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 3,
                    "label": "2009 Q3",
                    "I": 0.30042,
                    "p": 0.0814,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 4,
                    "label": "2009 Q4",
                    "I": 0.44207,
                    "p": 0.0112,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2010,
                    "q": 1,
                    "label": "2010 Q1",
                    "I": 0.48479,
                    "p": 0.0082,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2010,
                    "q": 2,
                    "label": "2010 Q2",
                    "I": 0.33955,
                    "p": 0.052,
                    "pBh": 0.23437,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 3,
                    "label": "2010 Q3",
                    "I": 0.29022,
                    "p": 0.0916,
                    "pBh": 0.25712,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 4,
                    "label": "2010 Q4",
                    "I": 0.38879,
                    "p": 0.0226,
                    "pBh": 0.15387,
                    "sigRaw": true
                },
                {
                    "yr": 2011,
                    "q": 1,
                    "label": "2011 Q1",
                    "I": 0.52173,
                    "p": 0.0038,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2011,
                    "q": 2,
                    "label": "2011 Q2",
                    "I": 0.30425,
                    "p": 0.0686,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 3,
                    "label": "2011 Q3",
                    "I": 0.30578,
                    "p": 0.077,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 4,
                    "label": "2011 Q4",
                    "I": 0.38307,
                    "p": 0.028,
                    "pBh": 0.17067,
                    "sigRaw": true
                },
                {
                    "yr": 2012,
                    "q": 1,
                    "label": "2012 Q1",
                    "I": 0.45211,
                    "p": 0.0084,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2012,
                    "q": 2,
                    "label": "2012 Q2",
                    "I": 0.30852,
                    "p": 0.0712,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 3,
                    "label": "2012 Q3",
                    "I": 0.32494,
                    "p": 0.066,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 4,
                    "label": "2012 Q4",
                    "I": 0.41351,
                    "p": 0.0164,
                    "pBh": 0.14517,
                    "sigRaw": true
                },
                {
                    "yr": 2013,
                    "q": 1,
                    "label": "2013 Q1",
                    "I": 0.44616,
                    "p": 0.0102,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2013,
                    "q": 2,
                    "label": "2013 Q2",
                    "I": 0.31275,
                    "p": 0.0742,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 3,
                    "label": "2013 Q3",
                    "I": 0.31222,
                    "p": 0.0768,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 4,
                    "label": "2013 Q4",
                    "I": 0.41647,
                    "p": 0.0178,
                    "pBh": 0.14517,
                    "sigRaw": true
                },
                {
                    "yr": 2014,
                    "q": 1,
                    "label": "2014 Q1",
                    "I": 0.52664,
                    "p": 0.0028,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2014,
                    "q": 2,
                    "label": "2014 Q2",
                    "I": 0.30946,
                    "p": 0.0726,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 3,
                    "label": "2014 Q3",
                    "I": 0.27522,
                    "p": 0.1068,
                    "pBh": 0.27768,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 4,
                    "label": "2014 Q4",
                    "I": 0.40152,
                    "p": 0.0204,
                    "pBh": 0.14791,
                    "sigRaw": true
                },
                {
                    "yr": 2015,
                    "q": 1,
                    "label": "2015 Q1",
                    "I": 0.52343,
                    "p": 0.0066,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2015,
                    "q": 2,
                    "label": "2015 Q2",
                    "I": 0.30934,
                    "p": 0.0666,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 3,
                    "label": "2015 Q3",
                    "I": 0.29425,
                    "p": 0.0828,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 4,
                    "label": "2015 Q4",
                    "I": 0.4071,
                    "p": 0.0186,
                    "pBh": 0.14517,
                    "sigRaw": true
                },
                {
                    "yr": 2016,
                    "q": 1,
                    "label": "2016 Q1",
                    "I": 0.44287,
                    "p": 0.0138,
                    "pBh": 0.14245,
                    "sigRaw": true
                },
                {
                    "yr": 2016,
                    "q": 2,
                    "label": "2016 Q2",
                    "I": 0.30668,
                    "p": 0.0792,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 3,
                    "label": "2016 Q3",
                    "I": 0.31354,
                    "p": 0.0732,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 4,
                    "label": "2016 Q4",
                    "I": 0.34661,
                    "p": 0.0506,
                    "pBh": 0.23437,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 1,
                    "label": "2017 Q1",
                    "I": 0.46401,
                    "p": 0.0088,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2017,
                    "q": 2,
                    "label": "2017 Q2",
                    "I": 0.31038,
                    "p": 0.0702,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 3,
                    "label": "2017 Q3",
                    "I": 0.30656,
                    "p": 0.0782,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 4,
                    "label": "2017 Q4",
                    "I": 0.37001,
                    "p": 0.0302,
                    "pBh": 0.17571,
                    "sigRaw": true
                },
                {
                    "yr": 2018,
                    "q": 1,
                    "label": "2018 Q1",
                    "I": 0.4414,
                    "p": 0.0132,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2018,
                    "q": 2,
                    "label": "2018 Q2",
                    "I": 0.324,
                    "p": 0.066,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 3,
                    "label": "2018 Q3",
                    "I": 0.33518,
                    "p": 0.0588,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 4,
                    "label": "2018 Q4",
                    "I": 0.39835,
                    "p": 0.0198,
                    "pBh": 0.14791,
                    "sigRaw": true
                },
                {
                    "yr": 2019,
                    "q": 1,
                    "label": "2019 Q1",
                    "I": 0.44686,
                    "p": 0.0128,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2019,
                    "q": 2,
                    "label": "2019 Q2",
                    "I": 0.31097,
                    "p": 0.079,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 3,
                    "label": "2019 Q3",
                    "I": 0.34493,
                    "p": 0.0578,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 4,
                    "label": "2019 Q4",
                    "I": 0.4026,
                    "p": 0.0208,
                    "pBh": 0.14791,
                    "sigRaw": true
                },
                {
                    "yr": 2020,
                    "q": 1,
                    "label": "2020 Q1",
                    "I": 0.49423,
                    "p": 0.0054,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2020,
                    "q": 2,
                    "label": "2020 Q2",
                    "I": 0.34788,
                    "p": 0.0474,
                    "pBh": 0.23437,
                    "sigRaw": true
                },
                {
                    "yr": 2020,
                    "q": 3,
                    "label": "2020 Q3",
                    "I": 0.34327,
                    "p": 0.0564,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 4,
                    "label": "2020 Q4",
                    "I": 0.37188,
                    "p": 0.0364,
                    "pBh": 0.20285,
                    "sigRaw": true
                },
                {
                    "yr": 2021,
                    "q": 1,
                    "label": "2021 Q1",
                    "I": 0.45199,
                    "p": 0.0112,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2021,
                    "q": 2,
                    "label": "2021 Q2",
                    "I": 0.31696,
                    "p": 0.0638,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 3,
                    "label": "2021 Q3",
                    "I": 0.32407,
                    "p": 0.068,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 4,
                    "label": "2021 Q4",
                    "I": 0.40918,
                    "p": 0.0172,
                    "pBh": 0.14517,
                    "sigRaw": true
                },
                {
                    "yr": 2022,
                    "q": 1,
                    "label": "2022 Q1",
                    "I": 0.42884,
                    "p": 0.0132,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2022,
                    "q": 2,
                    "label": "2022 Q2",
                    "I": 0.30332,
                    "p": 0.0762,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 3,
                    "label": "2022 Q3",
                    "I": 0.31425,
                    "p": 0.071,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 4,
                    "label": "2022 Q4",
                    "I": 0.38963,
                    "p": 0.0258,
                    "pBh": 0.16816,
                    "sigRaw": true
                },
                {
                    "yr": 2023,
                    "q": 1,
                    "label": "2023 Q1",
                    "I": 0.4568,
                    "p": 0.0114,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2023,
                    "q": 2,
                    "label": "2023 Q2",
                    "I": 0.3306,
                    "p": 0.06,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 3,
                    "label": "2023 Q3",
                    "I": 0.36166,
                    "p": 0.0442,
                    "pBh": 0.22813,
                    "sigRaw": true
                },
                {
                    "yr": 2023,
                    "q": 4,
                    "label": "2023 Q4",
                    "I": 0.39079,
                    "p": 0.0288,
                    "pBh": 0.17067,
                    "sigRaw": true
                },
                {
                    "yr": 2024,
                    "q": 1,
                    "label": "2024 Q1",
                    "I": 0.48224,
                    "p": 0.0072,
                    "pBh": 0.1408,
                    "sigRaw": true
                },
                {
                    "yr": 2024,
                    "q": 2,
                    "label": "2024 Q2",
                    "I": 0.33938,
                    "p": 0.0614,
                    "pBh": 0.23943,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 3,
                    "label": "2024 Q3",
                    "I": 0.35062,
                    "p": 0.0534,
                    "pBh": 0.23733,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 4,
                    "label": "2024 Q4",
                    "I": 0.39299,
                    "p": 0.0224,
                    "pBh": 0.15387,
                    "sigRaw": true
                }
            ],
            "KNN3": [
                {
                    "yr": 2005,
                    "q": 1,
                    "label": "2005 Q1",
                    "I": 0.46225,
                    "p": 0.0044,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2005,
                    "q": 2,
                    "label": "2005 Q2",
                    "I": 0.2502,
                    "p": 0.0754,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 3,
                    "label": "2005 Q3",
                    "I": 0.22756,
                    "p": 0.097,
                    "pBh": 0.22014,
                    "sigRaw": false
                },
                {
                    "yr": 2005,
                    "q": 4,
                    "label": "2005 Q4",
                    "I": 0.35285,
                    "p": 0.0184,
                    "pBh": 0.13774,
                    "sigRaw": true
                },
                {
                    "yr": 2006,
                    "q": 1,
                    "label": "2006 Q1",
                    "I": 0.39634,
                    "p": 0.009,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2006,
                    "q": 2,
                    "label": "2006 Q2",
                    "I": 0.23866,
                    "p": 0.0836,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 3,
                    "label": "2006 Q3",
                    "I": 0.26477,
                    "p": 0.071,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2006,
                    "q": 4,
                    "label": "2006 Q4",
                    "I": 0.36041,
                    "p": 0.0274,
                    "pBh": 0.1472,
                    "sigRaw": true
                },
                {
                    "yr": 2007,
                    "q": 1,
                    "label": "2007 Q1",
                    "I": 0.41857,
                    "p": 0.0064,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2007,
                    "q": 2,
                    "label": "2007 Q2",
                    "I": 0.2801,
                    "p": 0.0512,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 3,
                    "label": "2007 Q3",
                    "I": 0.2529,
                    "p": 0.083,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2007,
                    "q": 4,
                    "label": "2007 Q4",
                    "I": 0.36302,
                    "p": 0.0164,
                    "pBh": 0.13774,
                    "sigRaw": true
                },
                {
                    "yr": 2008,
                    "q": 1,
                    "label": "2008 Q1",
                    "I": 0.41667,
                    "p": 0.0066,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2008,
                    "q": 2,
                    "label": "2008 Q2",
                    "I": 0.23517,
                    "p": 0.0806,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 3,
                    "label": "2008 Q3",
                    "I": 0.26725,
                    "p": 0.0708,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2008,
                    "q": 4,
                    "label": "2008 Q4",
                    "I": 0.35227,
                    "p": 0.019,
                    "pBh": 0.13774,
                    "sigRaw": true
                },
                {
                    "yr": 2009,
                    "q": 1,
                    "label": "2009 Q1",
                    "I": 0.41372,
                    "p": 0.0086,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2009,
                    "q": 2,
                    "label": "2009 Q2",
                    "I": 0.27119,
                    "p": 0.0556,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 3,
                    "label": "2009 Q3",
                    "I": 0.2596,
                    "p": 0.0776,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2009,
                    "q": 4,
                    "label": "2009 Q4",
                    "I": 0.41216,
                    "p": 0.009,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2010,
                    "q": 1,
                    "label": "2010 Q1",
                    "I": 0.44646,
                    "p": 0.0048,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2010,
                    "q": 2,
                    "label": "2010 Q2",
                    "I": 0.29566,
                    "p": 0.0534,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 3,
                    "label": "2010 Q3",
                    "I": 0.24644,
                    "p": 0.0786,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2010,
                    "q": 4,
                    "label": "2010 Q4",
                    "I": 0.33518,
                    "p": 0.0272,
                    "pBh": 0.1472,
                    "sigRaw": true
                },
                {
                    "yr": 2011,
                    "q": 1,
                    "label": "2011 Q1",
                    "I": 0.47642,
                    "p": 0.003,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2011,
                    "q": 2,
                    "label": "2011 Q2",
                    "I": 0.24997,
                    "p": 0.0764,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 3,
                    "label": "2011 Q3",
                    "I": 0.27172,
                    "p": 0.0736,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2011,
                    "q": 4,
                    "label": "2011 Q4",
                    "I": 0.33821,
                    "p": 0.0262,
                    "pBh": 0.14709,
                    "sigRaw": true
                },
                {
                    "yr": 2012,
                    "q": 1,
                    "label": "2012 Q1",
                    "I": 0.40353,
                    "p": 0.0102,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2012,
                    "q": 2,
                    "label": "2012 Q2",
                    "I": 0.26112,
                    "p": 0.0692,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 3,
                    "label": "2012 Q3",
                    "I": 0.29205,
                    "p": 0.0544,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2012,
                    "q": 4,
                    "label": "2012 Q4",
                    "I": 0.37725,
                    "p": 0.016,
                    "pBh": 0.13774,
                    "sigRaw": true
                },
                {
                    "yr": 2013,
                    "q": 1,
                    "label": "2013 Q1",
                    "I": 0.39589,
                    "p": 0.011,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2013,
                    "q": 2,
                    "label": "2013 Q2",
                    "I": 0.2537,
                    "p": 0.0794,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 3,
                    "label": "2013 Q3",
                    "I": 0.27968,
                    "p": 0.0664,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2013,
                    "q": 4,
                    "label": "2013 Q4",
                    "I": 0.36306,
                    "p": 0.0192,
                    "pBh": 0.13774,
                    "sigRaw": true
                },
                {
                    "yr": 2014,
                    "q": 1,
                    "label": "2014 Q1",
                    "I": 0.48151,
                    "p": 0.0036,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2014,
                    "q": 2,
                    "label": "2014 Q2",
                    "I": 0.24786,
                    "p": 0.0818,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 3,
                    "label": "2014 Q3",
                    "I": 0.23867,
                    "p": 0.0916,
                    "pBh": 0.21396,
                    "sigRaw": false
                },
                {
                    "yr": 2014,
                    "q": 4,
                    "label": "2014 Q4",
                    "I": 0.35094,
                    "p": 0.0208,
                    "pBh": 0.13867,
                    "sigRaw": true
                },
                {
                    "yr": 2015,
                    "q": 1,
                    "label": "2015 Q1",
                    "I": 0.48613,
                    "p": 0.0026,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2015,
                    "q": 2,
                    "label": "2015 Q2",
                    "I": 0.24162,
                    "p": 0.0774,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 3,
                    "label": "2015 Q3",
                    "I": 0.25483,
                    "p": 0.084,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2015,
                    "q": 4,
                    "label": "2015 Q4",
                    "I": 0.36316,
                    "p": 0.0192,
                    "pBh": 0.13774,
                    "sigRaw": true
                },
                {
                    "yr": 2016,
                    "q": 1,
                    "label": "2016 Q1",
                    "I": 0.3601,
                    "p": 0.0192,
                    "pBh": 0.13774,
                    "sigRaw": true
                },
                {
                    "yr": 2016,
                    "q": 2,
                    "label": "2016 Q2",
                    "I": 0.25036,
                    "p": 0.0778,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 3,
                    "label": "2016 Q3",
                    "I": 0.27993,
                    "p": 0.0688,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2016,
                    "q": 4,
                    "label": "2016 Q4",
                    "I": 0.28898,
                    "p": 0.0464,
                    "pBh": 0.20364,
                    "sigRaw": true
                },
                {
                    "yr": 2017,
                    "q": 1,
                    "label": "2017 Q1",
                    "I": 0.4087,
                    "p": 0.0096,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2017,
                    "q": 2,
                    "label": "2017 Q2",
                    "I": 0.23296,
                    "p": 0.0914,
                    "pBh": 0.21396,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 3,
                    "label": "2017 Q3",
                    "I": 0.265,
                    "p": 0.0668,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2017,
                    "q": 4,
                    "label": "2017 Q4",
                    "I": 0.31234,
                    "p": 0.0384,
                    "pBh": 0.1834,
                    "sigRaw": true
                },
                {
                    "yr": 2018,
                    "q": 1,
                    "label": "2018 Q1",
                    "I": 0.36519,
                    "p": 0.0146,
                    "pBh": 0.13774,
                    "sigRaw": true
                },
                {
                    "yr": 2018,
                    "q": 2,
                    "label": "2018 Q2",
                    "I": 0.25767,
                    "p": 0.0728,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 3,
                    "label": "2018 Q3",
                    "I": 0.29983,
                    "p": 0.056,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2018,
                    "q": 4,
                    "label": "2018 Q4",
                    "I": 0.3464,
                    "p": 0.0226,
                    "pBh": 0.14154,
                    "sigRaw": true
                },
                {
                    "yr": 2019,
                    "q": 1,
                    "label": "2019 Q1",
                    "I": 0.39958,
                    "p": 0.0128,
                    "pBh": 0.13653,
                    "sigRaw": true
                },
                {
                    "yr": 2019,
                    "q": 2,
                    "label": "2019 Q2",
                    "I": 0.25244,
                    "p": 0.0888,
                    "pBh": 0.21206,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 3,
                    "label": "2019 Q3",
                    "I": 0.30861,
                    "p": 0.0538,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2019,
                    "q": 4,
                    "label": "2019 Q4",
                    "I": 0.35053,
                    "p": 0.0214,
                    "pBh": 0.13952,
                    "sigRaw": true
                },
                {
                    "yr": 2020,
                    "q": 1,
                    "label": "2020 Q1",
                    "I": 0.44139,
                    "p": 0.0038,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2020,
                    "q": 2,
                    "label": "2020 Q2",
                    "I": 0.30681,
                    "p": 0.0416,
                    "pBh": 0.19293,
                    "sigRaw": true
                },
                {
                    "yr": 2020,
                    "q": 3,
                    "label": "2020 Q3",
                    "I": 0.31184,
                    "p": 0.051,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2020,
                    "q": 4,
                    "label": "2020 Q4",
                    "I": 0.32192,
                    "p": 0.0354,
                    "pBh": 0.17428,
                    "sigRaw": true
                },
                {
                    "yr": 2021,
                    "q": 1,
                    "label": "2021 Q1",
                    "I": 0.38843,
                    "p": 0.0158,
                    "pBh": 0.13774,
                    "sigRaw": true
                },
                {
                    "yr": 2021,
                    "q": 2,
                    "label": "2021 Q2",
                    "I": 0.25739,
                    "p": 0.073,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 3,
                    "label": "2021 Q3",
                    "I": 0.29546,
                    "p": 0.0562,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2021,
                    "q": 4,
                    "label": "2021 Q4",
                    "I": 0.36669,
                    "p": 0.0204,
                    "pBh": 0.13867,
                    "sigRaw": true
                },
                {
                    "yr": 2022,
                    "q": 1,
                    "label": "2022 Q1",
                    "I": 0.37071,
                    "p": 0.0172,
                    "pBh": 0.13774,
                    "sigRaw": true
                },
                {
                    "yr": 2022,
                    "q": 2,
                    "label": "2022 Q2",
                    "I": 0.23461,
                    "p": 0.0904,
                    "pBh": 0.21396,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 3,
                    "label": "2022 Q3",
                    "I": 0.27403,
                    "p": 0.0666,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2022,
                    "q": 4,
                    "label": "2022 Q4",
                    "I": 0.33244,
                    "p": 0.0314,
                    "pBh": 0.16206,
                    "sigRaw": true
                },
                {
                    "yr": 2023,
                    "q": 1,
                    "label": "2023 Q1",
                    "I": 0.38478,
                    "p": 0.0116,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2023,
                    "q": 2,
                    "label": "2023 Q2",
                    "I": 0.25714,
                    "p": 0.0822,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2023,
                    "q": 3,
                    "label": "2023 Q3",
                    "I": 0.32395,
                    "p": 0.0438,
                    "pBh": 0.20023,
                    "sigRaw": true
                },
                {
                    "yr": 2023,
                    "q": 4,
                    "label": "2023 Q4",
                    "I": 0.33776,
                    "p": 0.0328,
                    "pBh": 0.1666,
                    "sigRaw": true
                },
                {
                    "yr": 2024,
                    "q": 1,
                    "label": "2024 Q1",
                    "I": 0.419,
                    "p": 0.0086,
                    "pBh": 0.13486,
                    "sigRaw": true
                },
                {
                    "yr": 2024,
                    "q": 2,
                    "label": "2024 Q2",
                    "I": 0.29212,
                    "p": 0.0632,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 3,
                    "label": "2024 Q3",
                    "I": 0.32012,
                    "p": 0.051,
                    "pBh": 0.20364,
                    "sigRaw": false
                },
                {
                    "yr": 2024,
                    "q": 4,
                    "label": "2024 Q4",
                    "I": 0.34399,
                    "p": 0.023,
                    "pBh": 0.14154,
                    "sigRaw": true
                }
            ]
        }
    },
    "lisaMap2023Q1": {
        "KNN2": {
            "rainfall": {
                "BARMM": {
                    "region": "BARMM",
                    "localI": 0.029,
                    "z": 0.3211,
                    "p": 0.906,
                    "pBh": 0.9664,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "CAR": {
                    "region": "CAR",
                    "localI": 1.0047,
                    "z": 1.4941,
                    "p": 0.0334,
                    "pBh": 0.178133,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION I": {
                    "region": "REGION I",
                    "localI": 1.0653,
                    "z": 1.7058,
                    "p": 0.0106,
                    "pBh": 0.1408,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION II": {
                    "region": "REGION II",
                    "localI": 0.8553,
                    "z": 1.619,
                    "p": 0.0176,
                    "pBh": 0.1408,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION III": {
                    "region": "REGION III",
                    "localI": 0.6456,
                    "z": 1.0928,
                    "p": 0.1782,
                    "pBh": 0.4752,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION IV-A CALABARZON": {
                    "region": "REGION IV-A CALABARZON",
                    "localI": 0.1996,
                    "z": 1.1184,
                    "p": 0.177,
                    "pBh": 0.4752,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION IV-B MIMAROPA": {
                    "region": "REGION IV-B MIMAROPA",
                    "localI": -0.0393,
                    "z": -0.0148,
                    "p": 0.886,
                    "pBh": 0.9664,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION V": {
                    "region": "REGION V",
                    "localI": 0.388,
                    "z": 0.7831,
                    "p": 0.4124,
                    "pBh": 0.733156,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION VI": {
                    "region": "REGION VI",
                    "localI": 0.1651,
                    "z": 0.642,
                    "p": 0.6238,
                    "pBh": 0.907345,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION VII": {
                    "region": "REGION VII",
                    "localI": -0.1773,
                    "z": -1.9616,
                    "p": 0.0788,
                    "pBh": 0.3152,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION VIII": {
                    "region": "REGION VIII",
                    "localI": 0.5242,
                    "z": 0.6413,
                    "p": 0.3728,
                    "pBh": 0.733156,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION IX": {
                    "region": "REGION IX",
                    "localI": 0.0087,
                    "z": 0.2078,
                    "p": 0.9734,
                    "pBh": 0.9734,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION X": {
                    "region": "REGION X",
                    "localI": 0.0775,
                    "z": 1.2085,
                    "p": 0.25,
                    "pBh": 0.571429,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION XI": {
                    "region": "REGION XI",
                    "localI": -0.0768,
                    "z": -0.1109,
                    "p": 0.856,
                    "pBh": 0.9664,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION XII": {
                    "region": "REGION XII",
                    "localI": -0.0554,
                    "z": -0.2142,
                    "p": 0.7538,
                    "pBh": 0.9664,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION XIII": {
                    "region": "REGION XIII",
                    "localI": -0.0406,
                    "z": 0.3391,
                    "p": 0.6122,
                    "pBh": 0.907345,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                }
            },
            "rice": {
                "BARMM": {
                    "region": "BARMM",
                    "localI": -0.0025,
                    "z": -0.0119,
                    "p": 0.8262,
                    "pBh": 0.9842,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "CAR": {
                    "region": "CAR",
                    "localI": -0.9489,
                    "z": -1.0797,
                    "p": 0.2978,
                    "pBh": 0.95296,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION I": {
                    "region": "REGION I",
                    "localI": 0.0978,
                    "z": 1.5846,
                    "p": 0.1596,
                    "pBh": 0.8688,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION II": {
                    "region": "REGION II",
                    "localI": -0.8086,
                    "z": -0.6246,
                    "p": 0.5702,
                    "pBh": 0.9842,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION III": {
                    "region": "REGION III",
                    "localI": -0.944,
                    "z": -0.4,
                    "p": 0.811,
                    "pBh": 0.9842,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION IV-A CALABARZON": {
                    "region": "REGION IV-A CALABARZON",
                    "localI": -1.0191,
                    "z": -1.5336,
                    "p": 0.1484,
                    "pBh": 0.8688,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION IV-B MIMAROPA": {
                    "region": "REGION IV-B MIMAROPA",
                    "localI": -0.0238,
                    "z": -0.3359,
                    "p": 0.7006,
                    "pBh": 0.9842,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION V": {
                    "region": "REGION V",
                    "localI": 0.0126,
                    "z": 0.2,
                    "p": 0.9832,
                    "pBh": 0.9842,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION VI": {
                    "region": "REGION VI",
                    "localI": -0.8274,
                    "z": -0.6252,
                    "p": 0.5826,
                    "pBh": 0.9842,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION VII": {
                    "region": "REGION VII",
                    "localI": 0.0342,
                    "z": 0.19,
                    "p": 0.9232,
                    "pBh": 0.9842,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION VIII": {
                    "region": "REGION VIII",
                    "localI": 0.0851,
                    "z": 0.7059,
                    "p": 0.5842,
                    "pBh": 0.9842,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION IX": {
                    "region": "REGION IX",
                    "localI": 0.0232,
                    "z": 0.1368,
                    "p": 0.9842,
                    "pBh": 0.9842,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION X": {
                    "region": "REGION X",
                    "localI": 0.2432,
                    "z": 1.2233,
                    "p": 0.2172,
                    "pBh": 0.8688,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION XI": {
                    "region": "REGION XI",
                    "localI": 0.0124,
                    "z": 0.1011,
                    "p": 0.9196,
                    "pBh": 0.9842,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION XII": {
                    "region": "REGION XII",
                    "localI": -0.1727,
                    "z": -0.74,
                    "p": 0.525,
                    "pBh": 0.9842,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION XIII": {
                    "region": "REGION XIII",
                    "localI": 0.7636,
                    "z": 1.1045,
                    "p": 0.176,
                    "pBh": 0.8688,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                }
            },
            "tmax": {
                "BARMM": {
                    "region": "BARMM",
                    "localI": 0.0165,
                    "z": 0.6068,
                    "p": 0.508,
                    "pBh": 0.9152,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "CAR": {
                    "region": "CAR",
                    "localI": 0.1032,
                    "z": 0.4342,
                    "p": 0.4918,
                    "pBh": 0.9152,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION I": {
                    "region": "REGION I",
                    "localI": -1.6333,
                    "z": -1.7106,
                    "p": 0.1212,
                    "pBh": 0.9152,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION II": {
                    "region": "REGION II",
                    "localI": 0.9312,
                    "z": 1.0288,
                    "p": 0.2748,
                    "pBh": 0.9152,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION III": {
                    "region": "REGION III",
                    "localI": 0.9936,
                    "z": 1.2975,
                    "p": 0.1638,
                    "pBh": 0.9152,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION IV-A CALABARZON": {
                    "region": "REGION IV-A CALABARZON",
                    "localI": 0.0534,
                    "z": 1.0354,
                    "p": 0.2608,
                    "pBh": 0.9152,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION IV-B MIMAROPA": {
                    "region": "REGION IV-B MIMAROPA",
                    "localI": 0.0758,
                    "z": 0.4915,
                    "p": 0.6556,
                    "pBh": 0.9152,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION V": {
                    "region": "REGION V",
                    "localI": 0.0703,
                    "z": 0.4441,
                    "p": 0.6578,
                    "pBh": 0.9152,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION VI": {
                    "region": "REGION VI",
                    "localI": 0.1316,
                    "z": 0.3889,
                    "p": 0.6864,
                    "pBh": 0.9152,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION VII": {
                    "region": "REGION VII",
                    "localI": 0.0033,
                    "z": 0.0572,
                    "p": 0.945,
                    "pBh": 0.945,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION VIII": {
                    "region": "REGION VIII",
                    "localI": 0.0777,
                    "z": 0.3224,
                    "p": 0.8152,
                    "pBh": 0.92096,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION IX": {
                    "region": "REGION IX",
                    "localI": -0.1574,
                    "z": -0.3558,
                    "p": 0.6662,
                    "pBh": 0.9152,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION X": {
                    "region": "REGION X",
                    "localI": -0.216,
                    "z": -0.3309,
                    "p": 0.8634,
                    "pBh": 0.92096,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION XI": {
                    "region": "REGION XI",
                    "localI": 0.0731,
                    "z": 0.5559,
                    "p": 0.5264,
                    "pBh": 0.9152,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION XII": {
                    "region": "REGION XII",
                    "localI": -0.0272,
                    "z": -0.2248,
                    "p": 0.767,
                    "pBh": 0.92096,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION XIII": {
                    "region": "REGION XIII",
                    "localI": -0.0748,
                    "z": -0.5176,
                    "p": 0.5614,
                    "pBh": 0.9152,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                }
            },
            "tmin": {
                "BARMM": {
                    "region": "BARMM",
                    "localI": 0.0674,
                    "z": 0.3544,
                    "p": 0.951,
                    "pBh": 0.951,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "CAR": {
                    "region": "CAR",
                    "localI": 2.2905,
                    "z": 2.0262,
                    "p": 0.0968,
                    "pBh": 0.30976,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION I": {
                    "region": "REGION I",
                    "localI": 0.1486,
                    "z": 2.5111,
                    "p": 0.0452,
                    "pBh": 0.30976,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION II": {
                    "region": "REGION II",
                    "localI": 2.2237,
                    "z": 2.3555,
                    "p": 0.0882,
                    "pBh": 0.30976,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION III": {
                    "region": "REGION III",
                    "localI": -0.0365,
                    "z": -0.2372,
                    "p": 0.9502,
                    "pBh": 0.951,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION IV-A CALABARZON": {
                    "region": "REGION IV-A CALABARZON",
                    "localI": 0.12,
                    "z": 0.3953,
                    "p": 0.901,
                    "pBh": 0.951,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION IV-B MIMAROPA": {
                    "region": "REGION IV-B MIMAROPA",
                    "localI": 0.5113,
                    "z": 1.3016,
                    "p": 0.1182,
                    "pBh": 0.3152,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION V": {
                    "region": "REGION V",
                    "localI": 0.7639,
                    "z": 1.2173,
                    "p": 0.0944,
                    "pBh": 0.30976,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION VI": {
                    "region": "REGION VI",
                    "localI": 0.5673,
                    "z": 1.1643,
                    "p": 0.183,
                    "pBh": 0.418286,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION VII": {
                    "region": "REGION VII",
                    "localI": 0.2414,
                    "z": 0.6656,
                    "p": 0.582,
                    "pBh": 0.94784,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION VIII": {
                    "region": "REGION VIII",
                    "localI": 0.7993,
                    "z": 1.3733,
                    "p": 0.0164,
                    "pBh": 0.2624,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION IX": {
                    "region": "REGION IX",
                    "localI": -0.2337,
                    "z": -0.4262,
                    "p": 0.5924,
                    "pBh": 0.94784,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION X": {
                    "region": "REGION X",
                    "localI": -0.2793,
                    "z": -0.5597,
                    "p": 0.6926,
                    "pBh": 0.951,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION XI": {
                    "region": "REGION XI",
                    "localI": 0.1287,
                    "z": 0.8482,
                    "p": 0.3708,
                    "pBh": 0.7416,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION XII": {
                    "region": "REGION XII",
                    "localI": 0.0048,
                    "z": 0.087,
                    "p": 0.8316,
                    "pBh": 0.951,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION XIII": {
                    "region": "REGION XIII",
                    "localI": -0.0086,
                    "z": 0.0262,
                    "p": 0.8304,
                    "pBh": 0.951,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                }
            }
        },
        "KNN3": {
            "rainfall": {
                "BARMM": {
                    "region": "BARMM",
                    "localI": -0.0075,
                    "z": -0.0911,
                    "p": 0.8154,
                    "pBh": 0.931886,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "CAR": {
                    "region": "CAR",
                    "localI": 0.9779,
                    "z": 1.7673,
                    "p": 0.0086,
                    "pBh": 0.045867,
                    "quadrant": "Low-Low",
                    "sigBh": true,
                    "category": "BH-significant Low-Low"
                },
                "REGION I": {
                    "region": "REGION I",
                    "localI": 1.0653,
                    "z": 1.737,
                    "p": 0.0082,
                    "pBh": 0.045867,
                    "quadrant": "Low-Low",
                    "sigBh": true,
                    "category": "BH-significant Low-Low"
                },
                "REGION II": {
                    "region": "REGION II",
                    "localI": 0.8025,
                    "z": 1.8519,
                    "p": 0.0066,
                    "pBh": 0.045867,
                    "quadrant": "Low-Low",
                    "sigBh": true,
                    "category": "BH-significant Low-Low"
                },
                "REGION III": {
                    "region": "REGION III",
                    "localI": 0.7281,
                    "z": 1.6948,
                    "p": 0.0244,
                    "pBh": 0.0976,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION IV-A CALABARZON": {
                    "region": "REGION IV-A CALABARZON",
                    "localI": 0.0656,
                    "z": 0.4574,
                    "p": 0.7566,
                    "pBh": 0.9312,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION IV-B MIMAROPA": {
                    "region": "REGION IV-B MIMAROPA",
                    "localI": -0.0393,
                    "z": -0.0155,
                    "p": 0.8864,
                    "pBh": 0.945493,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION V": {
                    "region": "REGION V",
                    "localI": 0.0661,
                    "z": 0.2597,
                    "p": 0.7224,
                    "pBh": 0.9312,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION VI": {
                    "region": "REGION VI",
                    "localI": -0.1533,
                    "z": -0.7514,
                    "p": 0.4334,
                    "pBh": 0.770489,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION VII": {
                    "region": "REGION VII",
                    "localI": -0.1773,
                    "z": -1.9803,
                    "p": 0.079,
                    "pBh": 0.2528,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION VIII": {
                    "region": "REGION VIII",
                    "localI": 0.1381,
                    "z": 0.3887,
                    "p": 0.567,
                    "pBh": 0.9072,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION IX": {
                    "region": "REGION IX",
                    "localI": 0.0087,
                    "z": 0.2105,
                    "p": 0.981,
                    "pBh": 0.981,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION X": {
                    "region": "REGION X",
                    "localI": 0.0775,
                    "z": 1.2363,
                    "p": 0.2364,
                    "pBh": 0.540343,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION XI": {
                    "region": "REGION XI",
                    "localI": 0.3733,
                    "z": 1.2594,
                    "p": 0.2256,
                    "pBh": 0.540343,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION XII": {
                    "region": "REGION XII",
                    "localI": -0.0554,
                    "z": -0.2327,
                    "p": 0.7434,
                    "pBh": 0.9312,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION XIII": {
                    "region": "REGION XIII",
                    "localI": 0.5487,
                    "z": 0.9002,
                    "p": 0.3574,
                    "pBh": 0.7148,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                }
            },
            "rice": {
                "BARMM": {
                    "region": "BARMM",
                    "localI": 0.029,
                    "z": 0.3746,
                    "p": 0.8354,
                    "pBh": 0.954743,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "CAR": {
                    "region": "CAR",
                    "localI": -1.5708,
                    "z": -2.2459,
                    "p": 0.0452,
                    "pBh": 0.7232,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION I": {
                    "region": "REGION I",
                    "localI": 0.0978,
                    "z": 1.5837,
                    "p": 0.1586,
                    "pBh": 0.73856,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION II": {
                    "region": "REGION II",
                    "localI": 0.7082,
                    "z": 1.0147,
                    "p": 0.338,
                    "pBh": 0.901333,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION III": {
                    "region": "REGION III",
                    "localI": -0.2401,
                    "z": 0.1527,
                    "p": 0.8252,
                    "pBh": 0.954743,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION IV-A CALABARZON": {
                    "region": "REGION IV-A CALABARZON",
                    "localI": -0.6535,
                    "z": -1.1995,
                    "p": 0.2308,
                    "pBh": 0.73856,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION IV-B MIMAROPA": {
                    "region": "REGION IV-B MIMAROPA",
                    "localI": -0.0238,
                    "z": -0.3458,
                    "p": 0.6898,
                    "pBh": 0.954743,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION V": {
                    "region": "REGION V",
                    "localI": -0.0091,
                    "z": -0.1896,
                    "p": 0.7866,
                    "pBh": 0.954743,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION VI": {
                    "region": "REGION VI",
                    "localI": -0.5144,
                    "z": -0.473,
                    "p": 0.743,
                    "pBh": 0.954743,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION VII": {
                    "region": "REGION VII",
                    "localI": 0.0342,
                    "z": 0.2082,
                    "p": 0.9038,
                    "pBh": 0.964053,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION VIII": {
                    "region": "REGION VIII",
                    "localI": -0.031,
                    "z": -0.2914,
                    "p": 0.723,
                    "pBh": 0.954743,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION IX": {
                    "region": "REGION IX",
                    "localI": 0.0232,
                    "z": 0.1329,
                    "p": 0.998,
                    "pBh": 0.998,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION X": {
                    "region": "REGION X",
                    "localI": 0.2432,
                    "z": 1.2366,
                    "p": 0.2104,
                    "pBh": 0.73856,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION XI": {
                    "region": "REGION XI",
                    "localI": 0.207,
                    "z": 0.7018,
                    "p": 0.5508,
                    "pBh": 0.954743,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION XII": {
                    "region": "REGION XII",
                    "localI": -0.1727,
                    "z": -0.7413,
                    "p": 0.5252,
                    "pBh": 0.954743,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION XIII": {
                    "region": "REGION XIII",
                    "localI": 0.7462,
                    "z": 1.3115,
                    "p": 0.122,
                    "pBh": 0.73856,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                }
            },
            "tmax": {
                "BARMM": {
                    "region": "BARMM",
                    "localI": 0.0086,
                    "z": 0.3785,
                    "p": 0.8358,
                    "pBh": 0.909013,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "CAR": {
                    "region": "CAR",
                    "localI": -1.0234,
                    "z": -0.4656,
                    "p": 0.6032,
                    "pBh": 0.909013,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION I": {
                    "region": "REGION I",
                    "localI": -1.6333,
                    "z": -1.7168,
                    "p": 0.116,
                    "pBh": 0.909013,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION II": {
                    "region": "REGION II",
                    "localI": -0.0436,
                    "z": 0.1529,
                    "p": 0.6348,
                    "pBh": 0.909013,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION III": {
                    "region": "REGION III",
                    "localI": -0.8206,
                    "z": -1.2185,
                    "p": 0.2334,
                    "pBh": 0.909013,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION IV-A CALABARZON": {
                    "region": "REGION IV-A CALABARZON",
                    "localI": 0.041,
                    "z": 0.9549,
                    "p": 0.3274,
                    "pBh": 0.909013,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION IV-B MIMAROPA": {
                    "region": "REGION IV-B MIMAROPA",
                    "localI": 0.0758,
                    "z": 0.486,
                    "p": 0.6644,
                    "pBh": 0.909013,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION V": {
                    "region": "REGION V",
                    "localI": 0.0687,
                    "z": 0.6112,
                    "p": 0.5818,
                    "pBh": 0.909013,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION VI": {
                    "region": "REGION VI",
                    "localI": 0.1396,
                    "z": 0.5943,
                    "p": 0.5758,
                    "pBh": 0.909013,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION VII": {
                    "region": "REGION VII",
                    "localI": 0.0033,
                    "z": 0.0671,
                    "p": 0.9518,
                    "pBh": 0.9518,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION VIII": {
                    "region": "REGION VIII",
                    "localI": 0.1109,
                    "z": 0.5796,
                    "p": 0.575,
                    "pBh": 0.909013,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION IX": {
                    "region": "REGION IX",
                    "localI": -0.1574,
                    "z": -0.3485,
                    "p": 0.6674,
                    "pBh": 0.909013,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION X": {
                    "region": "REGION X",
                    "localI": -0.216,
                    "z": -0.334,
                    "p": 0.8522,
                    "pBh": 0.909013,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION XI": {
                    "region": "REGION XI",
                    "localI": 0.0257,
                    "z": 0.2832,
                    "p": 0.7386,
                    "pBh": 0.909013,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION XII": {
                    "region": "REGION XII",
                    "localI": -0.0272,
                    "z": -0.22,
                    "p": 0.758,
                    "pBh": 0.909013,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION XIII": {
                    "region": "REGION XIII",
                    "localI": -0.0619,
                    "z": -0.5141,
                    "p": 0.5672,
                    "pBh": 0.909013,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                }
            },
            "tmin": {
                "BARMM": {
                    "region": "BARMM",
                    "localI": 0.0246,
                    "z": 0.1763,
                    "p": 0.9906,
                    "pBh": 0.9906,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "CAR": {
                    "region": "CAR",
                    "localI": 1.7173,
                    "z": 1.9808,
                    "p": 0.083,
                    "pBh": 0.1984,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION I": {
                    "region": "REGION I",
                    "localI": 0.1486,
                    "z": 2.5821,
                    "p": 0.043,
                    "pBh": 0.1984,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION II": {
                    "region": "REGION II",
                    "localI": 1.582,
                    "z": 2.1764,
                    "p": 0.068,
                    "pBh": 0.1984,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION III": {
                    "region": "REGION III",
                    "localI": 0.1991,
                    "z": 1.9686,
                    "p": 0.0868,
                    "pBh": 0.1984,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION IV-A CALABARZON": {
                    "region": "REGION IV-A CALABARZON",
                    "localI": 0.2282,
                    "z": 0.882,
                    "p": 0.3874,
                    "pBh": 0.688711,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION IV-B MIMAROPA": {
                    "region": "REGION IV-B MIMAROPA",
                    "localI": 0.5113,
                    "z": 1.3017,
                    "p": 0.118,
                    "pBh": 0.236,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION V": {
                    "region": "REGION V",
                    "localI": 0.6652,
                    "z": 1.5,
                    "p": 0.0506,
                    "pBh": 0.1984,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION VI": {
                    "region": "REGION VI",
                    "localI": 0.6137,
                    "z": 1.7908,
                    "p": 0.01,
                    "pBh": 0.1312,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION VII": {
                    "region": "REGION VII",
                    "localI": 0.2414,
                    "z": 0.6592,
                    "p": 0.5874,
                    "pBh": 0.862545,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION VIII": {
                    "region": "REGION VIII",
                    "localI": 0.7434,
                    "z": 1.5747,
                    "p": 0.0164,
                    "pBh": 0.1312,
                    "quadrant": "High-High",
                    "sigBh": false,
                    "category": "High-High"
                },
                "REGION IX": {
                    "region": "REGION IX",
                    "localI": -0.2337,
                    "z": -0.4314,
                    "p": 0.593,
                    "pBh": 0.862545,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                },
                "REGION X": {
                    "region": "REGION X",
                    "localI": -0.2793,
                    "z": -0.5573,
                    "p": 0.693,
                    "pBh": 0.894769,
                    "quadrant": "Low-High",
                    "sigBh": false,
                    "category": "Low-High"
                },
                "REGION XI": {
                    "region": "REGION XI",
                    "localI": 0.0262,
                    "z": 0.2583,
                    "p": 0.727,
                    "pBh": 0.894769,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION XII": {
                    "region": "REGION XII",
                    "localI": 0.0048,
                    "z": 0.055,
                    "p": 0.8444,
                    "pBh": 0.900693,
                    "quadrant": "Low-Low",
                    "sigBh": false,
                    "category": "Low-Low (not BH-significant)"
                },
                "REGION XIII": {
                    "region": "REGION XIII",
                    "localI": -0.0363,
                    "z": -0.0905,
                    "p": 0.8016,
                    "pBh": 0.900693,
                    "quadrant": "High-Low",
                    "sigBh": false,
                    "category": "High-Low"
                }
            }
        }
    }
};
