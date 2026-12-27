# Bodies that look real, for the demonstrations

A demonstration of a course draws its arrows, graphs and numbers on a canvas. The body itself (a stone on ice, a case on a scale, a hammer) is a picture: rendered here with light from a photographed place, or cut out of a real photograph. Drawn stick figures and grey boxes looked childish, and readers of the course said so.

The pictures live in `campus/assets/ground/`, each with a row in its `credits.json`. The demonstrations load them with `R.pic()` and `S.shot()` (`courses/spaceeng/chapters/01-orbits/sims/00-z-real.js`).

| script | what it makes |
|---|---|
| `kit.py` | what the others share: scene, light, materials, bodies, camera, render |
| `stone.py` | the curling stone and the ice: `rink`, `rink-snow`, `rink-stone` |
| `case.py` | the case of 80 kg on its scale: `weigh-*`, before `photos.py places` lays the place behind it |
| `drop.py` | `drop-hammer`, `drop-feather` |
| `tower.py` | the mast of 20 m: `fall-tower` |
| `lift.py` | the goods lift, with the case and the scale of `case.py`: `lift-cage`, `lift-case`, `lift-wall` |
| `mast.py` | the same case and scale on the top of a mast that goes straight down, and on the snow of the South Pole: `mast-top`, `mast-snow`. The camera, the box of each picture and the place of the display are written in the file and in the demonstration (`t1-g-altitude`), which lays the Earth under them |
| `lake.py` | the frozen lake and the stone on its string: `lake-ice`, `lake-stone` |
| `desk.py` | the sheet of paper, the pin and the pencil: `desk-*` |
| `suit.py`, `cart.py` | NASA's suit for work in space, empty: `suit.py` takes it out of NASA's model without its backpack and bends an arm, `cart.py` puts it on its platform: `cart-suit`, `cart-net`, `cart-arm` (six stages of a throw side by side) |
| `voyager.py` | NASA's model of Voyager from the side of its golden record, in the materials of the real one; its three generators and its two antennas of ten metres are drawn at their real size: `voyager`; with `talks`, from the side to which it sends, its dish toward the Earth: `voyager-talks` |
| `engine.py` | a rocket engine from outside, with a short nozzle or a huge one: `engine-sl`, `engine-vac` |
| `tank.py` | a glass tank on a small satellite engine: `tank-engine` |
| `craft.py` | three spacecraft and the tanks of six engines, seen from so far away that a metre has the same length everywhere, so that a drawing can put them side by side at one scale: `craft-moon` (Apollo's lunar module), `craft-dawn`, `craft-geo`, `ball-metal`, `ball-fibre`, `ball-motor` |
| `webb.py` | not a picture but a body that turns on the page: NASA's model of the James Webb telescope, made light enough (about 20,000 triangles) and cut into parts that the drawing colours by itself: `webb.bin`, read by `S.model()` of the 3D kit |
| `pipe.py` | a hot box and a radiator, joined by a bar of aluminium or by a heat pipe that is cut open, with and without liquid in its grooves; what stands between the two does not change along the way, so the demonstration draws it as long as it needs. `photos.py pipes` lays them on one sheet: `pipe-parts` |
| `bench.py` | a solar cell at work: the cell, a box that sets its voltage and a lamp, on an optical table: `cell-bench`. The same scene is drawn once with the lamp off and once with the lamp on; the difference, on black, is what its light adds (`cell-lamp`), and a demonstration lays it over the first with `lighter`, as strong as the lamp is. `cell-wire` is the wire of the lamp alone, to be coloured by its heat |
| `launcher.py` | the parts of a launcher (closed and opened body, ends of the tanks, engines, ring between two stages, nose, satellite, launch mount), one picture each; `atlas.py` lays them in one file and prints where each stands: `launcher-parts` |
| `solid.py` | a solid motor cut across: its steel case and the block of propellant, joined by `atlas.py`: `solid-motor`. The hole is cut by the demonstration |
| `tap.py` | a chrome tap with its lever in six places, a clear bucket, the water in it and a stream: `tap-*`. The demonstration cuts the picture of the full bucket at the level of the water |
| `cuts.py`, `glow.py` | three small engines cut open, one body with different insides (grains, a hot coil, an electric arc); `glow.py` adds the dark ground, the light around hot metal and the gas: `engine-mono`, `engine-coil`, `engine-arc` |
| `fuel.py` | one lump of nuclear fuel at ten temperatures, from cold to white hot, side by side in one picture; the demonstration goes from one to the next: `fuel-heat` |
| `dish.py` | a home dish on a wall, cut out, and behind it the southern half of an evening sky, laid out as a map (east, south, west): `sky-dish`, `sky-south` |
| `echo.py` | the ground that a radar meets, cut open along its beam: a calm lake, damp sand, pebbles, ploughed soil, and a house in its yard: `echo-lake`, `echo-sand`, `echo-stones`, `echo-soil`, `echo-house` |
| `mirror.py` | mirrors of telescopes seen from the front, a round one and the 18 gold hexagons of Webb, and NASA's empty suit standing beside them: `mirror-round`, `mirror-webb`, `suit-standing` |
| `leaf.py` | one real leaf, spread out and seen from above: `leaf-green` |
| `village.py` | the ground of a village from straight above, and the skins of its walls, roofs and trees: `village-*`. The houses themselves are built by the demonstration (`E.town` in `07-observation/sims/01-eye.js`), so that the camera and the sun can go round them |
| `sea.py` | two fishing boats 24 metres apart from the air, and the open sea: `sar-boats`, `sar-sea` |
| `place.py` | one photographed desert at night, by day and under clouds, all three cut to the same view, and the slab a ground station stands on: `place-*`. `S.place()` lays them on the ground and the sky around a scene, so that the hand can turn it |
| `photos.py` | places and bodies out of photographs: `cart-edge`, `engine-*`, `weigh-*`, `drift-*`, `chamber`, `sun-disk` (NASA), `fall-field`, `sky-low`, `echo-hills`, `echo-clouds` (Poly Haven); `sun-limb`, the edge of the Sun; `planets`, the eight planets in a row; `see-bay`, two satellite pictures of one day joined (NASA GIBS); `fields-240km` and `fields-1000km`, the plains around the farm of `fields-60km`, for an error of many kilometres (NASA GIBS); `orbit-strips`, eight strips of the ground near one orbit of our satellite, each of a day without clouds (NASA GIBS); `see-dust`, the same islands on a clean day and in a dust storm two days later (NASA GIBS); `sky-orbit`, all that a mirror at 700 km can show, for the mirrors of `S.draw` (`k: 12`); `job-*`, a photograph for each of the eight jobs of propulsion; `things`, familiar things in one row of squares, to measure a speed and a force with; `engine-row`, ten engines in one row of squares, out of `engine-*` |
| `fetch.py` | brings free lights, models and surfaces of Poly Haven into `FIG_IN` |
| `pack.py` | PNG to webp in `campus/assets/ground/` |

## How

Blender runs as a Python library, outside the repository. It needs exactly the Python that its wheel was built for (5.3 wants 3.13):

    python3.13 -m venv /tmp/figures/env && /tmp/figures/env/bin/pip install bpy pillow numpy
    export FIG_IN=/tmp/figures/in FIG_OUT=/tmp/figures/out; mkdir -p $FIG_IN $FIG_OUT
    /tmp/figures/env/bin/python stone.py ice 0.3 16 4        # a quick look
    /tmp/figures/env/bin/python stone.py ice 1 48 4          # the real one, about a minute on four cores
    python3 pack.py $FIG_OUT/stone-ice.png rink 84

What has to be in `FIG_IN`:

- from [Poly Haven](https://polyhaven.com) (CC0), with `fetch.py`:

      python3 fetch.py light studio_small_09 champagne_castle_1 kloppenheim_02 kloofendal_48d_partly_cloudy_puresky kiara_9_dusk
      python3 fetch.py panorama champagne_castle_1 kloppenheim_02 kloofendal_48d_partly_cloudy_puresky
      python3 fetch.py panorama rogland_clear_night rogland_moonlit_night rogland_overcast
      python3 fetch.py model cross_pein_hammer stationery_supplies anthurium_botany_01
      python3 fetch.py texture concrete_wall_007 metal_plate wood_table_001 snow_02 rock_surface
      python3 fetch.py texture asphalt_02 white_plaster_02 clay_roof_tiles_03 farm_soil excavated_soil_wall damp_sand ganges_river_pebbles leafy_grass aerial_grass_rock

- from [images.nasa.gov](https://images.nasa.gov): `as15-87-11849`, `PIA17760`, `iss012e16907`, `s126e008146`, `iss017e009056`, `GRC-1969-C-02599`, `iss051e039977`, `6527705`, `SSC-20240229-s00310`, `art001e001683`, `iss073e0814070`, `PIA23879`, `PIA04247`, `s84-27017`, `8903737`, `GRC-1964-C-69680`, `GSFC_20171208_Archive_e001770`, `GSFC_20171208_Archive_e000676`, `PIA15163`, `PIA23791`, `PIA18182`, `PIA00046`.
- from [NASA 3D Resources](https://science.nasa.gov/3d-resources/extravehicular-mobility-unit/): the model of the suit, as `emu/emu.glb`, and [the model of Voyager](https://science.nasa.gov/3d-resources/voyager-probe-a/), as `voyager/voyager.glb`; [Apollo's lunar module](https://science.nasa.gov/3d-resources/apollo-lunar-module/), as `lm/lm.glb`, and [Dawn](https://science.nasa.gov/3d-resources/dawn/), as `dawn/dawn.glb`; [the James Webb telescope](https://science.nasa.gov/3d-resources/james-webb-space-telescope-a/), as `webb/webb-a.glb`. Most are packed with Draco, so `suit.py`, `voyager.py`, `craft.py` and `webb.py` also need `pip install DracoPy`.

How the pictures of chapter 7 of space engineering were made and packed. Their drawings know the place of everything in the frame, so they keep it whole:

      python echo.py lake 1 64 4                                                   # and sand, stones, soil, house
      python mirror.py round 0.75 64 2 kloofendal_48d_partly_cloudy_puresky 0 -30
      python mirror.py webb 0.75 64 2 kiara_9_dusk 0 -25 0.3
      python mirror.py suit 1 48 4
      python sea.py boats 0.75 40 2; python sea.py strip 0.75 40 2
      python3 village.py; python3 -I photos.py hills; python3 -I photos.py clouds; python3 -I photos.py sun; python3 -I photos.py limb; python3 -I photos.py planets; python3 -I photos.py orbit; python3 -I photos.py bay fetch; python3 -I photos.py bay; python3 -I photos.py plains fetch; python3 -I photos.py plains; python3 -I photos.py strips fetch; python3 -I photos.py strips; python3 -I photos.py dust fetch; python3 -I photos.py dust; python3 -I photos.py things; python3 -I photos.py jobs; python3 -I photos.py engines; python3 -I photos.py row      # jobs needs craft-geo.png of craft.py; row reads the engines that are already packed
      python3 pack.py $FIG_OUT/echo-lake.png echo-lake 74 1300 1 whole 80          # house and hills too; sand and soil 70, stones 66
      python3 pack.py $FIG_OUT/echo-clouds.png echo-clouds 60 1000 1 whole 60
      python3 pack.py $FIG_OUT/mirror-round.png mirror-round 82 560 1 whole        # webb 84; suit-standing 84 420
      python craft.py moon 1 110 4                                                 # and dawn, geo, metal, fibre, motor; then, for each: python3 pack.py $FIG_OUT/craft-moon.png craft-moon 88 0 1 whole 100
      python pipe.py bar 1 72 3                                                    # and wet, dry, none, bead; then: python3 -I photos.py pipes; python3 pack.py $FIG_OUT/pipe-parts.png pipe-parts 86 0 1 whole 100
      python webb.py ../../campus/assets/ground/webb.bin                           # a body for Sat3.model(), not a picture: nothing to pack
      python3 pack.py $FIG_OUT/sar-boats.png sar-boats 84; python3 pack.py $FIG_OUT/sar-strip.png sar-sea 82
      python3 pack.py $FIG_OUT/village-ground.png village-ground 88 1024; python3 pack.py $FIG_OUT/village-skins.png village-skins 80
      python3 pack.py $FIG_OUT/sun-disk.png sun-disk 88 192 1 whole; python3 pack.py $FIG_OUT/sun-limb.png sun-limb 80 238 1 whole 92; python3 pack.py $FIG_OUT/planets.png planets 84 1024 1 whole 92

## Rules

- `camera()` takes the same numbers as `Sat3.camera` in the demonstrations: the angle is of the height of the picture. So a line that the canvas draws falls on the rendered body.
- Say where every picture came from. No photograph that belongs to somebody else, no face of a real person that was changed.
- Pack a dark picture with a higher quality (86 to 90): at 80 its grain is lost.
- Look at the result inside the demonstration, small (360 px), in the dark and in the light mode, before it goes in.
