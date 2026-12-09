/* Chapter 7, shared data and helpers: window.CH07.
   Measured tables (atmosphere, sunspots, geomagnetic field) and small plotting tools used by all topic files.
   Sources and the fact log: plan/01-sources.md. */
(function () {
  'use strict';
  var K = window.ApolloKit, X = window.CH07 = {};
  /* ---- physical constants ---- */
  X.SIGMA = 5.670374e-8;     // W/(m^2 K^4), Stefan-Boltzmann constant
  X.S0 = 1361;               // W/m^2, solar constant (total solar irradiance at 1 AU)
  X.AU = 149597870.7;        // km, astronomical unit
  X.G0 = 9.80665;            // m/s^2
  X.AMU = 1.66054e-27;       // kg
  X.QE = 1.602177e-19;       // C, elementary charge
  X.MP_MEV = 938.272;        // proton rest energy, MeV
  X.ME_MEV = 0.510999;       // electron rest energy, MeV
  X.C = 2.99792458e8;        // m/s
  X.YEAR_S = 3.15576e7;      // s in a year
  X.ISS_H = 420;             // km, the station's altitude used throughout the course
  X.A_REF = 6371.2;          // km, reference radius of the geomagnetic model

  /* ---- atmosphere: density by altitude ----
     0-80 km: US Standard Atmosphere 1976. 100-900 km: MSISE-90 model, tabulated for three levels of solar activity
     (low: F10.7 = 70; mean: F10.7 = 140; extremely high: F10.7 = 380). Rows: [altitude km, rho low, rho mean, rho high] in kg/m^3. */
  X.ATM = [[0,1.225,1.225,1.225],[5,0.7361,0.7361,0.7361],[10,0.4127,0.4127,0.4127],[15,0.1937,0.1937,0.1937],[20,0.088,0.088,0.088],[25,0.03947,0.03947,0.03947],[30,0.01801,0.01801,0.01801],[40,0.003851,0.003851,0.003851],[50,0.0009775,0.0009775,0.0009775],[60,0.0002883,0.0002883,0.0002883],[70,7.424e-05,7.424e-05,7.424e-05],[80,1.57e-05,1.57e-05,1.57e-05],[100,5.77e-07,5.08e-07,2.78e-07],[120,1.7e-08,1.8e-08,2.34e-08],[140,2.96e-09,3.26e-09,4.93e-09],[160,9.65e-10,1.18e-09,2.23e-09],[180,3.9e-10,5.51e-10,1.28e-09],[200,1.75e-10,2.91e-10,8.28e-10],[220,8.47e-11,1.66e-10,5.69e-10],[240,4.31e-11,9.91e-11,4.08e-10],[260,2.3e-11,6.16e-11,3e-10],[280,1.27e-11,3.94e-11,2.25e-10],[300,7.22e-12,2.58e-11,1.71e-10],[320,4.21e-12,1.72e-11,1.32e-10],[340,2.5e-12,1.16e-11,1.03e-10],[360,1.51e-12,7.99e-12,8.05e-11],[380,9.2e-13,5.55e-12,6.35e-11],[400,5.68e-13,3.89e-12,5.04e-11],[420,3.54e-13,2.75e-12,4.02e-11],[440,2.23e-13,1.96e-12,3.23e-11],[460,1.42e-13,1.4e-12,2.6e-11],[480,9.2e-14,1.01e-12,2.1e-11],[500,6.03e-14,7.3e-13,1.7e-11],[520,4.03e-14,5.31e-13,1.38e-11],[540,2.75e-14,3.88e-13,1.13e-11],[560,1.93e-14,2.85e-13,9.21e-12],[580,1.39e-14,2.11e-13,7.55e-12],[600,1.03e-14,1.56e-13,6.2e-12],[620,7.9e-15,1.17e-13,5.1e-12],[640,6.24e-15,8.79e-14,4.2e-12],[660,5.06e-15,6.65e-14,3.47e-12],[680,4.21e-15,5.08e-14,2.88e-12],[700,3.58e-15,3.91e-14,2.38e-12],[720,3.09e-15,3.04e-14,1.98e-12],[740,2.7e-15,2.39e-14,1.65e-12],[760,2.39e-15,1.9e-14,1.37e-12],[780,2.13e-15,1.53e-14,1.15e-12],[800,1.91e-15,1.25e-14,9.59e-13],[820,1.73e-15,1.03e-14,8.04e-13],[840,1.56e-15,8.64e-15,6.74e-13],[860,1.42e-15,7.32e-15,5.67e-13],[880,1.3e-15,6.28e-15,4.77e-13],[900,1.18e-15,5.46e-15,4.03e-13]];
  /* exospheric side: gas temperature in kelvin, rows [altitude km, T low, T mean, T high] (MSISE-90) */
  X.ATM_T = [[100,169,184,297],[120,357,375,431],[140,546,636,876],[160,630,788,1144],[180,668,878,1314],[200,685,931,1424],[220,693,963,1494],[240,696,982,1539],[260,698,994,1568],[280,699,1001,1587],[300,699,1005,1599],[320,699,1008,1607],[340,699,1009,1612],[360,699,1010,1616],[380,699,1011,1618],[400,699,1011,1619],[420,699,1011,1620],[440,699,1011,1621],[460,699,1011,1621],[480,699,1011,1622],[500,699,1011,1622],[520,699,1012,1622],[540,699,1012,1622],[560,699,1012,1622],[580,699,1012,1622],[600,699,1012,1622],[620,699,1012,1622],[640,699,1012,1622],[660,699,1012,1622],[680,699,1012,1622],[700,699,1012,1622],[720,699,1012,1622],[740,699,1012,1622],[760,699,1012,1622],[780,699,1012,1622],[800,699,1012,1622],[820,699,1012,1622],[840,699,1012,1622],[860,699,1012,1622],[880,699,1012,1622],[900,699,1012,1622]];
  /* mean molecular mass (atomic mass units) by altitude, US Standard Atmosphere 1976 */
  X.MOLM = [[0, 28.96], [86, 28.95], [100, 28.40], [150, 24.10], [200, 21.30], [300, 17.73], [400, 15.98], [500, 14.33], [600, 11.51], [700, 8.00], [800, 5.54], [900, 4.40]];
  X.H_MAX = 900;             // km, top of the density table

  function seg(tab, h) { var i = 1; while (i < tab.length - 1 && tab[i][0] < h) i++; return i; }
  function lin(tab, h, col) { var i = seg(tab, h), a = tab[i - 1], b = tab[i], f = K.clamp((h - a[0]) / (b[0] - a[0]), 0, 1); return a[col] + (b[col] - a[col]) * f; }
  function logi(tab, h, col) { var i = seg(tab, h), a = tab[i - 1], b = tab[i], f = K.clamp((h - a[0]) / (b[0] - a[0]), 0, 1); return Math.exp(Math.log(a[col]) + (Math.log(b[col]) - Math.log(a[col])) * f); }
  /* Density in kg/m^3 at altitude h (km). act: 0 = quiet Sun, 1 = mean, 2 = extremely active; values between are log-interpolated. */
  X.rho = function (h, act) {
    act = act == null ? 1 : K.clamp(act, 0, 2);
    var c = Math.min(1, Math.floor(act)), f = act - c, a = logi(X.ATM, h, 1 + c), b = logi(X.ATM, h, 2 + c);
    return Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * f);
  };
  X.gasT = function (h, act) {
    act = act == null ? 1 : K.clamp(act, 0, 2);
    var c = Math.min(1, Math.floor(act)), f = act - c; return lin(X.ATM_T, h, 1 + c) * (1 - f) + lin(X.ATM_T, h, 2 + c) * f;
  };
  X.molm = function (h) { return lin(X.MOLM, h, 1); };
  /* particles per cubic centimetre (mean activity) */
  X.ncm3 = function (h, act) { return X.rho(h, act) / (X.molm(h) * X.AMU) / 1e6; };
  /* fraction of the whole atmosphere's mass that lies above altitude h: weight of the column above, over the weight of the whole column */
  var COL = null;
  X.above = function (h) {
    var i, a, b, g, s;
    if (!COL) {
      COL = [0]; s = 0;
      for (i = X.ATM.length - 1; i > 0; i--) {
        a = X.ATM[i - 1]; b = X.ATM[i]; g = X.G0 * Math.pow(K.RE / (K.RE + (a[0] + b[0]) / 2), 2);
        s += (a[2] - b[2]) * (b[0] - a[0]) * 1000 / Math.log(a[2] / b[2]) * g; COL[i - 1] = s;
      }
      COL[X.ATM.length - 1] = 0;
    }
    i = seg(X.ATM, h); a = X.ATM[i - 1]; b = X.ATM[i];
    var f = K.clamp((h - a[0]) / (b[0] - a[0]), 0, 1), pa = COL[i - 1], pb = Math.max(COL[i], pa * 1e-6);
    return Math.exp(Math.log(pa) + (Math.log(pb) - Math.log(pa)) * f) / COL[0];
  };

  /* ---- sunspots: monthly mean international sunspot number (SILSO, as published by NOAA SWPC), from January SSN_Y0 ---- */
  X.SSN_Y0 = 1985;
  X.SSN = [18,21,17,20,32,28,40,10,4,22,18,16,3,28,14,22,16,1,18,10,5,40,15,6,10,3,17,46,39,19,38,48,42,63,49,29,70,45,91,109,74,124,131,139,143,156,157,231,210,209,170,166,195,284,180,232,225,212,238,211,227,172,192,190,175,153,191,252,169,199,179,197,195,240,197,198,167,225,240,241,169,197,160,213,198,231,151,142,94,98,114,92,94,133,130,122,81,128,102,94,79,70,80,62,31,71,48,68,85,55,48,27,30,40,51,34,40,67,30,32,33,46,46,22,19,22,20,18,16,31,14,15,13,8,13,7,8,16,12,20,3,1,25,14,7,11,12,23,25,21,13,36,60,33,50,56,44,50,82,71,74,90,97,121,132,78,97,119,86,98,104,94,150,207,174,142,106,169,188,117,133,166,218,192,166,188,244,180,156,142,158,143,143,122,166,162,142,203,123,162,238,194,177,213,185,170,147,187,188,129,161,176,188,151,147,135,134,76,101,98,87,119,128,115,78,98,83,72,61,75,75,59,73,66,84,70,49,74,70,29,48,44,40,39,62,57,62,60,37,13,28,59,21,6,17,50,37,24,22,21,24,15,36,22,29,18,7,5,20,21,15,10,4,2,3,17,4,3,16,4,5,5,1,0,1,4,7,1,1,1,1,1,3,6,6,0,7,8,7,16,20,28,24,10,14,19,25,30,36,34,34,24,27,48,79,76,58,56,64,66,120,126,139,109,94,48,87,86,96,92,100,95,94,76,88,57,96,61,78,107,120,77,86,92,54,114,114,124,117,146,129,112,112,103,100,107,130,90,104,113,93,67,54,75,89,66,66,64,79,64,62,58,57,56,54,38,52,20,32,50,45,33,21,18,26,26,18,32,19,19,18,33,44,13,6,8,7,11,2,9,13,16,2,9,3,5,5,3,8,1,9,9,10,1,1,0,1,0,0,2,6,0,2,5,0,6,6,8,1,15,34,23,10,8,17,24,21,25,34,22,51,37,35,68,55,61,79,84,96,70,91,75,96,96,80,113,144,111,123,98,137,160,160,115,134,100,107,114,126,123,104,137,172,164,197,216,141,166,154,155,137,156,134,141,78,115,126,134,130,115,92,124,115,77,87,79,102,93,78,76,60,46,67];
  /* 13-month smoothed number, same start; null where not yet defined */
  X.SSN_S = [25.2,23.5,21.7,21.3,21.4,20.8,19.9,19.6,19.8,19.7,19.1,17.3,15.2,14.3,14.3,15.1,15.8,15.2,15.1,14.4,13.5,14.7,16.6,18.3,19.9,22.3,25.5,28.0,30.3,32.7,36.2,40.5,45.3,51.0,55.1,60.9,69.2,76.9,84.9,93.0,101.4,114.3,128.5,141.1,151.2,156.9,164.4,176.1,184.8,190.7,198.0,203.8,209.5,212.1,212.0,211.1,210.5,212.4,212.5,206.2,201.2,202.4,200.9,198.1,195.1,192.0,190.1,191.6,194.6,195.2,195.2,197.8,202.8,204.4,203.9,203.8,202.9,202.8,203.5,203.3,200.9,196.7,191.4,183.1,172.6,161.1,151.8,146.0,142.1,137.1,128.5,119.3,113.0,109.0,106.3,104.5,101.9,99.3,95.4,90.2,84.2,78.6,76.5,73.6,68.3,63.2,58.4,55.1,52.6,50.2,49.4,49.6,48.7,46.4,42.7,40.1,39.7,39.4,38.7,37.6,35.6,33.7,32.0,29.4,27.3,25.9,24.4,22.0,19.0,17.0,15.9,15.1,14.5,14.2,13.7,12.0,11.2,11.6,11.3,11.2,11.3,12.0,13.4,14.3,14.5,15.2,18.3,22.0,24.4,27.2,30.4,33.6,38.2,43.1,47.1,52.0,58.4,65.4,72.0,76.9,80.8,85.4,89.8,93.5,96.4,98.2,102.3,110.4,118.4,122.5,122.3,125.0,132.6,136.3,138.1,142.9,150.5,159.3,164.1,164.0,166.1,170.6,174.3,175.2,172.9,172.7,174.2,172.8,168.8,165.3,163.1,162.7,158.3,152.5,155.1,160.7,163.7,167.4,172.0,175.8,177.1,177.3,180.3,179.1,177.6,179.7,178.2,174.4,171.3,166.9,161.5,155.4,149.5,143.9,136.0,131.4,129.6,125.7,118.7,111.9,107.0,101.7,96.0,92.9,91.8,89.1,86.9,84.1,80.1,76.4,73.2,71.0,69.5,67.1,64.8,63.0,60.2,57.9,56.6,55.7,54.5,53.2,52.3,49.3,45.0,44.5,44.6,41.9,39.4,38.9,38.4,36.0,33.0,29.7,27.4,27.0,27.4,26.2,25.0,25.9,26.0,23.7,21.1,20.2,19.8,19.0,17.7,16.4,14.4,12.8,11.6,9.9,9.6,9.9,9.2,7.9,6.6,5.6,5.1,5.1,5.4,4.8,4.0,3.8,3.2,2.4,2.3,2.2,2.5,2.7,2.9,3.3,3.5,4.1,5.5,7.4,9.5,10.9,11.7,12.7,14.0,16.1,18.5,20.8,23.1,24.6,25.2,26.4,29.5,34.5,39.1,42.5,45.7,48.8,53.8,61.1,69.3,77.2,83.6,86.3,86.6,87.4,89.4,92.5,95.5,98.1,98.3,95.1,90.9,86.6,84.5,85.1,85.3,85.8,87.7,88.1,86.8,86.1,84.4,84.3,87.0,90.9,94.6,99.0,104.6,107.0,106.9,107.6,109.3,110.5,114.3,116.4,115.0,114.1,112.6,108.3,101.9,97.3,94.7,92.2,89.3,86.1,82.1,78.9,76.1,72.1,68.3,66.4,65.9,64.3,61.2,57.8,54.4,52.5,50.4,47.8,44.8,41.5,38.5,36.0,33.2,31.5,29.9,28.5,27.8,26.5,25.7,24.8,23.3,22.2,21.0,19.6,18.3,16.7,15.4,15.1,14.2,12.6,9.9,7.8,7.5,7.2,7.0,6.7,6.5,6.8,6.7,6.0,5.4,5.0,4.6,4.3,3.9,3.7,3.5,3.4,3.1,2.6,2.0,1.8,2.2,2.7,3.0,3.6,5.6,7.9,9.0,9.5,10.5,11.9,13.6,15.3,17.3,19.0,21.7,24.8,25.8,27.6,31.4,35.4,40.2,45.2,50.8,55.9,60.1,64.7,68.7,73.0,77.4,81.1,86.7,92.6,96.5,98.9,101.2,106.7,113.3,117.8,121.1,122.9,124.2,125.3,124.6,124.3,124.0,124.8,127.9,129.5,131.2,136.9,141.4,144.4,149.1,152.8,155.0,156.8,159.4,160.9,157.2,151.2,146.2,139.8,135.9,133.3,128.6,124.7,122.5,118.4,113.1,108.5,106.9,107.0,104.1,99.7,94.4,88.6,84.7,null,null,null,null,null,null];
  /* NOAA SWPC predicted smoothed number, monthly, starting at PRED_T0 (decimal year) */
  X.PRED_T0 = 2026.4583;
  X.PRED = [84.5,82.0,80.0,80.7,80.4,80.6,80.9,81.4,81.8,81.6,80.7,79.1,76.8,74.2,71.3,68.4,65.6,62.9,60.3,57.8,55.3,53.1,50.8,48.6,46.4,44.3,42.3,40.2,38.4,36.5,34.7,32.9,31.2,29.7,28.1,26.6,25.2,23.8,22.5,21.2,20.0,18.8,17.7,16.6,15.6,14.7,13.8,12.9,12.1,11.3,10.6,9.9,9.2,8.6,8.0];
  X.SSN_LAST = 2026.875;   // decimal year of the last observed month

  /* ---- geomagnetic field: IGRF-14, epoch 2025.0, Schmidt coefficients up to degree and order 6 (nT) ---- */
  var GH = {"g":{"1,0":-29350.0,"1,1":-1410.3,"2,0":-2556.2,"2,1":2950.9,"2,2":1648.7,"3,0":1360.9,"3,1":-2404.2,"3,2":1243.8,"3,3":453.4,"4,0":894.7,"4,1":799.6,"4,2":55.8,"4,3":-281.1,"4,4":12.0,"5,0":-232.9,"5,1":369.0,"5,2":187.2,"5,3":-138.7,"5,4":-141.9,"5,5":20.9,"6,0":64.3,"6,1":63.8,"6,2":76.7,"6,3":-115.7,"6,4":-40.9,"6,5":14.9,"6,6":-60.8},"h":{"1,1":4545.5,"2,1":-3133.6,"2,2":-814.2,"3,1":-56.9,"3,2":237.6,"3,3":-549.6,"4,1":278.6,"4,2":-134.0,"4,3":212.0,"4,4":-375.4,"5,1":45.3,"5,2":220.0,"5,3":-122.9,"5,4":42.9,"5,5":106.2,"6,1":-18.4,"6,2":16.8,"6,3":48.9,"6,4":-59.8,"6,5":10.9,"6,6":72.8}};
  X.IGRF_N = 6;
  X.B0 = Math.sqrt(GH.g['1,0'] * GH.g['1,0'] + GH.g['1,1'] * GH.g['1,1'] + GH.h['1,1'] * GH.h['1,1']);   // nT, dipole field at the magnetic equator on the ground
  X.TILT = Math.atan2(Math.sqrt(GH.g['1,1'] * GH.g['1,1'] + GH.h['1,1'] * GH.h['1,1']), -GH.g['1,0']) * K.R2D;   // deg, tilt of the dipole axis
  X.POLE_LAT = 90 - X.TILT;                                             // geomagnetic north pole (the dipole axis), deg
  X.POLE_LON = Math.atan2(GH.h['1,1'], GH.g['1,1']) * K.R2D - 180;
  /* Field strength in nT at geocentric latitude and longitude (deg) and altitude h (km). nmax = 1 gives the centred tilted dipole. */
  X.field = function (lat, lon, h, nmax) {
    var N = nmax || X.IGRF_N, th = (90 - lat) * K.D2R, ph = lon * K.D2R, ct = Math.cos(th), st = Math.max(1e-6, Math.sin(th));
    var P = [[1]], dP = [[0]], n, m, k, a, b, Br = 0, Bt = 0, Bp = 0, f, gg, hh, c, s, r = X.A_REF / (X.A_REF + h);
    for (n = 1; n <= N; n++) {
      P[n] = []; dP[n] = [];
      for (m = 0; m <= n; m++) {
        if (n === m) {
          k = n > 1 ? Math.sqrt(1 - 1 / (2 * n)) : 1;
          P[n][n] = k * st * P[n - 1][n - 1]; dP[n][n] = k * (st * dP[n - 1][n - 1] + ct * P[n - 1][n - 1]);
        } else {
          a = (2 * n - 1) / Math.sqrt(n * n - m * m); b = n - 2 >= m ? Math.sqrt(((n - 1) * (n - 1) - m * m) / (n * n - m * m)) : 0;
          P[n][m] = a * ct * P[n - 1][m] - (n - 2 >= m ? b * P[n - 2][m] : 0);
          dP[n][m] = a * (ct * dP[n - 1][m] - st * P[n - 1][m]) - (n - 2 >= m ? b * dP[n - 2][m] : 0);
        }
      }
    }
    for (n = 1; n <= N; n++) {
      f = Math.pow(r, n + 2);
      for (m = 0; m <= n; m++) {
        gg = GH.g[n + ',' + m] || 0; hh = GH.h[n + ',' + m] || 0;
        c = gg * Math.cos(m * ph) + hh * Math.sin(m * ph); s = -gg * Math.sin(m * ph) + hh * Math.cos(m * ph);
        Br += (n + 1) * f * c * P[n][m]; Bt -= f * c * dP[n][m]; Bp -= f * m * s * P[n][m] / st;
      }
    }
    return Math.sqrt(Br * Br + Bt * Bt + Bp * Bp);
  };
  /* Pure dipole: field strength in nT at magnetic latitude (deg) and distance r (km) from Earth's centre. */
  X.dipole = function (mlat, r) { var s = Math.sin(mlat * K.D2R); return X.B0 * Math.pow(X.A_REF / r, 3) * Math.sqrt(1 + 3 * s * s); };

  /* ---- words and numbers ---- */
  /* A large count in Hebrew words, two significant digits: 1.5 מיליון, 230 מיליון, 47,500. */
  X.big = function (n) {
    var u = [[1e18, 'מיליארד מיליארדים'], [1e15, 'מיליון מיליארדים'], [1e12, 'טריליון'], [1e9, 'מיליארד'], [1e6, 'מיליון'], [1e3, 'אלף']], k, v;
    function two(v) { v = sig(v, 2); return K.fmt(v, v < 9.95 && Math.abs(v - Math.round(v)) > 1e-6 ? 1 : 0); }
    for (k = 0; k < u.length; k++) if (n >= u[k][0] * (k === 5 ? 9.95 : 0.9995)) return two(n / u[k][0]) + ' ' + u[k][1];
    return two(n);
  };
  function sig(v, d) { if (!v) return 0; var p = Math.pow(10, d - 1 - Math.floor(Math.log10(Math.abs(v)))); return Math.round(v * p) / p; }
  X.sig = sig;
  /* A number with a sensible count of decimals for its size */
  X.num = function (v) { var a = Math.abs(v); return K.fmt(v, a >= 10 ? 0 : a >= 1 ? 1 : a >= 0.1 ? 2 : 3); };
  X.degC = function (kelvin) { var c = Math.round(kelvin - 273.15); return (c < 0 ? '−' : '') + Math.abs(c) + '°'; };
  /* Celsius for a readout: the minus sign stays attached to the number in right-to-left text */
  X.cel = function (c) { c = Math.round(c); return '<b>' + (c < 0 ? '−' : '') + K.fmt(Math.abs(c)) + '°C</b>'; };
  X.lerp = function (a, b, f) { return a + (b - a) * f; };

  /* ---- a small graph frame ----
     o: { x, y, w, h (the plot rectangle), x0, x1, y0, y1 (data range), lx, ly (true for a log axis),
          xt, yt (tick values), xf, yf (tick label functions), xl, yl (axis titles) }.
     Returns G with G.X(v), G.Y(v), G.curve(fn, color, width, dash, n), G.pts(points, color, width, dash). */
  X.graph = function (ctx, C, o) {
    var G = { o: o }, lx = o.lx, ly = o.ly;
    function tx(v) { return lx ? Math.log(v) : v; } function ty(v) { return ly ? Math.log(v) : v; }
    G.X = function (v) { return o.x + (tx(v) - tx(o.x0)) / (tx(o.x1) - tx(o.x0)) * o.w; };
    G.Y = function (v) { return o.y + o.h - (ty(v) - ty(o.y0)) / (ty(o.y1) - ty(o.y0)) * o.h; };
    var small = '600 11px "Noto Sans Hebrew", sans-serif';
    ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1;
    (o.xt || []).forEach(function (v) { var px = Math.round(G.X(v)) + 0.5; ctx.beginPath(); ctx.moveTo(px, o.y); ctx.lineTo(px, o.y + o.h); ctx.stroke(); });
    (o.yt || []).forEach(function (v) { var py = Math.round(G.Y(v)) + 0.5; ctx.beginPath(); ctx.moveTo(o.x, py); ctx.lineTo(o.x + o.w, py); ctx.stroke(); });
    ctx.strokeStyle = C.muted; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(o.x, o.y + o.h); ctx.lineTo(o.x + o.w, o.y + o.h); ctx.stroke();
    ctx.restore();
    (o.xt || []).forEach(function (v) { K.text(ctx, o.xf ? o.xf(v) : K.fmt(v), G.X(v), o.y + o.h + 12, C.muted, small); });
    (o.yt || []).forEach(function (v) { K.text(ctx, o.yf ? o.yf(v) : K.fmt(v), o.x - 6, G.Y(v), C.muted, small, 'right'); });
    if (o.xl) K.text(ctx, o.xl, o.x + o.w / 2, o.y + o.h + 29, C.muted, K.SMALL, 'center', true);
    if (o.yl) K.text(ctx, o.yl, o.x + (o.ylx || 0), o.y - 12, C.muted, K.SMALL, o.yla || 'left', true);
    G.pts = function (p, color, width, dash) {
      if (p.length < 2) return;
      ctx.save(); ctx.beginPath(); ctx.rect(o.x, o.y - 1, o.w + 1, o.h + 2); ctx.clip();
      ctx.strokeStyle = color; ctx.lineWidth = width || 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); p.forEach(function (q, k) { if (k) ctx.lineTo(G.X(q[0]), G.Y(q[1])); else ctx.moveTo(G.X(q[0]), G.Y(q[1])); }); ctx.stroke(); ctx.restore();
    };
    G.curve = function (fn, color, width, dash, n) {
      var p = [], k, v, N = n || 80, y;
      for (k = 0; k <= N; k++) { v = lx ? Math.exp(tx(o.x0) + (tx(o.x1) - tx(o.x0)) * k / N) : o.x0 + (o.x1 - o.x0) * k / N; y = fn(v); if (y != null && isFinite(y)) p.push([v, ly ? Math.max(y, o.y0 * 1e-3) : y]); }
      G.pts(p, color, width, dash);
    };
    return G;
  };
  /* superscript power of ten for axis labels: 10^-12 */
  X.pow10 = function (e) {
    var sup = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
    return '10' + String(e).split('').map(function (c) { return sup[c]; }).join('');
  };
  /* colour between two #rrggbb colours */
  X.mix = function (c1, c2, f) {
    function p(c, k) { return parseInt(c.substr(1 + 2 * k, 2), 16); }
    var r = [0, 1, 2].map(function (k) { return Math.round(p(c1, k) + (p(c2, k) - p(c1, k)) * K.clamp(f, 0, 1)); });
    return '#' + r.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
  };
  /* The Sun: a soft glowing disc */
  X.sun = function (ctx, x, y, r, C) {
    var g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 1.8);
    g.addColorStop(0, C.you); g.addColorStop(0.55, C.you + 'cc'); g.addColorStop(0.6, C.you + '40'); g.addColorStop(1, C.you + '00');
    ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 1.8, 0, 7); ctx.fill(); ctx.restore();
  };
})();
