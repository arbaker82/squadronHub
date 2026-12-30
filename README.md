# squadronHub

Global Aviation & Carrier Atlas.

**Live Map:** https://arbaker82.github.io/squadronHub/

## Map organization

The toolbar keeps the military menu compact: **Navy - Carriers**, **Navy - Shore**, and **Air Force** are grouped under **Military**. Each layer shows all included locations together; marker colors and list labels distinguish services where applicable. Lower-right legend items are clickable: selecting one isolates that point type or service without hiding other legend buttons, and clicking it again restores all points in the layer. Marine airfields are included in Navy - Shore and identified by service. **Warbirds** remains a separate top-level category, followed by Helicopters, Bush, Gliders, GA, and Airliners. The curated datasets are intended as notable/relevant shortlists, generally capped at 100 locations rather than complete inventories. Smaller military layers reflect the number of qualifying sites.

## Military layers

- [Navy - Carriers](https://arbaker82.github.io/squadronHub/?layer=navy-carriers) includes US, UK, and French carrier/amphibious-ship locations, shown together.
- [Navy - Shore](https://arbaker82.github.io/squadronHub/?layer=navy-shore) combines 34 US Navy, two Royal Navy / Royal Marines, one Koninklijke Marine, and 10 US Marine Corps airfields. Its legend combines Royal Navy and Royal Marines into one filter category. It focuses on active service airfields and Navy aviation locations with ICAO codes, including shared host airfields, and excludes auxiliary/outlying training fields. The Royal Marines do not operate a separate airfield network; RNAS Yeovilton is a shared Royal Navy / Royal Marines location and is shown once. Marine locations are labeled by service in the list and map tooltips.
- [Air Force](https://arbaker82.github.io/squadronHub/?layer=airforce) combines 21 RAF flying stations, 66 USAF flying bases, and five Koninklijke Luchtmacht bases. The USAF list excludes support-only stations and does not include every Air National Guard or Air Force Reserve host location.
- [Warbirds](https://arbaker82.github.io/squadronHub/?layer=warbirds) is a separate category containing 29 selected warbird and aviation-heritage sites across the UK, Europe, North America, Australia, and New Zealand. Additions include the [RAF Museum Midlands](https://www.rafmuseum.org.uk/midlands/), [The Museum of Flight](https://www.museumofflight.org/), [Palm Springs Air Museum](https://palmspringsairmuseum.org/), [Valiant Air Command](https://www.valiantaircommand.com/), [Canadian Museum of Flight](https://canadianmuseumofflight.ca/), [HARS Aviation Museum](https://hars.org.au/), [Fighter World](https://fighterworld.com.au/), and [Omaka Aviation Heritage Centre](https://www.omaka.org.nz/). Other selections include [IWM Duxford](https://www.iwm.org.uk/visits/iwm-duxford), Planes of Fame at Chino, the Canadian Warplane Heritage Museum, and the Temora Aviation Museum. The layer excludes locations already listed in the active RAF layer.

## Civilian layers

- [Bush](https://arbaker82.github.io/squadronHub/?layer=bush) shows 100 notable backcountry strips, remote community fields, and scenic bush-flying destinations. The editorial selection includes Idaho backcountry strips such as Johnson Creek and Big Creek, Alaska and Canadian wilderness fields, Himalayan mountain airports such as Lukla, and remote sites in Papua New Guinea, New Zealand, and Scandinavia. It is not an official simulator ranking or a complete inventory; some identifiers are local rather than ICAO.
- [Gliders](https://arbaker82.github.io/squadronHub/?layer=glider) shows 100 notable gliderports and glider-friendly airfields selected from the community-maintained [MSFS 2024 Detailed Small Airports and Gliderports map](https://www.google.com/maps/d/u/0/viewer?mid=1vuvn-FbugmtlCZeadvBmsag3V4ENbEk), discussed in the [Microsoft Flight Simulator forums](https://forums.flightsimulator.com/t/detailed-small-airports-default-2024-scenery/699850). “Top 100” is an editorial shortlist, not an official simulator ranking or a complete inventory of every airfield marked “Glider Friendly.” Identifiers are kept as shown in the source and can be local codes rather than ICAO.
- [General aviation](https://arbaker82.github.io/squadronHub/?layer=ga) shows 100 notable GA destinations, fly-in venues, historic fields, and active GA hubs. It is an editorial selection, not a traffic ranking or complete inventory.
- [Helicopters](https://arbaker82.github.io/squadronHub/?layer=helicopters) shows 100 city, medical, and landmark heliports selected from OurAirports. Many are restricted-use or emergency-only; not all are publicly accessible.
- [Airliners](https://arbaker82.github.io/squadronHub/?layer=airliners) combines the 50 airports ranked highest by 2025 passenger traffic with 50 additional prominent global airline hubs. Only the first 50 are traffic-ranked; the rest are an editorial shortlist.

## Data notes

Airport identifiers and coordinates for the curated aviation layers are from the public-domain [OurAirports dataset](https://ourairports.com/data/); heliports, glider fields, and bush strips may use local identifiers where no ICAO code is published. The Air Force service lists are cross-checked against the [RAF station directory](https://www.raf.mod.uk/our-organisation/stations/), the [USAF installations list](https://en.wikipedia.org/wiki/List_of_United_States_Air_Force_installations), and the [Koninklijke Luchtmacht](https://www.defensie.nl/organisatie/luchtmacht). The Airliner layer's passenger-traffic top 50 follows the 2025 table in [List of busiest airports by passenger traffic](https://en.wikipedia.org/wiki/List_of_busiest_airports_by_passenger_traffic); its remaining locations are selected global hubs, not a published ranking.

Older country-specific layer URLs (for example `?layer=raf` and `?layer=us-navy`) remain available and now open their combined layer. The Navy inventory is cross-checked against the [US Navy airfields list](https://en.wikipedia.org/wiki/List_of_United_States_Naval_Air_Stations), [RNAS Culdrose](https://en.wikipedia.org/wiki/Royal_Naval_Air_Station_Culdrose), [RNAS Yeovilton](https://en.wikipedia.org/wiki/Royal_Naval_Air_Station_Yeovilton), and [De Kooy Airfield](https://en.wikipedia.org/wiki/De_Kooy_Airport). Coordinates, identifiers, and scenery/detail can vary by simulator version and installed content.

## Flight planning

Use the map zoom controls or mouse wheel to zoom in up to 24× for more space between nearby airfields. Right-click an airfield marker to copy its identifier for pasting into a flight planner. Some curated and glider layers use local identifiers rather than ICAO codes.
