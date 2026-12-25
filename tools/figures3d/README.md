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
| `lake.py` | the frozen lake and the stone on its string: `lake-ice`, `lake-stone` |
| `desk.py` | the sheet of paper, the pin and the pencil: `desk-*` |
| `suit.py`, `cart.py` | NASA's suit for work in space, empty: `suit.py` takes it out of NASA's model without its backpack and bends an arm, `cart.py` puts it on its platform: `cart-suit`, `cart-net`, `cart-arm` (six stages of a throw side by side) |
| `voyager.py` | NASA's model of Voyager from the side of its golden record, in the materials of the real one; its three generators and its two antennas of ten metres are drawn at their real size: `voyager` |
| `engine.py` | a rocket engine from outside, with a short nozzle or a huge one: `engine-sl`, `engine-vac` |
| `tank.py` | a glass tank on a small satellite engine: `tank-engine` |
| `launcher.py` | the parts of a launcher (closed and opened body, ends of the tanks, engines, ring between two stages, nose, satellite, launch mount), one picture each; `atlas.py` lays them in one file and prints where each stands: `launcher-parts` |
| `solid.py` | a solid motor cut across: its steel case and the block of propellant, joined by `atlas.py`: `solid-motor`. The hole is cut by the demonstration |
| `tap.py` | a chrome tap with its lever in six places, a clear bucket, the water in it and a stream: `tap-*`. The demonstration cuts the picture of the full bucket at the level of the water |
| `cuts.py`, `glow.py` | three small engines cut open, one body with different insides (grains, a hot coil, an electric arc); `glow.py` adds the dark ground, the light around hot metal and the gas: `engine-mono`, `engine-coil`, `engine-arc` |
| `dish.py` | a home dish on a wall, cut out, and behind it the southern half of an evening sky, laid out as a map (east, south, west): `sky-dish`, `sky-south` |
| `photos.py` | places and bodies out of photographs: `cart-edge`, `engine-*`, `weigh-*`, `drift-*`, `chamber` (NASA), `fall-field`, `sky-low` (Poly Haven) |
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

      python3 fetch.py light studio_small_09 champagne_castle_1 kloppenheim_02
      python3 fetch.py panorama champagne_castle_1 kloppenheim_02
      python3 fetch.py model cross_pein_hammer stationery_supplies
      python3 fetch.py texture concrete_wall_007 metal_plate wood_table_001 snow_02 rock_surface

- from [images.nasa.gov](https://images.nasa.gov): `as15-87-11849`, `PIA17760`, `iss012e16907`, `s126e008146`, `iss017e009056`, `GRC-1969-C-02599`, `iss051e039977`, `6527705`, `SSC-20240229-s00310`, `art001e001683`, `iss073e0814070`, `PIA23879`, `PIA04247`, `s84-27017`, `8903737`, `GRC-1964-C-69680`.
- from [NASA 3D Resources](https://science.nasa.gov/3d-resources/extravehicular-mobility-unit/): the model of the suit, as `emu/emu.glb`, and [the model of Voyager](https://science.nasa.gov/3d-resources/voyager-probe-a/), as `voyager/voyager.glb`. They are packed with Draco, so `suit.py` and `voyager.py` also need `pip install DracoPy`.

## Rules

- `camera()` takes the same numbers as `Sat3.camera` in the demonstrations: the angle is of the height of the picture. So a line that the canvas draws falls on the rendered body.
- Say where every picture came from. No photograph that belongs to somebody else, no face of a real person that was changed.
- Pack a dark picture with a higher quality (86 to 90): at 80 its grain is lost.
- Look at the result inside the demonstration, small (360 px), in the dark and in the light mode, before it goes in.
