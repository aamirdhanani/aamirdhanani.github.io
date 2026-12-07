# aamirdhanani.com: design plan

## Brief
- **Subject:** Aamir Dhanani. MSc Business Analytics student at Ivey (previously software developer at Niagara Clifton Group, BSc CS from Brock). Builds software and hardware (split keyboard, macro pad), runs (514 runs, 4,386 km lifetime, a 78.55 km / 15 h ultra, a 4:09 marathon), photographs cars and Formula 1, travels a lot by car.
- **Audience:** recruiters and classmates first, friends second.
- **Job:** "this is who I am, here is the proof, here is how to reach me."
- **Assets:** 157 of his own photographs, race photos, project photos, a Garmin feed refreshed every 6 h by GitHub Actions (routes as SVG paths, YTD and lifetime totals, a 365-day heatmap), a travel log with coordinates.
- **Constraints:** static hosting on GitHub Pages at aamirdhanani.com; Garmin sync must keep working; /aom/ and /msca/ are standalone pages that stay as they are.
- **Assumptions:** none invented. Every number and line on the site comes from his existing data files or copy (typos fixed, dashes removed).

## Phase 1: Concepts

| | A. Recorded (material) | B. Exit numbers (place) | C. Timing tower (formal) |
|---|---|---|---|
| Idea | The site is drawn from what Aamir records: GPS tracks, race splits, trips and frames. His latest real run traces across the hero and updates every time he runs | The site is the drive between Niagara and London, Ontario: each section is a highway exit sign | Everything is a row on an F1 timing screen: positions, gaps, sector colours |
| Anchor | His own Garmin GPS feed (auto-synced), real race times, lat/lng travel log | Brock (St Catharines) to Ivey (London) along the QEW/403/401 | F1 fan, F1 photographer, sim racer |
| Signature | The latest route draws itself as a huge line; a position dot keeps lapping it and scroll moves it along with a real km readout | Signs slide in like passing traffic | Rows re-order with gaps ticking |
| Screenshot | The name at mega size with his last real route traced over it, readout beneath | A green exit sign with his name | A timing tower of hobbies |
| O / F / Fe / P | 4 / 5 / 4 / 2 | 4 / 3 / 4 / 3 | 3 / 4 / 5 / 4 |

**Pick A.** It's the only one that can't be moved to someone else: the hero is literally his last run, and it changes when he runs again. It unifies the three halves of the site (routes for running, the racing line in his F1 frames, trips on a map). Steal from C for the race log (rows with times in tabular figures). Steal from B's road voice for the 404 ("Off route").

## Concept Card
```
Idea:        A site drawn from what Aamir records: his last real run traces across the top, and every page is a log (frames, splits, trips, builds).
Metaphor:    A GPS watch and its activity file: tracks, laps, splits, waypoints, a position dot.
Signature:   Hero route trace. The most recent GPS route from the Garmin feed draws itself across the hero; a position dot laps it at rest and scroll carries it along the route while a readout shows km along that real distance (patterns.md driver + idle; motion.md idle state).
Emotion:     Alert and outdoorsy precision. "This person goes places and logs it."
Motion verb: Trace. Lines draw along their path, things advance in the direction of travel, never pop.
Screenshot:  AAMIR DHANANI in wide heavy type with a blue GPS line running through it, the readout "London Running, 4 Oct 2026, 3.79 km, 7:02 /km" beneath.
```

## Phase 2: Art direction

### Palette (map paper, ink, road-paint yellow; day and night)
The site follows the visitor's own clock: day (07:00 to 19:00) on map paper, night on near-black. Photo galleries are always night. Set before first paint in `Base.astro`; `?mode=day|night` overrides for checking.

| Role | Day | Night | Note |
|---|---|---|---|
| ground | `#E8EBE8` | `#101211` | topo map sheet / night road |
| ink | `#121513` | `#ECECE6` | |
| muted | `#555C57` | `#9BA39D` | 5.7:1 / 7:1 |
| route | `#FFD60A` cased in ink | `#FFD60A` | hi-vis yellow. By day it is road paint: a yellow line with a thin ink edge, because yellow alone is 1.3:1 on the light ground |
| mark | `#FFD60A` | `#FFD60A` | hover fills, row tracks, highlighter band on links (ink text on top) |
| accent | ink | `#FFD60A` | focus rings and anything that must pass 3:1 |
| land / border | `#D7DCD7` / ink 30% | `#1C201D` / paper 22% | travel atlas |

