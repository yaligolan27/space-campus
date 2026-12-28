# Course videos

The films of הנדסת חלל from chapter 4 on are made by a separate engine: [`film/README.md`](film/README.md). Everything below is about the videos of the Apollo course and of chapters 1 to 3 of הנדסת חלל.

The Apollo course videos are drawn in code: every frame is a pure function of time, in a 1280x720 design space, with the
campus tokens and fonts. Nothing here calls a video model. Each video exists in two versions, English (narration in English,
Hebrew captions) and Hebrew (narration and captions in Hebrew). The timeline's `lang` picks every word on screen, unless its
`screen` names another language (`finish(R, screen="he")` in the script, or `SCREEN = "he"`); captions are always Hebrew.
**How a new video teaches (pace, thinking time, recall, words on screen): `METHOD.md`.** First read it, then write the script.

| video (`--video`) | script document | script rows | scenes |
|---|---|---|---|
| `opening` (default) | `courses/apollo/videos/opening.script.md` | `opening_script.py` | `opening.js` + `opening.html` (self-contained) |
| `ch01_opening` | `courses/apollo/chapters/01-orbital-mechanics/videos/opening.script.md` | `ch01_opening_script.py` | `ch01_opening.js` + `ch01_opening.html`, on `core.js` + `ch01_kit.js` |
| `ch01_t1` | `courses/apollo/chapters/01-orbital-mechanics/videos/t1.script.md` | `ch01_t1_script.py` | `ch01_t1.js` + `ch01_t1.html`, on `core.js` + `ch01_kit.js` |
| `ch01_t2` | `courses/apollo/chapters/01-orbital-mechanics/videos/t2.script.md` | `ch01_t2_script.py` | `ch01_t2.js` + `ch01_t2.html`, on `core.js` + `ch01_kit.js` |
| `ch01_t3` | `courses/apollo/chapters/01-orbital-mechanics/videos/t3.script.md` | `ch01_t3_script.py` | `ch01_t3.js` + `ch01_t3.html`, on `core.js` + `ch01_kit.js` |
| `ch01_t4` | `courses/apollo/chapters/01-orbital-mechanics/videos/t4.script.md` | `ch01_t4_script.py` | `ch01_t4.js` + `ch01_t4.html`, on `core.js` + `ch01_kit.js` |
| `ch01_summary` | `courses/apollo/chapters/01-orbital-mechanics/videos/summary.script.md` | `ch01_summary_script.py` | `ch01_summary.js` + `ch01_summary.html`, on `core.js` + `ch01_kit.js` |
| `ch02_opening` | `courses/apollo/chapters/02-orbital-elements/videos/opening.script.md` | `ch02_opening_script.py` | `ch02_opening.js` + `ch02_opening.html`, on `core.js` + `ch01_kit.js` + `ch02_kit.js` |
| `ch02_t1` | `courses/apollo/chapters/02-orbital-elements/videos/t1.script.md` | `ch02_t1_script.py` | `ch02_t1.js` + `ch02_t1.html`, on `core.js` + `ch01_kit.js` + `ch02_kit.js` |
| `ch02_t2` | `courses/apollo/chapters/02-orbital-elements/videos/t2.script.md` | `ch02_t2_script.py` | `ch02_t2.js` + `ch02_t2.html`, on `core.js` + `ch01_kit.js` + `ch02_kit.js` |
| `ch02_t3` | `courses/apollo/chapters/02-orbital-elements/videos/t3.script.md` | `ch02_t3_script.py` | `ch02_t3.js` + `ch02_t3.html`, on `core.js` + `ch01_kit.js` + `ch02_kit.js` |
| `ch02_t4` | `courses/apollo/chapters/02-orbital-elements/videos/t4.script.md` | `ch02_t4_script.py` | `ch02_t4.js` + `ch02_t4.html`, on `core.js` + `ch01_kit.js` + `ch02_kit.js` |
| `ch02_t5` | `courses/apollo/chapters/02-orbital-elements/videos/t5.script.md` | `ch02_t5_script.py` | `ch02_t5.js` + `ch02_t5.html`, on `core.js` + `ch01_kit.js` + `ch02_kit.js` |
| `ch02_summary` | `courses/apollo/chapters/02-orbital-elements/videos/summary.script.md` | `ch02_summary_script.py` | `ch02_summary.js` + `ch02_summary.html`, on `core.js` + `ch01_kit.js` + `ch02_kit.js` |
| `ch03_opening` | `courses/apollo/chapters/03-ground-track-and-passes/videos/opening.script.md` | `ch03_opening_script.py` | `ch03_opening.js` + `ch03_opening.html`, on `core.js` + `ch01_kit.js` + `ch03_kit.js` |
| `ch03_t1` | `courses/apollo/chapters/03-ground-track-and-passes/videos/t1.script.md` | `ch03_t1_script.py` | `ch03_t1.js` + `ch03_t1.html`, on `core.js` + `ch01_kit.js` + `ch03_kit.js` |
| `ch03_t2` | `courses/apollo/chapters/03-ground-track-and-passes/videos/t2.script.md` | `ch03_t2_script.py` | `ch03_t2.js` + `ch03_t2.html`, on `core.js` + `ch01_kit.js` + `ch03_kit.js` |
| `ch03_t3` | `courses/apollo/chapters/03-ground-track-and-passes/videos/t3.script.md` | `ch03_t3_script.py` | `ch03_t3.js` + `ch03_t3.html`, on `core.js` + `ch01_kit.js` + `ch03_kit.js` |
| `ch03_t4` | `courses/apollo/chapters/03-ground-track-and-passes/videos/t4.script.md` | `ch03_t4_script.py` | `ch03_t4.js` + `ch03_t4.html`, on `core.js` + `ch01_kit.js` + `ch03_kit.js` |
| `ch03_t5` | `courses/apollo/chapters/03-ground-track-and-passes/videos/t5.script.md` | `ch03_t5_script.py` | `ch03_t5.js` + `ch03_t5.html`, on `core.js` + `ch01_kit.js` + `ch03_kit.js` |
| `ch03_summary` | `courses/apollo/chapters/03-ground-track-and-passes/videos/summary.script.md` | `ch03_summary_script.py` | `ch03_summary.js` + `ch03_summary.html`, on `core.js` + `ch01_kit.js` + `ch03_kit.js` |
| `ch04_opening` | `courses/apollo/chapters/04-orbit-types/videos/opening.script.md` | `ch04_opening_script.py` | `ch04_opening.js` + `ch04_opening.html`, on `core.js` + `ch01_kit.js` + `ch04_kit.js` |
| `ch04_t1` | `courses/apollo/chapters/04-orbit-types/videos/t1.script.md` | `ch04_t1_script.py` | `ch04_t1.js` + `ch04_t1.html`, on `core.js` + `ch01_kit.js` + `ch04_kit.js` |
| `ch04_t2` | `courses/apollo/chapters/04-orbit-types/videos/t2.script.md` | `ch04_t2_script.py` | `ch04_t2.js` + `ch04_t2.html`, on `core.js` + `ch01_kit.js` + `ch04_kit.js` |
| `ch04_t3` | `courses/apollo/chapters/04-orbit-types/videos/t3.script.md` | `ch04_t3_script.py` | `ch04_t3.js` + `ch04_t3.html`, on `core.js` + `ch01_kit.js` + `ch04_kit.js` |
| `ch04_t4` | `courses/apollo/chapters/04-orbit-types/videos/t4.script.md` | `ch04_t4_script.py` | `ch04_t4.js` + `ch04_t4.html`, on `core.js` + `ch01_kit.js` + `ch04_kit.js` |
| `ch04_t5` | `courses/apollo/chapters/04-orbit-types/videos/t5.script.md` | `ch04_t5_script.py` | `ch04_t5.js` + `ch04_t5.html`, on `core.js` + `ch01_kit.js` + `ch04_kit.js` |
| `ch04_t6` | `courses/apollo/chapters/04-orbit-types/videos/t6.script.md` | `ch04_t6_script.py` | `ch04_t6.js` + `ch04_t6.html`, on `core.js` + `ch01_kit.js` + `ch04_kit.js` |
| `ch04_summary` | `courses/apollo/chapters/04-orbit-types/videos/summary.script.md` | `ch04_summary_script.py` | `ch04_summary.js` + `ch04_summary.html`, on `core.js` + `ch01_kit.js` + `ch04_kit.js` |
| `ch05_opening` | `courses/apollo/chapters/05-perturbations-and-maneuvers/videos/opening.script.md` | `ch05_opening_script.py` | `ch05_opening.js` + `ch05_opening.html`, on `core.js` + `ch01_kit.js` + `ch05_kit.js` |
| `ch05_t1` | `courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t1.script.md` | `ch05_t1_script.py` | `ch05_t1.js` + `ch05_t1.html`, on `core.js` + `ch01_kit.js` + `ch05_kit.js` |
| `ch05_t2` | `courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t2.script.md` | `ch05_t2_script.py` | `ch05_t2.js` + `ch05_t2.html`, on `core.js` + `ch01_kit.js` + `ch05_kit.js` |
| `ch05_t3` | `courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t3.script.md` | `ch05_t3_script.py` | `ch05_t3.js` + `ch05_t3.html`, on `core.js` + `ch01_kit.js` + `ch05_kit.js` |
| `ch05_t4` | `courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t4.script.md` | `ch05_t4_script.py` | `ch05_t4.js` + `ch05_t4.html`, on `core.js` + `ch01_kit.js` + `ch05_kit.js` |
| `ch05_t5` | `courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t5.script.md` | `ch05_t5_script.py` | `ch05_t5.js` + `ch05_t5.html`, on `core.js` + `ch01_kit.js` + `ch05_kit.js` |
| `ch05_t6` | `courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t6.script.md` | `ch05_t6_script.py` | `ch05_t6.js` + `ch05_t6.html`, on `core.js` + `ch01_kit.js` + `ch05_kit.js` |
| `ch05_summary` | `courses/apollo/chapters/05-perturbations-and-maneuvers/videos/summary.script.md` | `ch05_summary_script.py` | `ch05_summary.js` + `ch05_summary.html`, on `core.js` + `ch01_kit.js` + `ch05_kit.js` |
| `ch06_opening` | `courses/apollo/chapters/06-time-frames-attitude/videos/opening.script.md` | `ch06_opening_script.py` | `ch06_opening.js` + `ch06_opening.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch06_kit.js` |
| `ch06_t1` | `courses/apollo/chapters/06-time-frames-attitude/videos/t1.script.md` | `ch06_t1_script.py` | `ch06_t1.js` + `ch06_t1.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch06_kit.js` |
| `ch06_t2` | `courses/apollo/chapters/06-time-frames-attitude/videos/t2.script.md` | `ch06_t2_script.py` | `ch06_t2.js` + `ch06_t2.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch06_kit.js` |
| `ch06_t3` | `courses/apollo/chapters/06-time-frames-attitude/videos/t3.script.md` | `ch06_t3_script.py` | `ch06_t3.js` + `ch06_t3.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch06_kit.js` |
| `ch06_t4` | `courses/apollo/chapters/06-time-frames-attitude/videos/t4.script.md` | `ch06_t4_script.py` | `ch06_t4.js` + `ch06_t4.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch06_kit.js` |
| `ch06_t5` | `courses/apollo/chapters/06-time-frames-attitude/videos/t5.script.md` | `ch06_t5_script.py` | `ch06_t5.js` + `ch06_t5.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch06_kit.js` |
| `ch06_summary` | `courses/apollo/chapters/06-time-frames-attitude/videos/summary.script.md` | `ch06_summary_script.py` | `ch06_summary.js` + `ch06_summary.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch06_kit.js` |
| `ch07_opening` | `courses/apollo/chapters/07-space-environment/videos/opening.script.md` | `ch07_opening_script.py` | `ch07_opening.js` + `ch07_opening.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch07_kit.js` |
| `ch07_t1` | `courses/apollo/chapters/07-space-environment/videos/t1.script.md` | `ch07_t1_script.py` | `ch07_t1.js` + `ch07_t1.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch07_kit.js` |
| `ch07_t2` | `courses/apollo/chapters/07-space-environment/videos/t2.script.md` | `ch07_t2_script.py` | `ch07_t2.js` + `ch07_t2.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch07_kit.js` |
| `ch07_t3` | `courses/apollo/chapters/07-space-environment/videos/t3.script.md` | `ch07_t3_script.py` | `ch07_t3.js` + `ch07_t3.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch07_kit.js` |
| `ch07_t4` | `courses/apollo/chapters/07-space-environment/videos/t4.script.md` | `ch07_t4_script.py` | `ch07_t4.js` + `ch07_t4.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch07_kit.js` |
| `ch07_t5` | `courses/apollo/chapters/07-space-environment/videos/t5.script.md` | `ch07_t5_script.py` | `ch07_t5.js` + `ch07_t5.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch07_kit.js` |
| `ch08_opening` | `courses/apollo/chapters/08-optics-and-eo-imaging/videos/opening.script.md` | `ch08_opening_script.py` | `ch08_opening.js` + `ch08_opening.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch08_kit.js` |
| `ch08_t1` | `courses/apollo/chapters/08-optics-and-eo-imaging/videos/t1.script.md` | `ch08_t1_script.py` | `ch08_t1.js` + `ch08_t1.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch08_kit.js` |
| `ch08_t2` | `courses/apollo/chapters/08-optics-and-eo-imaging/videos/t2.script.md` | `ch08_t2_script.py` | `ch08_t2.js` + `ch08_t2.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch08_kit.js` |
| `ch08_t3` | `courses/apollo/chapters/08-optics-and-eo-imaging/videos/t3.script.md` | `ch08_t3_script.py` | `ch08_t3.js` + `ch08_t3.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch08_kit.js` |
| `ch08_t4` | `courses/apollo/chapters/08-optics-and-eo-imaging/videos/t4.script.md` | `ch08_t4_script.py` | `ch08_t4.js` + `ch08_t4.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch08_kit.js` |
| `ch08_t5` | `courses/apollo/chapters/08-optics-and-eo-imaging/videos/t5.script.md` | `ch08_t5_script.py` | `ch08_t5.js` + `ch08_t5.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch08_kit.js` |
| `ch07_summary` | `courses/apollo/chapters/07-space-environment/videos/summary.script.md` | `ch07_summary_script.py` | `ch07_summary.js` + `ch07_summary.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch07_kit.js` |
| `ch08_summary` | `courses/apollo/chapters/08-optics-and-eo-imaging/videos/summary.script.md` | `ch08_summary_script.py` | `ch08_summary.js` + `ch08_summary.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch08_kit.js` |
| `ch09_opening` | `courses/apollo/chapters/09-signals-and-rf/videos/opening.script.md` | `ch09_opening_script.py` | `ch09_opening.js` + `ch09_opening.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch09_kit.js` |
| `ch09_t1` | `courses/apollo/chapters/09-signals-and-rf/videos/t1.script.md` | `ch09_t1_script.py` | `ch09_t1.js` + `ch09_t1.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch09_kit.js` |
| `ch09_t2` | `courses/apollo/chapters/09-signals-and-rf/videos/t2.script.md` | `ch09_t2_script.py` | `ch09_t2.js` + `ch09_t2.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch09_kit.js` |
| `ch09_t3` | `courses/apollo/chapters/09-signals-and-rf/videos/t3.script.md` | `ch09_t3_script.py` | `ch09_t3.js` + `ch09_t3.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch09_kit.js` |
| `ch09_t4` | `courses/apollo/chapters/09-signals-and-rf/videos/t4.script.md` | `ch09_t4_script.py` | `ch09_t4.js` + `ch09_t4.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch09_kit.js` |
| `ch09_t5` | `courses/apollo/chapters/09-signals-and-rf/videos/t5.script.md` | `ch09_t5_script.py` | `ch09_t5.js` + `ch09_t5.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch09_kit.js` |
| `ch09_t6` | `courses/apollo/chapters/09-signals-and-rf/videos/t6.script.md` | `ch09_t6_script.py` | `ch09_t6.js` + `ch09_t6.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch09_kit.js` |
| `ch09_summary` | `courses/apollo/chapters/09-signals-and-rf/videos/summary.script.md` | `ch09_summary_script.py` | `ch09_summary.js` + `ch09_summary.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch09_kit.js` |
| `ch10_opening` | `courses/apollo/chapters/10-radar-and-sar/videos/opening.script.md` | `ch10_opening_script.py` | `ch10_opening.js` + `ch10_opening.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch10_kit.js` |
| `ch10_t1` | `courses/apollo/chapters/10-radar-and-sar/videos/t1.script.md` | `ch10_t1_script.py` | `ch10_t1.js` + `ch10_t1.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch10_kit.js` |
| `ch10_t2` | `courses/apollo/chapters/10-radar-and-sar/videos/t2.script.md` | `ch10_t2_script.py` | `ch10_t2.js` + `ch10_t2.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch10_kit.js` |
| `ch10_t3` | `courses/apollo/chapters/10-radar-and-sar/videos/t3.script.md` | `ch10_t3_script.py` | `ch10_t3.js` + `ch10_t3.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch10_kit.js` |
| `ch10_t4` | `courses/apollo/chapters/10-radar-and-sar/videos/t4.script.md` | `ch10_t4_script.py` | `ch10_t4.js` + `ch10_t4.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch10_kit.js` |
| `ch10_t5` | `courses/apollo/chapters/10-radar-and-sar/videos/t5.script.md` | `ch10_t5_script.py` | `ch10_t5.js` + `ch10_t5.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch10_kit.js` |
| `ch10_t6` | `courses/apollo/chapters/10-radar-and-sar/videos/t6.script.md` | `ch10_t6_script.py` | `ch10_t6.js` + `ch10_t6.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch10_kit.js` |
| `ch10_summary` | `courses/apollo/chapters/10-radar-and-sar/videos/summary.script.md` | `ch10_summary_script.py` | `ch10_summary.js` + `ch10_summary.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch10_kit.js` |
| `ch11_opening` | `courses/apollo/chapters/11-gnss-and-geolocation/videos/opening.script.md` | `ch11_opening_script.py` | `ch11_opening.js` + `ch11_opening.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch11_kit.js` |
| `ch11_t1` | `courses/apollo/chapters/11-gnss-and-geolocation/videos/t1.script.md` | `ch11_t1_script.py` | `ch11_t1.js` + `ch11_t1.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch11_kit.js` |
| `ch11_t2` | `courses/apollo/chapters/11-gnss-and-geolocation/videos/t2.script.md` | `ch11_t2_script.py` | `ch11_t2.js` + `ch11_t2.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch11_kit.js` |
| `ch11_t3` | `courses/apollo/chapters/11-gnss-and-geolocation/videos/t3.script.md` | `ch11_t3_script.py` | `ch11_t3.js` + `ch11_t3.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch11_kit.js` |
| `ch11_t4` | `courses/apollo/chapters/11-gnss-and-geolocation/videos/t4.script.md` | `ch11_t4_script.py` | `ch11_t4.js` + `ch11_t4.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch11_kit.js` |
| `ch11_t5` | `courses/apollo/chapters/11-gnss-and-geolocation/videos/t5.script.md` | `ch11_t5_script.py` | `ch11_t5.js` + `ch11_t5.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch11_kit.js` |
| `ch11_summary` | `courses/apollo/chapters/11-gnss-and-geolocation/videos/summary.script.md` | `ch11_summary_script.py` | `ch11_summary.js` + `ch11_summary.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch11_kit.js` |
| `ch12_opening` | `courses/apollo/chapters/12-image-processing-and-compression/videos/opening.script.md` | `ch12_opening_script.py` | `ch12_opening.js` + `ch12_opening.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch12_kit.js` |
| `ch12_t1` | `courses/apollo/chapters/12-image-processing-and-compression/videos/t1.script.md` | `ch12_t1_script.py` | `ch12_t1.js` + `ch12_t1.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch12_kit.js` |
| `ch12_t2` | `courses/apollo/chapters/12-image-processing-and-compression/videos/t2.script.md` | `ch12_t2_script.py` | `ch12_t2.js` + `ch12_t2.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch12_kit.js` |
| `ch12_t3` | `courses/apollo/chapters/12-image-processing-and-compression/videos/t3.script.md` | `ch12_t3_script.py` | `ch12_t3.js` + `ch12_t3.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch12_kit.js` |
| `ch12_t4` | `courses/apollo/chapters/12-image-processing-and-compression/videos/t4.script.md` | `ch12_t4_script.py` | `ch12_t4.js` + `ch12_t4.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch12_kit.js` |
| `ch12_t5` | `courses/apollo/chapters/12-image-processing-and-compression/videos/t5.script.md` | `ch12_t5_script.py` | `ch12_t5.js` + `ch12_t5.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch12_kit.js` |
| `ch12_summary` | `courses/apollo/chapters/12-image-processing-and-compression/videos/summary.script.md` | `ch12_summary_script.py` | `ch12_summary.js` + `ch12_summary.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch12_kit.js` |
| `ch13_opening` | `courses/apollo/chapters/13-ground-station-and-mission-chain/videos/opening.script.md` | `ch13_opening_script.py` | `ch13_opening.js` + `ch13_opening.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch13_kit.js` |
| `ch13_t1` | `courses/apollo/chapters/13-ground-station-and-mission-chain/videos/t1.script.md` | `ch13_t1_script.py` | `ch13_t1.js` + `ch13_t1.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch13_kit.js` |
| `ch13_t2` | `courses/apollo/chapters/13-ground-station-and-mission-chain/videos/t2.script.md` | `ch13_t2_script.py` | `ch13_t2.js` + `ch13_t2.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch13_kit.js` |
| `ch13_t3` | `courses/apollo/chapters/13-ground-station-and-mission-chain/videos/t3.script.md` | `ch13_t3_script.py` | `ch13_t3.js` + `ch13_t3.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch13_kit.js` |
| `ch13_t4` | `courses/apollo/chapters/13-ground-station-and-mission-chain/videos/t4.script.md` | `ch13_t4_script.py` | `ch13_t4.js` + `ch13_t4.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch13_kit.js` |
| `ch13_t5` | `courses/apollo/chapters/13-ground-station-and-mission-chain/videos/t5.script.md` | `ch13_t5_script.py` | `ch13_t5.js` + `ch13_t5.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch13_kit.js` |
| `ch13_t6` | `courses/apollo/chapters/13-ground-station-and-mission-chain/videos/t6.script.md` | `ch13_t6_script.py` | `ch13_t6.js` + `ch13_t6.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch13_kit.js` |
| `ch13_summary` | `courses/apollo/chapters/13-ground-station-and-mission-chain/videos/summary.script.md` | `ch13_summary_script.py` | `ch13_summary.js` + `ch13_summary.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `ch13_kit.js` |
| `hn02_opening` | `courses/spaceeng/chapters/02-propulsion/videos/opening.script.md` (course הנדסת חלל, Hebrew only) | `hn02_opening_script.py` | `hn02_opening.js` + `hn02_opening.html`, on `core.js` + `ch01_kit.js` + `hn02_kit.js` |
| `hn02_t1` | `courses/spaceeng/chapters/02-propulsion/videos/t1.script.md` (course הנדסת חלל, Hebrew only) | `hn02_t1_script.py` | `hn02_t1.js` + `hn02_t1.html`, on `core.js` + `ch01_kit.js` + `hn02_kit.js` |
| `hn02_t2` | `courses/spaceeng/chapters/02-propulsion/videos/t2.script.md` (course הנדסת חלל, Hebrew only) | `hn02_t2_script.py` | `hn02_t2.js` + `hn02_t2.html`, on `core.js` + `ch01_kit.js` + `hn02_kit.js` |
| `hn02_t3` | `courses/spaceeng/chapters/02-propulsion/videos/t3.script.md` (course הנדסת חלל, Hebrew only) | `hn02_t3_script.py` | `hn02_t3.js` + `hn02_t3.html`, on `core.js` + `ch01_kit.js` + `hn02_kit.js` |
| `hn02_t4` | `courses/spaceeng/chapters/02-propulsion/videos/t4.script.md` (course הנדסת חלל, Hebrew only) | `hn02_t4_script.py` | `hn02_t4.js` + `hn02_t4.html`, on `core.js` + `ch01_kit.js` + `hn02_kit.js` |
| `hn02_t5` | `courses/spaceeng/chapters/02-propulsion/videos/t5.script.md` (course הנדסת חלל, Hebrew only) | `hn02_t5_script.py` | `hn02_t5.js` + `hn02_t5.html`, on `core.js` + `ch01_kit.js` + `hn02_kit.js` |
| `hn02_t6` | `courses/spaceeng/chapters/02-propulsion/videos/t6.script.md` (course הנדסת חלל, Hebrew only) | `hn02_t6_script.py` | `hn02_t6.js` + `hn02_t6.html`, on `core.js` + `ch01_kit.js` + `hn02_kit.js` |
| `hn03_opening` | `courses/spaceeng/chapters/03-power/videos/opening.script.md` (course הנדסת חלל, English first) | `hn03_opening_script.py` | `hn03_opening.js` + `hn03_opening.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `hn03_kit.js` |
| `hn03_t1` | `courses/spaceeng/chapters/03-power/videos/t1.script.md` (course הנדסת חלל, English first) | `hn03_t1_script.py` | `hn03_t1.js` + `hn03_t1.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `hn03_kit.js` |
| `hn03_t2` | `courses/spaceeng/chapters/03-power/videos/t2.script.md` (course הנדסת חלל, English first) | `hn03_t2_script.py` | `hn03_t2.js` + `hn03_t2.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `hn03_kit.js` |
| `hn03_t3` | `courses/spaceeng/chapters/03-power/videos/t3.script.md` (course הנדסת חלל, English first) | `hn03_t3_script.py` | `hn03_t3.js` + `hn03_t3.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `hn03_kit.js` |
| `hn03_t4` | `courses/spaceeng/chapters/03-power/videos/t4.script.md` (course הנדסת חלל, English first) | `hn03_t4_script.py` | `hn03_t4.js` + `hn03_t4.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `hn03_kit.js` |
| `hn03_t5` | `courses/spaceeng/chapters/03-power/videos/t5.script.md` (course הנדסת חלל, English first) | `hn03_t5_script.py` | `hn03_t5.js` + `hn03_t5.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `hn03_kit.js` |
| `hn03_t6` | `courses/spaceeng/chapters/03-power/videos/t6.script.md` (course הנדסת חלל, English first) | `hn03_t6_script.py` | `hn03_t6.js` + `hn03_t6.html`, on `core.js` + `ch01_kit.js` + `hq.js` + `space3d.js` + `hn03_kit.js` |
| `streak_why` | `tools/video/streak_why/script.md` (Hebrew only, campus-wide: the first visit of the daily practice) | `streak_why_script.py` | `streak_why.js` + `streak_why.html`, on `core.js` |

Chapters 2 to 5 (2026-12-09): the English version is recorded first, with a free Microsoft neural voice; the Hebrew
narration will be recorded later (its `say` text, with niqqud on the words in `MARKED`, is ready). Each chapter has a
storyboard, `courses/apollo/chapters/<chapter>/videos/plan.md`, and a drawing kit, `chNN_kit.js`. Every scene draws in both
languages: English strings in the code go through `T()`, their Hebrew sits in a `DICT` block of the same file.

## The look from chapter 6 on (2026-12-22)

Better pictures and larger words, asked for by the user on 2026-12-22. Chapters 1 to 5 stay as they are.

- `space3d.js` (`G3`): the Earth with real satellite pictures (day, night lights, clouds, air on the limb), the real star sky and
  one PBR satellite model that turns, opens (`xray`) and spins its wheels. WebGL on the software renderer of Chromium
  (`LAUNCH` in `video_cfg.js`), so every machine draws the same frames. Call `await G3.load()` in `VIDEO.prepare`.
- `hq.js`: the words and surfaces on top of the pictures (`head`, `say`, `rise`, `big`, `glass`, `glowArrow`, `clockFace`, `scene`...).
- `assets/`: the pictures and their credits; `vendor/`: three.js.
- Rules: a picture fills the frame and the words sit on it; words 26 px or larger on the 1280 x 720 frame; the captions own
  everything below y = 612, and nothing else may stand there: on a phone the lesson cuts it off and writes the words under the film
  (docs/lesson.md); the words of one scene leave before the next ones come in; at most one new idea on screen at a time;
  what moves is the thing being explained. Axis colours: X orange, Y green, Z blue. The satellite's camera looks along +Z.
- Check stills in both languages (`snap.js en ...`, `snap.js he ...`) before a render; a 2-minute video renders in 6 to 10 minutes on 4 cores.


### Rendering on GitHub (from 2026-12-22)

Full renders run on GitHub, every video cut into parts of about 45 seconds and each part on its own machine: list the videos in `render-queue.json` and push the working branch.
To repair a finished video, `"parts": {"<name>": [240, 280]}` beside the list draws only these seconds, and the artifact holds `<out>-<lang>-part.mp4` (`film/repair.py`).
Every branch has its own queue: one run at a time, and a newer push replaces the one that waits. A list equal to the one on `main` renders nothing (a new branch carries it along); to draw the same list again, change its `note`.
`.github/workflows/render-videos.yml` draws them without sound and keeps `<name>-<lang>` as an artifact for a week. Then, here:

```
gh api repos/<owner>/<repo>/actions/artifacts/<id>/zip > x.zip      # unpack into an empty folder
tools/video/add_sound.sh <that folder> <takes>/en <out> en           # adds narration.wav, the picture is not encoded again
python3 tools/video/publish_video.py <name> en <takes>/en            # after watching it
```

Before pushing, `node tools/video/check_frames.js en --video <name>` draws every frame small and lists the ones that throw.
The narration itself is not in the repo. A short look at motion (`PART=20,24`) is still done here.

## Files

- `videos.json`: one entry per video: its page, where its timelines go, the output name and the poster frame. Every tool takes `--video <name>` (default `opening`).
- `<name>_script.py`: the narration rows in both languages (the Hebrew line is also the caption), the cue words, which rows each recorded take holds (`TAKES`), and `STT_SAME`, the few words the speech-to-text check writes differently (numbers in digits, a spelling variant). Change a line here first.
- `build_timeline.py`: measures the takes of one language and writes `timeline.<lang>.json` (in the video's `timeline` folder) and the narration track.
- `core.js`: the shared renderer core for new videos (tokens, fonts, Hebrew strings `DICT` and `T()`, mirroring `X()`, timing `S()`/`cue()`, drawing primitives, backdrop, scale tags, captions, `makeVideo`). A video file adds its scenes and its own `DICT` entries and sets `window.VIDEO`. In Hebrew, layouts that follow reading order are mirrored with `X()`; diagrams and graphs are not.
- `ch01_kit.js`: what the chapter 1 videos share, loaded after `core.js`: the Earth, the station, the course constants, props (key, stone, apple, plane, car, cannon, astronaut), arrows, angle arcs, readouts and chips, a small formula renderer (`formula`, `formulaCard`: fractions, roots, sub- and superscripts, Latin letters in italic) and the cards of the topic summaries (`topicTitle`, `takeaways`, `nextUp`).
- `record_edge.py`: records a video's takes with a Microsoft neural voice (`en-US-AndrewNeural` by default) through the
  free Edge read-aloud service, with the voice's own word timing (`<TAKE>.words.json`; copy it to `<TAKE>.json` for
  `build_timeline.py`). The service drops some requests: the tool retries and keeps takes already recorded.
- `stt_check.py`: transcribes recorded English takes on this machine (faster-whisper, free) and prints where the transcript
  differs from the script.
- `align_he.py`: Hebrew narration, free: transcribes a recording on this machine (`ivrit-ai/whisper-large-v3-turbo-ct2`),
  compares every word with the script and writes the word timing of each take. A whole video can be recorded in one go
  (all takes, a blank line between them) as `ALL.mp3`; it is cut into takes in the pauses. Numbers in digits and spellings
  that sound the same are accepted and printed; any other difference stops it until it was listened to.
- `vowels_he.py`: Hebrew narration, free: a phoneme recogniser checks that every word written with niqqud was read with
  those vowels (it caught 7 of 10 wrong readings planted in a test). `--say` prints the sounds of any stretch.
- `make_doc.py`: writes a video's script document from its script module, its timelines and `docs/<name>.py`.
- `video_cfg.js`: reads `videos.json` and opens a video page in Chromium (used by the three tools below).
- `render_video.js`, `snap.js`, `poster.js`, `sheet.py`: rendering, stills for checking, the poster, contact sheets.

## Make or re-render a video

Work folder (not committed): `<takes>/<lang>/<TAKE>.mp3` for every take in `TAKES[lang]`, and its word timing from speech-to-text,
`<TAKE>.json` (`{"words": [{"text", "start", "end"}, ...]}`, as ElevenLabs Scribe returns it).

```
python3 tools/video/build_timeline.py en <takes> --video ch01_opening        # checks every word against the script; writes timeline.en.json and <takes>/en/narration.wav
node tools/video/render_video.js en <takes>/en 1.5 4 --video ch01_opening    # 1920x1080, 4 parallel pages; writes opening-en.mp4 and opening-en-poster.jpg
cp <takes>/en/opening-en.mp4 <takes>/en/opening-en-poster.jpg courses/apollo/chapters/01-orbital-mechanics/videos/ && python3 tools/build.py
```

Same for `he`. The build copies the videos into `site/`; those copies are not committed (`.gitignore`), since both deploys run the build. The course page reads its versions from `video.versions` in `courses/apollo/course.json`; a chapter page reads them
from `videos.<id>.versions` in the chapter's `data/00-meta.json`. Both show a language switch and share the learner's choice
(`campus:course:<course>:videoLang`).

- Record one take per group of rows (`generations_count` 1) and check every take with real speech-to-text before using it (ElevenLabs Scribe on the audio file itself). The word list that comes back with a generated take is the alignment of the input text, so it always "matches" and proves nothing.
- `build_timeline.py` refuses a take whose transcript differs from the script, so a mispronounced or skipped word is caught before rendering. When the voice says a different but correct word, change the caption to what is said (the `he` field) and keep the text sent to the voice in `say`. When only the transcript's spelling differs (it writes "300" for "three hundred"), add the pair to `STT_SAME`; every use is printed.
- Speech-to-text cannot hear a Hebrew homograph: both readings are spelled the same, so the check passes. Before recording, look for words with a common second reading and send them with niqqud in `say` (the bare הקפה was read "ha-kafe", the coffee; `הַקָּפָה` is read right). The transcript check and the cue words ignore niqqud. `vowels_he.py` checks the vowels of every pointed word. To confirm one by hand, compare the formants of the word's last vowel with words of the same take that end in /a/ and in /e/.
- `--estimate` builds a timeline from word counts, to draw before any narration exists.
- Preview single frames while editing: `node tools/video/snap.js he /tmp/frames 12.5 @m3 @f8:0.9 --video <name>` (seconds, or a row: `@id` is 70% into the row, `@id:0.2` is 20% into it).
- `<name>.html` loads the renderer and the campus fonts; open it with a timeline to scrub by hand (`VIDEO.init(tl, 1)`, `VIDEO.draw(t)`; the course opening uses `OPENING`).
- Small numbers on screen use `F.SN` (Noto Sans): the campus number font's dotted zero reads as an 8 at small sizes.
- The public repository and site must not carry unit numbers, branch or base names.
- Needs Node with Playwright and Chromium, ffmpeg, Python 3 with Pillow (only for contact sheets).
