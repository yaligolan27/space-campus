# Pictures from space used by the 3D layer (`space3d.js`)

All of them are NASA material, free to use with credit (https://www.nasa.gov/nasa-brand-center/images-and-media/). No endorsement is implied, and no NASA emblem appears in the videos.

| File | What it is | Source and credit |
|---|---|---|
| `earth-day.jpg` | The Earth by day, no clouds, 4096 x 2048, equirectangular | Blue Marble: Next Generation with topography and bathymetry, July 2004. NASA Earth Observatory / Reto Stockli, NASA GSFC |
| `earth-lights.jpg` | City lights at night | Black Marble 2016. NASA Earth Observatory / Joshua Stevens, Suomi NPP VIIRS data from Miguel Roman, NASA GSFC |
| `earth-clouds.jpg` | The clouds of one real day, 2024-09-22 | NOAA-20 VIIRS corrected reflectance, NASA GIBS / Worldview (EOSDIS) |
| `stars.jpg` | The real star sky, 1.7 billion stars, faint haze removed | Deep Star Maps 2020. NASA Goddard Scientific Visualization Studio, Gaia DR2: ESA/Gaia/DPAC |
| `port.jpg` | A port city from above, 2560 x 1440, 40 x 22.5 km (32 px to a km on the 1280 x 720 frame) | Harmonized Landsat and Sentinel-2 (HLS L30), Landsat, 2024-07-11, NASA GIBS / Worldview (EOSDIS) |
| `port-radar.jpg` | The same port as `port.jpg`, the same 40 x 22.5 km, seen by a radar satellite (chapter 10): a real SAR picture, 1280 x 720, 31 m to a pixel, grey (the mean of the VV and VH channels) | OPERA Radiometric Terrain Corrected SAR Backscatter from Sentinel-1 (RTC-S1), 2025-07-12, NASA GIBS / Worldview (EOSDIS), produced by NASA JPL OPERA. Contains modified Copernicus Sentinel data 2025. Box 41.24205 to 41.44462 N, 1.96450 to 2.44301 E |

## Pictures of the ground from chapter 8 on (`ch08_kit.js`)

All of them are aerial photographs of the National Agriculture Imagery Program (USDA, Farm Production and Conservation Business Center), served by USGS The National Map (`USGSNAIPPlus` image service, https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPPlus/ImageServer). Public domain; credit: USDA NAIP / USGS The National Map. They are taken from an aircraft, not from a satellite: on screen they are called "a real picture, 30 cm pixels". Civilian places only. North is up and both directions have the same scale.

| File | What it is | Source |
|---|---|---|
| `city-15km.jpg`, `city-4km.jpg`, `city-1km.jpg` | A city and its streets, 15.36, 3.84 and 0.96 km wide, 1280 x 720 | Portland, Oregon, 2022-07-11 (tile m_4512227_se_10_030_20220711), contrast and colour raised |
| `city-240m.jpg` | The same middle (a parked car, 45.5188 N, 122.6456 W), 240 m wide, 800 x 450: 30 cm to a pixel, the picture's own | the same tile |
| `stadium.jpg` | A football stadium, 360 m wide, 1200 x 675 | Portland, Oregon, the same service, contrast and colour raised |
| `fields.jpg`, `fields-nir.jpg` | Farm fields in Nebraska, 3.2 km wide, 1280 x 720: the visible colours, and the real near-infrared band of the same picture | 40.62 N, 98.20 W, 2022-07-18 (tile m_4009831_nw_14_060_20220718), unchanged |

`../vendor/three.min.js` is three.js r158 (MIT, licence beside it), loaded from disk so that a render needs no network.

`noto-sans-mu.woff2` holds one letter, the micro sign (µ, μ) of Noto Sans (Google Fonts, SIL Open Font License 1.1), because the campus font does not have it. `hq.js` loads it.
