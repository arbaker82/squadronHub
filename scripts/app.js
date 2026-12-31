
    const GLOBAL_ESCORTS = [
      { section: "UK CARRIERS", ship: "HMS UKCSG Escorts: Type 23 Frigates", type: "Escort / Hard Deck", code: "N/A", role: "Anti-Submarine / General Escort Task Force", region: "Global" },
      { section: "UK CARRIERS", ship: "HMS UKCSG Escorts: Type 45 Destroyers", type: "Escort / Hard Deck", code: "N/A", role: "Air Defense Escort Task Force", region: "Global" },
      { section: "AMPHIBIOUS", ship: "ARG Escort: USS San Antonio (LPD-17)", type: "Escort / Hard Deck", code: "N/A", role: "ARG Task Force Escort", region: "Global" },
      { section: "AMPHIBIOUS", ship: "ARG Escort: USNS Mercy (T-AH-19)", type: "Escort / Hard Deck", code: "N/A", role: "Hospital Ship Support", region: "Global" },
      { section: "AMPHIBIOUS", ship: "ARG Escort: USS Lewis B. Puller (ESB-3)", type: "Escort / Hard Deck", code: "N/A", role: "Expeditionary Sea Base", region: "Global" },
      { section: "AMPHIBIOUS", ship: "USS Virginia (SSN-774)", type: "Escort / Hard Deck", code: "N/A", role: "Nuclear Attack Submarine Escort", region: "Global" }
    ];

    const AIR_FORCE_COLORS = {
      RAF: "#60a5fa",
      USAF: "#f87171",
      RNLAF: "#fbbf24",
      RAAF: "#facc15",
      Luftwaffe: "#a78bfa",
      "French Air and Space Force": "#818cf8",
      "Italian Air Force": "#22d3ee",
      "Spanish Air and Space Force": "#fb7185",
      "Polish Air Force": "#f97316",
      "Belgian Air Component": "#84cc16",
      "Royal Danish Air Force": "#c084fc",
      "Finnish Air Force": "#38bdf8",
      "Swedish Air Force": "#eab308",
      "Norwegian Air Force": "#14b8a6",
      "Irish Air Corps": "#4ade80",
      "Czech Air Force": "#ef4444",
      "Hungarian Air Force": "#f43f5e",
      "Portuguese Air Force": "#10b981",
      "Romanian Air Force": "#60a5fa",
      "Greek Hellenic Air Force": "#2dd4bf",
      "Croatian Air Force": "#fb923c",
      "Slovak Air Force": "#d946ef",
      "Slovenian Air Force": "#a3e635",
      "Bulgarian Air Force": "#dc2626",
      "Austrian Air Force": "#e11d48",
      "Estonian Air Force": "#0ea5e9",
      "Latvian Air Force": "#8b5cf6",
      "Lithuanian Air Force": "#f59e0b",
      "Luxembourg Armed Forces": "#67e8f9",
      "Malta Air Wing": "#be123c",
      "Cypriot National Guard": "#2dd4bf"
    };


    AIR_BASES.push(...CURATED_AIRFIELD_LAYERS["dutch-airforce"].airfields.map(airfield => ({
      ...airfield,
      service: "RNLAF"
    })));

    AIR_BASES.push(
      // Luftwaffe
      { service: "Luftwaffe", code: "ETNW", name: "Wunstorf Air Base", detail: "Lower Saxony, Germany", lat: 52.457001, lng: 9.42717 },
      { service: "Luftwaffe", code: "ETNG", name: "Büchel Air Base", detail: "Rhineland-Palatinate, Germany", lat: 50.173801, lng: 7.06333 },
      { service: "Luftwaffe", code: "ETNS", name: "Schleswig Air Base", detail: "Schleswig-Holstein, Germany", lat: 54.45935, lng: 9.51633 },
      { service: "Luftwaffe", code: "ETNL", name: "Laage Air Base", detail: "Mecklenburg-Vorpommern, Germany", lat: 53.918201, lng: 12.2783 },
      { service: "Luftwaffe", code: "ETOU", name: "Wittmundhafen Air Base", detail: "Lower Saxony, Germany", lat: 53.547798, lng: 7.66733 },
      { service: "Luftwaffe", code: "ETNH", name: "Hohn Air Base", detail: "Schleswig-Holstein, Germany", lat: 54.312199, lng: 9.53817 },
      { service: "Luftwaffe", code: "ETSH", name: "Holzdorf Air Base", detail: "Saxony-Anhalt, Germany", lat: 51.768299, lng: 13.1677 },
      { service: "Luftwaffe", code: "ETSA", name: "Landsberg Air Base", detail: "Bavaria, Germany", lat: 48.070999, lng: 10.9061 },
      { service: "Luftwaffe", code: "ETSE", name: "Erding Air Base", detail: "Bavaria, Germany", lat: 48.3223, lng: 11.9487 },
      { service: "Luftwaffe", code: "ETSI", name: "Ingolstadt Manching Airport", detail: "Bavaria, Germany", lat: 48.715698, lng: 11.534 },
      { service: "Luftwaffe", code: "ETSF", name: "Fürstenfeldbruck Air Base", detail: "Bavaria, Germany", lat: 48.2057, lng: 11.2669 },
      { service: "Luftwaffe", code: "ETAD", name: "Spangdahlem Air Base", detail: "Rhineland-Palatinate, Germany · NATO", lat: 49.976507, lng: 6.698413 },

      // French Air and Space Force
      { service: "French Air and Space Force", code: "LFXB", name: "Saint-Dizier–Robinson Air Base", detail: "Grand Est, France", lat: 48.636, lng: 4.89947 },
      { service: "French Air and Space Force", code: "LFSB", name: "BA 116 Luxeuil-Saint-Sauveur", detail: "Franche-Comté, France", lat: 47.7832, lng: 6.36406 },
      { service: "French Air and Space Force", code: "LFMO", name: "Orange-Caritat Air Base", detail: "Vaucluse, France", lat: 44.140499, lng: 4.86672 },
      { service: "French Air and Space Force", code: "LFMI", name: "Istres–Le Tubé Air Base", detail: "Provence-Alpes-Côte d'Azur, France", lat: 43.522701, lng: 4.92383 },
      { service: "French Air and Space Force", code: "LFMN", name: "Nice-Côte d'Azur Air Base", detail: "Provence-Alpes-Côte d'Azur, France", lat: 43.658401, lng: 7.21587 },
      { service: "French Air and Space Force", code: "LFMY", name: "Salon-de-Provence Air Base", detail: "Provence-Alpes-Côte d'Azur, France", lat: 43.604099, lng: 5.10925 },
      { service: "French Air and Space Force", code: "LFBH", name: "La Rochelle-Ile de Ré Air Base", detail: "Nouvelle-Aquitaine, France", lat: 46.179199, lng: -1.19528 },
      { service: "French Air and Space Force", code: "LFBM", name: "Mont-de-Marsan Air Base", detail: "Nouvelle-Aquitaine, France", lat: 43.911701, lng: -0.5075 },
      { service: "French Air and Space Force", code: "LFMP", name: "Perpignan-Rivesaltes Air Base", detail: "Occitanie, France", lat: 42.740399, lng: 2.87067 },
      { service: "French Air and Space Force", code: "LFBI", name: "Poitiers-Biard Air Base", detail: "Nouvelle-Aquitaine, France", lat: 46.5877, lng: 0.306666 },
      { service: "French Air and Space Force", code: "LFBR", name: "BA 106 Bordeaux-Mérignac", detail: "Nouvelle-Aquitaine, France", lat: 44.8283, lng: -0.715556 },
      { service: "French Air and Space Force", code: "LFBE", name: "BA 120 Cazaux", detail: "Nouvelle-Aquitaine, France", lat: 44.533298, lng: -1.125 },
      { service: "French Air and Space Force", code: "LFSX", name: "Luxeuil Air Base 116", detail: "Bourgogne-Franche-Comté, France", lat: 47.7832, lng: 6.36406 },
      { service: "French Air and Space Force", code: "LFOK", name: "Châlons Vatry Air Base", detail: "Grand Est, France", lat: 48.7761, lng: 4.18449 },
      { service: "French Air and Space Force", code: "LFQQ", name: "Lille-Lesquin Air Base", detail: "Hauts-de-France, France", lat: 50.561901, lng: 3.08944 },
      { service: "French Air and Space Force", code: "LFST", name: "Entzheim Strasbourg Air Base", detail: "Grand Est, France", lat: 48.5383, lng: 7.62823 },
      { service: "French Air and Space Force", code: "LFBA", name: "BA 118 Mont-de-Marsan", detail: "Nouvelle-Aquitaine, France", lat: 43.911701, lng: -0.5075 },
      { service: "French Air and Space Force", code: "LFTW", name: "Nîmes-Garons Air Base", detail: "Occitanie, France", lat: 43.757401, lng: 4.41635 },
      { service: "French Air and Space Force", code: "LFHP", name: "Le Puy-Loudes Air Base", detail: "Auvergne-Rhône-Alpes, France", lat: 45.0807, lng: 3.76289 },
      { service: "French Air and Space Force", code: "LFLO", name: "Saint-Yan Air Base", detail: "Bourgogne-Franche-Comté, France", lat: 46.4126, lng: 4.01326 },

      // Italian, Spanish, Polish and Benelux Air Forces
      { service: "Italian Air Force", code: "LIPI", name: "Rivolto Air Base", detail: "Friuli-Venezia Giulia, Italy", lat: 45.978901, lng: 13.0493 },
      { service: "Italian Air Force", code: "LIBV", name: "Brindisi Air Base", detail: "Apulia, Italy", lat: 40.6576, lng: 17.9471 },
      { service: "Italian Air Force", code: "LIBD", name: "Bari Air Base", detail: "Apulia, Italy", lat: 41.138901, lng: 16.760601 },
      { service: "Italian Air Force", code: "LIBG", name: "Taranto-Grottaglie", detail: "Apulia, Italy", lat: 40.517502, lng: 17.4032 },
      { service: "Italian Air Force", code: "LICJ", name: "Palermo-Punta Raisi", detail: "Sicily, Italy", lat: 38.175999, lng: 13.091 },
      { service: "Italian Air Force", code: "LICZ", name: "Sigonella Naval Air Station", detail: "Sicily, Italy", lat: 37.401699, lng: 14.9224 },
      { service: "Italian Air Force", code: "LIRA", name: "Rome-Ciampino Air Base", detail: "Lazio, Italy", lat: 41.7994, lng: 12.5949 },
      { service: "Italian Air Force", code: "LIRE", name: "Pratica di Mare Air Base", detail: "Lazio, Italy", lat: 41.654499, lng: 12.4452 },
      { service: "Italian Air Force", code: "LIRN", name: "Naples-Capodichino", detail: "Campania, Italy", lat: 40.886002, lng: 14.2908 },
      { service: "Italian Air Force", code: "LIRU", name: "Rome-Urbe", detail: "Lazio, Italy", lat: 41.9519, lng: 12.5023 },
      { service: "Italian Air Force", code: "LIMF", name: "Turin-Caselle", detail: "Piedmont, Italy", lat: 45.200802, lng: 7.64963 },
      { service: "Italian Air Force", code: "LIMJ", name: "Genoa-Sestri", detail: "Liguria, Italy", lat: 44.4133, lng: 8.8375 },
      { service: "Italian Air Force", code: "LIME", name: "Bergamo-Orio al Serio", detail: "Lombardy, Italy", lat: 45.668899, lng: 9.70028 },
      { service: "Italian Air Force", code: "LIPZ", name: "Venice-Tessera", detail: "Veneto, Italy", lat: 45.5051, lng: 12.3519 },
      { service: "Italian Air Force", code: "LIPX", name: "Vicenza Air Base", detail: "Veneto, Italy", lat: 45.566, lng: 11.5297 },
      { service: "Italian Air Force", code: "LIQB", name: "Lucca-Tassignano", detail: "Tuscany, Italy", lat: 43.8281, lng: 10.5774 },
      { service: "Italian Air Force", code: "LIRP", name: "Pisa Air Base", detail: "Tuscany, Italy", lat: 43.683899, lng: 10.3927 },
      { service: "Italian Air Force", code: "LICC", name: "Catania-Fontanarossa", detail: "Sicily, Italy", lat: 37.466801, lng: 15.0664 },
      { service: "Italian Air Force", code: "LIED", name: "Decimomannu Air Base", detail: "Sardinia, Italy", lat: 39.354198, lng: 8.97249 },
      { service: "Italian Air Force", code: "LIEO", name: "Olbia-Costa Smeralda", detail: "Sardinia, Italy", lat: 40.898701, lng: 9.51763 },

      { service: "Spanish Air and Space Force", code: "LEVS", name: "Cuatro Vientos Air Base", detail: "Madrid, Spain", lat: 40.370498, lng: -3.78565 },
      { service: "Spanish Air and Space Force", code: "LEAB", name: "Albacete Air Base", detail: "Castilla-La Mancha, Spain", lat: 38.948501, lng: -1.86352 },
      { service: "Spanish Air and Space Force", code: "LEZG", name: "Zaragoza Air Base", detail: "Aragon, Spain", lat: 41.666199, lng: -1.04155 },
      { service: "Spanish Air and Space Force", code: "LETL", name: "Talavera la Real Air Base", detail: "Extremadura, Spain", lat: 38.877899, lng: -6.77017 },
      { service: "Spanish Air and Space Force", code: "LELN", name: "Leon Air Base", detail: "Castile and Leon, Spain", lat: 42.589, lng: -5.65556 },
      { service: "Spanish Air and Space Force", code: "LECU", name: "Cuatro Vientos–Getafe", detail: "Madrid, Spain", lat: 40.2941, lng: -3.72383 },
      { service: "Spanish Air and Space Force", code: "LEAX", name: "Albacete Los Llanos", detail: "Castilla-La Mancha, Spain", lat: 38.948501, lng: -1.86352 },
      { service: "Spanish Air and Space Force", code: "LEBL", name: "Barcelona Air Base", detail: "Catalonia, Spain", lat: 41.2971, lng: 2.07846 },
      { service: "Spanish Air and Space Force", code: "LEGR", name: "Granada Armilla Airport", detail: "Andalusia, Spain", lat: 37.1338, lng: -3.63569 },
      { service: "Spanish Air and Space Force", code: "LEJU", name: "La Parra Air Base", detail: "Jerez de la Frontera, Spain", lat: 36.744621, lng: -6.06011 },
      { service: "Spanish Air and Space Force", code: "LERT", name: "Morón Air Base", detail: "Andalusia, Spain", lat: 37.1749, lng: -5.61594 },
      { service: "Spanish Air and Space Force", code: "LEZL", name: "Seville-San Pablo", detail: "Andalusia, Spain", lat: 37.418, lng: -5.89311 },

      { service: "Polish Air Force", code: "EPMB", name: "Malbork Air Base", detail: "Pomerania, Poland", lat: 54.026901, lng: 19.145599 },
      { service: "Polish Air Force", code: "EPBC", name: "Biała Podlaska Air Base", detail: "Lublin, Poland", lat: 52.0005, lng: 23.1436 },
      { service: "Polish Air Force", code: "EPZG", name: "Zielona Góra–Przylep", detail: "Lubusz, Poland", lat: 52.006, lng: 15.4278 },
      { service: "Polish Air Force", code: "EPRB", name: "Bemowo Airfield", detail: "Warsaw, Poland", lat: 52.268101, lng: 20.9111 },
      { service: "Polish Air Force", code: "EPRA", name: "Radom-Sadków Air Base", detail: "Masovia, Poland", lat: 51.389198, lng: 21.2133 },
      { service: "Polish Air Force", code: "EPKS", name: "Krzesiny Air Base", detail: "Greater Poland, Poland", lat: 52.331501, lng: 16.9666 },
      { service: "Polish Air Force", code: "EPMM", name: "Mińsk Mazowiecki Air Base", detail: "Masovia, Poland", lat: 52.1954, lng: 21.6558 },
      { service: "Polish Air Force", code: "EPDE", name: "Dęblin Air Base", detail: "Lublin, Poland", lat: 51.5513, lng: 21.8933 },
      { service: "Polish Air Force", code: "EPML", name: "Mielec Airport", detail: "Subcarpathia, Poland", lat: 50.3223, lng: 21.4621 },
      { service: "Polish Air Force", code: "EPBY", name: "Bydgoszcz-Szwederowo", detail: "Kuyavian-Pomeranian, Poland", lat: 53.096798, lng: 17.9777 },

      { service: "Belgian Air Component", code: "EBBE", name: "Beauvechain Air Base", detail: "Walloon Brabant, Belgium", lat: 50.7584, lng: 4.76833 },
      { service: "Belgian Air Component", code: "EBFS", name: "Florennes Air Base", detail: "Namur, Belgium", lat: 50.243333, lng: 4.645833 },
      { service: "Belgian Air Component", code: "EBKW", name: "Koksijde Air Base", detail: "West Flanders, Belgium", lat: 51.0903, lng: 2.65222 },
      { service: "Belgian Air Component", code: "EBBL", name: "Kleine Brogel Air Base", detail: "Limburg, Belgium", lat: 51.168301, lng: 5.46972 },
      { service: "Belgian Air Component", code: "EBBR", name: "Brussels Air Base", detail: "Brussels, Belgium", lat: 50.901402, lng: 4.48444 },
      { service: "Belgian Air Component", code: "EBZR", name: "Oostmalle-Zoersel", detail: "Antwerp, Belgium", lat: 51.2647, lng: 4.75333 },

      { service: "Austrian Air Force", code: "LOWL", name: "Linz-Hörsching Air Base", detail: "Upper Austria, Austria", lat: 48.2332, lng: 14.1875 },
      { service: "Austrian Air Force", code: "LOXT", name: "Langenlebarn Air Base", detail: "Lower Austria, Austria", lat: 48.3227, lng: 16.1129 },
      { service: "Austrian Air Force", code: "LOWG", name: "Graz Thalerhof", detail: "Styria, Austria", lat: 46.9911, lng: 15.4396 },
      { service: "Austrian Air Force", code: "LOXZ", name: "Zeltweg Air Base", detail: "Styria, Austria", lat: 47.2027, lng: 14.7442 },
      { service: "Czech Air Force", code: "LKCV", name: "Čáslav Air Base", detail: "Central Bohemian Region, Czechia", lat: 49.9397, lng: 15.3819 },
      { service: "Czech Air Force", code: "LKNA", name: "Náměšť nad Oslavou Air Base", detail: "Vysočina, Czechia", lat: 49.1669, lng: 16.1269 },
      { service: "Czech Air Force", code: "LKKB", name: "Kbely Air Base", detail: "Prague, Czechia", lat: 50.1214, lng: 14.5436 },
      { service: "Czech Air Force", code: "LKPR", name: "Prague-Václav Havel Airport", detail: "Prague, Czechia", lat: 50.1008, lng: 14.2632 },
      { service: "Hungarian Air Force", code: "LHPA", name: "Pápa Air Base", detail: "Veszprém, Hungary", lat: 47.3636, lng: 17.5008 },
      { service: "Hungarian Air Force", code: "LHKE", name: "Kecskemét Air Base", detail: "Bács-Kiskun, Hungary", lat: 46.9175, lng: 19.7492 },
      { service: "Hungarian Air Force", code: "LHSN", name: "Szolnok Air Base", detail: "Jász-Nagykun-Szolnok, Hungary", lat: 47.1229, lng: 20.2355 },
      { service: "Slovak Air Force", code: "LZIB", name: "Bratislava-South Air Base", detail: "Bratislava Region, Slovakia", lat: 48.1702, lng: 17.2127 },
      { service: "Slovak Air Force", code: "LZKZ", name: "Košice Air Base", detail: "Košice Region, Slovakia", lat: 48.6631, lng: 21.2411 },
      { service: "Slovak Air Force", code: "LZSL", name: "Sliač Air Base", detail: "Banská Bystrica Region, Slovakia", lat: 48.6381, lng: 19.1341 },
      { service: "Slovenian Air Force", code: "LJLJ", name: "Cerklje ob Krki Air Base", detail: "Lower Carniola, Slovenia", lat: 45.8997, lng: 15.5304 },
      { service: "Croatian Air Force", code: "LDZD", name: "Zadar Zemunik Air Base", detail: "Zadar County, Croatia", lat: 44.1083, lng: 15.3467 },
      { service: "Croatian Air Force", code: "LDZA", name: "Zagreb Franjo Tuđman Air Base", detail: "Zagreb County, Croatia", lat: 45.7429, lng: 16.0688 },
      { service: "Croatian Air Force", code: "LDSP", name: "Split-Divulje Air Base", detail: "Split-Dalmatia, Croatia", lat: 43.5397, lng: 16.2987 },
      { service: "Bulgarian Air Force", code: "LBGO", name: "Graf Ignatievo Air Base", detail: "Plovdiv Province, Bulgaria", lat: 42.2902, lng: 24.714 },
      { service: "Bulgarian Air Force", code: "LBWN", name: "Bezmer Air Base", detail: "Yambol Province, Bulgaria", lat: 42.4549, lng: 26.3522 },
      { service: "Bulgarian Air Force", code: "LBSF", name: "Sofia Vrazhdebna Air Base", detail: "Sofia, Bulgaria", lat: 42.695, lng: 23.4062 },
      { service: "Romanian Air Force", code: "LRCK", name: "Câmpia Turzii Air Base", detail: "Cluj County, Romania", lat: 46.5023, lng: 23.8859 },
      { service: "Romanian Air Force", code: "LRBS", name: "Bucharest Băneasa Air Base", detail: "Bucharest, Romania", lat: 44.5032, lng: 26.1022 },
      { service: "Romanian Air Force", code: "LRTR", name: "Timișoara Traian Vuia", detail: "Timiș County, Romania", lat: 45.8099, lng: 21.3379 },
      { service: "Romanian Air Force", code: "LRBC", name: "Bacău Air Base", detail: "Bacău County, Romania", lat: 46.5219, lng: 26.9103 },
      { service: "Greek Hellenic Air Force", code: "LGTG", name: "Tanagra Air Base", detail: "Boeotia, Greece", lat: 38.3398, lng: 23.565 },
      { service: "Greek Hellenic Air Force", code: "LGTS", name: "Thessaloniki Air Base", detail: "Central Macedonia, Greece", lat: 40.5197, lng: 22.9709 },
      { service: "Greek Hellenic Air Force", code: "LGSR", name: "Andravida Air Base", detail: "Western Greece", lat: 37.9207, lng: 21.2926 },
      { service: "Greek Hellenic Air Force", code: "LGMT", name: "Mytilene Air Base", detail: "North Aegean, Greece", lat: 39.0567, lng: 26.5983 },
      { service: "Greek Hellenic Air Force", code: "LGIR", name: "Souda Bay Air Base", detail: "Crete, Greece", lat: 35.5317, lng: 24.1497 },
      { service: "Portuguese Air Force", code: "LPPT", name: "Lisbon Air Base", detail: "Lisbon, Portugal", lat: 38.7813, lng: -9.13592 },
      { service: "Portuguese Air Force", code: "LPMT", name: "Montijo Air Base", detail: "Setúbal, Portugal", lat: 38.7039, lng: -9.03592 },
      { service: "Portuguese Air Force", code: "LPLA", name: "Lajes Air Base", detail: "Azores, Portugal", lat: 38.7618, lng: -27.0908 },
      { service: "Portuguese Air Force", code: "LPOT", name: "Ota Air Base", detail: "Lisbon Region, Portugal", lat: 39.0942, lng: -8.96583 },
      { service: "Irish Air Corps", code: "EICM", name: "Casement Aerodrome", detail: "County Dublin, Ireland", lat: 53.3017, lng: -6.45133 },
      { service: "Cypriot National Guard", code: "LCPH", name: "Paphos National Guard Base", detail: "Paphos, Cyprus", lat: 34.718, lng: 32.4857 },
      { service: "Cypriot National Guard", code: "LCEN", name: "Ercan Air Base", detail: "Northern Cyprus", lat: 35.1547, lng: 33.4961 },
      { service: "Malta Air Wing", code: "LMML", name: "Malta International Airport Air Wing", detail: "Luqa, Malta", lat: 35.8575, lng: 14.4775 },
      { service: "Luxembourg Armed Forces", code: "ELLX", name: "Luxembourg Army Air Wing", detail: "Findel, Luxembourg", lat: 49.6233, lng: 6.20444 },
      { service: "Estonian Air Force", code: "EETN", name: "Ämari Air Base", detail: "Harju County, Estonia", lat: 59.2603, lng: 24.2085 },
      { service: "Latvian Air Force", code: "EVLA", name: "Lielvārde Air Base", detail: "Ogre Municipality, Latvia", lat: 56.7783, lng: 24.8533 },
      { service: "Lithuanian Air Force", code: "EYSA", name: "Šiauliai Air Base", detail: "Šiauliai County, Lithuania", lat: 55.8939, lng: 23.395 },
      { service: "Royal Danish Air Force", code: "EKSP", name: "Skrydstrup Air Base", detail: "Southern Denmark", lat: 55.2256, lng: 9.26393 },
      { service: "Royal Danish Air Force", code: "EKKA", name: "Karup Air Base", detail: "Central Denmark Region", lat: 56.2975, lng: 9.12462 },
      { service: "Royal Danish Air Force", code: "EKAH", name: "Aalborg Air Base", detail: "North Denmark Region", lat: 57.0928, lng: 9.84924 },
      { service: "Finnish Air Force", code: "EFRH", name: "Rissala Air Base", detail: "North Savo, Finland", lat: 63.0071, lng: 27.7978 },
      { service: "Finnish Air Force", code: "EFKA", name: "Kauhava Air Base", detail: "South Ostrobothnia, Finland", lat: 63.1271, lng: 23.0514 },
      { service: "Finnish Air Force", code: "EFHN", name: "Hämeenlinna Utti Air Base", detail: "Kymenlaakso, Finland", lat: 60.8971, lng: 26.9385 },
      { service: "Finnish Air Force", code: "EFSA", name: "Savonlinna Air Base", detail: "South Savo, Finland", lat: 61.9431, lng: 28.9451 },
      { service: "Swedish Air Force", code: "ESGT", name: "Såtenäs Air Base", detail: "Västra Götaland, Sweden", lat: 58.4264, lng: 12.7137 },
      { service: "Swedish Air Force", code: "ESKN", name: "Stockholm Skavsta", detail: "Södermanland, Sweden", lat: 58.7886, lng: 16.9122 },
      { service: "Swedish Air Force", code: "ESMS", name: "Malmen Air Base", detail: "Östergötland, Sweden", lat: 58.4065, lng: 15.5255 },
      { service: "Swedish Air Force", code: "ESNG", name: "Gällivare Air Base", detail: "Norrbotten, Sweden", lat: 67.1324, lng: 20.8146 },
      { service: "Swedish Air Force", code: "ESUP", name: "Pajala Air Base", detail: "Norrbotten, Sweden", lat: 67.2456, lng: 23.0689 }
    );

    AIR_BASES.push(
      { service: "RAAF", code: "YAMB", name: "RAAF Base Amberley", detail: "Queensland, Australia", lat: -27.635381, lng: 152.711223 },
      { service: "RAAF", code: "YPDN", name: "RAAF Base Darwin", detail: "Northern Territory, Australia", lat: -12.41497, lng: 130.88185 },
      { service: "RAAF", code: "YPED", name: "RAAF Base Edinburgh", detail: "South Australia, Australia", lat: -34.705705, lng: 138.615564 },
      { service: "RAAF", code: "YPEA", name: "RAAF Base Pearce", detail: "Western Australia, Australia", lat: -31.667801, lng: 116.015 },
      { service: "RAAF", code: "YGIG", name: "RAAF Base Gingin", detail: "Western Australia, Australia", lat: -31.4653, lng: 115.863 },
      { service: "RAAF", code: "YSRI", name: "RAAF Base Richmond", detail: "New South Wales, Australia", lat: -33.604652, lng: 150.783051 },
      { service: "RAAF", code: "YWLM", name: "RAAF Base Williamtown", detail: "New South Wales, Australia", lat: -32.796114, lng: 151.835025 },
      { service: "RAAF", code: "YBTL", name: "RAAF Base Townsville", detail: "Queensland, Australia", lat: -19.252904, lng: 146.766512 },
      { service: "RAAF", code: "YPTN", name: "RAAF Base Tindal", detail: "Northern Territory, Australia", lat: -14.5211, lng: 132.378006 },
      { service: "RAAF", code: "YMES", name: "RAAF Base East Sale", detail: "Victoria, Australia", lat: -38.0989, lng: 147.149002 },
      { service: "RAAF", code: "YSWG", name: "RAAF Base Wagga", detail: "New South Wales, Australia", lat: -35.163484, lng: 147.46832 },
      { service: "RAAF", code: "YPLM", name: "RAAF Base Learmonth", detail: "Western Australia, Australia", lat: -22.235201, lng: 114.090024 },
      { service: "RAAF", code: "YCIN", name: "RAAF Base Curtin", detail: "Western Australia, Australia", lat: -17.581389, lng: 123.828333 },
      { service: "RAAF", code: "YBSG", name: "RAAF Base Scherger", detail: "Queensland, Australia", lat: -12.6239, lng: 142.087006 },
      { service: "RAAF", code: "YMPC", name: "RAAF Williams, Point Cook Base", detail: "Victoria, Australia", lat: -37.932201, lng: 144.753006 },
      { service: "RAAF", code: "YPWR", name: "RAAF Base Woomera", detail: "South Australia, Australia", lat: -31.144199, lng: 136.817001 }
    );

    const WAR_BIRDS_COLOR = "#fb923c";
    const GLIDER_AIRFIELDS_COLOR = "#a3e635";

    const NAVY_COLORS = {
      "US Navy": "#38bdf8",
      "Royal Navy": "#fbbf24",
      "Koninklijke Marine": "#c084fc",
      "US Marine Corps": "#ef4444",
      "Royal Navy / Royal Marines": "#fbbf24",
      "Royal Australian Navy": "#f97316",
      "French Navy": "#818cf8",
      "Italian Navy": "#22d3ee",
      "Spanish Navy": "#fb7185",
      "German Navy": "#a78bfa",
      "Hellenic Navy": "#2dd4bf",
      "Polish Navy": "#f97316",
      "Portuguese Navy": "#10b981",
      "Belgian Naval Component": "#84cc16",
      "Royal Danish Navy": "#c084fc",
      "Swedish Navy": "#eab308",
      "Finnish Navy": "#38bdf8",
      "Croatian Navy": "#fb923c"
    };

    const EU_NAVY_SERVICES = [
      "French Navy",
      "Italian Navy",
      "German Navy",
      "Spanish Navy",
      "Hellenic Navy",
      "Polish Navy",
      "Portuguese Navy",
      "Belgian Naval Component",
      "Royal Danish Navy",
      "Swedish Navy",
      "Finnish Navy",
      "Croatian Navy"
    ];

    const EU_AIR_FORCE_SERVICES = [
      "Luftwaffe",
      "French Air and Space Force",
      "Italian Air Force",
      "Spanish Air and Space Force",
      "Polish Air Force",
      "Belgian Air Component",
      "Austrian Air Force",
      "Czech Air Force",
      "Hungarian Air Force",
      "Slovak Air Force",
      "Slovenian Air Force",
      "Croatian Air Force",
      "Bulgarian Air Force",
      "Romanian Air Force",
      "Greek Hellenic Air Force",
      "Portuguese Air Force",
      "Irish Air Corps",
      "Cypriot National Guard",
      "Malta Air Wing",
      "Luxembourg Armed Forces",
      "Estonian Air Force",
      "Latvian Air Force",
      "Lithuanian Air Force",
      "Royal Danish Air Force",
      "Finnish Air Force",
      "Swedish Air Force"
    ];


    NAVY_SHORE_AIRFIELDS.push(...CURATED_AIRFIELD_LAYERS["marine-corps"].airfields.map(airfield => ({
      ...airfield,
      service: "US Marine Corps"
    })));

    NAVY_SHORE_AIRFIELDS.push(
      { service: "French Navy", code: "LFRG", name: "BAN Lann-Bihoué", detail: "Morbihan, France", lat: 47.7617, lng: -3.44083 },
      { service: "French Navy", code: "LFRO", name: "BAN Lanvéoc-Poulmic", detail: "Finistère, France", lat: 48.2817, lng: -4.445 },
      { service: "French Navy", code: "LFMC", name: "BAN Le Cannet-des-Maures", detail: "Var, France", lat: 43.395, lng: 6.38722 },
      { service: "French Navy", code: "LFAQ", name: "BAN Hyères Naval Air Base", detail: "Var, France", lat: 43.097301, lng: 6.14603 },
      { service: "French Navy", code: "LFNH", name: "BAN Saint-Mandrier-sur-Mer", detail: "Var, France", lat: 43.0803, lng: 5.92778 },
      { service: "Italian Navy", code: "LICT", name: "Catania-Sigonella Naval Air Station", detail: "Sicily, Italy", lat: 37.401699, lng: 14.9224 },
      { service: "Italian Navy", code: "LIRZ", name: "Grottaglie Naval Air Base", detail: "Apulia, Italy", lat: 40.517502, lng: 17.4032 },
      { service: "Italian Navy", code: "LIML", name: "Sarzana-Luni Airfield", detail: "Liguria, Italy", lat: 44.0863, lng: 9.98917 },
      { service: "Spanish Navy", code: "LEVS", name: "Rota Naval Station", detail: "Andalusia, Spain", lat: 36.645199, lng: -6.34946 },
      { service: "Spanish Navy", code: "LEMG", name: "San Javier Naval Air Station", detail: "Murcia, Spain", lat: 37.775, lng: -0.812556 },
      { service: "German Navy", code: "ETNH", name: "Nordholz Naval Air Base", detail: "Lower Saxony, Germany", lat: 53.7677, lng: 8.6585 },
      { service: "German Navy", code: "ETNW", name: "Marinefliegerhorst Wunstorf", detail: "Lower Saxony, Germany", lat: 52.457001, lng: 9.42717 },
      { service: "Hellenic Navy", code: "LGAT", name: "Kotroni Naval Air Base", detail: "Attica, Greece", lat: 38.1092, lng: 23.9955 },
      { service: "Hellenic Navy", code: "LGTT", name: "Tatoi Naval Base", detail: "Attica, Greece", lat: 38.1089, lng: 23.7838 },
      { service: "Polish Navy", code: "EPDG", name: "Gdańsk Navy Aviation Base", detail: "Pomerania, Poland", lat: 54.3776, lng: 18.4662 },
      { service: "Polish Navy", code: "EPMB", name: "Gdynia-Babie Doły", detail: "Pomerania, Poland", lat: 54.5797, lng: 18.5172 },
      { service: "Portuguese Navy", code: "LPNT", name: "Navy Station N.º 1—Montijo", detail: "Setúbal, Portugal", lat: 38.7039, lng: -9.03592 },
      { service: "Croatian Navy", code: "LDSP", name: "Divulje Naval Airfield", detail: "Split-Dalmatia, Croatia", lat: 43.5397, lng: 16.2987 },
      { service: "Royal Danish Navy", code: "EKKA", name: "Karup Naval Air Station", detail: "Central Denmark Region", lat: 56.2975, lng: 9.12462 },
      { service: "Swedish Navy", code: "ESKN", name: "Berga Naval Air Base", detail: "Stockholm County, Sweden", lat: 59.0758, lng: 18.1444 },
      { service: "Finnish Navy", code: "EFUT", name: "Utin Finland Navy Helicopter Base", detail: "South Karelia, Finland", lat: 60.896, lng: 26.9385 },
      { service: "Belgian Naval Component", code: "EBWE", name: "Weelde Naval Helicopter Station", detail: "Antwerp, Belgium", lat: 51.3947, lng: 4.96028 },
      { service: "Royal Australian Navy", code: "YSNW", name: "HMAS Albatross (Naval Air Station Nowra)", detail: "New South Wales, Australia", lat: -34.9466, lng: 150.542451 }
    );



    const SECTION_COLORS = {
      "SUPER CARRIERS": "#38bdf8",
      "UK CARRIERS": "#fbbf24",
      "AMPHIBIOUS": "#34d399"
    };

    const THEATERS = {
      world: { center: [10, 15], scaleRatio: 1 },
      na: { center: [-96, 36], scaleRatio: 2.8 },
      europe: { center: [10, 46], scaleRatio: 3.6 },
      meio: { center: [56, 17], scaleRatio: 3.1 },
      apac: { center: [130, 16], scaleRatio: 2.4 }
    };

    const LAYER_LABELS = {
      "navy-carriers": "Navy - Carriers",
      "navy-shore": "Navy - Shore",
      airforce: "Air Force",
      warbirds: "Warbirds",
      helicopters: "Helicopters",
      bush: "Bush",
      glider: "Gliders",
      ga: "GA",
      airliners: "Airliners"
    };

    const state = {
      search: "",
      section: "ALL",
      type: "ALL",
      ship: "ALL",
      selectedId: null,
      selectedAirfield: null,
      activeTab: "locations",
      showCarriers: true,
      showAirForce: false,
      showNavyShore: false,
      showWarbirds: false,
      showGliders: false,
      activeLayer: "navy-carriers",
      curatedLayer: null,
      curatedSearch: "",
      airForceSearch: "",
      airForceHiddenServices: new Set(),
      navyShoreSearch: "",
      navyShoreHiddenServices: new Set(),
      curatedHiddenCategories: {
        helicopters: new Set(),
        bush: new Set(),
        ga: new Set(),
        airliners: new Set(),
        glider: new Set()
      },
      warbirdsSearch: "",
      gliderSearch: "",
      showFlightPlan: false,
      flightPlanMapPlacement: false,
      flightPlanMapSelection: null,
      flightPlan: {
        departure: null,
        waypoints: [],
        arrival: null
      }
    };

    function buildFlightPlanAirfieldIndex() {
      const sources = [
        ...Object.entries(CURATED_AIRFIELD_LAYERS)
          .filter(([layerId]) => layerId !== "helicopters")
          .flatMap(([, layer]) => layer.airfields)
          .map(airfield => AIRFIELD_LOCATIONS[airfield.code.trim().toUpperCase()] || airfield),
        ...GLIDER_AIRFIELDS,
        ...AIR_BASES,
        ...NAVY_SHORE_AIRFIELDS,
        ...WAR_BIRD_AIRFIELDS
      ];
      const byCode = new Map();

      sources.forEach(airfield => {
        const code = airfield.code?.trim().toUpperCase();
        const name = airfield.name?.trim();
        const lat = Number(airfield.lat);
        const lng = Number(airfield.lng);
        if (!code || !name || !Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
          throw new Error(`Invalid flight-plan airfield record: ${airfield.code || airfield.name || "unknown"}`);
        }
        if (!byCode.has(code)) {
          const normalized = { ...airfield, code, name, lat, lng };
          normalized.label = `${code} — ${name}${airfield.detail ? ` (${airfield.detail})` : ""}`;
          byCode.set(code, normalized);
        }
      });

      return [...byCode.values()].sort((a, b) => a.code.localeCompare(b.code));
    }

    const flightPlanAirfields = buildFlightPlanAirfieldIndex();
    const flightPlanAirfieldsByCode = new Map(flightPlanAirfields.map(airfield => [airfield.code, airfield]));
    const flightPlanAirfieldsByLabel = new Map(flightPlanAirfields.map(airfield => [airfield.label.toLowerCase(), airfield]));

    function getFlightPlanStops() {
      const { departure, waypoints, arrival } = state.flightPlan;
      return [
        ...(departure ? [{ role: "departure", airport: departure }] : []),
        ...waypoints.map((airport, index) => ({ role: "waypoint", index, airport })),
        ...(arrival ? [{ role: "arrival", airport: arrival }] : [])
      ];
    }

    function computeFlightPlanDistanceNm() {
      const stops = getFlightPlanStops();
      if (stops.length < 2 || typeof d3 === "undefined") return 0;
      let radians = 0;
      for (let i = 1; i < stops.length; i += 1) {
        const a = stops[i - 1].airport;
        const b = stops[i].airport;
        radians += d3.geoDistance([a.lng, a.lat], [b.lng, b.lat]);
      }
      return Math.round(radians * 3440.065);
    }

    function renderFlightPlanAirportSlot(containerId, role, airport) {
      const container = document.getElementById(containerId);
      container.replaceChildren();
      if (!airport) {
        container.textContent = "Not set";
        container.className = "text-xs text-[#5e7781]";
        return;
      }

      container.className = "flex items-center justify-between gap-2 rounded-md bg-[#0c1418] border border-[#1b2c33] px-2 py-1.5";
      const label = document.createElement("span");
      label.className = "min-w-0 truncate text-xs text-[#edf4f6]";
      label.textContent = `${airport.code} — ${airport.name}`;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "shrink-0 text-[#5e7781] hover:text-[#edf4f6] cursor-pointer px-1";
      remove.textContent = "×";
      remove.setAttribute("aria-label", `Remove ${role} ${airport.code}`);
      remove.addEventListener("click", () => {
        state.flightPlan[role] = null;
        renderFlightPlanPanel();
        renderFlightPlanRoute();
      });
      container.append(label, remove);
    }

    function renderFlightPlanPanel() {
      renderFlightPlanAirportSlot("flight-plan-departure", "departure", state.flightPlan.departure);
      renderFlightPlanAirportSlot("flight-plan-arrival", "arrival", state.flightPlan.arrival);

      const distBadge = document.getElementById("flight-plan-distance");
      const distanceNm = computeFlightPlanDistanceNm();
      distBadge.classList.toggle("hidden", distanceNm <= 0);
      if (distanceNm > 0) distBadge.textContent = `${distanceNm.toLocaleString()} NM`;

      const list = document.getElementById("flight-plan-waypoints");
      list.replaceChildren();
      document.getElementById("flight-plan-empty-waypoints").classList.toggle("hidden", state.flightPlan.waypoints.length > 0);
      const anchorSelect = document.getElementById("flight-plan-map-anchor");
      const previousAnchor = anchorSelect.value;
      anchorSelect.replaceChildren();
      const frag = document.createDocumentFragment();

      state.flightPlan.waypoints.forEach((airport, index) => {
        const option = document.createElement("option");
        option.value = airport.code;
        option.textContent = `${index + 1}. ${airport.code} — ${airport.name}`;
        anchorSelect.appendChild(option);

        const item = document.createElement("li");
        item.className = "flex items-center justify-between gap-2 rounded-md bg-[#0c1418] border border-[#1b2c33] px-2 py-1.5";
        const label = document.createElement("span");
        label.className = "min-w-0 truncate text-xs text-[#edf4f6]";
        label.textContent = `${index + 1}. ${airport.code} — ${airport.name}`;

        const controls = document.createElement("span");
        controls.className = "flex shrink-0 items-center gap-0.5";
        [
          { text: "↑", label: `Move ${airport.code} earlier`, offset: -1 },
          { text: "↓", label: `Move ${airport.code} later`, offset: 1 }
        ].forEach(control => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "px-1 text-[#93acb5] hover:text-[#edf4f6] disabled:opacity-30 cursor-pointer";
          button.textContent = control.text;
          button.setAttribute("aria-label", control.label);
          button.disabled = index + control.offset < 0 || index + control.offset >= state.flightPlan.waypoints.length;
          button.addEventListener("click", () => {
            const nextIndex = index + control.offset;
            [state.flightPlan.waypoints[index], state.flightPlan.waypoints[nextIndex]] =
              [state.flightPlan.waypoints[nextIndex], state.flightPlan.waypoints[index]];
            renderFlightPlanPanel();
            renderFlightPlanRoute();
          });
          controls.appendChild(button);
        });

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "px-1 text-[#5e7781] hover:text-[#edf4f6] cursor-pointer";
        remove.textContent = "×";
        remove.setAttribute("aria-label", `Remove waypoint ${airport.code}`);
        remove.addEventListener("click", () => {
          state.flightPlan.waypoints.splice(index, 1);
          renderFlightPlanPanel();
          renderFlightPlanRoute();
        });
        controls.appendChild(remove);
        item.append(label, controls);
        frag.appendChild(item);
      });
      list.appendChild(frag);

      if (state.flightPlan.waypoints.some(airport => airport.code === previousAnchor)) {
        anchorSelect.value = previousAnchor;
      }
      anchorSelect.disabled = state.flightPlan.waypoints.length === 0;
      document.getElementById("flight-plan-insert-before").disabled = anchorSelect.disabled;
      document.getElementById("flight-plan-insert-after").disabled = anchorSelect.disabled;

      const selectionPanel = document.getElementById("flight-plan-map-selection");
      selectionPanel.classList.toggle("hidden", !state.flightPlanMapSelection);
      document.getElementById("flight-plan-map-point-label").textContent = state.flightPlanMapSelection
        ? `${state.flightPlanMapSelection.code} — ${state.flightPlanMapSelection.name}`
        : "";

      document.getElementById("flight-plan-export").disabled =
        !state.flightPlan.departure || !state.flightPlan.arrival;
      updateFlightPlanMapPlacementControl();
    }

    function addFlightPlanAirport(airport, role) {
      if (!airport || !["departure", "waypoint", "arrival"].includes(role)) {
        showToast("Choose a valid airport.");
        return false;
      }
      const code = airport.code.toUpperCase();
      const currentStops = getFlightPlanStops();
      if (currentStops.some(stop => stop.airport.code === code)) {
        showToast(`${code} is already in this flight plan.`);
        return false;
      }
      if (role === "waypoint") state.flightPlan.waypoints.push(airport);
      else state.flightPlan[role] = airport;
      renderFlightPlanPanel();
      renderFlightPlanRoute();
      showToast(`${code} added as ${role}.`);
      return true;
    }

    function createFlightPlanMapWaypoint(lng, lat, name, detail) {
      const usedCodes = new Set(getFlightPlanStops().map(stop => stop.airport.code));
      let number = 1;
      while (usedCodes.has(`WP${number}`)) number += 1;
      return {
        code: `WP${number}`,
        name: name || `Map waypoint ${number}`,
        detail: detail || `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
        lat,
        lng,
        plnType: "User"
      };
    }

    function selectFlightPlanMapPoint(point) {
      state.flightPlanMapSelection = point;
      state.flightPlanMapPlacement = false;
      state.selectedId = null;
      state.selectedAirfield = null;
      document.getElementById("detail-card").classList.add("hidden");
      if (state.showCarriers) renderMarkers();
      renderFlightPlanPanel();
      renderFlightPlanRoute();
      showToast(`${point.code} selected. Choose how to place it in the route.`);
    }

    function clearFlightPlanMapSelection() {
      state.flightPlanMapSelection = null;
      state.flightPlanMapPlacement = false;
      renderFlightPlanPanel();
      renderFlightPlanRoute();
    }

    function assignSelectedFlightPlanPoint(role) {
      const point = state.flightPlanMapSelection;
      if (!point) return;
      if (addFlightPlanAirport(point, role)) {
        state.flightPlanMapSelection = null;
        renderFlightPlanPanel();
        renderFlightPlanRoute();
      }
    }

    function insertSelectedFlightPlanPoint(position) {
      const point = state.flightPlanMapSelection;
      const anchorCode = document.getElementById("flight-plan-map-anchor").value;
      const anchorIndex = state.flightPlan.waypoints.findIndex(airport => airport.code === anchorCode);
      if (!point || anchorIndex < 0) {
        showToast("Choose an existing waypoint as the insertion point.");
        return;
      }
      if (getFlightPlanStops().some(stop => stop.airport.code === point.code)) {
        showToast(`${point.code} is already in this flight plan.`);
        return;
      }
      const insertIndex = anchorIndex + (position === "after" ? 1 : 0);
      state.flightPlan.waypoints.splice(insertIndex, 0, point);
      state.flightPlanMapSelection = null;
      renderFlightPlanPanel();
      renderFlightPlanRoute();
      showToast(`${point.code} added ${position} ${anchorCode}.`);
    }

    function updateFlightPlanMapPlacementControl() {
      const button = document.getElementById("flight-plan-place-waypoint");
      button.setAttribute("aria-pressed", String(state.flightPlanMapPlacement));
      button.textContent = state.flightPlanMapPlacement ? "Cancel pick" : "Pick on map";
      button.classList.toggle("border-[#5eead4]", state.flightPlanMapPlacement);
      button.classList.toggle("text-[#99f6e4]", state.flightPlanMapPlacement);
      document.getElementById("flight-plan-map-help").classList.toggle("hidden", !state.flightPlanMapPlacement);
      document.getElementById("map-placement-banner").classList.toggle("hidden", !state.flightPlanMapPlacement);
      document.getElementById("world-map").classList.toggle("waypoint-placement", state.flightPlanMapPlacement);
    }

    function getFlightPlanPointFromMap(airfield) {
      const airport = flightPlanAirfieldsByCode.get(String(airfield.code || "").trim().toUpperCase());
      if (airport) return airport;

      const lat = Number(airfield.lat);
      const lng = Number(airfield.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
        showToast("This map marker does not have valid route coordinates.");
        return null;
      }
      const name = airfield.ship
        ? `${airfield.ship} — ${airfield.location || airfield.region || "Carrier location"}`
        : airfield.name || "Map point";
      const detailParts = [airfield.code, airfield.detail, airfield.approx ? "Approximate location" : ""].filter(Boolean);
      return createFlightPlanMapWaypoint(lng, lat, name, detailParts.join(" · "));
    }

    function selectFlightPlanPointFromMap(airfield) {
      if (!state.showFlightPlan) return false;
      if (airfield.ship) return false;
      const point = getFlightPlanPointFromMap(airfield);
      if (point) selectFlightPlanMapPoint(point);
      return true;
    }

    function addFlightPlanPointFromCard(entry, role) {
      const point = getFlightPlanPointFromMap(entry);
      if (point) addFlightPlanAirport(point, role);
    }

    // Lazily populate role buttons on open to keep initial DOM lightweight.
    function createFlightPlanCardActions(entry) {
      const menu = document.createElement("details");
      menu.className = "mt-1.5 pt-1.5 border-t border-[#1b2c33]/70";
      menu.addEventListener("click", event => event.stopPropagation());

      const summary = document.createElement("summary");
      summary.className = "cursor-pointer select-none text-[10px] font-medium text-[#5eead4]/90 hover:text-[#99f6e4] list-none flex items-center gap-1";
      summary.textContent = "+ Add to flight plan";
      menu.appendChild(summary);

      let built = false;
      menu.addEventListener("toggle", () => {
        if (!menu.open || built) return;
        built = true;
        const actions = document.createElement("div");
        actions.className = "grid grid-cols-3 gap-1 pt-1.5";
        [
          { role: "departure", label: "Departure" },
          { role: "arrival", label: "Arrival" },
          { role: "waypoint", label: "Waypoint" }
        ].forEach(action => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "btn-subtle rounded px-1.5 py-1 text-[10px] font-medium";
          button.textContent = action.label;
          button.setAttribute("aria-label", `Add ${entry.name || entry.ship || entry.code} as ${action.role}`);
          button.addEventListener("click", event => {
            event.stopPropagation();
            addFlightPlanPointFromCard(entry, action.role);
            menu.open = false;
          });
          actions.appendChild(button);
        });
        menu.appendChild(actions);
      });
      return menu;
    }

    function createFlightPlanListCard(entry, onSelect, selected = false, allowFlightPlan = true) {
      const card = document.createElement("div");
      card.className = `row-card w-full rounded-lg px-2.5 py-2 ${selected ? "selected" : ""}`;
      const selectButton = document.createElement("button");
      selectButton.type = "button";
      selectButton.className = "w-full text-left cursor-pointer";
      selectButton.addEventListener("click", onSelect);
      card.append(selectButton);
      if (allowFlightPlan) card.append(createFlightPlanCardActions(entry));
      return { card, selectButton };
    }

    function buildAirfieldCardContent(entry, dotColor, metaText, metaColor) {
      const frag = document.createDocumentFragment();
      const top = document.createElement("div");
      top.className = "flex items-center justify-between gap-2";

      const left = document.createElement("div");
      left.className = "flex items-center gap-1.5 min-w-0";
      const dot = document.createElement("span");
      dot.className = "dot-swatch w-2 h-2 rounded-full inline-block shrink-0";
      dot.style.backgroundColor = dotColor;
      const name = document.createElement("span");
      name.className = "text-xs font-medium text-[#edf4f6] truncate";
      name.textContent = entry.name;
      left.append(dot, name);

      const codeBtn = document.createElement("span");
      codeBtn.className = "code-badge mono text-[10px] font-semibold px-1.5 py-0.5 rounded shrink-0";
      codeBtn.style.color = dotColor;
      codeBtn.title = `Copy ${entry.code}`;
      codeBtn.textContent = entry.code;
      codeBtn.addEventListener("click", event => {
        event.stopPropagation();
        copyText(entry.code);
      });
      top.append(left, codeBtn);

      const bottom = document.createElement("div");
      bottom.className = "mt-1 flex items-center justify-between gap-2 text-[11px]";
      const loc = document.createElement("span");
      loc.className = "text-[#93acb5] truncate";
      loc.textContent = entry.detail;
      bottom.append(loc);

      if (metaText) {
        const meta = document.createElement("span");
        meta.className = "shrink-0 text-[10px]";
        meta.style.color = metaColor || "#5e7781";
        meta.textContent = metaText;
        bottom.append(meta);
      }

      frag.append(top, bottom);
      return frag;
    }

    function getFlightPlanAirportFromSearch(input) {
      const query = input.value.trim();
      return flightPlanAirfieldsByCode.get(query.toUpperCase())
        || flightPlanAirfieldsByLabel.get(query.toLowerCase());
    }

    function addFlightPlanAirportFromSearch(inputId, role) {
      const input = document.getElementById(inputId);
      const airport = getFlightPlanAirportFromSearch(input);
      if (!airport) {
        showToast("Choose an airport from the search suggestions.");
        return;
      }
      if (addFlightPlanAirport(airport, role)) {
        input.value = "";
        document.getElementById("flight-plan-airfield-options").replaceChildren();
      }
      state.flightPlanMapPlacement = false;
      updateFlightPlanMapPlacementControl();
    }

    function updateFlightPlanAirportOptions(event) {
      const query = event.currentTarget.value.trim().toLowerCase();
      const options = document.getElementById("flight-plan-airfield-options");
      options.replaceChildren();
      if (!query) return;

      const frag = document.createDocumentFragment();
      let count = 0;
      for (const airfield of flightPlanAirfields) {
        if (`${airfield.code} ${airfield.name} ${airfield.detail || ""}`.toLowerCase().includes(query)) {
          const option = document.createElement("option");
          option.value = airfield.label;
          frag.appendChild(option);
          count += 1;
          if (count >= 30) break;
        }
      }
      options.appendChild(frag);
    }

    function getFlightPlanTitle() {
      const { departure, arrival } = state.flightPlan;
      return departure && arrival ? `${departure.code} to ${arrival.code}` : "squadronHub Flight Plan";
    }

    function buildMsfsFlightPlanXml() {
      const stops = getFlightPlanStops();
      const title = getFlightPlanTitle();
      const flightType = document.getElementById("flight-plan-type").value;
      const altitudeInput = document.getElementById("flight-plan-altitude").value;
      const altitude = Number(altitudeInput);
      if (!state.flightPlan.departure || !state.flightPlan.arrival) {
        throw new Error("Set both a departure and arrival airport before exporting.");
      }
      if (!["VFR", "IFR"].includes(flightType)) {
        throw new Error("Choose VFR or IFR flight rules.");
      }
      if (altitudeInput.trim() === "" || !Number.isInteger(altitude) || altitude < 0 || altitude > 60000) {
        throw new Error("Cruising altitude must be a whole number from 0 to 60,000 feet.");
      }

      const usedIds = new Set();
      const waypoints = stops.map(stop => {
        const airport = stop.airport;
        const id = sanitizePlnWaypointId(airport.code, usedIds);
        const isUserWaypoint = airport.plnType === "User";
        const icao = isUserWaypoint ? "" : `
      <ICAO>
        <ICAOIdent>${escapeXml(airport.code)}</ICAOIdent>
      </ICAO>`;
        return `    <ATCWaypoint id="${escapeXml(id)}">
      <ATCWaypointType>${isUserWaypoint ? "User" : "Airport"}</ATCWaypointType>
      <WorldPosition>${formatPlnPosition(airport, isUserWaypoint ? altitude : 0)}</WorldPosition>${icao}
    </ATCWaypoint>`;
      }).join("\n");
      const departure = state.flightPlan.departure;
      const arrival = state.flightPlan.arrival;

      return `<?xml version="1.0" encoding="UTF-8"?>
<SimBase.Document Type="AceXML" version="1,0">
  <Descr>AceXML Document</Descr>
  <FlightPlan.FlightPlan>
    <Title>${escapeXml(title)}</Title>
    <FPType>${flightType}</FPType>
    <RouteType>Direct</RouteType>
    <CruisingAlt>${altitude}</CruisingAlt>
    <DepartureID>${escapeXml(departure.code)}</DepartureID>
    <DepartureLLA>${formatPlnPosition(departure)}</DepartureLLA>
    <DestinationID>${escapeXml(arrival.code)}</DestinationID>
    <DestinationLLA>${formatPlnPosition(arrival)}</DestinationLLA>
    <Descr>Created by squadronHub</Descr>
    <DepartureName>${escapeXml(departure.name)}</DepartureName>
    <DestinationName>${escapeXml(arrival.name)}</DestinationName>
    <AppVersion>
      <AppVersionMajor>12</AppVersionMajor>
    </AppVersion>
${waypoints}
  </FlightPlan.FlightPlan>
</SimBase.Document>`;
    }

    const legacyLayerAliases = {
      "us-navy": "navy-shore",
      "royal-navy": "navy-shore",
      "dutch-navy": "navy-shore",
      raf: "airforce",
      usaf: "airforce",
      "dutch-airforce": "airforce",
      marines: "navy-shore",
      "marine-corps": "navy-shore",
      "royal-marines": "navy-shore"
    };
    const requestedLayer = new URLSearchParams(window.location.search).get("layer");
    const initialLayer = legacyLayerAliases[requestedLayer] || requestedLayer;
    const supportedLayers = new Set([
      "navy-carriers", "navy-shore", "airforce",
      "warbirds", "glider", "ga", "helicopters", "bush", "airliners"
    ]);
    state.activeLayer = supportedLayers.has(initialLayer) ? initialLayer : "navy-carriers";
    state.showCarriers = state.activeLayer === "navy-carriers";
    state.showAirForce = state.activeLayer === "airforce";
    state.showNavyShore = state.activeLayer === "navy-shore";
    state.showWarbirds = state.activeLayer === "warbirds";
    state.showGliders = state.activeLayer === "glider";
    state.curatedLayer = Object.prototype.hasOwnProperty.call(CURATED_AIRFIELD_LAYERS, state.activeLayer)
      ? state.activeLayer
      : null;

    function updateMobileSheetLabel() {
      const label = document.getElementById("mobile-sheet-label");
      if (!label) return;
      label.textContent = state.showFlightPlan
        ? "Flight Plan"
        : (LAYER_LABELS[state.activeLayer] || "Locations");
    }

    function updateMobileLegendBadge() {
      const badge = document.getElementById("mobile-legend-badge");
      if (!badge) return;
      let hiddenCount = 0;
      if (state.showAirForce) hiddenCount = state.airForceHiddenServices.size;
      else if (state.showNavyShore) hiddenCount = state.navyShoreHiddenServices.size;
      else if (state.showGliders) hiddenCount = state.curatedHiddenCategories.glider.size;
      else if (state.curatedLayer && state.curatedHiddenCategories[state.curatedLayer]) {
        hiddenCount = state.curatedHiddenCategories[state.curatedLayer].size;
      } else if (state.showCarriers) {
        if (state.section !== "ALL") hiddenCount += 1;
        if (state.type !== "ALL") hiddenCount += 1;
      }
      badge.textContent = String(hiddenCount);
      badge.classList.toggle("hidden", hiddenCount === 0);
    }

    function updateMapMode() {
      const mainGrid = document.querySelector(".main-grid");
      mainGrid.classList.toggle("carriers-mode", state.showCarriers);
      document.querySelectorAll("#map-view-buttons [data-layer]").forEach(button => {
        const active = button.dataset.layer === state.activeLayer;
        button.setAttribute("aria-pressed", String(active));
        button.classList.toggle("active", active);
      });
      const flightPlanButton = document.getElementById("flight-plan-toggle");
      flightPlanButton.setAttribute("aria-pressed", String(state.showFlightPlan));
      flightPlanButton.classList.toggle("active", state.showFlightPlan);
      const militaryLayers = ["navy-carriers", "navy-shore", "airforce", "warbirds"];
      document.getElementById("military-menu-summary").classList.toggle("active", militaryLayers.includes(state.activeLayer));
      document.getElementById("carrier-sidebar-content").classList.toggle("hidden", state.showFlightPlan);
      document.getElementById("flight-plan-sidebar").classList.toggle("hidden", !state.showFlightPlan);
      document.getElementById("airforce-sidebar").classList.toggle("hidden", !state.showAirForce || state.showFlightPlan);
      document.getElementById("navyshore-sidebar").classList.toggle("hidden", !state.showNavyShore || state.showFlightPlan);
      document.getElementById("warbirds-sidebar").classList.toggle("hidden", !state.showWarbirds || state.showFlightPlan);
      document.getElementById("glider-sidebar").classList.toggle("hidden", !state.showGliders || state.showFlightPlan);
      document.getElementById("curated-sidebar").classList.toggle("hidden", !state.curatedLayer || state.showFlightPlan);
      document.getElementById("carrier-kpis").classList.toggle("hidden", !state.showCarriers || state.showFlightPlan);
      document.getElementById("carrier-legend").classList.toggle("carriers-hidden", !state.showCarriers || state.showFlightPlan);
      document.getElementById("airforce-legend").classList.toggle("airforce-hidden", !state.showAirForce);
      document.getElementById("navyshore-legend").classList.toggle("navyshore-hidden", !state.showNavyShore);
      document.getElementById("warbird-legend").classList.toggle("warbird-hidden", !state.showWarbirds);
      document.getElementById("glider-legend").classList.toggle("glider-hidden", !state.showGliders);
      const isHelicopterLayer = state.curatedLayer === "helicopters";
      const hasCuratedCategoryLegend = Boolean(CURATED_AIRFIELD_LAYERS[state.curatedLayer]?.categories?.length);
      document.getElementById("curated-legend").classList.toggle("curated-hidden", !state.curatedLayer || hasCuratedCategoryLegend);
      document.getElementById("helicopter-legend").classList.toggle("helicopter-hidden", !isHelicopterLayer);
      document.getElementById("bush-legend").classList.toggle("bush-hidden", state.curatedLayer !== "bush");
      document.getElementById("ga-legend").classList.toggle("ga-hidden", state.curatedLayer !== "ga");
      document.getElementById("airliners-legend").classList.toggle("airliners-hidden", state.curatedLayer !== "airliners");
      if (state.curatedLayer) {
        const layer = CURATED_AIRFIELD_LAYERS[state.curatedLayer];
        if (!hasCuratedCategoryLegend) {
          document.getElementById("curated-legend-dot").style.backgroundColor = layer.color;
          document.getElementById("curated-legend-label").textContent = layer.title;
        }
      }
      updateLegendFilterButtons();
      updateMobileSheetLabel();
      updateMobileLegendBadge();
      if (state.showFlightPlan) {
        state.selectedId = null;
        state.selectedAirfield = null;
        document.getElementById("detail-card").classList.add("hidden");
      }
    }

    function updateLegendFilterButtons() {
      const selectedValues = {
        "carrier-section": state.section,
        "carrier-type": state.type
      };
      const euNaviesVisible = EU_NAVY_SERVICES.filter(service => !state.navyShoreHiddenServices.has(service)).length;
      const euAirForcesVisible = EU_AIR_FORCE_SERVICES.filter(service => !state.airForceHiddenServices.has(service)).length;
      document.querySelectorAll("[data-legend-filter]").forEach(button => {
        const group = button.dataset.legendFilter;
        const isNavyshoreFilter = group === "navyshore";
        const isAirForceFilter = group === "airforce";
        const isCuratedCategoryFilter = group === "curated-category";
        const filterValue = button.dataset.filterValue;
        const filterLayer = button.dataset.filterLayer;
        const hiddenCategories = state.curatedHiddenCategories[filterLayer];
        const isBulkFilter = (isNavyshoreFilter && filterValue === "EU Navies")
          || (isAirForceFilter && filterValue === "EU Air Forces");
        const hiddenServices = isNavyshoreFilter
          ? state.navyShoreHiddenServices
          : state.airForceHiddenServices;
        const visibleCount = isBulkFilter
          ? isNavyshoreFilter ? euNaviesVisible : euAirForcesVisible
          : 0;
        const serviceCount = isNavyshoreFilter ? EU_NAVY_SERVICES.length : EU_AIR_FORCE_SERVICES.length;
        const active = isBulkFilter
          ? visibleCount === serviceCount
          : isCuratedCategoryFilter
            ? !hiddenCategories.has(filterValue)
            : isNavyshoreFilter || isAirForceFilter
              ? !hiddenServices.has(filterValue)
              : selectedValues[group] === filterValue;
        const mixed = isBulkFilter && visibleCount > 0 && visibleCount < serviceCount;
        button.setAttribute("aria-pressed", mixed ? "mixed" : String(active));
        button.classList.remove("legend-filter-active", "legend-filter-active-uk", "legend-filter-active-amphib");
        if (isNavyshoreFilter || isAirForceFilter || isCuratedCategoryFilter) button.classList.toggle("active", active);
        if (!active) return;
        if (isNavyshoreFilter || isAirForceFilter || isCuratedCategoryFilter) return;
        button.classList.add(filterValue === "UK CARRIERS"
          ? "legend-filter-active-uk"
          : filterValue === "AMPHIBIOUS"
            ? "legend-filter-active-amphib"
            : "legend-filter-active");
      });
      updateMobileLegendBadge();
    }

    function activateLayer(layerName) {
      if (!supportedLayers.has(layerName)) {
        throw new Error(`Unknown map layer: ${layerName}`);
      }
      const nextCuratedLayer = Object.prototype.hasOwnProperty.call(CURATED_AIRFIELD_LAYERS, layerName)
        ? layerName
        : null;
      if (state.curatedLayer !== nextCuratedLayer) {
        state.curatedSearch = "";
        const cs = document.getElementById("curated-search");
        cs.value = "";
        toggleSearchClear(cs);
      }
      state.activeLayer = layerName;
      state.curatedLayer = nextCuratedLayer;
      state.showCarriers = layerName === "navy-carriers";
      state.showAirForce = layerName === "airforce";
      state.showNavyShore = layerName === "navy-shore";
      state.showWarbirds = layerName === "warbirds";
      state.showGliders = layerName === "glider";
      state.selectedId = null;
      state.selectedAirfield = null;
      document.getElementById("detail-card").classList.add("hidden");
      document.getElementById("military-menu").open = false;
      document.getElementById("legend-dock").classList.remove("mobile-open");
      document.getElementById("mobile-legend-toggle").setAttribute("aria-expanded", "false");
      updateMapMode();
      refreshAll();
    }

    // Build dynamic legend menus once
    const euAirForceMenuItems = document.getElementById("eu-airforces-menu-items");
    const euAirForceFrag = document.createDocumentFragment();
    EU_AIR_FORCE_SERVICES.forEach(service => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.legendFilter = "airforce";
      button.dataset.filterValue = service;
      button.setAttribute("aria-pressed", "true");
      button.className = "filter-pill active justify-start px-2 py-1 rounded-md";
      const color = document.createElement("span");
      color.className = "dot-swatch w-2.5 h-2.5 rounded-full";
      color.style.backgroundColor = AIR_FORCE_COLORS[service];
      button.append(color, document.createTextNode(service));
      euAirForceFrag.appendChild(button);
    });
    euAirForceMenuItems.appendChild(euAirForceFrag);

    ["helicopters", "bush", "ga", "airliners", "glider"].forEach(layerId => {
      const legendId = layerId === "helicopters" ? "helicopter" : layerId;
      const categories = layerId === "glider"
        ? GLIDER_AIRFIELD_CATEGORIES
        : CURATED_AIRFIELD_LAYERS[layerId].categories;
      const legendItems = document.getElementById(`${legendId}-legend-items`);
      const frag = document.createDocumentFragment();
      categories.forEach(category => {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.legendFilter = "curated-category";
        button.dataset.filterLayer = layerId;
        button.dataset.filterValue = category.id;
        button.setAttribute("aria-pressed", "true");
        button.className = "filter-pill active";
        const color = document.createElement("span");
        color.className = "dot-swatch w-2.5 h-2.5 rounded-full";
        color.style.backgroundColor = category.color;
        button.append(color, document.createTextNode(category.label));
        frag.appendChild(button);
      });
      legendItems.appendChild(frag);
    });

    updateMapMode();

    // Populate ship dropdown
    const uniqueShips = [...new Set(DEPLOYMENTS.map(d => d.ship))];
    const shipSelect = document.getElementById("ship-select");
    uniqueShips.forEach(s => {
      const opt = document.createElement("option");
      opt.value = s;
      opt.textContent = s.replace(" - Flagship", "");
      shipSelect.appendChild(opt);
    });

    // Subtle deterministic radial offsets for co-located carrier markers
    const coordGroups = {};
    DEPLOYMENTS.forEach(d => {
      const key = `${d.lat.toFixed(2)},${d.lng.toFixed(2)}`;
      if (!coordGroups[key]) coordGroups[key] = [];
      coordGroups[key].push(d);
    });
    DEPLOYMENTS.forEach(d => {
      const key = `${d.lat.toFixed(2)},${d.lng.toFixed(2)}`;
      const grp = coordGroups[key];
      d.groupKey = key;
      d.groupSize = grp.length;
      if (grp.length > 1) {
        const idx = grp.indexOf(d);
        const angle = (2 * Math.PI * idx) / grp.length - Math.PI / 2;
        const radius = grp.length <= 3 ? 1.15 : 1.55;
        d.offsetLat = Math.sin(angle) * radius;
        d.offsetLng = Math.cos(angle) * radius;
      } else {
        d.offsetLat = 0;
        d.offsetLng = 0;
      }
    });

    function getFiltered() {
      const q = state.search.trim().toLowerCase();
      return DEPLOYMENTS.filter(d => {
        if (state.section !== "ALL" && d.section !== state.section) return false;
        if (state.type !== "ALL" && d.type !== state.type) return false;
        if (state.ship !== "ALL" && d.ship !== state.ship) return false;
        if (q) {
          const hay = `${d.section} ${d.ship} ${d.type} ${d.code} ${d.location} ${d.region}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    const svg = d3.select("#world-map");
    const mapPane = document.querySelector(".map-pane");
    const tooltip = document.getElementById("tooltip");
    const atlasNote = document.getElementById("atlas-note");

    let width = mapPane.clientWidth || 900;
    let height = mapPane.clientHeight || 540;
    let lastWidth = width;
    let lastHeight = height;
    let projection = d3.geoNaturalEarth1();
    let path = d3.geoPath(projection);
    let currentTransform = d3.zoomIdentity;
    let lastMarkerScale = -1;
    let lastCarrierSpread = null;
    let mapG, graticulePath, spherePath, markersG, airforceMarkersG, navyshoreMarkersG, warbirdMarkersG, gliderMarkersG, curatedMarkersG, flightPlanLinesG, flightPlanStopsG, countriesG, countriesData = null;
    let markerScaleFrame = null;

    // Cache projected coordinates to avoid running D3 spherical projection math on every zoom/pan frame.
    function projectPointCached(d) {
      if (d._projVersion !== projVersion) {
        const p = projection([d.lng, d.lat]);
        d._px = p ? p[0] : null;
        d._py = p ? p[1] : null;
        d._projVersion = projVersion;
      }
      return d._px !== null ? [d._px, d._py] : null;
    }
    let projVersion = 1;

    const zoom = d3.zoom()
      .scaleExtent([1, 24])
      .on("zoom", (event) => {
        currentTransform = event.transform;
        if (mapG) {
          mapG.attr("transform", currentTransform);
          const k = currentTransform.k;
          const spreadNow = k < 4.5 ? 1 : 0.25;
          // Only recalculate marker transforms when zoom scale changes — pure panning is a single GPU transform!
          if (Math.abs(k - lastMarkerScale) > 0.002 || (state.showCarriers && spreadNow !== lastCarrierSpread)) {
            scheduleMarkerScaleUpdate();
          }
        }
      });

    svg.call(zoom);
    svg.on("contextmenu.copy-code", (event) => {
      const marker = event.target.closest(".airforce-marker, .navyshore-marker, .warbird-marker, .glider-marker, .curated-marker");
      if (!marker) return;
      const d = d3.select(marker).datum();
      if (!d?.code) return;
      event.preventDefault();
      event.stopPropagation();
      copyText(d.code);
    });

    function fitProjection() {
      width = mapPane.clientWidth || 900;
      height = mapPane.clientHeight || 540;
      lastWidth = width;
      lastHeight = height;
      svg.attr("viewBox", `0 0 ${width} ${height}`);
      const padBottom = width > 640 ? 46 : 24;
      projection.fitExtent([[16, 48], [width - 16, Math.max(height - padBottom, 120)]], { type: "Sphere" });
      path = d3.geoPath(projection);
      projVersion += 1;
      lastMarkerScale = -1;
      lastCarrierSpread = null;
    }

    function scheduleMarkerScaleUpdate(force = false) {
      if (force) lastMarkerScale = -1;
      if (markerScaleFrame !== null) return;
      markerScaleFrame = requestAnimationFrame(() => {
        markerScaleFrame = null;
        if (!markersG) return;

        const k = currentTransform.k;
        const invScale = 1 / Math.pow(k, 0.72);
        const spreadFactor = k < 4.5 ? 1 : 0.25;
        lastMarkerScale = k;
        lastCarrierSpread = spreadFactor;

        const applySimpleMarkers = (selection, className) => {
          selection.selectAll(className).each(function(d) {
            const p = projectPointCached(d);
            if (p) this.setAttribute("transform", `translate(${p[0]},${p[1]}) scale(${invScale})`);
          });
        };

        if (state.showCarriers) {
          markersG.selectAll(".carrier-marker").each(function(d) {
            const p = projection([d.lng + d.offsetLng * spreadFactor, d.lat + d.offsetLat * spreadFactor]);
            if (p) this.setAttribute("transform", `translate(${p[0]},${p[1]}) scale(${invScale})`);
          });
        }
        if (state.showAirForce) applySimpleMarkers(airforceMarkersG, ".airforce-marker");
        if (state.showNavyShore) applySimpleMarkers(navyshoreMarkersG, ".navyshore-marker");
        if (state.showWarbirds) applySimpleMarkers(warbirdMarkersG, ".warbird-marker");
        if (state.showGliders) applySimpleMarkers(gliderMarkersG, ".glider-marker");
        if (state.curatedLayer) applySimpleMarkers(curatedMarkersG, ".curated-marker");
        if (flightPlanStopsG) {
          flightPlanStopsG.selectAll(".flight-plan-stop").each(function(d) {
            const p = projectPointCached(d.airport);
            if (p) this.setAttribute("transform", `translate(${p[0]},${p[1]}) scale(${invScale})`);
          });
          flightPlanStopsG.selectAll(".flight-plan-selected-point").each(function(d) {
            const p = projection([d.lng, d.lat]);
            if (p) this.setAttribute("transform", `translate(${p[0]},${p[1]}) scale(${invScale})`);
          });
        }
      });
    }

    const graticuleGeo = d3.geoGraticule().step([30, 30])();

    function renderBaseMap() {
      fitProjection();
      if (mapG) {
        // In-place resize update avoids tearing down and recreating 177+ SVG paths!
        graticulePath.attr("d", path);
        spherePath.attr("d", path);
        if (countriesData) countriesG.selectAll("path").attr("d", path);
        mapG.attr("transform", currentTransform);
        renderFlightPlanRoute();
        scheduleMarkerScaleUpdate(true);
        return;
      }

      svg.selectAll("*").remove();
      mapG = svg.append("g").attr("class", "map-layer");

      graticulePath = mapG.append("path")
        .datum(graticuleGeo)
        .attr("class", "graticule")
        .attr("d", path);

      spherePath = mapG.append("path")
        .datum({ type: "Sphere" })
        .attr("class", "sphere-outline")
        .attr("d", path);

      countriesG = mapG.append("g").attr("class", "countries-layer");
      if (countriesData) {
        countriesG.selectAll("path")
          .data(countriesData.features)
          .join("path")
          .attr("class", "country")
          .attr("d", path);
      }

      flightPlanLinesG = mapG.append("g")
        .attr("class", "flight-plan-lines-layer")
        .attr("pointer-events", "none");
      markersG = mapG.append("g").attr("class", "markers-layer");
      airforceMarkersG = mapG.append("g").attr("class", "airforce-markers-layer");
      navyshoreMarkersG = mapG.append("g").attr("class", "navyshore-markers-layer");
      warbirdMarkersG = mapG.append("g").attr("class", "warbird-markers-layer");
      gliderMarkersG = mapG.append("g").attr("class", "glider-markers-layer");
      curatedMarkersG = mapG.append("g").attr("class", "curated-markers-layer");
      flightPlanStopsG = mapG.append("g")
        .attr("class", "flight-plan-stops-layer")
        .attr("pointer-events", "none");
      mapG.attr("transform", currentTransform);
      renderActiveMarkers();
      renderFlightPlanRoute();
    }

    function renderFlightPlanRoute() {
      if (!flightPlanLinesG || !flightPlanStopsG) return;
      const stops = getFlightPlanStops();
      const lineData = stops.length > 1 ? [stops] : [];
      const lineD = route => path({
        type: "LineString",
        coordinates: route.map(stop => [stop.airport.lng, stop.airport.lat])
      });

      flightPlanLinesG.selectAll(".flight-plan-route-glow")
        .data(lineData)
        .join("path")
        .attr("class", "flight-plan-route-glow")
        .attr("d", lineD);

      flightPlanLinesG.selectAll(".flight-plan-route")
        .data(lineData)
        .join("path")
        .attr("class", "flight-plan-route")
        .attr("d", lineD);

      const stopMarkers = flightPlanStopsG.selectAll(".flight-plan-stop")
        .data(stops, stop => `${stop.role}-${stop.airport.code}`);
      stopMarkers.exit().remove();

      const enter = stopMarkers.enter()
        .append("g")
        .attr("class", "flight-plan-stop")
        .attr("aria-hidden", "true");
      enter.append("circle")
        .attr("r", 8)
        .attr("stroke", "#060b0e")
        .attr("stroke-width", 2);
      enter.append("text")
        .attr("text-anchor", "middle")
        .attr("dy", "0.35em")
        .attr("font-size", 9)
        .attr("font-weight", 700)
        .attr("fill", "#060b0e")
        .attr("pointer-events", "none");
      enter.append("title");

      const invScale = 1 / Math.pow(currentTransform.k, 0.72);
      enter.merge(stopMarkers)
        .attr("aria-label", stop => `${stop.role}: ${stop.airport.code} — ${stop.airport.name}`)
        .each(function(stop) {
          const marker = d3.select(this);
          const fill = stop.role === "departure" ? "#4ade80"
            : stop.role === "arrival" ? "#fb7185"
              : "#fbbf24";
          marker.select("circle").attr("fill", fill);
          marker.select("text").text(stop.role === "departure" ? "D"
            : stop.role === "arrival" ? "A"
              : String(stop.index + 1));
          marker.select("title").text(`${stop.role}: ${stop.airport.code} — ${stop.airport.name}`);
          const p = projectPointCached(stop.airport);
          if (p) this.setAttribute("transform", `translate(${p[0]},${p[1]}) scale(${invScale})`);
        });

      flightPlanStopsG.selectAll(".flight-plan-selected-point")
        .data(state.flightPlanMapSelection ? [state.flightPlanMapSelection] : [])
        .join(e => {
          const marker = e.append("g")
            .attr("class", "flight-plan-selected-point")
            .attr("aria-hidden", "true");
          marker.append("circle")
            .attr("r", 12)
            .attr("fill", "#5eead4")
            .attr("fill-opacity", 0.18)
            .attr("stroke", "#5eead4")
            .attr("stroke-width", 2);
          marker.append("circle")
            .attr("r", 4)
            .attr("fill", "#99f6e4");
          marker.append("title");
          return marker;
        })
        .each(function(point) {
          const p = projection([point.lng, point.lat]);
          if (!p) return;
          this.setAttribute("transform", `translate(${p[0]},${p[1]}) scale(${invScale})`);
          d3.select(this).select("title").text(`Selected: ${point.code} — ${point.name}`);
        });
    }

    function clearInactiveMarkerLayers() {
      if (!markersG) return;
      if (!state.showCarriers) markersG.selectAll(".carrier-marker").remove();
      if (!state.showAirForce) airforceMarkersG.selectAll(".airforce-marker").remove();
      if (!state.showNavyShore) navyshoreMarkersG.selectAll(".navyshore-marker").remove();
      if (!state.showWarbirds) warbirdMarkersG.selectAll(".warbird-marker").remove();
      if (!state.showGliders) gliderMarkersG.selectAll(".glider-marker").remove();
      if (!state.curatedLayer) curatedMarkersG.selectAll(".curated-marker").remove();
    }

    function renderActiveMarkers() {
      clearInactiveMarkerLayers();
      if (state.showCarriers) renderMarkers();
      else if (state.showAirForce) renderAirForceMarkers();
      else if (state.showNavyShore) renderNavyShoreMarkers();
      else if (state.showWarbirds) renderWarbirdMarkers();
      else if (state.showGliders) renderGliderMarkers();
      else if (state.curatedLayer) renderCuratedMarkers();
    }

    function renderMarkers() {
      if (!markersG) return;
      const filtered = state.showCarriers ? getFiltered() : [];
      document.getElementById("carrier-legend").classList.toggle("carriers-hidden", !state.showCarriers || state.showFlightPlan || !filtered.length);

      const sel = markersG.selectAll(".carrier-marker")
        .data(filtered, d => d.id);
      sel.exit().remove();

      const enter = sel.enter()
        .append("g")
        .attr("class", "carrier-marker")
        .attr("role", "button")
        .attr("tabindex", 0)
        .on("mouseenter", function(event, d) {
          showTooltip(event, d);
          d3.select(this).raise();
        })
        .on("mousemove", moveTooltip)
        .on("mouseleave", hideTooltip)
        .on("click", function(event, d) {
          event.stopPropagation();
          if (selectFlightPlanPointFromMap(d)) return;
          selectDeployment(d.id, false);
        })
        .on("keydown", function(event, d) {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          if (selectFlightPlanPointFromMap(d)) return;
          selectDeployment(d.id, false);
        });

      enter.append("circle")
        .attr("class", "pulse-ring")
        .attr("r", 7)
        .attr("fill", "none")
        .attr("stroke", d => SECTION_COLORS[d.section])
        .attr("stroke-width", 1.5);

      enter.each(function(d) {
        const g = d3.select(this);
        const color = SECTION_COLORS[d.section];
        if (d.type === "Static") {
          g.append("circle")
            .attr("class", "marker-shape")
            .attr("r", 5.2)
            .attr("fill", color)
            .attr("fill-opacity", 0.94)
            .attr("stroke", "#060b0e")
            .attr("stroke-width", 1.2);
        } else {
          g.append("rect")
            .attr("class", "marker-shape")
            .attr("x", -4.3)
            .attr("y", -4.3)
            .attr("width", 8.6)
            .attr("height", 8.6)
            .attr("transform", "rotate(45)")
            .attr("fill", "#060b0e")
            .attr("stroke", color)
            .attr("stroke-width", 1.9);
        }
      });

      const merged = enter.merge(sel);
      merged.attr("aria-label", d => `${d.code}, ${d.ship}, ${d.location}`);
      merged.classed("selected", d => d.id === state.selectedId);
      scheduleMarkerScaleUpdate(true);
    }

    function bindAirfieldMarkerEvents(selection, getAriaLabel, getServiceLabel) {
      selection
        .attr("role", "button")
        .attr("tabindex", 0)
        .on("mouseenter", function(event, d) {
          showTooltip(event, { ...d, service: getServiceLabel(d) });
          d3.select(this).raise();
        })
        .on("mousemove", moveTooltip)
        .on("mouseleave", hideTooltip)
        .on("click", function(event, d) {
          event.stopPropagation();
          if (selectFlightPlanPointFromMap(d)) return;
          selectAirfieldDetail(d, getServiceLabel(d));
        })
        .on("keydown", function(event, d) {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            if (selectFlightPlanPointFromMap(d)) return;
            selectAirfieldDetail(d, getServiceLabel(d));
          }
        });
    }

    function renderAirForceMarkers() {
      if (!airforceMarkersG) return;
      const visibleBases = state.showAirForce ? getFilteredAirBases() : [];
      document.getElementById("airforce-legend").classList.toggle("airforce-hidden", !state.showAirForce);
      const markers = airforceMarkersG.selectAll(".airforce-marker")
        .data(visibleBases, d => d.code);
      markers.exit().remove();

      const enter = markers.enter().append("g").attr("class", "airforce-marker");
      bindAirfieldMarkerEvents(
        enter,
        d => `${d.code}, ${d.name}, ${getAirForceServiceLabel(d.service)}`,
        d => getAirForceServiceLabel(d.service)
      );
      enter.append("circle").attr("r", 5.8).attr("fill", d => AIR_FORCE_COLORS[d.service]);
      enter.append("title");

      enter.merge(markers)
        .attr("aria-label", d => `${d.code}, ${d.name}, ${getAirForceServiceLabel(d.service)}`)
        .each(function(d) {
          d3.select(this).select("title").text(`${d.code} — ${d.name}`);
        });
      scheduleMarkerScaleUpdate(true);
    }

    function getFilteredAirBases() {
      const q = state.airForceSearch.trim().toLowerCase();
      return AIR_BASES.filter(base => {
        if (state.airForceHiddenServices.has(base.service)) return false;
        if (!q) return true;
        return `${base.code} ${base.name} ${base.detail} ${base.service} ${getAirForceServiceLabel(base.service)}`.toLowerCase().includes(q);
      });
    }

    function getAirForceServiceLabel(service) {
      if (service === "RNLAF") return "Koninklijke Luchtmacht";
      return service;
    }

    function renderAirForceList() {
      const bases = getFilteredAirBases();
      const list = document.getElementById("airforce-list");
      const total = AIR_BASES.filter(base => !state.airForceHiddenServices.has(base.service)).length;
      document.getElementById("airforce-count").textContent = `${bases.length} / ${total}`;
      list.replaceChildren();

      if (bases.length === 0) {
        list.innerHTML = `<div class="text-center py-8 text-xs text-[#5e7781]">No airbases match your search.</div>`;
        return;
      }

      const frag = document.createDocumentFragment();
      bases.forEach(base => {
        const serviceLabel = getAirForceServiceLabel(base.service);
        const { card, selectButton } = createFlightPlanListCard(base, () => {
          selectAirfieldDetail(base, serviceLabel, true);
        });
        selectButton.appendChild(buildAirfieldCardContent(base, AIR_FORCE_COLORS[base.service], serviceLabel));
        frag.appendChild(card);
      });
      list.appendChild(frag);
    }

    function renderNavyShoreMarkers() {
      if (!navyshoreMarkersG) return;
      const visibleAirfields = state.showNavyShore ? getFilteredNavyShore() : [];
      document.getElementById("navyshore-legend").classList.toggle("navyshore-hidden", !state.showNavyShore);
      const markers = navyshoreMarkersG.selectAll(".navyshore-marker")
        .data(visibleAirfields, d => d.code);
      markers.exit().remove();

      const enter = markers.enter().append("g").attr("class", "navyshore-marker");
      bindAirfieldMarkerEvents(
        enter,
        d => `${d.code}, ${d.name}, ${d.service}`,
        d => d.service
      );
      enter.append("circle").attr("r", 5.8).attr("fill", d => NAVY_COLORS[d.service]);
      enter.append("title");

      enter.merge(markers)
        .attr("aria-label", d => `${d.code}, ${d.name}, ${d.service}`)
        .each(function(d) {
          d3.select(this).select("title").text(`${d.code} — ${d.name}`);
        });
      scheduleMarkerScaleUpdate(true);
    }

    function getFilteredNavyShore() {
      const q = state.navyShoreSearch.trim().toLowerCase();
      return NAVY_SHORE_AIRFIELDS.filter(airfield => {
        if (isNavyShoreServiceHidden(airfield)) return false;
        if (!q) return true;
        return `${airfield.code} ${airfield.name} ${airfield.detail} ${airfield.service}`.toLowerCase().includes(q);
      });
    }

    function isNavyShoreServiceHidden(airfield) {
      return [...state.navyShoreHiddenServices].some(service => matchesNavyShoreService(airfield, service));
    }

    function matchesNavyShoreService(airfield, service) {
      if (service === "Royal Navy") {
        return airfield.service === "Royal Navy" || airfield.service === "Royal Navy / Royal Marines";
      }
      if (service === "US Navy / US Marines") {
        return airfield.service === "US Navy" || airfield.service === "US Marine Corps";
      }
      return airfield.service === service;
    }

    function renderWarbirdMarkers() {
      if (!warbirdMarkersG) return;
      const visibleSites = state.showWarbirds ? getFilteredWarbirds() : [];
      document.getElementById("warbird-legend").classList.toggle("warbird-hidden", !state.showWarbirds || !visibleSites.length);
      const markers = warbirdMarkersG.selectAll(".warbird-marker")
        .data(visibleSites, d => d.code);
      markers.exit().remove();

      const enter = markers.enter().append("g").attr("class", "warbird-marker");
      bindAirfieldMarkerEvents(
        enter,
        d => `${d.code}, ${d.name}, warbird heritage site`,
        () => "Warbird heritage"
      );
      enter.append("circle").attr("r", 5.8).attr("fill", WAR_BIRDS_COLOR);
      enter.append("title");

      enter.merge(markers)
        .attr("aria-label", d => `${d.code}, ${d.name}, warbird heritage site`)
        .each(function(d) {
          d3.select(this).select("title").text(`${d.code} — ${d.name}`);
        });
      scheduleMarkerScaleUpdate(true);
    }

    function getFilteredWarbirds() {
      const q = state.warbirdsSearch.trim().toLowerCase();
      return WAR_BIRD_AIRFIELDS.filter(site => {
        if (!q) return true;
        return `${site.code} ${site.name} ${site.detail}`.toLowerCase().includes(q);
      });
    }

    function renderWarbirdsList() {
      const sites = getFilteredWarbirds();
      const list = document.getElementById("warbirds-list");
      document.getElementById("warbirds-count").textContent = `${sites.length} / ${WAR_BIRD_AIRFIELDS.length}`;
      list.replaceChildren();

      if (sites.length === 0) {
        list.innerHTML = `<div class="text-center py-8 text-xs text-[#5e7781]">No warbird heritage sites match your search.</div>`;
        return;
      }

      const frag = document.createDocumentFragment();
      sites.forEach(site => {
        const { card, selectButton } = createFlightPlanListCard(site, () => {
          selectAirfieldDetail(site, "Warbird heritage", true);
        });
        selectButton.appendChild(buildAirfieldCardContent(site, WAR_BIRDS_COLOR));
        frag.appendChild(card);
      });
      list.appendChild(frag);
    }

    function renderGliderMarkers() {
      if (!gliderMarkersG) return;
      const visibleAirfields = state.showGliders ? getFilteredGliders() : [];
      document.getElementById("glider-legend").classList.toggle("glider-hidden", !state.showGliders);
      const markers = gliderMarkersG.selectAll(".glider-marker")
        .data(visibleAirfields, d => d.code);
      markers.exit().remove();

      const enter = markers.enter().append("g").attr("class", "glider-marker");
      bindAirfieldMarkerEvents(
        enter,
        d => `${d.code}, ${d.name}, ${d.category || "glider-friendly airfield"}`,
        d => d.category || "Glider friendly"
      );
      enter.append("circle").attr("r", 5.8);
      enter.append("title");

      enter.merge(markers)
        .attr("aria-label", d => `${d.code}, ${d.name}, ${d.category || "glider-friendly airfield"}`)
        .each(function(d) {
          d3.select(this).select("circle").attr("fill", d.color);
          d3.select(this).select("title").text(`${d.code} — ${d.name}`);
        });
      scheduleMarkerScaleUpdate(true);
    }

    function getGliderCategory(airfield) {
      return GLIDER_AIRFIELD_CATEGORIES.find(category => category.codes.includes(airfield.code));
    }

    function getFilteredGliders() {
      const q = state.gliderSearch.trim().toLowerCase();
      const hiddenCategories = state.curatedHiddenCategories.glider;
      return GLIDER_AIRFIELDS.filter(airfield => {
        const category = getGliderCategory(airfield);
        if (category && hiddenCategories.has(category.id)) return false;
        if (!q) return true;
        return `${airfield.code} ${airfield.name} ${airfield.detail}`.toLowerCase().includes(q);
      }).map(airfield => {
        const category = getGliderCategory(airfield);
        return {
          ...airfield,
          category: category?.label,
          color: category?.color || GLIDER_AIRFIELDS_COLOR
        };
      });
    }

    function renderGlidersList() {
      const airfields = getFilteredGliders();
      const list = document.getElementById("glider-list");
      const hiddenCategories = state.curatedHiddenCategories.glider;
      const total = GLIDER_AIRFIELDS.filter(airfield => {
        const category = getGliderCategory(airfield);
        return !category || !hiddenCategories.has(category.id);
      }).length;
      document.getElementById("glider-count").textContent = `${airfields.length} / ${total}`;
      list.replaceChildren();

      if (airfields.length === 0) {
        list.innerHTML = `<div class="text-center py-8 text-xs text-[#5e7781]">No glider-friendly airfields match your search and category filters.</div>`;
        return;
      }

      const frag = document.createDocumentFragment();
      airfields.forEach(airfield => {
        const { card, selectButton } = createFlightPlanListCard(airfield, () => {
          selectAirfieldDetail(airfield, airfield.category || "Glider friendly", true);
        });
        selectButton.appendChild(buildAirfieldCardContent(airfield, airfield.color, airfield.category, airfield.color));
        frag.appendChild(card);
      });
      list.appendChild(frag);
    }

    function getCuratedCategory(layer, airfield) {
      return layer.categories?.find(category => category.codes.includes(airfield.code));
    }

    function getFilteredCuratedAirfields() {
      const layer = CURATED_AIRFIELD_LAYERS[state.curatedLayer];
      if (!layer) return [];
      const q = state.curatedSearch.trim().toLowerCase();
      const hiddenCategories = state.curatedHiddenCategories[state.curatedLayer] || new Set();
      return layer.airfields
        .filter(airfield => {
          const category = getCuratedCategory(layer, airfield);
          if (category && hiddenCategories.has(category.id)) return false;
          return !q || `${airfield.code} ${airfield.name} ${airfield.detail}`.toLowerCase().includes(q);
        })
        .map(airfield => {
          const category = getCuratedCategory(layer, airfield);
          return {
            ...airfield,
            category: category?.label,
            color: category?.color || layer.color,
            service: airfield.service || category?.label || layer.title
          };
        });
    }

    function renderCuratedMarkers() {
      if (!curatedMarkersG) return;
      const layer = CURATED_AIRFIELD_LAYERS[state.curatedLayer];
      const airfields = state.curatedLayer ? getFilteredCuratedAirfields() : [];
      const hasCategoryLegend = Boolean(layer?.categories?.length);
      document.getElementById("curated-legend").classList.toggle("curated-hidden", !state.curatedLayer || hasCategoryLegend || !airfields.length);
      const markers = curatedMarkersG.selectAll(".curated-marker")
        .data(airfields, d => d.code);
      markers.exit().remove();

      const enter = markers.enter().append("g").attr("class", "curated-marker");
      bindAirfieldMarkerEvents(
        enter,
        d => `${d.code}, ${d.name}, ${d.service}`,
        d => d.service
      );
      enter.append("circle").attr("r", 5.8);
      enter.append("title");

      enter.merge(markers)
        .attr("aria-label", d => `${d.code}, ${d.name}, ${d.service}`)
        .each(function(d) {
          d3.select(this).select("circle").attr("fill", d.color);
          d3.select(this).select("title").text(`${d.code} — ${d.name}`);
        });
      if (layer && !hasCategoryLegend) {
        document.getElementById("curated-legend-dot").style.backgroundColor = layer.color;
      }
      scheduleMarkerScaleUpdate(true);
    }

    function renderCuratedList() {
      const layer = CURATED_AIRFIELD_LAYERS[state.curatedLayer];
      if (!layer) return;

      const airfields = getFilteredCuratedAirfields();
      const list = document.getElementById("curated-list");
      const hiddenCategories = state.curatedHiddenCategories[state.curatedLayer] || new Set();
      const total = layer.airfields.filter(airfield => {
        const category = getCuratedCategory(layer, airfield);
        return !category || !hiddenCategories.has(category.id);
      }).length;
      document.getElementById("curated-title").textContent = layer.title;
      document.getElementById("curated-count").textContent = `${airfields.length} / ${total}`;
      document.getElementById("curated-note").textContent = layer.note;
      document.getElementById("curated-search").setAttribute("aria-label", `Search ${layer.title}`);
      list.replaceChildren();

      if (airfields.length === 0) {
        const empty = document.createElement("div");
        empty.className = "text-center py-8 text-xs text-[#5e7781]";
        empty.textContent = layer.categories?.length
          ? `No ${layer.title.toLowerCase()} match your search and category filters.`
          : `No ${layer.title.toLowerCase()} match your search.`;
        list.appendChild(empty);
        return;
      }

      const frag = document.createDocumentFragment();
      airfields.forEach(airfield => {
        const { card, selectButton } = createFlightPlanListCard(airfield, () => {
          selectAirfieldDetail(airfield, airfield.service, true);
        });
        selectButton.appendChild(buildAirfieldCardContent(airfield, airfield.color, airfield.category, airfield.color));
        frag.appendChild(card);
      });
      list.appendChild(frag);
    }

    function renderNavyShoreList() {
      const airfields = getFilteredNavyShore();
      const list = document.getElementById("navyshore-list");
      const total = NAVY_SHORE_AIRFIELDS.filter(airfield => !isNavyShoreServiceHidden(airfield)).length;
      document.getElementById("navyshore-count").textContent = `${airfields.length} / ${total}`;
      list.replaceChildren();

      if (airfields.length === 0) {
        list.innerHTML = `<div class="text-center py-8 text-xs text-[#5e7781]">No Navy airfields match your search.</div>`;
        return;
      }

      const frag = document.createDocumentFragment();
      airfields.forEach(airfield => {
        const { card, selectButton } = createFlightPlanListCard(airfield, () => {
          selectAirfieldDetail(airfield, airfield.service, true);
        });
        selectButton.appendChild(buildAirfieldCardContent(airfield, NAVY_COLORS[airfield.service], airfield.service));
        frag.appendChild(card);
      });
      list.appendChild(frag);
    }

    function showTooltip(event, d) {
      if (d.code && !d.ship) {
        document.getElementById("tt-ship").textContent = d.name;
        const codeEl = document.getElementById("tt-code");
        codeEl.textContent = d.code;
        codeEl.style.color = d.color || AIR_FORCE_COLORS[d.service] || NAVY_COLORS[d.service] || (d.service === "Glider friendly" ? GLIDER_AIRFIELDS_COLOR : WAR_BIRDS_COLOR);
        document.getElementById("tt-type").textContent = d.service === "RNLAF"
          ? getAirForceServiceLabel(d.service)
          : d.service || "Warbird heritage";
        document.getElementById("tt-loc").textContent = d.detail;
        tooltip.style.opacity = "1";
        moveTooltip(event);
        return;
      }
      document.getElementById("tt-ship").textContent = d.ship.replace(" - Flagship", "");
      const codeEl = document.getElementById("tt-code");
      codeEl.textContent = d.code;
      codeEl.style.color = SECTION_COLORS[d.section];
      document.getElementById("tt-type").textContent = d.type;
      document.getElementById("tt-loc").textContent = `${d.location}${d.region ? " · " + d.region : ""}`;
      tooltip.style.opacity = "1";
      moveTooltip(event);
    }

    function moveTooltip(event) {
      const x = Math.max(120, Math.min(window.innerWidth - 120, event.clientX));
      const y = Math.max(72, event.clientY - 12);
      tooltip.style.left = `${x}px`;
      tooltip.style.top = `${y}px`;
    }

    function hideTooltip() {
      tooltip.style.opacity = "0";
    }

    function zoomToLonLat(lng, lat, targetScale) {
      const p = projection([lng, lat]);
      if (!p) return;
      const t = d3.zoomIdentity
        .translate(width / 2, height / 2)
        .scale(targetScale)
        .translate(-p[0], -p[1]);
      svg.transition().duration(550).ease(d3.easeCubicOut).call(zoom.transform, t);
    }

    function zoomToTheater(name) {
      if (name === "world") {
        svg.transition().duration(500).ease(d3.easeCubicOut).call(zoom.transform, d3.zoomIdentity);
        return;
      }
      const th = THEATERS[name];
      if (!th) return;
      zoomToLonLat(th.center[0], th.center[1], th.scaleRatio);
    }

    // Unified detail card for non-carrier airfields (great for touch/mobile copy & quick flight planning)
    function selectAirfieldDetail(airfield, badgeLabel, doZoom = false) {
      state.selectedId = null;
      state.selectedAirfield = airfield;
      const card = document.getElementById("detail-card");
      card.classList.remove("hidden");
      atlasNote.classList.add("hidden");

      const color = airfield.color || AIR_FORCE_COLORS[airfield.service] || NAVY_COLORS[airfield.service] || WAR_BIRDS_COLOR;
      const secBadge = document.getElementById("dc-section");
      secBadge.textContent = badgeLabel || airfield.service || LAYER_LABELS[state.activeLayer] || "Airfield";
      secBadge.style.color = color;
      secBadge.style.borderColor = color + "66";
      secBadge.style.backgroundColor = color + "1f";

      document.getElementById("dc-ship").textContent = airfield.name;
      document.getElementById("dc-code").textContent = airfield.code;
      document.getElementById("dc-type-label").textContent = "Layer";
      document.getElementById("dc-type").textContent = LAYER_LABELS[state.activeLayer] || "Atlas";
      document.getElementById("dc-location").textContent = airfield.detail || "";
      document.getElementById("dc-region").textContent = "";
      document.getElementById("dc-coords-label").textContent = "Coordinates";
      document.getElementById("dc-coords").textContent = `${Number(airfield.lat).toFixed(4)}, ${Number(airfield.lng).toFixed(4)}`;
      document.getElementById("dc-shared-wrap").classList.add("hidden");
      document.getElementById("dc-plan-actions").classList.remove("hidden");

      if (doZoom) {
        zoomToLonLat(airfield.lng, airfield.lat, Math.max(currentTransform.k, 7));
      }
    }

    function selectDeployment(id, doZoom = false) {
      state.selectedAirfield = null;
      state.selectedId = id;
      const d = DEPLOYMENTS.find(item => item.id === id);
      if (!d) return;

      const card = document.getElementById("detail-card");
      card.classList.remove("hidden");
      atlasNote.classList.add("hidden");
      const secBadge = document.getElementById("dc-section");
      secBadge.textContent = d.section;
      const c = SECTION_COLORS[d.section];
      secBadge.style.color = c;
      secBadge.style.borderColor = c + "66";
      secBadge.style.backgroundColor = c + "1f";

      document.getElementById("dc-ship").textContent = d.ship;
      document.getElementById("dc-code").textContent = d.code;
      document.getElementById("dc-type-label").textContent = "Deployment";
      document.getElementById("dc-type").textContent = d.type;
      document.getElementById("dc-location").textContent = d.location;
      document.getElementById("dc-region").textContent = d.region || "Open Ocean";
      document.getElementById("dc-coords-label").textContent = "Coordinates (Approx. Sea Area for POIs)";
      document.getElementById("dc-coords").textContent = `${d.lat.toFixed(4)}, ${d.lng.toFixed(4)}${d.approx ? " (approx. sea area)" : ""}`;
      document.getElementById("dc-plan-actions").classList.add("hidden");

      const shared = DEPLOYMENTS.filter(item => item.groupKey === d.groupKey && item.id !== d.id);
      const swrap = document.getElementById("dc-shared-wrap");
      const sbox = document.getElementById("dc-shared");
      sbox.replaceChildren();
      if (shared.length > 0) {
        swrap.classList.remove("hidden");
        shared.forEach(s => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "btn-subtle text-[10px] px-1.5 py-0.5 rounded mono";
          btn.textContent = `${s.code} · ${s.ship.split(" (")[0].replace("USS ", "").replace("HMS ", "")}`;
          btn.addEventListener("click", () => selectDeployment(s.id, false));
          sbox.appendChild(btn);
        });
      } else {
        swrap.classList.add("hidden");
      }

      renderMarkers();
      renderList();

      const el = document.querySelector(`.row-card[data-id="${id}"]`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });

      if (doZoom) {
        zoomToLonLat(d.lng, d.lat, Math.max(currentTransform.k, 3.6));
      }
    }

    function renderList() {
      const filtered = getFiltered();
      const visible = state.showCarriers ? filtered : [];
      const staticCount = visible.filter(d => d.type === "Static").length;
      const movingCount = visible.filter(d => d.type === "Moving").length;

      document.getElementById("kpi-visible").textContent = visible.length;
      document.getElementById("kpi-static").textContent = staticCount;
      document.getElementById("kpi-moving").textContent = movingCount;
      document.getElementById("tab-loc-count").textContent = filtered.length;

      const listEl = document.getElementById("locations-list");
      listEl.replaceChildren();

      if (filtered.length === 0) {
        listEl.innerHTML = `<div class="text-center py-8 text-xs text-[#5e7781]">No stations match your current filters.</div>`;
        return;
      }

      const frag = document.createDocumentFragment();
      filtered.forEach(d => {
        const { card, selectButton } = createFlightPlanListCard(d, () => selectDeployment(d.id, true), state.selectedId === d.id, false);
        card.dataset.id = d.id;
        const color = SECTION_COLORS[d.section];

        const top = document.createElement("div");
        top.className = "flex items-center justify-between gap-2";
        const left = document.createElement("div");
        left.className = "flex items-center gap-1.5 min-w-0";
        const shape = document.createElement("span");
        if (d.type === "Static") {
          shape.className = "dot-swatch w-2 h-2 rounded-full inline-block shrink-0";
          shape.style.background = color;
        } else {
          shape.className = "w-2 h-2 rotate-45 border-[1.5px] inline-block shrink-0";
          shape.style.borderColor = color;
        }
        const shipName = document.createElement("span");
        shipName.className = "text-xs font-medium text-[#edf4f6] truncate";
        shipName.textContent = d.ship.replace(" - Flagship", "");
        left.append(shape, shipName);

        const codeBtn = document.createElement("span");
        codeBtn.className = "code-badge mono text-[10px] font-semibold px-1.5 py-0.5 rounded shrink-0";
        codeBtn.style.color = color;
        codeBtn.title = `Copy ${d.code}`;
        codeBtn.textContent = d.code;
        codeBtn.addEventListener("click", event => {
          event.stopPropagation();
          copyText(d.code);
        });
        top.append(left, codeBtn);

        const bottom = document.createElement("div");
        bottom.className = "flex items-center justify-between gap-2 mt-1 text-[11px]";
        const loc = document.createElement("span");
        loc.className = "text-[#93acb5] truncate";
        loc.textContent = d.location;
        const type = document.createElement("span");
        type.className = "text-[#5e7781] shrink-0 text-[10px]";
        type.textContent = d.type;
        bottom.append(loc, type);

        selectButton.append(top, bottom);
        frag.appendChild(card);
      });
      listEl.appendChild(frag);
    }

    function renderEscorts() {
      const box = document.getElementById("escorts-list");
      box.innerHTML = `<div class="text-[11px] text-[#93acb5] px-1 pb-1">These 6 Escort / Hard Deck units spawn globally with carrier task forces and have no fixed ICAO station.</div>`;
      const frag = document.createDocumentFragment();
      GLOBAL_ESCORTS.forEach(e => {
        const color = SECTION_COLORS[e.section];
        const div = document.createElement("div");
        div.className = "rounded-lg p-2.5 bg-[#101a1f] border border-[#1b2c33]";
        div.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10px] font-semibold uppercase tracking-wide" style="color:${color}">${escapeHtml(e.section)}</span>
            <span class="mono text-[10px] text-[#93acb5] bg-[#060b0e] px-1.5 py-0.5 rounded border border-[#1b2c33]">GLOBAL</span>
          </div>
          <div class="text-xs font-medium text-[#edf4f6] mt-1">${escapeHtml(e.ship)}</div>
          <div class="text-[11px] text-[#93acb5] mt-0.5">${escapeHtml(e.role)}</div>
        `;
        frag.appendChild(div);
      });
      box.appendChild(frag);
    }

    function refreshAll() {
      updateLegendFilterButtons();
      renderActiveMarkers();
      if (state.showCarriers) renderList();
      else if (state.showAirForce) renderAirForceList();
      else if (state.showNavyShore) renderNavyShoreList();
      else if (state.showWarbirds) renderWarbirdsList();
      else if (state.showGliders) renderGlidersList();
      else if (state.curatedLayer) renderCuratedList();
    }

    function toggleSearchClear(input) {
      const btn = input.id === "search-input"
        ? document.getElementById("clear-search")
        : document.querySelector(`[data-clear-for="${input.id}"]`);
      if (btn) btn.classList.toggle("hidden", !input.value);
    }

    // Event bindings
    document.querySelectorAll("#map-view-buttons [data-layer]").forEach(button => {
      button.addEventListener("click", () => activateLayer(button.dataset.layer));
    });

    document.getElementById("flight-plan-toggle").addEventListener("click", () => {
      state.showFlightPlan = !state.showFlightPlan;
      if (!state.showFlightPlan) {
        state.flightPlanMapSelection = null;
        state.flightPlanMapPlacement = false;
      }
      document.getElementById("military-menu").open = false;
      updateMapMode();
      renderFlightPlanPanel();
      refreshAll();
      renderFlightPlanRoute();
    });

    document.getElementById("flight-plan-set-departure").addEventListener("click", () => {
      addFlightPlanAirportFromSearch("flight-plan-departure-search", "departure");
    });
    document.getElementById("flight-plan-set-arrival").addEventListener("click", () => {
      addFlightPlanAirportFromSearch("flight-plan-arrival-search", "arrival");
    });
    document.getElementById("flight-plan-add-waypoint").addEventListener("click", () => {
      addFlightPlanAirportFromSearch("flight-plan-waypoint-search", "waypoint");
    });
    document.querySelectorAll(".flight-plan-airfield-search").forEach(input => {
      input.addEventListener("input", updateFlightPlanAirportOptions);
      input.addEventListener("keydown", event => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        const buttonId = input.id === "flight-plan-departure-search" ? "flight-plan-set-departure"
          : input.id === "flight-plan-arrival-search" ? "flight-plan-set-arrival"
            : "flight-plan-add-waypoint";
        document.getElementById(buttonId).click();
      });
    });

    const togglePlacementMode = () => {
      state.flightPlanMapPlacement = !state.flightPlanMapPlacement;
      state.flightPlanMapSelection = null;
      updateFlightPlanMapPlacementControl();
      renderFlightPlanPanel();
      renderFlightPlanRoute();
      showToast(state.flightPlanMapPlacement ? "Click a map point to choose how it fits in the route." : "Map selection canceled.");
    };
    document.getElementById("flight-plan-place-waypoint").addEventListener("click", togglePlacementMode);
    document.getElementById("map-placement-cancel-btn").addEventListener("click", () => {
      state.flightPlanMapPlacement = false;
      updateFlightPlanMapPlacementControl();
    });

    document.getElementById("flight-plan-point-departure").addEventListener("click", () => assignSelectedFlightPlanPoint("departure"));
    document.getElementById("flight-plan-point-arrival").addEventListener("click", () => assignSelectedFlightPlanPoint("arrival"));
    document.getElementById("flight-plan-point-append").addEventListener("click", () => assignSelectedFlightPlanPoint("waypoint"));
    document.getElementById("flight-plan-insert-before").addEventListener("click", () => insertSelectedFlightPlanPoint("before"));
    document.getElementById("flight-plan-insert-after").addEventListener("click", () => insertSelectedFlightPlanPoint("after"));
    document.getElementById("flight-plan-cancel-map-selection").addEventListener("click", clearFlightPlanMapSelection);

    document.getElementById("flight-plan-clear").addEventListener("click", () => {
      state.flightPlan = { departure: null, waypoints: [], arrival: null };
      state.flightPlanMapSelection = null;
      state.flightPlanMapPlacement = false;
      document.querySelectorAll(".flight-plan-airfield-search").forEach(input => { input.value = ""; });
      document.getElementById("flight-plan-airfield-options").replaceChildren();
      renderFlightPlanPanel();
      renderFlightPlanRoute();
      showToast("Flight plan cleared.");
    });

    document.getElementById("flight-plan-export").addEventListener("click", () => {
      if (!state.flightPlan.departure || !state.flightPlan.arrival) {
        showToast("Set both a departure and arrival airport before exporting.");
        return;
      }
      const altitudeInput = document.getElementById("flight-plan-altitude");
      const altitude = Number(altitudeInput.value);
      if (altitudeInput.value.trim() === "" || !Number.isInteger(altitude) || altitude < 0 || altitude > 60000) {
        showToast("Cruising altitude must be a whole number from 0 to 60,000 feet.");
        return;
      }

      const xml = buildMsfsFlightPlanXml();
      const blob = new Blob([xml], { type: "application/xml;charset=utf-8" });
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const title = getFlightPlanTitle();
      const fileName = title.normalize("NFKD")
        .replace(/[^A-Za-z0-9_-]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 64) || "squadronHub-flight-plan";
      link.href = downloadUrl;
      link.download = `${fileName}.pln`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
      showToast("MSFS flight plan exported.");
    });

    function updateSectionFilterButtons() {
      document.querySelectorAll("#section-filters button").forEach(button => {
        button.classList.remove("active", "active-uk", "active-amphib");
        if (button.dataset.section !== state.section) return;
        if (state.section === "UK CARRIERS") button.classList.add("active-uk");
        else if (state.section === "AMPHIBIOUS") button.classList.add("active-amphib");
        else button.classList.add("active");
      });
    }

    function clearCarrierSearch() {
      state.search = "";
      const input = document.getElementById("search-input");
      input.value = "";
      toggleSearchClear(input);
      state.selectedId = null;
      document.getElementById("detail-card").classList.add("hidden");
    }

    document.querySelectorAll("[data-legend-filter]").forEach(button => {
      button.addEventListener("click", () => {
        const group = button.dataset.legendFilter;
        const value = button.dataset.filterValue;
        if (group === "carrier-section") {
          state.section = state.section === value ? "ALL" : value;
          state.type = "ALL";
          state.ship = "ALL";
          document.getElementById("type-select").value = state.type;
          shipSelect.value = state.ship;
          clearCarrierSearch();
        } else if (group === "carrier-type") {
          state.section = "ALL";
          state.type = state.type === value ? "ALL" : value;
          state.ship = "ALL";
          document.getElementById("type-select").value = state.type;
          shipSelect.value = state.ship;
          clearCarrierSearch();
        } else if (group === "airforce") {
          if (value === "EU Air Forces") {
            const hideAll = EU_AIR_FORCE_SERVICES.some(service => !state.airForceHiddenServices.has(service));
            EU_AIR_FORCE_SERVICES.forEach(service => {
              if (hideAll) state.airForceHiddenServices.add(service);
              else state.airForceHiddenServices.delete(service);
            });
          } else if (state.airForceHiddenServices.has(value)) {
            state.airForceHiddenServices.delete(value);
          } else {
            state.airForceHiddenServices.add(value);
          }
        } else if (group === "navyshore") {
          if (value === "EU Navies") {
            const hideAll = EU_NAVY_SERVICES.some(service => !state.navyShoreHiddenServices.has(service));
            EU_NAVY_SERVICES.forEach(service => {
              if (hideAll) state.navyShoreHiddenServices.add(service);
              else state.navyShoreHiddenServices.delete(service);
            });
          } else if (state.navyShoreHiddenServices.has(value)) {
            state.navyShoreHiddenServices.delete(value);
          } else {
            state.navyShoreHiddenServices.add(value);
          }
        } else if (group === "curated-category") {
          const hiddenCategories = state.curatedHiddenCategories[button.dataset.filterLayer];
          if (hiddenCategories.has(value)) hiddenCategories.delete(value);
          else hiddenCategories.add(value);
        }
        updateSectionFilterButtons();
        updateMapMode();
        refreshAll();
      });
    });

    // Debounced search inputs for smooth mobile typing
    const searchBindings = [
      ["search-input", val => { state.search = val; refreshAll(); }],
      ["airforce-search", val => { state.airForceSearch = val; renderAirForceMarkers(); renderAirForceList(); }],
      ["navyshore-search", val => { state.navyShoreSearch = val; renderNavyShoreMarkers(); renderNavyShoreList(); }],
      ["warbirds-search", val => { state.warbirdsSearch = val; renderWarbirdMarkers(); renderWarbirdsList(); }],
      ["glider-search", val => { state.gliderSearch = val; renderGliderMarkers(); renderGlidersList(); }],
      ["curated-search", val => { state.curatedSearch = val; renderCuratedMarkers(); renderCuratedList(); }]
    ];
    searchBindings.forEach(([id, handler]) => {
      const input = document.getElementById(id);
      const debounced = debounce(handler, 70);
      input.addEventListener("input", () => {
        toggleSearchClear(input);
        debounced(input.value);
      });
    });

    document.getElementById("clear-search").addEventListener("click", () => {
      const input = document.getElementById("search-input");
      input.value = "";
      state.search = "";
      toggleSearchClear(input);
      refreshAll();
      input.focus();
    });

    document.querySelectorAll("[data-clear-for]").forEach(btn => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.clearFor);
        input.value = "";
        toggleSearchClear(input);
        input.dispatchEvent(new Event("input"));
        input.focus();
      });
    });

    document.querySelectorAll("#section-filters button").forEach(btn => {
      btn.addEventListener("click", () => {
        state.section = btn.dataset.section;
        updateSectionFilterButtons();
        updateMobileLegendBadge();
        refreshAll();
      });
    });

    document.getElementById("type-select").addEventListener("change", e => {
      state.type = e.target.value;
      updateMobileLegendBadge();
      refreshAll();
    });

    shipSelect.addEventListener("change", e => {
      state.ship = e.target.value;
      refreshAll();
    });

    const tabLoc = document.getElementById("tab-locations");
    const tabEsc = document.getElementById("tab-escorts");
    const locList = document.getElementById("locations-list");
    const escList = document.getElementById("escorts-list");

    tabLoc.addEventListener("click", () => {
      state.activeTab = "locations";
      tabLoc.classList.add("bg-[#15242b]", "text-[#edf4f6]");
      tabLoc.classList.remove("text-[#5e7781]");
      tabEsc.classList.remove("bg-[#15242b]", "text-[#edf4f6]");
      tabEsc.classList.add("text-[#5e7781]");
      locList.classList.remove("hidden");
      escList.classList.add("hidden");
    });

    tabEsc.addEventListener("click", () => {
      state.activeTab = "escorts";
      tabEsc.classList.add("bg-[#15242b]", "text-[#edf4f6]");
      tabEsc.classList.remove("text-[#5e7781]");
      tabLoc.classList.remove("bg-[#15242b]", "text-[#edf4f6]");
      tabLoc.classList.add("text-[#5e7781]");
      escList.classList.remove("hidden");
      locList.classList.add("hidden");
    });

    document.querySelectorAll("[data-theater]").forEach(btn => {
      btn.addEventListener("click", () => zoomToTheater(btn.dataset.theater));
    });

    document.getElementById("zoom-in").addEventListener("click", () => {
      svg.transition().duration(220).call(zoom.scaleBy, 1.5);
    });
    document.getElementById("zoom-out").addEventListener("click", () => {
      svg.transition().duration(220).call(zoom.scaleBy, 0.67);
    });
    document.getElementById("zoom-reset").addEventListener("click", () => zoomToTheater("world"));

    // Detail Card Controls
    document.getElementById("dc-close").addEventListener("click", () => {
      state.selectedId = null;
      state.selectedAirfield = null;
      document.getElementById("detail-card").classList.add("hidden");
      if (state.showCarriers) {
        renderMarkers();
        renderList();
      }
    });
    document.getElementById("dc-copy").addEventListener("click", () => {
      copyText(document.getElementById("dc-code").textContent);
    });
    document.getElementById("dc-zoom-here").addEventListener("click", () => {
      if (state.selectedId !== null) {
        const d = DEPLOYMENTS.find(item => item.id === state.selectedId);
        if (d) zoomToLonLat(d.lng, d.lat, Math.max(currentTransform.k, 4.2));
      } else if (state.selectedAirfield) {
        zoomToLonLat(state.selectedAirfield.lng, state.selectedAirfield.lat, Math.max(currentTransform.k, 8));
      }
    });
    document.getElementById("dc-reset-world").addEventListener("click", () => zoomToTheater("world"));

    [
      ["dc-plan-dep", "departure"],
      ["dc-plan-arr", "arrival"],
      ["dc-plan-wpt", "waypoint"]
    ].forEach(([id, role]) => {
      document.getElementById(id).addEventListener("click", () => {
        if (state.selectedAirfield) addFlightPlanPointFromCard(state.selectedAirfield, role);
      });
    });

    // Mobile bottom sheet collapse/expand
    const sidebarPane = document.getElementById("sidebar-pane");
    const sheetToggle = document.getElementById("mobile-sheet-toggle");
    const sheetAction = document.getElementById("mobile-sheet-action");
    const toggleMobileSheet = () => {
      const collapsed = sidebarPane.classList.toggle("sheet-collapsed");
      sheetToggle.setAttribute("aria-expanded", String(!collapsed));
      sheetAction.textContent = collapsed ? "Show" : "Hide";
      setTimeout(() => {
        if (Math.abs((mapPane.clientWidth || 0) - lastWidth) > 1 || Math.abs((mapPane.clientHeight || 0) - lastHeight) > 1) {
          renderBaseMap();
        }
      }, 220);
    };
    sheetToggle.addEventListener("click", toggleMobileSheet);
    sheetAction.addEventListener("click", toggleMobileSheet);

    // Mobile legend filter popover toggle
    const legendDock = document.getElementById("legend-dock");
    const mobileLegendToggle = document.getElementById("mobile-legend-toggle");
    mobileLegendToggle.addEventListener("click", event => {
      event.stopPropagation();
      const open = legendDock.classList.toggle("mobile-open");
      mobileLegendToggle.setAttribute("aria-expanded", String(open));
    });

    // Close dropdown menus & mobile legend on outside click
    document.addEventListener("click", event => {
      document.querySelectorAll("details.layer-menu[open]").forEach(menu => {
        if (!menu.contains(event.target)) menu.open = false;
      });
      if (legendDock.classList.contains("mobile-open") && !legendDock.contains(event.target)) {
        legendDock.classList.remove("mobile-open");
        mobileLegendToggle.setAttribute("aria-expanded", "false");
      }
    });

    // Keyboard shortcuts: '/' focuses active search, 'Escape' dismisses menus/overlays
    document.addEventListener("keydown", event => {
      const tag = document.activeElement?.tagName;
      if (event.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        const searchId = state.showFlightPlan ? "flight-plan-waypoint-search"
          : state.showCarriers ? "search-input"
            : state.showAirForce ? "airforce-search"
              : state.showNavyShore ? "navyshore-search"
                : state.showWarbirds ? "warbirds-search"
                  : state.showGliders ? "glider-search"
                    : "curated-search";
        const target = document.getElementById(searchId);
        if (target && !target.closest(".hidden")) {
          event.preventDefault();
          target.focus();
        }
      } else if (event.key === "Escape") {
        document.querySelectorAll("details.layer-menu[open]").forEach(menu => { menu.open = false; });
        if (legendDock.classList.contains("mobile-open")) {
          legendDock.classList.remove("mobile-open");
          mobileLegendToggle.setAttribute("aria-expanded", "false");
        }
        if (state.flightPlanMapPlacement) {
          state.flightPlanMapPlacement = false;
          updateFlightPlanMapPlacementControl();
        } else if (state.selectedId !== null || state.selectedAirfield) {
          state.selectedId = null;
          state.selectedAirfield = null;
          document.getElementById("detail-card").classList.add("hidden");
          if (state.showCarriers) { renderMarkers(); renderList(); }
        }
      }
    });

    svg.on("click", event => {
      if (state.showFlightPlan) {
        if (!state.flightPlanMapPlacement) return;
        const [x, y] = d3.pointer(event, svg.node());
        const coordinates = projection.invert(currentTransform.invert([x, y]));
        if (!coordinates || !coordinates.every(Number.isFinite)
          || Math.abs(coordinates[1]) > 90 || Math.abs(coordinates[0]) > 180) {
          showToast("Choose a point on the map.");
          return;
        }
        selectFlightPlanMapPoint(createFlightPlanMapWaypoint(coordinates[0], coordinates[1]));
        return;
      }
      if (state.selectedId !== null || state.selectedAirfield) {
        state.selectedId = null;
        state.selectedAirfield = null;
        document.getElementById("detail-card").classList.add("hidden");
        if (state.showCarriers) {
          renderMarkers();
          renderList();
        }
      }
    });

    // Resize listener ignores tiny mobile address-bar jitter
    let resizeTimer = null;
    window.addEventListener("resize", () => {
      if (resizeTimer !== null) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resizeTimer = null;
        const w = mapPane.clientWidth || 900;
        const h = mapPane.clientHeight || 540;
        if (Math.abs(w - lastWidth) > 2 || Math.abs(h - lastHeight) > 2) {
          renderBaseMap();
        }
      }, 120);
    });

    // Initial render, then progressively enrich with Natural Earth coastline polygons
    renderEscorts();
    refreshAll();
    renderBaseMap();

    d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json")
      .then(world => {
        countriesData = topojson.feature(world, world.objects.countries);
        countriesG.selectAll("path")
          .data(countriesData.features)
          .join("path")
          .attr("class", "country")
          .attr("d", path);
      })
      .catch(() => {
        atlasNote.classList.remove("hidden");
      });
