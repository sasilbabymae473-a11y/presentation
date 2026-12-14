/**
 * SOP 5 Data: Quarterly Climate-Rice Panel Fixed Effects & Distributed-Lag Model (2005-2024)
 * Extracted directly from SOP5_Final_Thesis_Report_2005_2024.html & SOP5_RESULTS CSVs
 */
window.SOP5_DATA = {
    "tables": [
        {
            "caption": "",
            "headers": [
                "Source",
                "Variable",
                "Measurement"
            ],
            "rows": [
                [
                    "Philippine Statistics Authority (PSA)",
                    "Rice production",
                    "Metric tons"
                ],
                [
                    "CHIRPS",
                    "Rainfall",
                    "Millimetres"
                ],
                [
                    "AgERA5",
                    "TMAX and TMIN",
                    "Degrees Celsius"
                ]
            ]
        },
        {
            "caption": "Table 3.1. Descriptive statistics for the SOP5 panel",
            "headers": [
                "Variable",
                "N",
                "Minimum",
                "Q1",
                "Median",
                "Mean",
                "Q3",
                "Maximum",
                "SD"
            ],
            "rows": [
                [
                    "Rice production (MT)",
                    "1280",
                    "13025.0000",
                    "113627.5000",
                    "180398.0000",
                    "279875.4757",
                    "330186.2500",
                    "1707242.0000",
                    "281369.5761"
                ],
                [
                    "Rainfall (mm)",
                    "1280",
                    "10.6724",
                    "471.1616",
                    "683.5650",
                    "719.6694",
                    "926.1523",
                    "3120.4094",
                    "398.7208"
                ],
                [
                    "TMAX (degrees C)",
                    "1280",
                    "22.9124",
                    "27.3187",
                    "27.9552",
                    "27.9316",
                    "28.7527",
                    "31.8068",
                    "1.3282"
                ],
                [
                    "TMIN (degrees C)",
                    "1280",
                    "16.1074",
                    "21.8410",
                    "22.9714",
                    "22.6174",
                    "23.6659",
                    "25.4931",
                    "1.5524"
                ]
            ]
        },
        {
            "caption": "Table 3.2. Quarterly means across the 16 analytical regions",
            "headers": [
                "quarter",
                "Observations",
                "Mean_Rice_MT",
                "Mean_Rainfall_mm",
                "Mean_TMAX",
                "Mean_TMIN"
            ],
            "rows": [
                [
                    "Q1",
                    "320",
                    "259421.2",
                    "452.1472",
                    "27.1781",
                    "21.7075"
                ],
                [
                    "Q2",
                    "320",
                    "232059.1",
                    "613.7293",
                    "29.0035",
                    "23.1534"
                ],
                [
                    "Q3",
                    "320",
                    "202980.7",
                    "970.9940",
                    "28.1346",
                    "23.1387"
                ],
                [
                    "Q4",
                    "320",
                    "425040.9",
                    "841.8072",
                    "27.4103",
                    "22.4701"
                ]
            ]
        },
        {
            "caption": "Table 3.3. Within-region Pearson correlation coefficients",
            "headers": [
                "Variable",
                "log_rice",
                "rainfall",
                "tmax",
                "tmin"
            ],
            "rows": [
                [
                    "log_rice",
                    "1.0000",
                    "-0.1478",
                    "-0.1962",
                    "-0.1891"
                ],
                [
                    "rainfall",
                    "-0.1478",
                    "1.0000",
                    "-0.1324",
                    "0.3368"
                ],
                [
                    "tmax",
                    "-0.1962",
                    "-0.1324",
                    "1.0000",
                    "0.7999"
                ],
                [
                    "tmin",
                    "-0.1891",
                    "0.3368",
                    "0.7999",
                    "1.0000"
                ]
            ]
        },
        {
            "caption": "Table 4.1. Matched-sample model fit comparison",
            "headers": [
                "Model",
                "Specification",
                "Observations",
                "Within_R2",
                "Adjusted_Within_R2"
            ],
            "rows": [
                [
                    "Current_Rainfall_TMAX",
                    "Contemporaneous",
                    "1264",
                    "0.07040",
                    "-0.00521"
                ],
                [
                    "Current_Rainfall_TMIN",
                    "Contemporaneous",
                    "1264",
                    "0.06986",
                    "-0.00579"
                ],
                [
                    "Current_Rainfall_TMAX_TMIN",
                    "Contemporaneous",
                    "1264",
                    "0.07084",
                    "-0.00560"
                ],
                [
                    "Rainfall_TMAX",
                    "Distributed lag",
                    "1264",
                    "0.20983",
                    "0.14409"
                ],
                [
                    "Rainfall_TMIN",
                    "Distributed lag",
                    "1264",
                    "0.21137",
                    "0.14577"
                ],
                [
                    "Rainfall_TMAX_TMIN",
                    "Distributed lag",
                    "1264",
                    "0.21900",
                    "0.15258"
                ]
            ]
        },
        {
            "caption": "Table 5.1. Final model coefficients with Driscoll–Kraay standard errors and approximate 95% confidence intervals",
            "headers": [
                "Variable",
                "Estimate",
                "DK_SE",
                "Statistic",
                "P_Value",
                "Lower_95",
                "Upper_95",
                "Percent_Effect",
                "Lower_Percent",
                "Upper_Percent",
                "Significance"
            ],
            "rows": [
                [
                    "rainfall_mm",
                    "-0.0003566",
                    "0.0000542",
                    "-6.578337",
                    "0.0000000",
                    "-0.0004629",
                    "-0.0002504",
                    "-0.0356586",
                    "-0.0462805",
                    "-0.0250355",
                    "***"
                ],
                [
                    "rainfall_lag1",
                    "0.0005076",
                    "0.0000522",
                    "9.732614",
                    "0.0000000",
                    "0.0004054",
                    "0.0006099",
                    "0.0507765",
                    "0.0405488",
                    "0.0610052",
                    "***"
                ],
                [
                    "TMAX",
                    "-0.0779322",
                    "0.0409087",
                    "-1.905030",
                    "0.0570225",
                    "-0.1581132",
                    "0.0022488",
                    "-7.4972857",
                    "-14.6246835",
                    "0.2251296",
                    "."
                ],
                [
                    "TMAX_lag1",
                    "-0.1564805",
                    "0.0517363",
                    "-3.024578",
                    "0.0025444",
                    "-0.2578837",
                    "-0.0550773",
                    "-14.4851809",
                    "-22.7314884",
                    "-5.3588048",
                    "**"
                ],
                [
                    "TMIN",
                    "0.2286630",
                    "0.0540639",
                    "4.229495",
                    "0.0000253",
                    "0.1226977",
                    "0.3346282",
                    "25.6918325",
                    "13.0542628",
                    "39.7420704",
                    "***"
                ],
                [
                    "TMIN_lag1",
                    "-0.1796935",
                    "0.0617216",
                    "-2.911353",
                    "0.0036673",
                    "-0.3006679",
                    "-0.0587191",
                    "-16.4473734",
                    "-25.9676416",
                    "-5.7028364",
                    "**"
                ]
            ]
        },
        {
            "caption": "Table 8.1. Diagnostics recomputed for the final distributed-lag model",
            "headers": [
                "Diagnostic",
                "Statistic",
                "P_Value",
                "Status"
            ],
            "rows": [
                [
                    "Panel serial correlation (Breusch-Godfrey, order 4)",
                    "939.451060",
                    "0",
                    "Computed"
                ],
                [
                    "Cross-sectional dependence (Pesaran CD)",
                    "-6.089646",
                    "0",
                    "Computed"
                ]
            ]
        },
        {
            "caption": "Table 8.2. Residual summary for the final model",
            "headers": [
                "Measure",
                "Value"
            ],
            "rows": [
                [
                    "N",
                    "1264.00000"
                ],
                [
                    "Mean",
                    "0.00000"
                ],
                [
                    "SD",
                    "0.44285"
                ],
                [
                    "Minimum",
                    "-1.71185"
                ],
                [
                    "Median",
                    "0.01983"
                ],
                [
                    "Maximum",
                    "1.35252"
                ],
                [
                    "Skewness",
                    "-0.34394"
                ],
                [
                    "Excess kurtosis",
                    "0.56158"
                ],
                [
                    "Count beyond +/-2 SD",
                    "75.00000"
                ],
                [
                    "Count beyond +/-3 SD",
                    "6.00000"
                ]
            ]
        }
    ],
    "quarterlyMeans": [
        {
            "quarter": "Q1",
            "obs": 320,
            "rice": 259421.1788125,
            "rain": 452.147213679263,
            "tmax": 27.1781200379514,
            "tmin": 21.7075316254876
        },
        {
            "quarter": "Q2",
            "obs": 320,
            "rice": 232059.08890625,
            "rain": 613.72926641999,
            "tmax": 29.0034932030744,
            "tmin": 23.153374494195
        },
        {
            "quarter": "Q3",
            "obs": 320,
            "rice": 202980.70934375,
            "rain": 970.993992862347,
            "tmax": 28.1345647180018,
            "tmin": 23.1387288782994
        },
        {
            "quarter": "Q4",
            "obs": 320,
            "rice": 425040.92575,
            "rain": 841.807193796397,
            "tmax": 27.4102783784031,
            "tmin": 22.4701296172923
        }
    ],
    "corrMatrix": [
        {
            "varName": "log_rice",
            "log_rice": 1,
            "rainfall": -0.147816018260031,
            "tmax": -0.196195689432542,
            "tmin": -0.189143441980435
        },
        {
            "varName": "rainfall",
            "log_rice": -0.147816018260031,
            "rainfall": 1,
            "tmax": -0.132439252989593,
            "tmin": 0.336761428083904
        },
        {
            "varName": "tmax",
            "log_rice": -0.196195689432542,
            "rainfall": -0.132439252989593,
            "tmax": 1,
            "tmin": 0.799931147331338
        },
        {
            "varName": "tmin",
            "log_rice": -0.189143441980435,
            "rainfall": 0.336761428083904,
            "tmax": 0.799931147331338,
            "tmin": 1
        }
    ],
    "modelFit": [
        {
            "model": "Current_Rainfall_TMAX",
            "type": "Contemporaneous",
            "obs": 1264,
            "r2": 0.0703965873431983,
            "adjR2": -0.00521327926844206
        },
        {
            "model": "Current_Rainfall_TMIN",
            "type": "Contemporaneous",
            "obs": 1264,
            "r2": 0.0698620358461964,
            "adjR2": -0.0057913088409709
        },
        {
            "model": "Current_Rainfall_TMAX_TMIN",
            "type": "Contemporaneous",
            "obs": 1264,
            "r2": 0.0708378397981475,
            "adjR2": -0.00559709368889449
        },
        {
            "model": "Rainfall_TMAX",
            "type": "Distributed lag",
            "obs": 1264,
            "r2": 0.209829091607279,
            "adjR2": 0.144094462006855
        },
        {
            "model": "Rainfall_TMIN",
            "type": "Distributed lag",
            "obs": 1264,
            "r2": 0.211374369967585,
            "adjR2": 0.145768292683584
        },
        {
            "model": "Rainfall_TMAX_TMIN",
            "type": "Distributed lag",
            "obs": 1264,
            "r2": 0.219004032565951,
            "adjR2": 0.152579117809962
        }
    ],
    "finalCoefficients": [
        {
            "variable": "rainfall_mm",
            "est": -0.000356649502601604,
            "se": 0.0000542157512302258,
            "stat": -6.57833737444864,
            "p": 7.17266389785151e-11,
            "lo": -0.000462912375012847,
            "hi": -0.000250386630190362,
            "pct": -0.0356585910727958,
            "loPct": -0.0462805247610221,
            "hiPct": -0.02503552860742,
            "sig": "***"
        },
        {
            "variable": "rainfall_lag1",
            "est": 0.000507636021438236,
            "se": 0.0000521582405161235,
            "stat": 9.73261399186409,
            "p": 1.41665707318718e-21,
            "lo": 0.000405405870026634,
            "hi": 0.000609866172849838,
            "pct": 0.0507764890408602,
            "loPct": 0.0405488058092596,
            "hiPct": 0.0610052179035314,
            "sig": "***"
        },
        {
            "variable": "TMAX",
            "est": -0.0779321978904149,
            "se": 0.0409086547542252,
            "stat": -1.90502959235944,
            "p": 0.0570224722287052,
            "lo": -0.158113161208696,
            "hi": 0.00224876542786649,
            "pct": -7.49728567909128,
            "loPct": -14.6246835238128,
            "hiPct": 0.225129579722139,
            "sig": "."
        },
        {
            "variable": "TMAX_lag1",
            "est": -0.156480502100043,
            "se": 0.0517363084223406,
            "stat": -3.0245780356542,
            "p": 0.00254438250997761,
            "lo": -0.25788366660783,
            "hi": -0.0550773375922552,
            "pct": -14.485180886576,
            "loPct": -22.7314884040801,
            "hiPct": -5.35880480985245,
            "sig": "**"
        },
        {
            "variable": "TMIN",
            "est": 0.228662951049286,
            "se": 0.0540638937793075,
            "stat": 4.22949467869821,
            "p": 0.0000252587775531588,
            "lo": 0.122697719241844,
            "hi": 0.334628182856729,
            "pct": 25.6918324605162,
            "loPct": 13.0542628008655,
            "hiPct": 39.7420703641218,
            "sig": "***"
        },
        {
            "variable": "TMIN_lag1",
            "est": -0.179693494083159,
            "se": 0.0617216423849983,
            "stat": -2.91135308685231,
            "p": 0.00366725168072928,
            "lo": -0.300667913157756,
            "hi": -0.0587190750085625,
            "pct": -16.4473734087664,
            "loPct": -25.9676416349701,
            "hiPct": -5.70283637496958,
            "sig": "**"
        }
    ],
    "vifTable": {
        "caption": "Variance Inflation Factors (VIF) — Final Distributed-Lag Predictors",
        "headers": [
            "Climate predictor",
            "VIF"
        ],
        "rows": [
            [
                "Rainfall",
                "1.993"
            ],
            [
                "Lagged rainfall",
                "1.783"
            ],
            [
                "TMAX",
                "6.080"
            ],
            [
                "Lagged TMAX",
                "5.625"
            ],
            [
                "TMIN",
                "4.722"
            ],
            [
                "Lagged TMIN",
                "5.373"
            ]
        ]
    },
    "vif": [
        { "predictor": "Rainfall", "vif": 1.993 },
        { "predictor": "Lagged rainfall", "vif": 1.783 },
        { "predictor": "TMAX", "vif": 6.080 },
        { "predictor": "Lagged TMAX", "vif": 5.625 },
        { "predictor": "TMIN", "vif": 4.722 },
        { "predictor": "Lagged TMIN", "vif": 5.373 }
    ]
};