### Type
- **Archivo** (Google, variable width 62 to 125, weight 100 to 900), one family, two voices: display at width 125 / weight 800, tracking -0.04em; text at width 100 / weight 400.
- **JetBrains Mono** only for recorded data: distances, paces, times, dates, coordinates, frame counts. Never for decorative labels.
- Scale: tokens `--t-mega` to `--t-xs`, display leading 0.86.

### Grid and rhythm
12 columns, fluid gutter. Three hang lines: col 1, col 5, col 9. Section moods: tight (hero to statement), airy (photography), full (travel map), finale.

### Shape
Radius 0 everywhere. The only round things are the position dot and route endpoints.

### Motion language
- Eases: engine `expo.out` / `expo.inOut`, plus `power3.out` for hover.
- Trace: SVG stroke-dashoffset draws, underlines that draw left to right, row tracks that draw across the bottom of a hovered row, arrows that advance 6 px.
- Page transition: an ink panel wipes in from the left in the direction of travel with a 2 px route-blue leading edge and the destination's name; it exits to the right.
- No loader. The hero intro (route draw + name lines) is the opening moment; a loader would only delay a 2 s LCP.
- No WebGL. The concept is lines; SVG carries it at a fraction of the weight.

### Micro-interactions (one per role)
| Role | Treatment |
|---|---|
| Rows (photo series, projects, races, hobbies, trips) | a route-blue track draws across the bottom edge, the arrow advances; series rows also show a cursor preview of the cover on desktop |
| Nav links, text links | underline traces left to right; current page keeps it |
| Primary buttons (email) | ink fill wipes in from the left, text inverts |
| Inline links in body text | underline at rest, thickens on hover |
| Photo tiles | the frame tightens (inner image scales 1.04 inside a clip) |

### Idle
The hero position dot keeps lapping the route (about 40 s a lap), paused off screen, still under reduced motion. Fitness route cards trace on hover only.

**Decision:** inner pages are still at rest. The route is the home page's signature and repeating a loop on every page would turn it into decoration. Inner pages carry life through the row tracks, the trace transition, the trip lines drawing on and the counters.

### Composition plan (home)
```
HERO (poster + route)
| AAMIR                                 [route line huge over cols 5-12] |
| DHANANI                                                              |
| I build software, run long ...      | Activity  Date  Distance  Pace |

STATEMENT + FACTS (statement / data)
|         | Builder, runner, photographer. 3 lines at t-l                 |
| Now     | MSc ...        Previously | Software developer ...           |

PHOTOGRAPHY (index list + cursor preview)
| Photography                                                          |
| Automotive ..................................... 34 frames  ->      |
| Formula 1  ..................................... 69 frames  ->      |

THE LONG WAY (big numerals, real)
| 4,386 km     514 runs     78.55 km in 15:07     4:09 marathon       |

BUILT (asymmetric pair)
| [split keyboard photo 7 cols]          | Lisant / Archive / ...     |

ON THE ROAD (full map)
| plotted pins joined in date order (SVG)    | recent trips list      |

FOOTER FINALE
| Say hi.  contact@aamirdhanani.com [fill button]   socials          |
```

### Genericness test
- First instinct was cream + terracotta + italic serif accent (the old site, and AI tell #1). Replaced with map grey + route blue + one wide grotesk.
- First instinct for the hero was a portrait photo. Replaced with his own GPS route, which nobody else has.
- First instinct for travel was a Leaflet map with tiles (heavy, 60 unlabeled markers). Replaced with a tile-free SVG plot of his pins joined in date order, so trips become a route too.
- Mono only where the number was actually recorded.
- Travel map: a tile-free plot looked abstract (no geography). Replaced with a build-time Natural Earth atlas (land, borders, lakes) in three Mercator panels, Europe largest because it holds 37 of the 60 pins, with automatic label placement.

## Pages
`/`, `/portfolio/` (work index), `/portfolio/photography/`, `/portfolio/photography/<Series>/`, `/portfolio/projects/`, `/portfolio/racing/`, `/hobbies/`, `/fitness/`, `/travel/`, `/contact/`, `/journal/` (unlisted, as before), `/aom/` and `/msca/` (static copies), `404`.
