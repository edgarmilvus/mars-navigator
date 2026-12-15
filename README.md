# Mars Navigator

An interactive 3D globe of Mars in a single web page: latitude and longitude, MOLA relief, all surface missions, cursor coordinates, local solar time and Wikipedia links.

**Live demo:** <https://edgarmilvus.github.io/mars-navigator/>

![Mars Navigator globe](screenshot-globe.png)

![Mars Navigator close-up](screenshot-detail-2.png)

## What it does

- **Rotating Mars globe** with the IAU geographic grid: equator, prime meridian at Airy-0 and both poles.
- **30° grid** of parallels and meridians, with the equator and prime meridian highlighted.
- **MOLA relief** baked into the globe as a bump map, with a vertical exaggeration slider from 0× to 4×.
- **16 surface missions**, newest first: Mars 2, Mars 3, Mars 6, Viking 1, Viking 2, Pathfinder & Sojourner, Mars Polar Lander, Beagle 2, Spirit, Opportunity, Phoenix, Curiosity, Schiaparelli, InSight, Perseverance & Ingenuity and Zhurong. Successful landings have filled dots; crashed or lost missions have hollow dots.
- **Cursor readout**: latitude, longitude, approximate MOLA elevation above the areoid and **local true solar time**, computed with the NASA GISS Mars24 algorithm.
- **Wikipedia links**: every mission row and every map label opens its English Wikipedia page in a new tab. Clicking a mission row first turns the globe to its landing site, then opens Wikipedia after the move; labels open immediately.
- **Progressive detail**: the page starts with a 2K texture. When you zoom in, an 8K color texture and a 4K MOLA relief map are loaded on demand. A status badge shows the load and falls back to the 2K view if the detail files are unavailable.
- **English UI** throughout, with keyboard-focusable controls and reduced-motion support for the loading animations.

## Controls

| Action | Control |
| --- | --- |
| Rotate the globe | Drag with the mouse or one finger |
| Zoom in / out | Scroll wheel or trackpad. On standard displays the closest view is camera distance 1.25; on high-DPI displays it stops at 1.8 so the 8K texture stays sharp. While the 8K detail is loading, zoom is held at 3.8 and continues automatically when it is ready. |
| Pause / resume the rotation | **Pause rotation** / **Resume rotation** |
| Show / hide the 30° grid | **Hide 30° grid** / **Show 30° grid** |
| Reset the view | **Reset view** |
| Show / hide the missions panel | **Hide missions** / **Show missions** |
| Change the relief | **Relief** slider in the Cursor panel |
| Open a mission or feature on Wikipedia | Click a mission row (the globe turns to the site first) or any label on the globe |

`Hide missions` removes both the right-hand panel and all mission markers and labels from the globe; reference features stay visible.

## Run locally

The built page is self-contained except for the optional high-resolution file, so it can be opened directly:

```sh
open index.html          # or open mars-navigator.html
```

Keep `mars-8k.js` in the same folder as the HTML. Without it, the globe still works and the 8K zoom falls back to the 2K texture.

For a local HTTP server instead:

```sh
python3 -m http.server 8080
# then open http://localhost:8080/
```

A modern browser with WebGL is required.

## Build from source

The generated `index.html`, `mars-navigator.html` and `mars-8k.js` are committed, so no build is needed to view or deploy the page.

To rebuild, with Node.js 18+:

```sh
node build.mjs
```

This rewrites:

- `mars-navigator.html` — the local entry point;
- `index.html` — the GitHub Pages entry point;
- `mars-8k.js` — the lazy-loaded 8K color texture plus the 4K MOLA relief texture, embedded as base64 so it also works from `file://`.

The build reads `template.html`, `three.min.js`, `mars.jpg`, `mars-8k.webp`, `mola-height.png` and `mola-relief.png`.

### Source assets

| File | What it is |
| --- | --- |
| `template.html` | The application: HTML, CSS and Three.js scene code |
| `build.mjs` | Inlines the 2K texture, Three.js and the MOLA preview; writes the lazy 8K bundle |
| `three.min.js` | Three.js r128 (MIT) |
| `mars.jpg` | 2K Solar System Scope Mars texture, embedded in the page |
| `mars-8k.webp` | 8K Solar System Scope Mars texture, WebP, used by the lazy bundle |
| `mola-height.png` | 1024×512 full-range MOLA height preview, used for the elevation readout and initial relief |
| `mola-relief.png` | 4096×2048 contrast-stretched MOLA relief map, used for detailed shading |
| `mars-sites.json` | Landing-site source data downloaded from azmth.space |

The MOLA maps were made from the NASA MGS MOLA 16 pixels/degree MEGDR topography (`megt90n000eb.img`, 5760×2880, 16-bit metres), rolled so longitude 0° is at the centre of the equirectangular image, then downsampled.

## Data and credits

- **Mars textures:** [Solar System Scope](https://www.solarsystemscope.com/textures/), CC BY 4.0.
- **Topography:** NASA / MGS MOLA, MOLA 16 ppd MEGDR from the [PDS Geosciences Node](https://pds-geosciences.wustl.edu/missions/mgs/megdr.html). NASA data are in the public domain.
- **Mars local time:** [NASA GISS Mars24 Sunclock — Algorithm and Worked Examples](https://www.giss.nasa.gov/tools/mars24/help/algorithm.html), based on Allison & McEwen (2000). The implementation uses the mean-solar-time and equation-of-time formulas with the current TT−UTC offset.
- **Landing-site coordinates:** [azmth.space Mars site catalogue](https://azmth.space/mars/data), CC BY 4.0, with sources including NASA, HiRISE, NSSDCA, ESA and CNSA. No confirmed impact site exists for Deep Space 2.
- **Geographic reference:** IAU / USGS Astrogeology; elevation datum is the Martian areoid.
- **Wikipedia links:** English Wikipedia.
- **Three.js:** MIT, <https://threejs.org/>.

## Licence

The application code and documentation are released under the [MIT License](LICENSE). The bundled textures, map data and mission coordinates keep their original licences and attribution as listed above. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Limitations

- The elevation readout uses a 1024×512 downsampled MOLA grid, so it is approximate (labelled as such in the UI).
- Local solar time is a mean/true solar time model, not a Mars mission clock; it uses the current leap-second offset and does not account for local topography.
- The 8K and relief detail is loaded on demand; on a slow connection the status badge may stay visible for a few seconds and zoom pauses at a medium distance until the detail is ready.
- On high-DPI screens the maximum zoom is capped at camera distance 1.8 so that one screen pixel does not cover several 8K texture pixels. Standard displays can reach 1.25.
- The globe is a visualisation, not a navigation or mission-planning tool.
