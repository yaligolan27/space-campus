# Bodies that look real, for the demonstrations

A demonstration of a course draws its arrows, graphs and numbers on a canvas. The body itself (a stone on ice, a case on a scale, a hammer) is a picture: rendered here with light from a photographed place, or cut out of a real photograph. Drawn stick figures and grey boxes looked childish, and readers of the course said so.

The pictures live in `campus/assets/ground/`, each with a row in its `credits.json`. The demonstrations load them with `R.pic()` and `S.shot()` (`courses/spaceeng/chapters/01-orbits/sims/00-z-real.js`).

| script | what it makes |
|---|---|
| `kit.py` | what the others share: scene, light, materials, bodies, camera, render |
| `stone.py` | the curling stone and the ice: `rink`, `rink-snow`, `rink-stone` |
| `case.py` | the case of 80 kg on its scale: `weigh-*`, before `photos.py places` lays the place behind it |
| `drop.py` | `drop-hammer`, `drop-feather` |
| `photos.py` | places and bodies out of photographs of NASA: `weigh-*`, `drift-*`, `chamber` |
| `pack.py` | PNG to webp in `campus/assets/ground/` |

## How

Blender runs as a Python library, outside the repository. It needs exactly the Python that its wheel was built for (5.3 wants 3.13):

    python3.13 -m venv /tmp/figures/env && /tmp/figures/env/bin/pip install bpy pillow numpy
    export FIG_IN=/tmp/figures/in FIG_OUT=/tmp/figures/out; mkdir -p $FIG_IN $FIG_OUT
    /tmp/figures/env/bin/python stone.py ice 0.3 16 4        # a quick look
    /tmp/figures/env/bin/python stone.py ice 1 48 4          # the real one, about a minute on four cores
    python3 pack.py $FIG_OUT/stone-ice.png rink 84

What has to be in `FIG_IN`:

- from [Poly Haven](https://polyhaven.com) (CC0): `studio_small_09_1k.hdr`, `champagne_castle_1_1k.hdr` and its flat picture `champagne_castle_1.jpg`, and the model `cross_pein_hammer/` with its textures;
- from [images.nasa.gov](https://images.nasa.gov): `as15-87-11849`, `PIA17760`, `iss012e16907`, `s126e008146`, `iss017e009056`, `GRC-1969-C-02599`.

## Rules

- `camera()` takes the same numbers as `Sat3.camera` in the demonstrations: the angle is of the height of the picture. So a line that the canvas draws falls on the rendered body.
- Say where every picture came from. No photograph that belongs to somebody else, no face of a real person that was changed.
- Look at the result inside the demonstration, small (360 px), in the dark and in the light mode, before it goes in.
