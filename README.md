# Fireworks over the Ferry Building

**San Francisco in 100% procedural 3D.** Fly between fireworks over the bay, drop into coastal fog, and follow the Embarcadero marquee lights to the Ferry Building. Inside, pass the moving split-flap board, climb to SHACK15, and look out over the water from a plywood baby grand built down to its 88 keys.

**[Launch the live demo](https://ai3d-dev.github.io/worldneverends-fireworks-ferry-building-sf-demo/)** · **[Watch fireworks and weather](media/fireworks-and-weather.mp4)** · **[Watch the interior walkthrough](media/interior-walkthrough.mp4)**

Built with World Never Ends. Explore the recipe format, tools, and example worlds in the upstream repository. [World Never Ends on GitHub](https://github.com/ai3d-dev/worldneverends)

[![Fireworks illuminate the Ferry Building clock tower and San Francisco Bay](media/fireworks.jpg)](https://ai3d-dev.github.io/worldneverends-fireworks-ferry-building-sf-demo/)

Every surface you see in the player is generated. The stone courses, window frames, leaves, porcelain, wood grain, rain and reflected light come from geometry or shaders. **Zero imported meshes, image textures, baked lighting maps or sky images.** The pictures and videos here were captured from the running demo.

## About 99% smaller in WNE Recipe Format

**1.27 MB of WNE Recipe Format reconstructs 1.79 million placed triangles.** The base waterfront stores a seed, reusable forms, numeric mesh programs, materials and placements. WNE Engine builds the geometry in the browser.

| Base waterfront | Uncompressed size |
| --- | ---: |
| WNE recipe with Forms source embedded | **1,274,969 bytes** |
| The same geometry expanded into raw buffers per placement | **113,513,856 bytes** |
| Reduction | **98.88%** |

The measurement counts position, normal, index, vertex color and face-material buffers for each of the 20,426 placements. It uses a raw, non-instanced geometry baseline. The comparison is limited to the base recipe and its geometry, with no optimized GLB, player code, media or GPU memory in the baseline. Run `npm run measure` to reproduce it. [Download the assembled recipe](https://ai3d-dev.github.io/worldneverends-fireworks-ferry-building-sf-demo/recipe.json)

## Fireworks, fog and rain

| Fireworks over the clock tower | Rain on the Embarcadero | From the north wing |
| --- | --- | --- |
| [![Firework shells burst and light up smoke above the clock tower](media/fireworks.gif)](media/fireworks-and-weather.mp4) | [![Rain splashes onto the wet arcade pavement](media/rain.gif)](media/fireworks-and-weather.mp4) | [![The camera moves past the plywood grand by the bay windows](media/shack15.gif)](media/interior-walkthrough.mp4) |

- **Fireworks** run a 42-second show. The shells and embers follow trajectories with drag, gravity and wind. Bursts illuminate drifting smoke and reflect in the bay.
- **Weather** layers moving marine fog, falling rain, splash particles and ripples on reflective pavement. Fog and rain can run with the fireworks.
- **Palms** grow from seeded geometry in Rust compiled to WebAssembly. WebGPU animates the wind field, with a CPU fallback.

## From the bay to the Grand Hall

| Waterfront | Streets and weather |
| --- | --- |
| ![The Ferry Building and slips seen from the bay](media/ferry-from-the-bay.jpg) **Ferry Plaza** | ![F Line tracks and the Ferry Building from Market Street](media/embarcadero.jpg) **The Embarcadero** |
| ![The clock dial, stone joints and tower under a blue sky](media/clock-tower.jpg) **Clock tower** | ![Procedural date palms along the waterfront](media/date-palms.jpg) **Date palm canopy** |
| ![Fog drifts between the skyline and the waterfront](media/marine-layer.jpg) **Marine layer** | ![Lamplight reflects from rain-slick pavement](media/wet-arcade.jpg) **Wet arcade** |
| ![The fireworks finale over the Ferry Building](media/finale.jpg) **Finale** | ![Droplets and reflections along the Embarcadero](media/rain.jpg) **Downpour** |

| Ferry Building interior | SHACK15 north wing |
| --- | --- |
| ![Counters and signs in the Ferry Building marketplace](media/marketplace.jpg) **Marketplace** | ![The SHACK15 desk at the north end of the second floor](media/shack15-reception.jpg) **Second-floor reception** |
| ![The procedural split-flap board in the main passage](media/dispatch-board.jpg) **Departure board** | ![The curved bar beneath suspended pendant lights](media/shack15-cafe.jpg) **Café** |
| ![Mosaic floor and steel arches of the Grand Hall](media/grand-hall.jpg) **Grand Hall** | ![Seating beside large arched windows](media/bay-lounge.jpg) **Bay lounge** |
| ![Plywood baby grand in daylight](media/plywood-grand.jpg) **Plywood grand** | ![The same piano bay after dark](media/piano-after-dark.jpg) **Night lighting** |

[Look under the piano lid](media/soundboard.jpg) · [Exterior reel, 22 seconds](media/fireworks-and-weather.mp4) · [Interior reel, 16 seconds](media/interior-walkthrough.mp4)

## Explore

Open the demo in a hardware-accelerated browser. **Inside** opens the departure hall. **SHACK15** starts at the clock tower portico. Advance through named views with **← / →**, or choose a view from the menu. SHACK15 is in the north wing, on your left from the Embarcadero. The route goes from the portico to level two, turns left, and continues from reception to the upstairs café and lounge.

Drag to look and use **WASD** to fly. **Q / E** change altitude, **Space** pauses motion, **H** hides the controls, and **F / G / R** toggle fireworks, fog and rain. Touch users can drag and use the view menu. Reduced-motion mode starts paused.

## Build and remix

Use Node 24 or later.

```sh
npm ci
npm run build
npm test
npm run measure
```

Open `dist/index.html` directly in a browser for the offline player. The HTML embeds the assembled recipe, browser code and palm WebAssembly. `dist/recipe.json` is the portable base recipe.

| Source | What it controls |
| --- | --- |
| [world.json](world.json) and [forms.pipe](forms.pipe) | The base WNE recipe, primitive shapes, camera poses and procedural mesh programs |
| [build-world.mjs](src/build-world.mjs) | Regenerates the base recipe from the street, architecture and waterfront modules. Run `npm run world` after editing those generators. |
| [interior.mjs](src/interior.mjs) and [piano.mjs](src/piano.mjs) | The detailed interior, furnishings and instrument geometry |
| [pyro.mjs](src/pyro.mjs), [rain.mjs](src/rain.mjs) and [marine.mjs](src/marine.mjs) | The live effects layered onto the base world |
| [palm.rs](src/palms/palm.rs) and [wind.mjs](src/wind.mjs) | Palm growth and wind. To rebuild WebAssembly, run `rustup target add wasm32-unknown-unknown` and `sh src/palms/build.sh`. |

This is a procedural interpretation of the waterfront. The skyline is condensed and the interior dimensions and furnishings are estimated from references. Navigation is free flight. The piano and walkthroughs are silent.

## References and license

- The clock tower and terminal draw on historical drawings and Port of San Francisco records. [Historic American Buildings Survey](https://tile.loc.gov/storage-services/master/pnp/habshaer/ca/ca0600/ca0641/data/ca0641data.pdf) · [Port of San Francisco](https://www.sfport.com/media/9505/download)
- The portico and SHACK15 entrance route follow published plans and visitor directions. Venue photography informed the big bay windows, seating and stairs. [Portico plan, page 9](https://www.bcdc.ca.gov/wp-content/uploads/sites/354/2023/04/04-10-ferry-building-enhancement-port-of-san-francisco-waterfront-design.pdf#page=9) · [Arrival directions](https://events.edelman.com/trust/trust-barometer/2024-trust-san-francisco/registration) · [SHACK15](https://www.shack15.com/about) · [Venue photos](https://ai-dev.deeplearning.ai/past-events/sf)
- Diffusion Studio's procedural WebGPU vegetation demo inspired the approach to animated foliage. The palm geometry and wind implementation are original to this scene. [Diffusion Studio demo](https://github.com/diffusionstudio/procedural-webgpu-vegitation)
- The original scene code, recipe and demo captures are released under MIT. The compiled WNE Engine browser component and Three.js carry separate notices. AI-assisted authoring credit is recorded in the recipe. [MIT license](LICENSE) · [Runtime notice](runtime/NOTICE.md) · [Three.js license](runtime/THREE-LICENSE.txt)
