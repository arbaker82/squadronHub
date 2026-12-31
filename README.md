# squadronHub

Global MSFS Flight Atlas.

**Live Map:** https://arbaker82.github.io/squadronHub/

## Map organization

The toolbar keeps the military menu compact: **Navy - Carriers**, **Navy - Shore**, **Air Force**, and **Warbirds** are grouped under **Military**. Each layer shows all included locations together; marker colors and list labels distinguish services where applicable. Lower-right Navy - Shore controls independently toggle US Navy / Marines, Royal Navy, and Koninklijke Marine. The **EU Navies** button toggles all represented EU navies together; its adjacent dropdown arrow opens individual service toggles. These controls remain available even when all Navy markers are hidden. The other legends isolate a point type or service and restore all points when clicked again. Marine airfields are included in Navy - Shore and identified by service. Helicopters, Bush, Gliders, GA, and Airliners remain separate top-level categories. The curated datasets are intended as notable/relevant shortlists, generally capped at 100 locations rather than complete inventories. Smaller military layers reflect the number of qualifying sites.

## Military layers

- [Navy - Carriers](https://arbaker82.github.io/squadronHub/?layer=navy-carriers) includes US, UK, and French carrier/amphibious-ship locations, shown together.
- [Navy - Shore](https://arbaker82.github.io/squadronHub/?layer=navy-shore) includes US Navy and Marine Corps, Royal Navy / Royal Marines, Koninklijke Marine, European navies, and Royal Australian Navy locations. Australia is represented by HMAS Albatross, the Naval Air Station Nowra. It focuses on active service airfields and Navy aviation locations with ICAO codes, including shared host airfields, and excludes auxiliary/outlying training fields. The Royal Marines do not operate a separate airfield network; RNAS Yeovilton is a shared Royal Navy / Royal Marines location and is shown once. Marine locations are labeled by service in the list and map tooltips.
- The EU military expansion adds European Navy and Air Force bases and marks each national service with a distinct color. German Air Force entries use the **Luftwaffe** name; Navy entries and all other national air forces use English service names unless a national name is already a famous/official proper name.
- [Air Force](https://arbaker82.github.io/squadronHub/?layer=airforce) combines RAF, USAF, Koninklijke Luchtmacht, RAAF, and the expanded European Air Force inventory, including a dedicated **Luftwaffe** category for Germany. The **EU Air Forces** button toggles all other listed European air forces together; its adjacent dropdown arrow opens individual service toggles. RAF, USAF, Koninklijke Luchtmacht, and RAAF have separate buttons. The RAAF selection includes 16 Australian bases and operating locations. European entries use English service names except for the German Luftwaffe. The USAF list excludes support-only stations and does not include every Air National Guard or Air Force Reserve host location.
- [Warbirds](https://arbaker82.github.io/squadronHub/?layer=warbirds) is a separate category containing 29 selected warbird and aviation-heritage sites across the UK, Europe, North America, Australia, and New Zealand. Additions include the [RAF Museum Midlands](https://www.rafmuseum.org.uk/midlands/), [The Museum of Flight](https://www.museumofflight.org/), [Palm Springs Air Museum](https://palmspringsairmuseum.org/), [Valiant Air Command](https://www.valiantaircommand.com/), [Canadian Museum of Flight](https://canadianmuseumofflight.ca/), [HARS Aviation Museum](https://hars.org.au/), [Fighter World](https://fighterworld.com.au/), and [Omaka Aviation Heritage Centre](https://www.omaka.org.nz/). Other selections include [IWM Duxford](https://www.iwm.org.uk/visits/iwm-duxford), Planes of Fame at Chino, the Canadian Warplane Heritage Museum, and the Temora Aviation Museum. The layer excludes locations already listed in the active RAF layer.

## Civilian layers

- [Bush](https://arbaker82.github.io/squadronHub/?layer=bush) shows 100 notable backcountry strips, remote community fields, and scenic bush-flying destinations. Color-coded filters group them as **Scenic & Tourist**, **Backcountry Strips**, **Mountain & High-Altitude**, and **Remote & Frontier**; each airfield is assigned one primary category. The editorial selection includes Idaho backcountry strips such as Johnson Creek and Big Creek, Alaska and Canadian wilderness fields, Himalayan mountain airports such as Lukla, and remote sites in Papua New Guinea, New Zealand, and Scandinavia. It is not an official simulator ranking or a complete inventory; some identifiers are local rather than ICAO.
- [Gliders](https://arbaker82.github.io/squadronHub/?layer=glider) shows 100 notable gliderports and glider-friendly airfields selected from the community-maintained [MSFS 2024 Detailed Small Airports and Gliderports map](https://www.google.com/maps/d/u/0/viewer?mid=1vuvn-FbugmtlCZeadvBmsag3V4ENbEk), discussed in the [Microsoft Flight Simulator forums](https://forums.flightsimulator.com/t/detailed-small-airports-default-2024-scenery/699850). Color-coded filters show the primary editorial category for each site: **Mountain & Wave**, **Ridge & Coastal**, **Flatland Thermals**, and **Cross-Country & Competition**. Categories describe a site's general soaring character, not exclusive conditions or capabilities. “Top 100” is an editorial shortlist, not an official simulator ranking or a complete inventory of every airfield marked “Glider Friendly.” Identifiers are kept as shown in the source and can be local codes rather than ICAO.
- [General aviation](https://arbaker82.github.io/squadronHub/?layer=ga) shows 100 notable GA destinations, fly-in venues, historic fields, and active GA hubs. Color-coded filters group them as **Executive & Urban GA**, **Community & Training**, **Fly-In & Airshow**, and **Scenic & Leisure**; each field has one primary editorial category. It is not a traffic ranking or complete inventory.
- [Helicopters](https://arbaker82.github.io/squadronHub/?layer=helicopters) shows 100 city, medical, sightseeing, and aviation-heritage heliports selected from OurAirports, with about half serving medical sites. Color-coded Medical, City & commercial, Sightseeing, and Heritage filters toggle matching map markers and list entries. Highlights include heliports at Grand Canyon West, Niagara Falls, Victoria Falls, and the Yorkshire Air Museum. Many sites are restricted-use or emergency-only; not all are publicly accessible.
- [Airliners](https://arbaker82.github.io/squadronHub/?layer=airliners) combines the 50 airports ranked highest by 2025 passenger traffic with 42 additional global hubs and 8 regional/feeder airports. Color-coded filters group locations as **Global Mega-Hubs**, **Major Network Hubs**, **Regional & Feeder Airports**, and **Leisure & Seasonal Gateways**. Regional service can use jets or turboprops; aircraft and schedules vary.

## Data notes

Airport identifiers and coordinates for the curated aviation layers are from the public-domain [OurAirports dataset](https://ourairports.com/data/); heliports, glider fields, and bush strips may use local identifiers where no ICAO code is published. The Air Force service lists are cross-checked against the [RAF station directory](https://www.raf.mod.uk/our-organisation/stations/), the [USAF installations list](https://en.wikipedia.org/wiki/List_of_United_States_Air_Force_installations), and the [Koninklijke Luchtmacht](https://www.defensie.nl/organisatie/luchtmacht). The Airliner layer's passenger-traffic top 50 follows the 2025 table in [List of busiest airports by passenger traffic](https://en.wikipedia.org/wiki/List_of_busiest_airports_by_passenger_traffic); its 42 additional hubs and 8 regional/feeder airports are an editorial shortlist, not a published ranking. Aircraft and schedules at regional airports vary.

Older country-specific layer URLs (for example `?layer=raf` and `?layer=us-navy`) remain available and now open their combined layer. The Navy inventory is cross-checked against the [US Navy airfields list](https://en.wikipedia.org/wiki/List_of_United_States_Naval_Air_Stations), [RNAS Culdrose](https://en.wikipedia.org/wiki/Royal_Naval_Air_Station_Culdrose), [RNAS Yeovilton](https://en.wikipedia.org/wiki/Royal_Naval_Air_Station_Yeovilton), and [De Kooy Airfield](https://en.wikipedia.org/wiki/De_Kooy_Airport). Coordinates, identifiers, and scenery/detail can vary by simulator version and installed content.

## Development checks

The repository includes a dependency-free dataset validator. Run it before committing
changes to either aviation data file:

```bash
python3 scripts/validate_data.py
```

On a machine with Node/npm installed, the same check is available as:

```bash
npm run validate:data
```

The checks validate required fields, coordinate ranges, category coverage, duplicate
category assignments, unknown category references, local script references, duplicate
HTML IDs, and basic script/style tag balance. Codes shared intentionally by multiple
layers are reported as informational output.

Curated airfields also have a canonical registry in `aviation-airfields.js`. Shared
codes reuse one normalized name and coordinate record for flight-plan indexing; a
layer may still retain its own descriptive detail text.

Carrier deployment data is maintained separately in `data/deployments.js` and loaded
before the application code. The remaining inline aviation arrays will be moved into
the `data/` directory using the same pattern.

Military airfield arrays are maintained in `data/military-airfields.js`; this includes
Air Force, warbird, and Navy shore locations.

The application behavior is loaded from `scripts/app.js`, while `index.html` now
contains the page structure. Styles live in `styles.css`, shared browser helpers
live in `scripts/app-utils.js`, and the runtime imports its data and state modules
explicitly from `scripts/app/`.

To run the browser smoke tests, serve the repository over HTTP and open
`tests/browser-smoke.html`. They cover module loading, dataset availability,
state creation, and basic flight-plan calculations.

## Flight planning

Open **Flight Plan** to search and set a departure and arrival, then add ordered stops. Each supported location card has an **Add to flight plan** menu for adding it as departure, arrival, or waypoint; Miltech carrier entries are excluded because they are third-party addon objects rather than simulator flight-plan airfields. Click **Choose point on map** to select a custom location, or click a marker on a supported layer. Assign the selected point as departure or arrival, add it as a waypoint, or insert it before/after an existing waypoint. Airport markers retain their airport identity; supported non-airport markers such as heliports are added as coordinate-based user waypoints. The route is drawn on the map and can be exported as an MSFS `.pln` file. Some airfield identifiers may not match your MSFS installation. Right-click an airfield marker to copy its identifier.
