// Curated aviation layers. Airport coordinates and identifiers are sourced from OurAirports; see README.md.
window.CURATED_AIRFIELD_LAYERS = {
  "marine-corps": {
    "title": "Marine Corps air stations",
    "color": "#ef4444",
    "note": "Ten active US Marine Corps aviation fields, including overseas stations. This is a curated service-specific list, not a complete inventory of joint-use facilities.",
    "airfields": [
      {
        "code": "KNBC",
        "name": "MCAS Beaufort",
        "detail": "South Carolina, USA",
        "lat": 32.4774017334,
        "lng": -80.723197937
      },
      {
        "code": "KNCA",
        "name": "MCAS New River",
        "detail": "North Carolina, USA",
        "lat": 34.708401,
        "lng": -77.439697
      },
      {
        "code": "KNFG",
        "name": "MCAS Camp Pendleton (Munn Field)",
        "detail": "California, USA",
        "lat": 33.30130005,
        "lng": -117.3550034
      },
      {
        "code": "KNKT",
        "name": "MCAS Cherry Point",
        "detail": "North Carolina, USA",
        "lat": 34.900902,
        "lng": -76.880699
      },
      {
        "code": "KNKX",
        "name": "MCAS Miramar",
        "detail": "California, USA",
        "lat": 32.86840057,
        "lng": -117.1429977
      },
      {
        "code": "KNYL",
        "name": "MCAS Yuma",
        "detail": "Arizona, USA",
        "lat": 32.650938,
        "lng": -114.609375
      },
      {
        "code": "KNYG",
        "name": "MCAF Quantico",
        "detail": "Virginia, USA",
        "lat": 38.501701,
        "lng": -77.305298
      },
      {
        "code": "PHNG",
        "name": "Marine Corps Base Hawaii (Kaneohe Bay)",
        "detail": "Oahu, Hawaii, USA",
        "lat": 21.4505,
        "lng": -157.768005
      },
      {
        "code": "ROTM",
        "name": "MCAS Futenma",
        "detail": "Okinawa, Japan",
        "lat": 26.2743,
        "lng": 127.755997
      },
      {
        "code": "RJOI",
        "name": "MCAS Iwakuni",
        "detail": "Yamaguchi, Japan",
        "lat": 34.146333,
        "lng": 132.247238
      }
    ]
  },
  "royal-marines": {
    "title": "Royal Marines aviation links",
    "color": "#c084fc",
    "note": "The Royal Marines do not operate a separate airfield network. This marks shared RNAS Yeovilton, home of the Commando Helicopter Force, operated within Royal Navy aviation.",
    "airfields": [
      {
        "code": "EGDY",
        "name": "RNAS Yeovilton — Commando Helicopter Force",
        "detail": "Somerset, England · shared Royal Navy air station",
        "lat": 51.009399,
        "lng": -2.63882
      }
    ]
  },
  "dutch-airforce": {
    "title": "Koninklijke Luchtmacht bases",
    "color": "#fbbf24",
    "note": "The five bases formerly included in the combined Air Force layer.",
    "airfields": [
      {
        "code": "EHEH",
        "name": "Eindhoven Air Base",
        "detail": "North Brabant, Netherlands",
        "lat": 51.4501,
        "lng": 5.37453
      },
      {
        "code": "EHLW",
        "name": "Leeuwarden Air Base",
        "detail": "Friesland, Netherlands",
        "lat": 53.2286,
        "lng": 5.76056
      },
      {
        "code": "EHVK",
        "name": "Volkel Air Base",
        "detail": "North Brabant, Netherlands",
        "lat": 51.657222,
        "lng": 5.707778
      },
      {
        "code": "EHGR",
        "name": "Gilze-Rijen Air Base",
        "detail": "North Brabant, Netherlands",
        "lat": 51.567402,
        "lng": 4.93183
      },
      {
        "code": "EHWO",
        "name": "Woensdrecht Air Base",
        "detail": "North Brabant, Netherlands",
        "lat": 51.4491,
        "lng": 4.34203
      }
    ]
  },
  "ga": {
    "title": "General aviation airfields",
    "color": "#38bdf8",
    "note": "100 GA picks for urban flying, training, fly-ins, and leisure.",
    "categories": [
      {
        "id": "executive-urban",
        "label": "Executive & Urban GA",
        "color": "#38bdf8",
        "codes": [
          "KTEB", "KVNY", "KAPA", "KSDL", "KPAO", "KSQL", "KMYF", "KCRQ", "KHHR", "KFUL", "KTOA",
          "KBFI", "KPAE", "KADS", "KFTY", "KPDK", "KJYO", "KPWK", "KARR", "KUGN", "KFXE",
          "KBCT", "KTMB", "KOPF", "KISM", "KORL", "KNEW", "KRBD", "KCMA", "KSEE", "KPOC", "KEMT",
          "KFRG", "KBED", "KASH", "CYTZ", "CYHU", "EDLE", "EDMO", "LFLY", "EGSC", "FALA", "FAGC",
          "FAPE", "FYWH", "SBMT", "SBJR", "SBBH", "SABE", "SBSP", "SBRJ", "SGAS", "WSSL", "MPTO",
          "YBAF", "YMMB", "YMEN", "NZTG"
        ]
      },
      {
        "id": "community-training",
        "label": "Community & Training",
        "color": "#14b8a6",
        "codes": [
          "KFFC", "KHEF", "CYKF", "CYBW", "CZBB", "CYPK", "CZBA", "CYNJ", "CYFD", "CYOO", "EGTR",
          "EGSG", "EGCB", "EGHP", "EGBJ", "EDMA", "EDNX", "EHTE", "EHLE", "FAPS", "YLIL", "YWGT",
          "YBLT", "YSHL", "YBTH", "NZAR", "NZPP", "NZWB"
        ]
      },
      {
        "id": "fly-in-airshow",
        "label": "Fly-In & Airshow",
        "color": "#f97316",
        "codes": ["KOSH", "KLAL", "EGLM", "EGBK", "NZOM"]
      },
      {
        "id": "scenic-leisure",
        "label": "Scenic & Leisure",
        "color": "#c084fc",
        "codes": ["KAVX", "EGKA", "EGHF", "LFMD", "LFLB", "LOWZ", "FASH", "NZNS", "NZNR"]
      }
    ],
    "airfields": [
      {
        "code": "KTEB",
        "name": "Teterboro Airport",
        "detail": "Teterboro, USA",
        "lat": 40.850101,
        "lng": -74.060799
      },
      {
        "code": "KVNY",
        "name": "Van Nuys Airport",
        "detail": "Van Nuys, USA",
        "lat": 34.209801,
        "lng": -118.489998
      },
      {
        "code": "KAPA",
        "name": "Centennial Airport",
        "detail": "Denver, USA",
        "lat": 39.57009888,
        "lng": -104.848999
      },
      {
        "code": "KSDL",
        "name": "Scottsdale Airport",
        "detail": "Scottsdale, USA",
        "lat": 33.622898101807,
        "lng": -111.91100311279
      },
      {
        "code": "KPAO",
        "name": "Palo Alto Airport",
        "detail": "Palo Alto, USA",
        "lat": 37.461102,
        "lng": -122.114998
      },
      {
        "code": "KSQL",
        "name": "San Carlos Airport",
        "detail": "San Carlos, USA",
        "lat": 37.51313,
        "lng": -122.250838
      },
      {
        "code": "KMYF",
        "name": "Montgomery-Gibbs Executive Airport",
        "detail": "San Diego, USA",
        "lat": 32.8157,
        "lng": -117.139999
      },
      {
        "code": "KCRQ",
        "name": "McClellan-Palomar Airport",
        "detail": "Carlsbad, USA",
        "lat": 33.1283,
        "lng": -117.279999
      },
      {
        "code": "KHHR",
        "name": "Jack Northrop Field Hawthorne Municipal Airport",
        "detail": "Hawthorne, USA",
        "lat": 33.922798,
        "lng": -118.334999
      },
      {
        "code": "KFUL",
        "name": "Fullerton Municipal Airport",
        "detail": "Fullerton, USA",
        "lat": 33.8720016479,
        "lng": -117.980003357
      },
      {
        "code": "KTOA",
        "name": "Zamperini Field",
        "detail": "Torrance, USA",
        "lat": 33.803398132324,
        "lng": -118.33999633789
      },
      {
        "code": "KBFI",
        "name": "King County International Airport - Boeing Field",
        "detail": "Seattle, USA",
        "lat": 47.527042,
        "lng": -122.29995
      },
      {
        "code": "KPAE",
        "name": "Seattle Paine Field International Airport",
        "detail": "Everett, USA",
        "lat": 47.9063,
        "lng": -122.281998
      },
      {
        "code": "KADS",
        "name": "Addison Airport",
        "detail": "Dallas, USA",
        "lat": 32.9686012268,
        "lng": -96.8364028931
      },
      {
        "code": "KFTY",
        "name": "Fulton County Airport Brown Field",
        "detail": "Atlanta, USA",
        "lat": 33.7790985107,
        "lng": -84.5214004517
      },
      {
        "code": "KPDK",
        "name": "DeKalb Peachtree Airport",
        "detail": "Atlanta, USA",
        "lat": 33.87633,
        "lng": -84.30213
      },
      {
        "code": "KJYO",
        "name": "Leesburg Executive Airport",
        "detail": "Leesburg, USA",
        "lat": 39.077999,
        "lng": -77.557503
      },
      {
        "code": "KPWK",
        "name": "Chicago Executive Airport",
        "detail": "Chicago/Prospect Heights/Wheeling, USA",
        "lat": 42.114222,
        "lng": -87.901494
      },
      {
        "code": "KARR",
        "name": "Aurora Municipal Airport",
        "detail": "Chicago/Aurora, USA",
        "lat": 41.771900177,
        "lng": -88.47570037839999
      },
      {
        "code": "KUGN",
        "name": "Waukegan National Airport",
        "detail": "Chicago/Waukegan, USA",
        "lat": 42.422199249268,
        "lng": -87.867897033691
      },
      {
        "code": "KFXE",
        "name": "Fort Lauderdale Executive Airport",
        "detail": "Fort Lauderdale, USA",
        "lat": 26.1972999573,
        "lng": -80.1707000732
      },
      {
        "code": "KBCT",
        "name": "Boca Raton Airport",
        "detail": "Boca Raton, USA",
        "lat": 26.3785,
        "lng": -80.107697
      },
      {
        "code": "KTMB",
        "name": "Miami Executive Airport",
        "detail": "Miami, USA",
        "lat": 25.6479,
        "lng": -80.4328
      },
      {
        "code": "KOPF",
        "name": "Miami-Opa Locka Executive Airport",
        "detail": "Miami, USA",
        "lat": 25.907,
        "lng": -80.278397
      },
      {
        "code": "KISM",
        "name": "Kissimmee Gateway Airport",
        "detail": "Orlando, USA",
        "lat": 28.2898006439,
        "lng": -81.4371032715
      },
      {
        "code": "KORL",
        "name": "Orlando Executive Airport",
        "detail": "Orlando, USA",
        "lat": 28.5455,
        "lng": -81.332901
      },
      {
        "code": "KNEW",
        "name": "Lakefront Airport",
        "detail": "New Orleans, USA",
        "lat": 30.042400360107,
        "lng": -90.028297424316
      },
      {
        "code": "KRBD",
        "name": "Dallas Executive Airport",
        "detail": "Dallas, USA",
        "lat": 32.6809005737,
        "lng": -96.8682022095
      },
      {
        "code": "KCMA",
        "name": "Camarillo Airport",
        "detail": "Camarillo, USA",
        "lat": 34.213699,
        "lng": -119.094002
      },
      {
        "code": "KSEE",
        "name": "Gillespie Field",
        "detail": "San Diego/El Cajon, USA",
        "lat": 32.826198577881,
        "lng": -116.97200012207
      },
      {
        "code": "KPOC",
        "name": "Brackett Field",
        "detail": "La Verne, USA",
        "lat": 34.091598510742,
        "lng": -117.78199768066
      },
      {
        "code": "KEMT",
        "name": "San Gabriel Valley Airport",
        "detail": "El Monte, USA",
        "lat": 34.086102,
        "lng": -118.035004
      },
      {
        "code": "KAVX",
        "name": "Catalina Airport",
        "detail": "Avalon, USA",
        "lat": 33.4049,
        "lng": -118.416
      },
      {
        "code": "KOSH",
        "name": "Wittman Regional Airport",
        "detail": "Oshkosh, USA",
        "lat": 43.98440170288086,
        "lng": -88.55699920654297
      },
      {
        "code": "KLAL",
        "name": "Lakeland Linder International Airport",
        "detail": "Lakeland, USA",
        "lat": 27.989267,
        "lng": -82.020715
      },
      {
        "code": "KFFC",
        "name": "Peachtree City Falcon Field",
        "detail": "Peachtree City, USA",
        "lat": 33.3573,
        "lng": -84.5718
      },
      {
        "code": "KHEF",
        "name": "Washington Manassas Harry P. Davis Field",
        "detail": "Manassas, USA",
        "lat": 38.723021,
        "lng": -77.515422
      },
      {
        "code": "KFRG",
        "name": "Republic Airport",
        "detail": "East Farmingdale, USA",
        "lat": 40.728576,
        "lng": -73.414267
      },
      {
        "code": "KBED",
        "name": "Laurence G Hanscom Field",
        "detail": "Bedford, USA",
        "lat": 42.470001,
        "lng": -71.289001
      },
      {
        "code": "KASH",
        "name": "Nashua Airport / Boire Field",
        "detail": "Nashua, USA",
        "lat": 42.7817,
        "lng": -71.514801
      },
      {
        "code": "CYTZ",
        "name": "Billy Bishop Toronto City Airport",
        "detail": "Toronto, Canada",
        "lat": 43.627852,
        "lng": -79.39553
      },
      {
        "code": "CYKF",
        "name": "Region of Waterloo International Airport",
        "detail": "Breslau, Canada",
        "lat": 43.4608,
        "lng": -80.378601
      },
      {
        "code": "CYHU",
        "name": "Montréal / Saint-Hubert Metropolitan Airport",
        "detail": "Montréal, Canada",
        "lat": 45.517502,
        "lng": -73.416901
      },
      {
        "code": "CYBW",
        "name": "Calgary / Springbank Airport",
        "detail": "Calgary, Canada",
        "lat": 51.103982,
        "lng": -114.369378
      },
      {
        "code": "CZBB",
        "name": "Boundary Bay Airport",
        "detail": "Delta, Canada",
        "lat": 49.074338,
        "lng": -123.006877
      },
      {
        "code": "CYPK",
        "name": "Pitt Meadows Regional Airport",
        "detail": "Pitt Meadows, Canada",
        "lat": 49.21488,
        "lng": -122.709294
      },
      {
        "code": "CZBA",
        "name": "Burlington Executive Airpark",
        "detail": "Burlington, Canada",
        "lat": 43.441453,
        "lng": -79.850103
      },
      {
        "code": "CYNJ",
        "name": "Langley Airport",
        "detail": "Langley, Canada",
        "lat": 49.1008,
        "lng": -122.630997
      },
      {
        "code": "CYFD",
        "name": "Brantford Municipal Airport",
        "detail": "Brantford, Canada",
        "lat": 43.131401,
        "lng": -80.342499
      },
      {
        "code": "CYOO",
        "name": "Oshawa Executive Airport",
        "detail": "Oshawa, Canada",
        "lat": 43.922798,
        "lng": -78.894997
      },
      {
        "code": "EGKA",
        "name": "Brighton City Airport",
        "detail": "Brighton, East Sussex, United Kingdom",
        "lat": 50.835602,
        "lng": -0.297222
      },
      {
        "code": "EGTR",
        "name": "Elstree Airfield",
        "detail": "Borehamwood, Hertfordshire, United Kingdom",
        "lat": 51.6558,
        "lng": -0.325833
      },
      {
        "code": "EGSG",
        "name": "Stapleford Aerodrome",
        "detail": "Romford, Greater London, United Kingdom",
        "lat": 51.6525,
        "lng": 0.155833
      },
      {
        "code": "EGCB",
        "name": "Manchester Barton Aerodrome",
        "detail": "Manchester, Greater Manchester, United Kingdom",
        "lat": 53.471699,
        "lng": -2.38972
      },
      {
        "code": "EGHP",
        "name": "Popham Airfield",
        "detail": "Winchester, Hampshire, United Kingdom",
        "lat": 51.194688,
        "lng": -1.233071
      },
      {
        "code": "EGHF",
        "name": "Solent Airport",
        "detail": "Gosport, Hampshire, United Kingdom",
        "lat": 50.814201,
        "lng": -1.20333
      },
      {
        "code": "EGLM",
        "name": "White Waltham Airfield",
        "detail": "Maidenhead, Berkshire, United Kingdom",
        "lat": 51.500801,
        "lng": -0.774444
      },
      {
        "code": "EGBJ",
        "name": "Gloucestershire Airport",
        "detail": "Staverton, Gloucestershire, United Kingdom",
        "lat": 51.894199,
        "lng": -2.16722
      },
      {
        "code": "EGSC",
        "name": "Cambridge City Airport",
        "detail": "Cambridge, Cambridgeshire, United Kingdom",
        "lat": 52.205002,
        "lng": 0.175
      },
      {
        "code": "EGBK",
        "name": "Sywell Aerodrome",
        "detail": "Northampton, Northamptonshire, United Kingdom",
        "lat": 52.305302,
        "lng": -0.793056
      },
      {
        "code": "EDMA",
        "name": "Augsburg Airport",
        "detail": "Augsburg, Germany",
        "lat": 48.425278,
        "lng": 10.931667
      },
      {
        "code": "EDLE",
        "name": "Essen-Mülheim Airport",
        "detail": "Essen, Germany",
        "lat": 51.402302,
        "lng": 6.93733
      },
      {
        "code": "EDMO",
        "name": "Oberpfaffenhofen Airport",
        "detail": "Weßling, Germany",
        "lat": 48.081402,
        "lng": 11.2831
      },
      {
        "code": "EDNX",
        "name": "Schleissheim Airfield",
        "detail": "Oberschleissheim, Germany",
        "lat": 48.239166,
        "lng": 11.559334
      },
      {
        "code": "EHTE",
        "name": "Teuge Airport",
        "detail": "Deventer, Netherlands",
        "lat": 52.242764,
        "lng": 6.050004
      },
      {
        "code": "EHLE",
        "name": "Lelystad Airport",
        "detail": "Lelystad, Netherlands",
        "lat": 52.453188,
        "lng": 5.514622
      },
      {
        "code": "LFMD",
        "name": "Cannes Mandelieu Airport",
        "detail": "Cannes, France",
        "lat": 43.547998,
        "lng": 6.955176
      },
      {
        "code": "LFLY",
        "name": "Lyon Bron Airport",
        "detail": "Chassieu, Lyon, France",
        "lat": 45.727947,
        "lng": 4.943991
      },
      {
        "code": "LFLB",
        "name": "Chambéry Aix les Bains airport",
        "detail": "Chambéry, France",
        "lat": 45.6381,
        "lng": 5.88023
      },
      {
        "code": "LOWZ",
        "name": "Zell am See Airfield",
        "detail": "Zell am See, AT",
        "lat": 47.291468,
        "lng": 12.790632
      },
      {
        "code": "FALA",
        "name": "Lanseria International Airport",
        "detail": "Johannesburg, South Africa",
        "lat": -25.938964,
        "lng": 27.926642
      },
      {
        "code": "FAGC",
        "name": "Grand Central Airport",
        "detail": "Midrand, South Africa",
        "lat": -25.986299514799995,
        "lng": 28.1401004791
      },
      {
        "code": "FASH",
        "name": "Stellenbosch Airport",
        "detail": "Stellenbosch, South Africa",
        "lat": -33.980983,
        "lng": 18.822327
      },
      {
        "code": "FAPS",
        "name": "Potchefstroom Airport",
        "detail": "Potchefstroom, South Africa",
        "lat": -26.670999527,
        "lng": 27.0818996429
      },
      {
        "code": "FAPE",
        "name": "Chief Dawid Stuurman International Airport",
        "detail": "Gqeberha (Port Elizabeth), South Africa",
        "lat": -33.989715,
        "lng": 25.617353
      },
      {
        "code": "FYWH",
        "name": "Hosea Kutako International Airport",
        "detail": "Windhoek, NA",
        "lat": -22.4799,
        "lng": 17.4709
      },
      {
        "code": "SBMT",
        "name": "Campo de Marte Airport",
        "detail": "São Paulo, Brazil",
        "lat": -23.5091,
        "lng": -46.637798
      },
      {
        "code": "SBJR",
        "name": "Jacarepaguá - Roberto Marinho Airport",
        "detail": "Rio de Janeiro, Brazil",
        "lat": -22.986773,
        "lng": -43.372194
      },
      {
        "code": "SBBH",
        "name": "Pampulha - Carlos Drummond de Andrade Airport",
        "detail": "Belo Horizonte, Brazil",
        "lat": -19.85074,
        "lng": -43.950316
      },
      {
        "code": "SABE",
        "name": "Aeroparque Jorge Newbery",
        "detail": "Buenos Aires, Argentina",
        "lat": -34.559419,
        "lng": -58.415536
      },
      {
        "code": "WSSL",
        "name": "Seletar Airport",
        "detail": "Seletar, Singapore",
        "lat": 1.41555,
        "lng": 103.86673
      },
      {
        "code": "MPTO",
        "name": "Tocumen International Airport",
        "detail": "Tocumen, PA",
        "lat": 9.07136,
        "lng": -79.383499
      },
      {
        "code": "SBSP",
        "name": "Congonhas–Deputado Freitas Nobre Airport",
        "detail": "São Paulo, Brazil",
        "lat": -23.627657,
        "lng": -46.654601
      },
      {
        "code": "SBRJ",
        "name": "Santos Dumont Airport",
        "detail": "Rio de Janeiro, Brazil",
        "lat": -22.910397,
        "lng": -43.16282
      },
      {
        "code": "SGAS",
        "name": "Silvio Pettirossi International Airport",
        "detail": "Asunción, PY",
        "lat": -25.240156,
        "lng": -57.519227
      },
      {
        "code": "YBAF",
        "name": "Brisbane Archerfield Airport",
        "detail": "Brisbane, Australia",
        "lat": -27.572351,
        "lng": 153.004167
      },
      {
        "code": "YMMB",
        "name": "Melbourne Moorabbin Airport",
        "detail": "Melbourne, Australia",
        "lat": -37.977765,
        "lng": 145.099799
      },
      {
        "code": "YMEN",
        "name": "Melbourne Essendon Airport",
        "detail": "Essendon Fields, Australia",
        "lat": -37.7281,
        "lng": 144.901993
      },
      {
        "code": "YLIL",
        "name": "Lilydale Airport",
        "detail": "VIC, Australia",
        "lat": -37.693,
        "lng": 145.367
      },
      {
        "code": "YWGT",
        "name": "Wangaratta Airport",
        "detail": "Laceby, Australia",
        "lat": -36.417914,
        "lng": 146.306896
      },
      {
        "code": "YBLT",
        "name": "Ballarat Airport",
        "detail": "VIC, Australia",
        "lat": -37.5117,
        "lng": 143.791
      },
      {
        "code": "YSHL",
        "name": "Shellharbour Airport",
        "detail": "Albion Park Rail, Australia",
        "lat": -34.5611,
        "lng": 150.789001
      },
      {
        "code": "NZAR",
        "name": "Ardmore Airport",
        "detail": "Manurewa, New Zealand",
        "lat": -37.029701232910156,
        "lng": 174.97300720214844
      },
      {
        "code": "NZPP",
        "name": "Paraparaumu Airport",
        "detail": "WGN, New Zealand",
        "lat": -40.904701232910156,
        "lng": 174.98899841308594
      },
      {
        "code": "NZTG",
        "name": "Tauranga Airport",
        "detail": "Tauranga, New Zealand",
        "lat": -37.67190170288086,
        "lng": 176.1959991455078
      },
      {
        "code": "YBTH",
        "name": "Bathurst Airport",
        "detail": "Bathurst, Australia",
        "lat": -33.406817,
        "lng": 149.651161
      },
      {
        "code": "NZNS",
        "name": "Nelson Airport",
        "detail": "Nelson, New Zealand",
        "lat": -41.296709,
        "lng": 173.224323
      },
      {
        "code": "NZNR",
        "name": "Hawke's Bay Airport",
        "detail": "Napier, New Zealand",
        "lat": -39.465801,
        "lng": 176.869995
      },
      {
        "code": "NZWB",
        "name": "Woodbourne Airport",
        "detail": "Blenheim, New Zealand",
        "lat": -41.5182991027832,
        "lng": 173.8699951171875
      },
      {
        "code": "NZOM",
        "name": "Omaka Blenheim Airport",
        "detail": "Blenheim, New Zealand",
        "lat": -41.540001,
        "lng": 173.921997
      }
    ]
  },
  "helicopters": {
    "title": "Heliports and helicopter sites",
    "color": "#34d399",
    "note": "100 medical, city, sightseeing, and heritage heliports; access may be restricted.",
    "categories": [
      {
        "id": "medical",
        "label": "Medical",
        "color": "#f87171",
        "codes": [
          "US-12824", "NV53", "HI40", "8TS4", "AZ95", "WA53", "5DC3", "0MA4", "TS06",
          "3FD5", "61FL", "69CO", "US-0292", "2OK", "40IS", "CVS3", "CPK7", "CTM4",
          "CBK4", "GB-1092", "GB-0343", "FR-0084", "IE-0075", "NL-0012", "DE-0922",
          "AE-0169", "AE-0032", "ZA-0206", "ZA-0202", "SDQD", "SIGJ", "BR-1711",
          "AR-0197", "JP-2409", "JP-1506", "KR-0117", "TW-0081", "TW-0024", "YXHK",
          "YAFD", "YXFH", "AU-0035", "YRHO", "YPRC", "YXQE", "AU-0034", "NZKH",
          "NZWH", "JP-1507", "CL97"
        ]
      },
      {
        "id": "city",
        "label": "City & commercial",
        "color": "#38bdf8",
        "codes": [
          "JRB", "7N0", "1PA1", "61J", "6N5", "CA-1371", "CEL2", "CA-1370",
          "EGLW", "IE-0058", "EHHA", "LIAD", "LIRC", "MX-0136", "JP-3412", "KR-0862",
          "KR-0929", "TW-0023", "PH-0052", "PH-0249", "TH-0047", "NZPK", "NZAL"
        ]
      },
      {
        "id": "sightseeing",
        "label": "Sightseeing",
        "color": "#fbbf24",
        "codes": [
          "7GA6", "6CA0", "US-2319", "US-2687", "AE-0019", "AE-0002", "AE-0280",
          "FADW", "AR-0051", "JP-3413", "IN-0046", "IN-0047", "XA19", "AZ35", "AZ36",
          "CPQ3", "AE-0165", "ZM-0040", "CA-0626", "JP-0804", "77MD", "XZM", "US-7400"
        ]
      },
      {
        "id": "heritage",
        "label": "Heritage",
        "color": "#c084fc",
        "codes": ["ZA-0193", "GB-1170", "2IG5", "ENPY"]
      }
    ],
    "airfields": [
      {
        "code": "JRB",
        "name": "Downtown Skyport Heliport",
        "detail": "New York, USA",
        "lat": 40.700711,
        "lng": -74.008573
      },
      {
        "code": "7GA6",
        "name": "Hilton Garden Inn Downtown Heliport",
        "detail": "Atlanta, USA",
        "lat": 33.761964,
        "lng": -84.395469
      },
      {
        "code": "US-12824",
        "name": "Alternate Mercy Hospital Heliport",
        "detail": "Miami, USA",
        "lat": 25.738684,
        "lng": -80.2144
      },
      {
        "code": "6CA0",
        "name": "DoubleTree by Hilton Hotel Los Angeles Downtown Heliport",
        "detail": "Los Angeles, USA",
        "lat": 34.050686,
        "lng": -118.242663
      },
      {
        "code": "NV53",
        "name": "Valley Hospital Medical Center Heliport",
        "detail": "Las Vegas, USA",
        "lat": 36.162806,
        "lng": -115.168089
      },
      {
        "code": "HI40",
        "name": "Kuakini Medical Center Heliport",
        "detail": "Honolulu, USA",
        "lat": 21.32111,
        "lng": -157.85669
      },
      {
        "code": "8TS4",
        "name": "Memorial City General Hospital Heliport",
        "detail": "Houston, USA",
        "lat": 29.780707,
        "lng": -95.545169
      },
      {
        "code": "US-2319",
        "name": "Farallon Islands AWRS Helipad",
        "detail": "San Francisco, USA",
        "lat": 37.697508,
        "lng": -123.002504
      },
      {
        "code": "7N0",
        "name": "New Orleans Downtown Heliport",
        "detail": "New Orleans, USA",
        "lat": 29.952649,
        "lng": -90.08256
      },
      {
        "code": "AZ95",
        "name": "Abrazo Scottsdale Hospital Emergency Department Heliport",
        "detail": "Phoenix, USA",
        "lat": 33.639277,
        "lng": -111.996522
      },
      {
        "code": "WA53",
        "name": "Harborview Medical Center Heliport",
        "detail": "Seattle, USA",
        "lat": 47.604000091552734,
        "lng": -122.322998046875
      },
      {
        "code": "5DC3",
        "name": "Cedar Hill Regional Medical Center Helipad",
        "detail": "Washington, USA",
        "lat": 38.850852,
        "lng": -76.994702
      },
      {
        "code": "0MA4",
        "name": "Boston Medical Center Hospital Heliport",
        "detail": "Boston, USA",
        "lat": 42.333804,
        "lng": -71.071352
      },
      {
        "code": "TS06",
        "name": "Medical City Dallas Hospital Heliport",
        "detail": "Dallas, USA",
        "lat": 32.911864,
        "lng": -96.775337
      },
      {
        "code": "US-2687",
        "name": "DoubleTree San Diego Downtown Helipad",
        "detail": "San Diego, USA",
        "lat": 32.722495,
        "lng": -117.165332
      },
      {
        "code": "1PA1",
        "name": "401 City Avenue Heliport",
        "detail": "Philadelphia, USA",
        "lat": 40.00960159301758,
        "lng": -75.21379852294922
      },
      {
        "code": "3FD5",
        "name": "Arnold Palmer Hospital Heliport",
        "detail": "Orlando, USA",
        "lat": 28.523125,
        "lng": -81.380196
      },
      {
        "code": "61FL",
        "name": "Tampa General Hospital Heliport",
        "detail": "Tampa, USA",
        "lat": 27.938100814819336,
        "lng": -82.45929718017578
      },
      {
        "code": "69CO",
        "name": "Porter Memorial Hospital Heliport",
        "detail": "Denver, USA",
        "lat": 39.670799255371094,
        "lng": -104.97599792480469
      },
      {
        "code": "US-0292",
        "name": "Good Samaritan Hospital Heliport",
        "detail": "San Jose, USA",
        "lat": 37.253217,
        "lng": -121.947479
      },
      {
        "code": "61J",
        "name": "Portland Downtown Heliport",
        "detail": "Portland, USA",
        "lat": 45.52502,
        "lng": -122.670704
      },
      {
        "code": "2OK",
        "name": "Alaska Regional Hospital Heliport",
        "detail": "Anchorage, USA",
        "lat": 61.212693,
        "lng": -149.826608
      },
      {
        "code": "6N5",
        "name": "East 34th Street Heliport",
        "detail": "New York, USA",
        "lat": 40.742372,
        "lng": -73.972074
      },
      {
        "code": "40IS",
        "name": "Children's Memorial Hospital Heliport",
        "detail": "Chicago, USA",
        "lat": 41.92559814453125,
        "lng": -87.64640045166016
      },
      {
        "code": "CVS3",
        "name": "Surrey Memorial Hospital Helipad",
        "detail": "Vancouver, Canada",
        "lat": 49.176015,
        "lng": -122.84372
      },
      {
        "code": "CA-1371",
        "name": "Héli-Fix Heliport",
        "detail": "Montreal, Canada",
        "lat": 45.715075,
        "lng": -73.93496
      },
      {
        "code": "CEL2",
        "name": "Calgary (City / Bow River) Heliport",
        "detail": "Calgary, Canada",
        "lat": 51.052834,
        "lng": -114.078843
      },
      {
        "code": "CPK7",
        "name": "Ottawa (Children's Hospital) Heliport",
        "detail": "Ottawa, Canada",
        "lat": 45.4009821144,
        "lng": -75.6501294672
      },
      {
        "code": "CTM4",
        "name": "Toronto (St. Michael's Hospital) Heliport",
        "detail": "Toronto, Canada",
        "lat": 43.654152915,
        "lng": -79.37847107650002
      },
      {
        "code": "CBK4",
        "name": "Vancouver General Hospital Heliport",
        "detail": "Vancouver, Canada",
        "lat": 49.261947,
        "lng": -123.124411
      },
      {
        "code": "CA-1370",
        "name": "Mirabel Hélico Support Heliport",
        "detail": "Montreal, Canada",
        "lat": 45.701717,
        "lng": -73.960891
      },
      {
        "code": "GB-1092",
        "name": "King's College Hospital Helipad",
        "detail": "London, United Kingdom",
        "lat": 51.467831,
        "lng": -0.091993
      },
      {
        "code": "GB-0343",
        "name": "The Royal London Hospital Helipad",
        "detail": "London, United Kingdom",
        "lat": 51.517868,
        "lng": -0.058343
      },
      {
        "code": "EGLW",
        "name": "London Heliport",
        "detail": "London, United Kingdom",
        "lat": 51.46992,
        "lng": -0.179538
      },
      {
        "code": "FR-0084",
        "name": "La Pitié Salpétrière Hospital Heliport",
        "detail": "Paris, France",
        "lat": 48.837142,
        "lng": 2.361358
      },
      {
        "code": "IE-0058",
        "name": "Citywest Heliport",
        "detail": "Dublin, Ireland",
        "lat": 53.2856,
        "lng": -6.4456
      },
      {
        "code": "IE-0075",
        "name": "Crumlin Children's Hospital Heliport",
        "detail": "Dublin, Ireland",
        "lat": 53.325197,
        "lng": -6.319065
      },
      {
        "code": "NL-0012",
        "name": "VU University Medical Center Heliport",
        "detail": "Amsterdam, Netherlands",
        "lat": 52.334367,
        "lng": 4.859047
      },
      {
        "code": "EHHA",
        "name": "Amsterdam Heliport",
        "detail": "Amsterdam, Netherlands",
        "lat": 52.414625,
        "lng": 4.804802
      },
      {
        "code": "LIAD",
        "name": "Capitalia Heliport",
        "detail": "Rome, Italy",
        "lat": 41.824691,
        "lng": 12.381729
      },
      {
        "code": "LIRC",
        "name": "Centocelle Heliport",
        "detail": "Rome, Italy",
        "lat": 41.8729,
        "lng": 12.5637
      },
      {
        "code": "DE-0922",
        "name": "Frankfurt am Main Accident Hospital Roof Helipad",
        "detail": "Frankfurt, Germany",
        "lat": 50.145472,
        "lng": 8.708981
      },
      {
        "code": "AE-0019",
        "name": "Dubai Festival City Helipad",
        "detail": "Dubai, United Arab Emirates",
        "lat": 25.220765,
        "lng": 55.349227
      },
      {
        "code": "AE-0169",
        "name": "Burjeel Medical City Heliport",
        "detail": "Abu Dhabi, United Arab Emirates",
        "lat": 24.35473,
        "lng": 54.53849
      },
      {
        "code": "AE-0002",
        "name": "Burj al Arab Resort Helipad",
        "detail": "Dubai, United Arab Emirates",
        "lat": 25.141327,
        "lng": 55.185496
      },
      {
        "code": "AE-0032",
        "name": "Sheikh Khalifa Medical City Heliport",
        "detail": "Abu Dhabi, United Arab Emirates",
        "lat": 24.47075,
        "lng": 54.3633
      },
      {
        "code": "AE-0280",
        "name": "Cameron Garden Heliport",
        "detail": "Dubai, United Arab Emirates",
        "lat": 25.26536,
        "lng": 55.29884
      },
      {
        "code": "FADW",
        "name": "Cape Town Waterfront Heliport",
        "detail": "Cape Town, South Africa",
        "lat": -33.900515,
        "lng": 18.426998
      },
      {
        "code": "ZA-0206",
        "name": "Charlotte Maxeke Johannesburg Academic Hospital Helipad",
        "detail": "Johannesburg, South Africa",
        "lat": -26.1759,
        "lng": 28.0441
      },
      {
        "code": "ZA-0202",
        "name": "Edenvale Hospital Helipad",
        "detail": "Johannesburg, South Africa",
        "lat": -26.1284,
        "lng": 28.1288
      },
      {
        "code": "ZA-0193",
        "name": "Robben Island Heliport",
        "detail": "Cape Town, South Africa",
        "lat": -33.803255,
        "lng": 18.366981
      },
      {
        "code": "SDQD",
        "name": "Copa d'Or Hospital Helipad",
        "detail": "Rio de Janeiro, Brazil",
        "lat": -22.965445,
        "lng": -43.1904
      },
      {
        "code": "SIGJ",
        "name": "Hospital Central da Aeronáutica Helipad",
        "detail": "Rio de Janeiro, Brazil",
        "lat": -22.920117,
        "lng": -43.211594
      },
      {
        "code": "BR-1711",
        "name": "Autódromo José Carlos Pace Hospital Heliport",
        "detail": "São Paulo, Brazil",
        "lat": -23.700446,
        "lng": -46.695861
      },
      {
        "code": "AR-0051",
        "name": "Buenos Aires City Oscar and Juan Gálvez Autodrome Heliport",
        "detail": "Buenos Aires, Argentina",
        "lat": -34.693929,
        "lng": -58.460403
      },
      {
        "code": "AR-0197",
        "name": "Professor Juan P Garrahan National Pediatric Hospital Heliport",
        "detail": "Buenos Aires, Argentina",
        "lat": -34.630983,
        "lng": -58.393916
      },
      {
        "code": "MX-0136",
        "name": "Helipuerto Reforma 222",
        "detail": "Mexico City, Mexico",
        "lat": 19.4289,
        "lng": -99.1621
      },
      {
        "code": "JP-3412",
        "name": "Sumida City Hall Helipad",
        "detail": "Tokyo, Japan",
        "lat": 35.710698,
        "lng": 139.80128
      },
      {
        "code": "JP-2409",
        "name": "Osaka City Juso Hospital Heliport",
        "detail": "Osaka, Japan",
        "lat": 34.728568,
        "lng": 135.477244
      },
      {
        "code": "JP-3413",
        "name": "Toyosu On Helipad",
        "detail": "Tokyo, Japan",
        "lat": 35.659541,
        "lng": 139.791493
      },
      {
        "code": "JP-1506",
        "name": "Osaka City University Hospital Helipad",
        "detail": "Osaka, Japan",
        "lat": 34.64661,
        "lng": 135.5088
      },
      {
        "code": "KR-0117",
        "name": "Kyunghee Medical Medical Hospital Heliport",
        "detail": "Seoul, South Korea",
        "lat": 37.5936,
        "lng": 127.051496
      },
      {
        "code": "KR-0862",
        "name": "Ace Hi-Tech City Heliport",
        "detail": "Seoul, South Korea",
        "lat": 37.515109,
        "lng": 126.89971
      },
      {
        "code": "KR-0929",
        "name": "BYC High City Heliport",
        "detail": "Seoul, South Korea",
        "lat": 37.477155,
        "lng": 126.881911
      },
      {
        "code": "TW-0081",
        "name": "Taipei City Hospital Renai Branch Heliport",
        "detail": "Taipei, Taiwan",
        "lat": 25.03734,
        "lng": 121.54546
      },
      {
        "code": "TW-0024",
        "name": "Taipei City Hospital Zhongxing Branch Heliport",
        "detail": "Taipei, Taiwan",
        "lat": 25.051111,
        "lng": 121.508881
      },
      {
        "code": "TW-0023",
        "name": "Taipei City Hall Helipad",
        "detail": "Taipei, Taiwan",
        "lat": 25.037519,
        "lng": 121.564545
      },
      {
        "code": "PH-0052",
        "name": "Manila South Harbor Pier 13 Heliport",
        "detail": "Manila, Philippines",
        "lat": 14.582711,
        "lng": 120.967669
      },
      {
        "code": "PH-0249",
        "name": "SM City San Lazaro Heliport",
        "detail": "Manila, Philippines",
        "lat": 14.61892,
        "lng": 120.98656
      },
      {
        "code": "IN-0046",
        "name": "Butcher Island Helipad",
        "detail": "Mumbai, India",
        "lat": 18.9623,
        "lng": 72.9030833333
      },
      {
        "code": "IN-0047",
        "name": "Mahalaxmi Race Course Helipad",
        "detail": "Mumbai, India",
        "lat": 18.9820333333,
        "lng": 72.8215666667
      },
      {
        "code": "TH-0047",
        "name": "Ram Inthra Police Heliport",
        "detail": "Bangkok, Thailand",
        "lat": 13.860447,
        "lng": 100.633909
      },
      {
        "code": "YXHK",
        "name": "Hornsby Ku-ring-gai Hospital Helipad",
        "detail": "Sydney, Australia",
        "lat": -33.703224,
        "lng": 151.112727
      },
      {
        "code": "YAFD",
        "name": "Alfred Hospital Helipad",
        "detail": "Melbourne, Australia",
        "lat": -37.84526,
        "lng": 144.9813
      },
      {
        "code": "YXFH",
        "name": "Fiona Stanley Hospital Helipad",
        "detail": "Perth, Australia",
        "lat": -32.070656,
        "lng": 115.846732
      },
      {
        "code": "AU-0035",
        "name": "Royal North Shore Hospital Helipad",
        "detail": "Sydney, Australia",
        "lat": -33.821224,
        "lng": 151.192023
      },
      {
        "code": "YRHO",
        "name": "Royal Childrens Hospital Helipad",
        "detail": "Melbourne, Australia",
        "lat": -37.794058,
        "lng": 144.951309
      },
      {
        "code": "YPRC",
        "name": "Prince Charles Hospital Helipad",
        "detail": "Brisbane, Australia",
        "lat": -27.38761,
        "lng": 153.02411
      },
      {
        "code": "YXQE",
        "name": "Queen Elizabeth II (Sir Charles Gairdner) Hospital Helipad",
        "detail": "Perth, Australia",
        "lat": -31.968947,
        "lng": 115.816884
      },
      {
        "code": "AU-0034",
        "name": "Royal Prince Alfred Hospital Helipad",
        "detail": "Sydney, Australia",
        "lat": -33.889332,
        "lng": 151.183685
      },
      {
        "code": "NZPK",
        "name": "Pikes Point Heliport",
        "detail": "Auckland, New Zealand",
        "lat": -36.930309,
        "lng": 174.812915
      },
      {
        "code": "NZKH",
        "name": "Kenepuru Hospital Heliport",
        "detail": "Wellington, New Zealand",
        "lat": -41.14500045776367,
        "lng": 174.8350067138672
      },
      {
        "code": "NZWH",
        "name": "Wellington Hospital Helistop",
        "detail": "Wellington, New Zealand",
        "lat": -41.30854,
        "lng": 174.779373
      },
      {
        "code": "NZAL",
        "name": "Avalon Heliport",
        "detail": "Wellington, New Zealand",
        "lat": -41.186766,
        "lng": 174.943982
      },
      {
        "code": "JP-1507",
        "name": "Osaka City University Medical Faculty Helipad",
        "detail": "Osaka, Japan",
        "lat": 34.64633,
        "lng": 135.50979
      },
      {
        "code": "XA19",
        "name": "DRV Downtown Houston Aquarium Heliport",
        "detail": "Houston, USA",
        "lat": 29.764372,
        "lng": -95.367433
      },
      {
        "code": "CL97",
        "name": "Mercy Hospital & Medical Center Heliport",
        "detail": "San Diego, USA",
        "lat": 32.751285,
        "lng": -117.160628
      },
      {
        "code": "AZ35",
        "name": "Grand Canyon West 2 Heliport",
        "detail": "Grand Canyon West, Arizona, USA",
        "lat": 35.99594,
        "lng": -113.78233
      },
      {
        "code": "AZ36",
        "name": "Grand Canyon West 1 Heliport",
        "detail": "Grand Canyon West, Arizona, USA",
        "lat": 36.029905,
        "lng": -113.827408
      },
      {
        "code": "CPQ3",
        "name": "Niagara Falls Heliport",
        "detail": "Niagara Falls, Canada",
        "lat": 43.1190603068,
        "lng": -79.0753144026
      },
      {
        "code": "AE-0165",
        "name": "Abu Dhabi Helicopter Tour Heliport",
        "detail": "Abu Dhabi, United Arab Emirates",
        "lat": 24.47796,
        "lng": 54.32805
      },
      {
        "code": "GB-1170",
        "name": "Yorkshire Air Museum Heliport",
        "detail": "York, England",
        "lat": 53.926229,
        "lng": -0.966841
      },
      {
        "code": "2IG5",
        "name": "Heli-Bell Museum Heliport",
        "detail": "Mentone, Indiana, USA",
        "lat": 41.171556,
        "lng": -86.042816
      },
      {
        "code": "ENPY",
        "name": "Pyramiden Heliport",
        "detail": "Pyramiden, Svalbard, Norway",
        "lat": 78.652322,
        "lng": 16.337208
      },
      {
        "code": "ZM-0040",
        "name": "Royal Livingstone Victoria Falls Zambia Hotel by Anantara Heliport",
        "detail": "Livingstone, Zambia",
        "lat": -17.92142,
        "lng": 25.8662
      },
      {
        "code": "CA-0626",
        "name": "Thousand Islands Helicopter Tours Helipad",
        "detail": "Gananoque, Canada",
        "lat": 44.347171,
        "lng": -76.175423
      },
      {
        "code": "JP-0804",
        "name": "Kanmon Straits Helicopter Sightseeing Airfield",
        "detail": "Shimonoseki, Japan",
        "lat": 33.95216,
        "lng": 130.94024
      },
      {
        "code": "77MD",
        "name": "National Harbor Heliport",
        "detail": "Oxon Hill, Maryland, USA",
        "lat": 38.793703,
        "lng": -77.012143
      },
      {
        "code": "XZM",
        "name": "Macau Heliport at Outer Harbour Ferry Terminal",
        "detail": "Sé, Macau",
        "lat": 22.196242,
        "lng": 113.55936
      },
      {
        "code": "US-7400",
        "name": "Organ Pipe Cactus National Monument Heliport",
        "detail": "Why, Arizona, USA",
        "lat": 31.96375,
        "lng": -112.80427
      }
    ]
  },
  "bush": {
    "title": "Bush-plane airfields",
    "color": "#14b8a6",
    "note": "Top 100 bush sites for scenic, backcountry, mountain, and remote flying.",
    "categories": [
      {
        "id": "scenic-tourist",
        "label": "Scenic & Tourist",
        "color": "#fbbf24",
        "codes": [
          "PATK", "PAHO", "PAVD", "PAWD", "PACV", "PAJN", "PAKT", "PADQ", "PAKN", "PAGS", "AK13",
          "KSEZ", "KGCN", "PHKO", "PHNY", "VNPK", "AYMD", "AYTK", "AYKV", "NZMF", "NZQN", "NZMO",
          "NZGT", "NZMC", "NZOU", "YBRM", "YHID", "BIIS", "BIEG", "BIAR", "BIBD", "BIVM", "EKVG",
          "ENSB", "ENSH", "ENSD", "EGPR", "FBMN", "FAKN", "FASZ", "FAMN", "FAPN", "SCCI", "SCGZ", "SCTE",
          "SBAT", "SBSN"
        ]
      },
      {
        "id": "backcountry",
        "label": "Backcountry Strips",
        "color": "#14b8a6",
        "codes": ["PAST", "PAAL", "3U2", "U60", "S81", "85U", "U87", "ID67", "SBEK"]
      },
      {
        "id": "mountain-high-altitude",
        "label": "Mountain & High-Altitude",
        "color": "#c084fc",
        "codes": [
          "KASE", "VNLK", "VNST", "VNBJ", "VNJL", "VNTJ", "VNBG", "VNPL", "AYMH", "AYGA", "AYCH",
          "AYGW", "SPZO", "SPNC"
        ]
      },
      {
        "id": "remote-frontier",
        "label": "Remote & Frontier",
        "color": "#38bdf8",
        "codes": [
          "PABT", "PAOR", "PAUN", "PABE", "PAMC", "CYFB", "CYXY", "CYEV", "CYDA", "CYQH", "CYCO",
          "CYHI", "CYZG", "CYGT", "CYXP", "CYTE", "CYKL", "CYLC", "CYVM", "CYAB", "CYIK", "CYUT",
          "AYKM", "YKOW", "YBAS", "YTNK", "YLRE", "ENRA", "SPCL", "SBTF"
        ]
      }
    ],
    "airfields": [
      {
        "code": "PATK",
        "name": "Talkeetna Airport",
        "detail": "Talkeetna, Alaska, USA",
        "lat": 62.320499420166,
        "lng": -150.09399414062
      },
      {
        "code": "PAHO",
        "name": "Homer Airport",
        "detail": "Homer, Alaska, USA",
        "lat": 59.644456,
        "lng": -151.479235
      },
      {
        "code": "PAVD",
        "name": "Valdez Pioneer Field",
        "detail": "Valdez, Alaska, USA",
        "lat": 61.132712,
        "lng": -146.246567
      },
      {
        "code": "PAWD",
        "name": "Seward Airport",
        "detail": "Seward, Alaska, USA",
        "lat": 60.130478,
        "lng": -149.418612
      },
      {
        "code": "PACV",
        "name": "Merle K (Mudhole) Smith Airport",
        "detail": "Cordova, Alaska, USA",
        "lat": 60.491798,
        "lng": -145.477997
      },
      {
        "code": "PAJN",
        "name": "Juneau International Airport",
        "detail": "Juneau, Alaska, USA",
        "lat": 58.354935,
        "lng": -134.574416
      },
      {
        "code": "PAKT",
        "name": "Ketchikan International Airport",
        "detail": "Ketchikan, Alaska, USA",
        "lat": 55.35559845,
        "lng": -131.7140045
      },
      {
        "code": "PADQ",
        "name": "Kodiak Airport",
        "detail": "Kodiak, Alaska, USA",
        "lat": 57.75,
        "lng": -152.4940033
      },
      {
        "code": "PAKN",
        "name": "King Salmon Airport",
        "detail": "King Salmon, Alaska, USA",
        "lat": 58.677845,
        "lng": -156.651965
      },
      {
        "code": "PABT",
        "name": "Bettles Airport",
        "detail": "Bettles, Alaska, USA",
        "lat": 66.913902,
        "lng": -151.529007
      },
      {
        "code": "PAOR",
        "name": "Northway Airport",
        "detail": "Northway, Alaska, USA",
        "lat": 62.9613,
        "lng": -141.929001
      },
      {
        "code": "PAUN",
        "name": "Unalakleet Airport",
        "detail": "Unalakleet, Alaska, USA",
        "lat": 63.888401,
        "lng": -160.798996
      },
      {
        "code": "PAST",
        "name": "Summit Airport",
        "detail": "Cantwell, Alaska, USA",
        "lat": 63.331501,
        "lng": -149.126999
      },
      {
        "code": "PABE",
        "name": "Bethel Airport",
        "detail": "Bethel, Alaska, USA",
        "lat": 60.77980042,
        "lng": -161.8379974
      },
      {
        "code": "PAGS",
        "name": "Gustavus Airport",
        "detail": "Gustavus, Alaska, USA",
        "lat": 58.4253006,
        "lng": -135.7070007
      },
      {
        "code": "PAAL",
        "name": "Port Moller Airport",
        "detail": "Cold Bay, Alaska, USA",
        "lat": 56.006001,
        "lng": -160.561005
      },
      {
        "code": "AK13",
        "name": "Chena Hot Springs Airport",
        "detail": "Chena Hot Springs, Alaska, USA",
        "lat": 65.0518035889,
        "lng": -146.04699707
      },
      {
        "code": "PAMC",
        "name": "McGrath Airport",
        "detail": "McGrath, Alaska, USA",
        "lat": 62.95289993,
        "lng": -155.6060028
      },
      {
        "code": "CYFB",
        "name": "Iqaluit Airport",
        "detail": "Iqaluit, Canada",
        "lat": 63.756402,
        "lng": -68.555801
      },
      {
        "code": "CYXY",
        "name": "Whitehorse / Erik Nielsen International Airport",
        "detail": "Whitehorse, Canada",
        "lat": 60.708533,
        "lng": -135.065705
      },
      {
        "code": "CYEV",
        "name": "Inuvik Mike Zubko Airport",
        "detail": "Inuvik, Canada",
        "lat": 68.30419921880001,
        "lng": -133.483001709
      },
      {
        "code": "CYDA",
        "name": "Dawson City Airport",
        "detail": "Dawson City, Canada",
        "lat": 64.04309844970703,
        "lng": -139.1280059814453
      },
      {
        "code": "CYQH",
        "name": "Watson Lake Airport",
        "detail": "Watson Lake, Canada",
        "lat": 60.116839,
        "lng": -128.821993
      },
      {
        "code": "CYCO",
        "name": "Kugluktuk Airport",
        "detail": "Kugluktuk, Canada",
        "lat": 67.816408,
        "lng": -115.14307
      },
      {
        "code": "CYHI",
        "name": "Ulukhaktok Holman Airport",
        "detail": "Ulukhaktok, Canada",
        "lat": 70.762802,
        "lng": -117.806
      },
      {
        "code": "CYZG",
        "name": "Salluit Airport",
        "detail": "Salluit, Canada",
        "lat": 62.179401,
        "lng": -75.667198
      },
      {
        "code": "CYGT",
        "name": "Igloolik Airport",
        "detail": "Igloolik, Canada",
        "lat": 69.3647,
        "lng": -81.816101
      },
      {
        "code": "CYXP",
        "name": "Pangnirtung Airport",
        "detail": "Pangnirtung, Canada",
        "lat": 66.144878,
        "lng": -65.713606
      },
      {
        "code": "CYTE",
        "name": "Cape Dorset Airport",
        "detail": "Kinngait, Canada",
        "lat": 64.230003,
        "lng": -76.526703
      },
      {
        "code": "CYKL",
        "name": "Schefferville Airport",
        "detail": "Schefferville, Canada",
        "lat": 54.805301666259766,
        "lng": -66.8052978515625
      },
      {
        "code": "CYLC",
        "name": "Kimmirut Airport",
        "detail": "Kimmirut, Canada",
        "lat": 62.848253,
        "lng": -69.877853
      },
      {
        "code": "CYVM",
        "name": "Qikiqtarjuaq Airport",
        "detail": "Qikiqtarjuaq, Canada",
        "lat": 67.54656,
        "lng": -64.03141
      },
      {
        "code": "CYAB",
        "name": "Arctic Bay Airport",
        "detail": "Arctic Bay, Canada",
        "lat": 73.006101,
        "lng": -85.04616
      },
      {
        "code": "CYIK",
        "name": "Ivujivik Airport",
        "detail": "Ivujivik, Canada",
        "lat": 62.417301,
        "lng": -77.925301
      },
      {
        "code": "CYUT",
        "name": "Naujaat Airport",
        "detail": "Repulse Bay, Canada",
        "lat": 66.521024,
        "lng": -86.225166
      },
      {
        "code": "KSEZ",
        "name": "Sedona Airport",
        "detail": "Sedona, Arizona, USA",
        "lat": 34.848598480225,
        "lng": -111.78800201416
      },
      {
        "code": "KASE",
        "name": "Aspen-Pitkin County Airport (Sardy Field)",
        "detail": "Aspen, Colorado, USA",
        "lat": 39.223202,
        "lng": -106.869003
      },
      {
        "code": "KGCN",
        "name": "Grand Canyon National Park Airport",
        "detail": "Grand Canyon - Tusayan, Arizona, USA",
        "lat": 35.9524,
        "lng": -112.147003
      },
      {
        "code": "PHKO",
        "name": "Ellison Onizuka Kona International Airport at Keāhole",
        "detail": "Kailua-Kona, Hawaii, USA",
        "lat": 19.738783,
        "lng": -156.045603
      },
      {
        "code": "PHNY",
        "name": "Lanai Airport",
        "detail": "Lanai City, Hawaii, USA",
        "lat": 20.785675,
        "lng": -156.951324
      },
      {
        "code": "3U2",
        "name": "Johnson Creek Airport",
        "detail": "Yellow Pine, Idaho, USA",
        "lat": 44.912215,
        "lng": -115.485433
      },
      {
        "code": "U60",
        "name": "Big Creek Airport",
        "detail": "Big Creek, Idaho, USA",
        "lat": 45.133202,
        "lng": -115.321999
      },
      {
        "code": "S81",
        "name": "Indian Creek US Forest Service Airport",
        "detail": "Indian Creek, Idaho, USA",
        "lat": 44.761299,
        "lng": -115.107002
      },
      {
        "code": "85U",
        "name": "Soldier Bar US Forest Service Airport",
        "detail": "Soldier Bar, Idaho, USA",
        "lat": 45.104486,
        "lng": -114.799404
      },
      {
        "code": "U87",
        "name": "Smiley Creek Airport",
        "detail": "Ketchum, Idaho, USA",
        "lat": 43.912209,
        "lng": -114.79622
      },
      {
        "code": "ID67",
        "name": "Lower Loon Creek Airport",
        "detail": "Challis, Idaho, USA",
        "lat": 44.808437,
        "lng": -114.808824
      },
      {
        "code": "VNLK",
        "name": "Tenzing-Hillary Airport",
        "detail": "Lukla, Nepal",
        "lat": 27.686768,
        "lng": 86.729479
      },
      {
        "code": "VNST",
        "name": "Simikot Airport",
        "detail": "Simikot, Nepal",
        "lat": 29.9711,
        "lng": 81.818901
      },
      {
        "code": "VNPK",
        "name": "Pokhara Domestic Airport",
        "detail": "Pokhara, Nepal",
        "lat": 28.200621,
        "lng": 83.981203
      },
      {
        "code": "VNBJ",
        "name": "Bhojpur Airport",
        "detail": "Bhojpur, Nepal",
        "lat": 27.1474,
        "lng": 87.050797
      },
      {
        "code": "VNJL",
        "name": "Jumla Airport",
        "detail": "Jumla, Nepal",
        "lat": 29.2742,
        "lng": 82.193298
      },
      {
        "code": "VNTJ",
        "name": "Taplejung Airport",
        "detail": "Taplejung, Nepal",
        "lat": 27.3509,
        "lng": 87.69525
      },
      {
        "code": "VNBG",
        "name": "Bajhang Airport",
        "detail": "Bajhang, Nepal",
        "lat": 29.539,
        "lng": 81.185402
      },
      {
        "code": "VNPL",
        "name": "Phaplu Airport",
        "detail": "Phaplu, Nepal",
        "lat": 27.517752,
        "lng": 86.585019
      },
      {
        "code": "AYMH",
        "name": "Mount Hagen Kagamuga Airport",
        "detail": "Mount Hagen, Papua New Guinea",
        "lat": -5.828212,
        "lng": 144.299412
      },
      {
        "code": "AYGA",
        "name": "Goroka Airport",
        "detail": "Goronka, Papua New Guinea",
        "lat": -6.081689834590001,
        "lng": 145.391998291
      },
      {
        "code": "AYMD",
        "name": "Madang Airport",
        "detail": "Madang, Papua New Guinea",
        "lat": -5.20707988739,
        "lng": 145.789001465
      },
      {
        "code": "AYTK",
        "name": "Tokua Airport",
        "detail": "Kokopo, Papua New Guinea",
        "lat": -4.34046,
        "lng": 152.380005
      },
      {
        "code": "AYCH",
        "name": "Chimbu Airport",
        "detail": "Kundiawa, Papua New Guinea",
        "lat": -6.024290084838867,
        "lng": 144.9709930419922
      },
      {
        "code": "AYGW",
        "name": "Guwasa Airport",
        "detail": "Guwasa, Papua New Guinea",
        "lat": -6.465838,
        "lng": 145.083968
      },
      {
        "code": "AYKM",
        "name": "Kerema Airport",
        "detail": "Kerema, Papua New Guinea",
        "lat": -7.96361017227,
        "lng": 145.770996094
      },
      {
        "code": "AYKV",
        "name": "Kavieng Airport",
        "detail": "Kavieng, Papua New Guinea",
        "lat": -2.57940006256,
        "lng": 150.807998657
      },
      {
        "code": "NZMF",
        "name": "Milford Sound Airport",
        "detail": "Milford Sound Airport, New Zealand",
        "lat": -44.673302,
        "lng": 167.923004
      },
      {
        "code": "NZQN",
        "name": "Queenstown Airport",
        "detail": "Queenstown, New Zealand",
        "lat": -45.019205,
        "lng": 168.746379
      },
      {
        "code": "NZMO",
        "name": "Manapouri Airport",
        "detail": "Manapouri Airport, New Zealand",
        "lat": -45.5331,
        "lng": 167.649994
      },
      {
        "code": "NZGT",
        "name": "Glentanner Airport",
        "detail": "Glentanner Station, New Zealand",
        "lat": -43.906700134277344,
        "lng": 170.1280059814453
      },
      {
        "code": "NZMC",
        "name": "Mount Cook Airport",
        "detail": "Mount Cook Airport, New Zealand",
        "lat": -43.764999,
        "lng": 170.132996
      },
      {
        "code": "NZOU",
        "name": "Oamaru Airport",
        "detail": "Oamaru, New Zealand",
        "lat": -44.970001,
        "lng": 171.082001
      },
      {
        "code": "YBRM",
        "name": "Broome International Airport",
        "detail": "Broome, Australia",
        "lat": -17.949194,
        "lng": 122.2283
      },
      {
        "code": "YHID",
        "name": "Horn Island Airport",
        "detail": "Horn, Australia",
        "lat": -10.585636,
        "lng": 142.29277
      },
      {
        "code": "YKOW",
        "name": "Kowanyama Airport",
        "detail": "Kowanyama, Australia",
        "lat": -15.485369,
        "lng": 141.752572
      },
      {
        "code": "YBAS",
        "name": "Alice Springs Airport",
        "detail": "Alice Springs, Australia",
        "lat": -23.806588,
        "lng": 133.903427
      },
      {
        "code": "YTNK",
        "name": "Tennant Creek Airport",
        "detail": "Tennant Creek, Australia",
        "lat": -19.6343994140625,
        "lng": 134.18299865722656
      },
      {
        "code": "YLRE",
        "name": "Longreach Airport",
        "detail": "Longreach, Australia",
        "lat": -23.43202,
        "lng": 144.277492
      },
      {
        "code": "BIIS",
        "name": "Ísafjörður Airport",
        "detail": "Ísafjörður, Iceland",
        "lat": 66.058098,
        "lng": -23.1353
      },
      {
        "code": "BIEG",
        "name": "Egilsstaðir Airport",
        "detail": "Egilsstaðir, Iceland",
        "lat": 65.2833023071289,
        "lng": -14.401399612426758
      },
      {
        "code": "BIAR",
        "name": "Akureyri International Airport",
        "detail": "Akureyri, Iceland",
        "lat": 65.656573,
        "lng": -18.072018
      },
      {
        "code": "BIBD",
        "name": "Bildudalur Airport",
        "detail": "Bildudalur, Iceland",
        "lat": 65.641296,
        "lng": -23.5462
      },
      {
        "code": "BIVM",
        "name": "Vestmannaeyjar Airport",
        "detail": "Vestmannaeyjar, Iceland",
        "lat": 63.42430114746094,
        "lng": -20.278900146484375
      },
      {
        "code": "EKVG",
        "name": "Vágar Airport",
        "detail": "Vágar, Faroe Islands",
        "lat": 62.063256,
        "lng": -7.275782
      },
      {
        "code": "ENSB",
        "name": "Svalbard Airport, Longyear",
        "detail": "Longyearbyen, Norway",
        "lat": 78.246101,
        "lng": 15.4656
      },
      {
        "code": "ENSH",
        "name": "Svolvær Airport, Helle",
        "detail": "Svolvær, Norway",
        "lat": 68.243301,
        "lng": 14.6692
      },
      {
        "code": "ENRA",
        "name": "Mo i Rana Airport, Røssvoll",
        "detail": "Mo i Rana, Norway",
        "lat": 66.363899230957,
        "lng": 14.301400184631
      },
      {
        "code": "ENSD",
        "name": "Sandane Airport, Anda",
        "detail": "Sandane, Norway",
        "lat": 61.830002,
        "lng": 6.10583
      },
      {
        "code": "EGPR",
        "name": "Barra Airport",
        "detail": "Eoligarry, Eilean Siar, United Kingdom",
        "lat": 57.0228,
        "lng": -7.44306
      },
      {
        "code": "FBMN",
        "name": "Maun International Airport",
        "detail": "Maun, Botswana",
        "lat": -19.970491,
        "lng": 23.431409
      },
      {
        "code": "FAKN",
        "name": "Kruger Mpumalanga International Airport",
        "detail": "Mbombela, South Africa",
        "lat": -25.383327,
        "lng": 31.105325
      },
      {
        "code": "FASZ",
        "name": "Skukuza Airport",
        "detail": "Skukuza, South Africa",
        "lat": -24.96085,
        "lng": 31.588587
      },
      {
        "code": "FAMN",
        "name": "Malelane Airport",
        "detail": "Malelane, South Africa",
        "lat": -25.473581,
        "lng": 31.565947
      },
      {
        "code": "FAPN",
        "name": "Pilanesberg International Airport",
        "detail": "Pilanesberg, South Africa",
        "lat": -25.333799,
        "lng": 27.173401
      },
      {
        "code": "SCCI",
        "name": "President Carlos Ibáñez International Airport",
        "detail": "Punta Arenas, Chile",
        "lat": -53.002602,
        "lng": -70.854599
      },
      {
        "code": "SCGZ",
        "name": "Guardia Marina Zañartu Airport",
        "detail": "Puerto Williams, Chile",
        "lat": -54.931099,
        "lng": -67.626297
      },
      {
        "code": "SCTE",
        "name": "El Tepual International Airport",
        "detail": "Puerto Montt, Chile",
        "lat": -41.443093,
        "lng": -73.094065
      },
      {
        "code": "SPZO",
        "name": "Alejandro Velasco Astete International Airport",
        "detail": "Cusco, Peru",
        "lat": -13.535699844400002,
        "lng": -71.9387969971
      },
      {
        "code": "SPNC",
        "name": "Alferez Fap David Figueroa Fernandini Airport",
        "detail": "Huánuco, Peru",
        "lat": -9.878809928894043,
        "lng": -76.20480346679688
      },
      {
        "code": "SPCL",
        "name": "Cap FAP David Abenzur Rengifo International Airport",
        "detail": "Pucallpa, Peru",
        "lat": -8.378064,
        "lng": -74.574495
      },
      {
        "code": "SBTF",
        "name": "Tefé Airport",
        "detail": "Tefé, Brazil",
        "lat": -3.38294,
        "lng": -64.724098
      },
      {
        "code": "SBEK",
        "name": "Jacareacanga Airport",
        "detail": "Jacareacanga, Brazil",
        "lat": -6.23316,
        "lng": -57.776901
      },
      {
        "code": "SBSN",
        "name": "Santarém - Maestro Wilson Fonseca International Airport",
        "detail": "Santarém, Brazil",
        "lat": -2.422423,
        "lng": -54.79306
      },
      {
        "code": "SBAT",
        "name": "Piloto Osvaldo Marques Dias Airport",
        "detail": "Alta Floresta, Brazil",
        "lat": -9.866389,
        "lng": -56.106298
      }
    ]
  },
  "airliners": {
    "title": "Major airline airports",
    "color": "#60a5fa",
    "note": "Top 50 by traffic, plus global hubs, regional feeders, and leisure gateways; fleets vary.",
    "categories": [
      {
        "id": "global-mega-hubs",
        "label": "Global Mega-Hubs",
        "color": "#60a5fa",
        "codes": [
          "KATL", "OMDB", "RJTT", "KDFW", "ZSPD", "KORD", "EGLL", "LTFM", "ZGGG", "KDEN", "VIDP",
          "RKSI", "KLAX", "LFPG", "ZBAA", "WSSS", "EHAM", "LEMD", "ZGSZ", "WMKK", "EDDF", "VTBS",
          "KJFK", "VHHH", "KMCO", "LEBL", "ZUTF", "VABB", "KMIA", "KLAS", "WIII", "KSFO", "OTHH",
          "ZBAD", "KCLT", "OEJN", "KSEA", "RPLL", "KPHX", "LIRF", "ZSHC", "ZSSS", "ZUCK", "ZPPP",
          "ZLXY", "LTFJ", "KIAH", "RCTP", "CYYZ", "SBGR"
        ]
      },
      {
        "id": "major-network-hubs",
        "label": "Major Network Hubs",
        "color": "#a78bfa",
        "codes": [
          "KDTW", "CYUL", "CYVR", "CYYC", "EGCC", "EIDW", "EDDM", "EDDB", "LOWW", "LSZH", "LSGG",
          "EKCH", "ESSA", "EFHK", "ENGM", "SBBR", "SBGL", "SAEZ", "SCEL", "SKBO", "SPJC", "MPTO",
          "MMMX", "MMMY", "RJBB", "VOBL", "VOMM", "VOCI", "YSSY", "YMML", "YBBN", "NZAA", "NZWN",
          "NZCH"
        ]
      },
      {
        "id": "regional-feeder",
        "label": "Regional & Feeder Airports",
        "color": "#34d399",
        "codes": ["KASE", "KJAC", "KEGE", "KHDN", "CYLW", "CYYJ", "EGAC", "RJSS"]
      },
      {
        "id": "leisure-seasonal",
        "label": "Leisure & Seasonal Gateways",
        "color": "#fbbf24",
        "codes": ["LIPZ", "MMUN", "MMSD", "MMPR", "ROAH", "VTCC", "WADD", "WBKK"]
      }
    ],
    "airfields": [
      {
        "code": "KATL",
        "name": "Hartsfield Jackson Atlanta International Airport",
        "detail": "Passenger rank #1 · Atlanta, USA",
        "lat": 33.6367,
        "lng": -84.428101
      },
      {
        "code": "OMDB",
        "name": "Dubai International Airport",
        "detail": "Passenger rank #2 · Dubai, United Arab Emirates",
        "lat": 25.24979,
        "lng": 55.370992
      },
      {
        "code": "RJTT",
        "name": "Tokyo Haneda International Airport",
        "detail": "Passenger rank #3 · Tokyo, Japan",
        "lat": 35.549678,
        "lng": 139.786958
      },
      {
        "code": "KDFW",
        "name": "Dallas Fort Worth International Airport",
        "detail": "Passenger rank #4 · Dallas-Fort Worth, USA",
        "lat": 32.896801,
        "lng": -97.038002
      },
      {
        "code": "ZSPD",
        "name": "Shanghai Pudong International Airport",
        "detail": "Passenger rank #5 · Shanghai (Pudong), CN",
        "lat": 31.1434,
        "lng": 121.805
      },
      {
        "code": "KORD",
        "name": "Chicago O'Hare International Airport",
        "detail": "Passenger rank #6 · Chicago, USA",
        "lat": 41.9786,
        "lng": -87.9048
      },
      {
        "code": "EGLL",
        "name": "London Heathrow Airport",
        "detail": "Passenger rank #7 · London, United Kingdom",
        "lat": 51.470748,
        "lng": -0.459909
      },
      {
        "code": "LTFM",
        "name": "İstanbul Airport",
        "detail": "Passenger rank #8 · Istanbul, TR",
        "lat": 41.274874,
        "lng": 28.732136
      },
      {
        "code": "ZGGG",
        "name": "Guangzhou Baiyun International Airport",
        "detail": "Passenger rank #9 · Guangzhou (Huadu), CN",
        "lat": 23.392401,
        "lng": 113.299004
      },
      {
        "code": "KDEN",
        "name": "Denver International Airport",
        "detail": "Passenger rank #10 · Denver, USA",
        "lat": 39.860027,
        "lng": -104.673792
      },
      {
        "code": "VIDP",
        "name": "Indira Gandhi International Airport",
        "detail": "Passenger rank #11 · New Delhi, India",
        "lat": 28.55563,
        "lng": 77.09519
      },
      {
        "code": "RKSI",
        "name": "Incheon International Airport",
        "detail": "Passenger rank #12 · Seoul, South Korea",
        "lat": 37.469101,
        "lng": 126.450996
      },
      {
        "code": "KLAX",
        "name": "Los Angeles International Airport",
        "detail": "Passenger rank #13 · Los Angeles, USA",
        "lat": 33.942501,
        "lng": -118.407997
      },
      {
        "code": "LFPG",
        "name": "Charles de Gaulle International Airport",
        "detail": "Passenger rank #14 · Paris (Roissy-en-France, Val-d'Oise), France",
        "lat": 49.00896,
        "lng": 2.554117
      },
      {
        "code": "ZBAA",
        "name": "Beijing Capital International Airport",
        "detail": "Passenger rank #15 · Beijing, CN",
        "lat": 40.077349,
        "lng": 116.596702
      },
      {
        "code": "WSSS",
        "name": "Singapore Changi Airport",
        "detail": "Passenger rank #16 · Singapore, Singapore",
        "lat": 1.35019,
        "lng": 103.994003
      },
      {
        "code": "EHAM",
        "name": "Amsterdam Airport Schiphol",
        "detail": "Passenger rank #17 · Amsterdam, Netherlands",
        "lat": 52.308601,
        "lng": 4.76389
      },
      {
        "code": "LEMD",
        "name": "Adolfo Suárez Madrid–Barajas Airport",
        "detail": "Passenger rank #18 · Madrid, ES",
        "lat": 40.493407,
        "lng": -3.572249
      },
      {
        "code": "ZGSZ",
        "name": "Shenzhen Bao'an International Airport",
        "detail": "Passenger rank #19 · Shenzhen, CN",
        "lat": 22.639474,
        "lng": 113.803262
      },
      {
        "code": "WMKK",
        "name": "Kuala Lumpur International Airport",
        "detail": "Passenger rank #20 · Sepang, MY",
        "lat": 2.74558,
        "lng": 101.709999
      },
      {
        "code": "EDDF",
        "name": "Frankfurt Main Airport",
        "detail": "Passenger rank #21 · Frankfurt am Main, Germany",
        "lat": 50.026706,
        "lng": 8.55835
      },
      {
        "code": "VTBS",
        "name": "Suvarnabhumi Airport",
        "detail": "Passenger rank #22 · Bangkok, Thailand",
        "lat": 13.6811,
        "lng": 100.747002
      },
      {
        "code": "KJFK",
        "name": "John F. Kennedy International Airport",
        "detail": "Passenger rank #23 · New York, USA",
        "lat": 40.639447,
        "lng": -73.779317
      },
      {
        "code": "VHHH",
        "name": "Hong Kong International Airport",
        "detail": "Passenger rank #24 · Hong Kong, HK",
        "lat": 22.31184,
        "lng": 113.914862
      },
      {
        "code": "KMCO",
        "name": "Orlando International Airport",
        "detail": "Passenger rank #25 · Orlando, USA",
        "lat": 28.429399490356445,
        "lng": -81.30899810791016
      },
      {
        "code": "LEBL",
        "name": "Josep Tarradellas Barcelona-El Prat Airport",
        "detail": "Passenger rank #26 · Barcelona, ES",
        "lat": 41.2971,
        "lng": 2.07846
      },
      {
        "code": "ZUTF",
        "name": "Chengdu Tianfu International Airport",
        "detail": "Passenger rank #27 · Chengdu (Jianyang), CN",
        "lat": 30.31252,
        "lng": 104.441284
      },
      {
        "code": "VABB",
        "name": "Chhatrapati Shivaji Maharaj International Airport",
        "detail": "Passenger rank #28 · Mumbai, India",
        "lat": 19.088699,
        "lng": 72.867897
      },
      {
        "code": "KMIA",
        "name": "Miami International Airport",
        "detail": "Passenger rank #29 · Miami, USA",
        "lat": 25.796011,
        "lng": -80.289751
      },
      {
        "code": "KLAS",
        "name": "Harry Reid International Airport",
        "detail": "Passenger rank #30 · Las Vegas, USA",
        "lat": 36.083361,
        "lng": -115.151817
      },
      {
        "code": "WIII",
        "name": "Soekarno-Hatta International Airport",
        "detail": "Passenger rank #31 · Jakarta, ID",
        "lat": -6.12557,
        "lng": 106.655998
      },
      {
        "code": "KSFO",
        "name": "San Francisco International Airport",
        "detail": "Passenger rank #32 · San Francisco, USA",
        "lat": 37.619806,
        "lng": -122.374821
      },
      {
        "code": "OTHH",
        "name": "Hamad International Airport",
        "detail": "Passenger rank #33 · Doha, QA",
        "lat": 25.273056,
        "lng": 51.608056
      },
      {
        "code": "ZBAD",
        "name": "Beijing Daxing International Airport",
        "detail": "Passenger rank #34 · Beijing, CN",
        "lat": 39.501289,
        "lng": 116.413967
      },
      {
        "code": "KCLT",
        "name": "Charlotte Douglas International Airport",
        "detail": "Passenger rank #35 · Charlotte, USA",
        "lat": 35.2140007019043,
        "lng": -80.94309997558594
      },
      {
        "code": "OEJN",
        "name": "King Abdulaziz International Airport",
        "detail": "Passenger rank #36 · Jeddah, SA",
        "lat": 21.680241,
        "lng": 39.157436
      },
      {
        "code": "KSEA",
        "name": "Seattle–Tacoma International Airport",
        "detail": "Passenger rank #37 · Seattle, USA",
        "lat": 47.447943,
        "lng": -122.310276
      },
      {
        "code": "RPLL",
        "name": "Ninoy Aquino International Airport",
        "detail": "Passenger rank #38 · Manila (Pasay), Philippines",
        "lat": 14.5086,
        "lng": 121.019997
      },
      {
        "code": "KPHX",
        "name": "Phoenix Sky Harbor International Airport",
        "detail": "Passenger rank #39 · Phoenix, USA",
        "lat": 33.435302,
        "lng": -112.005905
      },
      {
        "code": "LIRF",
        "name": "Rome–Fiumicino Leonardo da Vinci International Airport",
        "detail": "Passenger rank #40 · Rome, Italy",
        "lat": 41.804532,
        "lng": 12.251998
      },
      {
        "code": "ZSHC",
        "name": "Hangzhou Xiaoshan International Airport",
        "detail": "Passenger rank #41 · Hangzhou, CN",
        "lat": 30.23609,
        "lng": 120.428865
      },
      {
        "code": "ZSSS",
        "name": "Shanghai Hongqiao International Airport",
        "detail": "Passenger rank #42 · Shanghai (Minhang), CN",
        "lat": 31.198104,
        "lng": 121.33426
      },
      {
        "code": "ZUCK",
        "name": "Chongqing Jiangbei International Airport",
        "detail": "Passenger rank #43 · Chongqing, CN",
        "lat": 29.712254,
        "lng": 106.651895
      },
      {
        "code": "ZPPP",
        "name": "Kunming Changshui International Airport",
        "detail": "Passenger rank #44 · Kunming, CN",
        "lat": 25.110313,
        "lng": 102.936743
      },
      {
        "code": "ZLXY",
        "name": "Xi'an Xianyang International Airport",
        "detail": "Passenger rank #45 · Xi'an, CN",
        "lat": 34.442207,
        "lng": 108.762385
      },
      {
        "code": "LTFJ",
        "name": "Istanbul Sabiha Gökçen International Airport",
        "detail": "Passenger rank #46 · Pendik, Istanbul, TR",
        "lat": 40.898602,
        "lng": 29.3092
      },
      {
        "code": "KIAH",
        "name": "George Bush Intercontinental Airport",
        "detail": "Passenger rank #47 · Houston, USA",
        "lat": 29.9844,
        "lng": -95.3414
      },
      {
        "code": "RCTP",
        "name": "Taiwan Taoyuan International Airport",
        "detail": "Passenger rank #48 · Taoyuan, Taiwan",
        "lat": 25.0777,
        "lng": 121.233002
      },
      {
        "code": "CYYZ",
        "name": "Toronto Pearson International Airport",
        "detail": "Passenger rank #49 · Toronto, Canada",
        "lat": 43.675935,
        "lng": -79.629421
      },
      {
        "code": "SBGR",
        "name": "São Paulo/Guarulhos–Governor André Franco Montoro International Airport",
        "detail": "Passenger rank #50 · São Paulo, Brazil",
        "lat": -23.431274,
        "lng": -46.469954
      },
      {
        "code": "KDTW",
        "name": "Detroit Metropolitan Wayne County Airport",
        "detail": "Major global air hub · Detroit, USA",
        "lat": 42.21377,
        "lng": -83.353786
      },
      {
        "code": "CYUL",
        "name": "Montreal / Pierre Elliott Trudeau International Airport",
        "detail": "Major global air hub · Montréal, Canada",
        "lat": 45.467837,
        "lng": -73.742294
      },
      {
        "code": "CYVR",
        "name": "Vancouver International Airport",
        "detail": "Major global air hub · Vancouver, Canada",
        "lat": 49.193901,
        "lng": -123.183998
      },
      {
        "code": "CYYC",
        "name": "Calgary International Airport",
        "detail": "Major global air hub · Calgary, Canada",
        "lat": 51.118822,
        "lng": -114.009933
      },
      {
        "code": "EGCC",
        "name": "Manchester Airport",
        "detail": "Major global air hub · Manchester, Greater Manchester, United Kingdom",
        "lat": 53.349375,
        "lng": -2.279521
      },
      {
        "code": "EIDW",
        "name": "Dublin Airport",
        "detail": "Major global air hub · Dublin, Ireland",
        "lat": 53.428713,
        "lng": -6.262121
      },
      {
        "code": "EDDM",
        "name": "Munich Airport",
        "detail": "Major global air hub · Munich, Germany",
        "lat": 48.353802,
        "lng": 11.7861
      },
      {
        "code": "EDDB",
        "name": "Berlin Brandenburg Airport",
        "detail": "Major global air hub · Berlin, Germany",
        "lat": 52.361738,
        "lng": 13.502341
      },
      {
        "code": "LOWW",
        "name": "Vienna International Airport",
        "detail": "Major global air hub · Vienna, AT",
        "lat": 48.110298,
        "lng": 16.5697
      },
      {
        "code": "LSZH",
        "name": "Zürich Airport",
        "detail": "Major global air hub · Zurich, CH",
        "lat": 47.458056,
        "lng": 8.548056
      },
      {
        "code": "LSGG",
        "name": "Geneva International Airport",
        "detail": "Major global air hub · Geneva, CH",
        "lat": 46.238098,
        "lng": 6.10895
      },
      {
        "code": "EKCH",
        "name": "Copenhagen Kastrup Airport",
        "detail": "Major global air hub · Copenhagen, DK",
        "lat": 55.617900848389,
        "lng": 12.656000137329
      },
      {
        "code": "ESSA",
        "name": "Stockholm-Arlanda Airport",
        "detail": "Major global air hub · Stockholm, SE",
        "lat": 59.64849,
        "lng": 17.928829
      },
      {
        "code": "EFHK",
        "name": "Helsinki Vantaa Airport",
        "detail": "Major global air hub · Helsinki (Vantaa), FI",
        "lat": 60.318363,
        "lng": 24.963341
      },
      {
        "code": "ENGM",
        "name": "Oslo Airport",
        "detail": "Major global air hub · Oslo (Gardermoen), NO",
        "lat": 60.193901,
        "lng": 11.1004
      },
      {
        "code": "LIPZ",
        "name": "Venice Marco Polo Airport",
        "detail": "Major global air hub · Venezia (VE), Italy",
        "lat": 45.505299,
        "lng": 12.3519
      },
      {
        "code": "SBBR",
        "name": "Presidente Juscelino Kubitschek International Airport",
        "detail": "Major global air hub · Brasília, Brazil",
        "lat": -15.869167,
        "lng": -47.920834
      },
      {
        "code": "SBGL",
        "name": "Rio de Janeiro Galeão – Tom Jobim International Airport",
        "detail": "Major global air hub · Rio De Janeiro, Brazil",
        "lat": -22.809999,
        "lng": -43.250557
      },
      {
        "code": "SAEZ",
        "name": "Ezeiza International Airport - Ministro Pistarini",
        "detail": "Major global air hub · Buenos Aires (Ezeiza), Argentina",
        "lat": -34.8222,
        "lng": -58.5358
      },
      {
        "code": "SCEL",
        "name": "Comodoro Arturo Merino Benítez International Airport",
        "detail": "Major global air hub · Santiago, CL",
        "lat": -33.390252,
        "lng": -70.794697
      },
      {
        "code": "SKBO",
        "name": "El Dorado International Airport",
        "detail": "Major global air hub · Bogota, CO",
        "lat": 4.70159,
        "lng": -74.1469
      },
      {
        "code": "SPJC",
        "name": "Jorge Chávez International Airport",
        "detail": "Major global air hub · Lima, PE",
        "lat": -12.0219,
        "lng": -77.114305
      },
      {
        "code": "MPTO",
        "name": "Tocumen International Airport",
        "detail": "Major global air hub · Tocumen, PA",
        "lat": 9.07136,
        "lng": -79.383499
      },
      {
        "code": "MMMX",
        "name": "Mexico City Benito Juárez International Airport",
        "detail": "Major global air hub · Mexico City, Mexico",
        "lat": 19.435822,
        "lng": -99.07033
      },
      {
        "code": "MMUN",
        "name": "Cancún International Airport",
        "detail": "Major global air hub · Cancún, Mexico",
        "lat": 21.040817,
        "lng": -86.87347
      },
      {
        "code": "MMMY",
        "name": "Monterrey International Airport",
        "detail": "Major global air hub · Monterrey, Mexico",
        "lat": 25.778521,
        "lng": -100.106989
      },
      {
        "code": "MMSD",
        "name": "Los Cabos International Airport",
        "detail": "Major global air hub · San José del Cabo, Mexico",
        "lat": 23.151919,
        "lng": -109.720731
      },
      {
        "code": "MMPR",
        "name": "Puerto Vallarta International Airport",
        "detail": "Major global air hub · Puerto Vallarta, Mexico",
        "lat": 20.679913,
        "lng": -105.254391
      },
      {
        "code": "RJBB",
        "name": "Kansai International Airport",
        "detail": "Major global air hub · Osaka, Japan",
        "lat": 34.427299,
        "lng": 135.244003
      },
      {
        "code": "ROAH",
        "name": "Naha International Airport",
        "detail": "Major global air hub · Naha, Japan",
        "lat": 26.192437,
        "lng": 127.639804
      },
      {
        "code": "VOBL",
        "name": "Kempegowda International Airport Bengaluru",
        "detail": "Major global air hub · Bengaluru, India",
        "lat": 13.1979,
        "lng": 77.706299
      },
      {
        "code": "VOMM",
        "name": "Chennai International Airport",
        "detail": "Major global air hub · Chennai, India",
        "lat": 12.990005,
        "lng": 80.169296
      },
      {
        "code": "VOCI",
        "name": "Cochin International Airport",
        "detail": "Major global air hub · Kochi, India",
        "lat": 10.151047,
        "lng": 76.400838
      },
      {
        "code": "VTCC",
        "name": "Chiang Mai International Airport",
        "detail": "Major global air hub · Chiang Mai, Thailand",
        "lat": 18.766799926799997,
        "lng": 98.962600708
      },
      {
        "code": "WADD",
        "name": "Denpasar I Gusti Ngurah Rai International Airport",
        "detail": "Major global air hub · Kuta, Badung, ID",
        "lat": -8.748409,
        "lng": 115.167123
      },
      {
        "code": "WBKK",
        "name": "Kota Kinabalu International Airport",
        "detail": "Major global air hub · Kota Kinabalu, MY",
        "lat": 5.932743,
        "lng": 116.049324
      },
      {
        "code": "YSSY",
        "name": "Sydney Kingsford Smith International Airport",
        "detail": "Major global air hub · Sydney (Mascot), Australia",
        "lat": -33.946098,
        "lng": 151.177002
      },
      {
        "code": "YMML",
        "name": "Melbourne Airport",
        "detail": "Major global air hub · Melbourne, Australia",
        "lat": -37.670732,
        "lng": 144.837898
      },
      {
        "code": "YBBN",
        "name": "Brisbane International Airport",
        "detail": "Major global air hub · Brisbane, Australia",
        "lat": -27.384199142456055,
        "lng": 153.11700439453125
      },
      {
        "code": "NZAA",
        "name": "Auckland International Airport",
        "detail": "Major global air hub · Auckland, New Zealand",
        "lat": -37.01199,
        "lng": 174.786331
      },
      {
        "code": "NZWN",
        "name": "Wellington International Airport",
        "detail": "Major global air hub · Wellington, New Zealand",
        "lat": -41.326839,
        "lng": 174.806862
      },
      {
        "code": "NZCH",
        "name": "Christchurch International Airport",
        "detail": "Major global air hub · Christchurch, New Zealand",
        "lat": -43.489029,
        "lng": 172.532065
      },
      {
        "code": "KASE",
        "name": "Aspen-Pitkin County Airport (Sardy Field)",
        "detail": "Regional / feeder · Aspen, USA",
        "lat": 39.223202,
        "lng": -106.869003
      },
      {
        "code": "KJAC",
        "name": "Jackson Hole Airport",
        "detail": "Regional / feeder · Jackson, USA",
        "lat": 43.6073,
        "lng": -110.737999
      },
      {
        "code": "KEGE",
        "name": "Eagle County Regional Airport",
        "detail": "Regional / feeder · Eagle, USA",
        "lat": 39.64260101,
        "lng": -106.9179993
      },
      {
        "code": "KHDN",
        "name": "Yampa Valley Airport",
        "detail": "Regional / feeder · Hayden, USA",
        "lat": 40.481201,
        "lng": -107.218002
      },
      {
        "code": "CYLW",
        "name": "Kelowna International Airport",
        "detail": "Regional / feeder · Kelowna, Canada",
        "lat": 49.9561,
        "lng": -119.377998
      },
      {
        "code": "CYYJ",
        "name": "Victoria International Airport",
        "detail": "Regional / feeder · Victoria, Canada",
        "lat": 48.647201,
        "lng": -123.427792
      },
      {
        "code": "EGAC",
        "name": "George Best Belfast City Airport",
        "detail": "Regional / feeder · Belfast, United Kingdom",
        "lat": 54.618099,
        "lng": -5.8725
      },
      {
        "code": "RJSS",
        "name": "Sendai Airport",
        "detail": "Regional / feeder · Natori, Japan",
        "lat": 38.139702,
        "lng": 140.917007
      }
    ]
  }
};

// Canonical location registry. Layers remain in their existing shape for the UI,
// while shared places get one normalized identity for indexing and validation.
window.AIRFIELD_LOCATIONS = {};
Object.entries(window.CURATED_AIRFIELD_LAYERS).forEach(([layerId, layer]) => {
  layer.airfields.forEach(airfield => {
    const code = airfield.code.trim().toUpperCase();
    const existing = window.AIRFIELD_LOCATIONS[code];
    if (existing) {
      if (existing.name !== airfield.name || existing.lat !== airfield.lat || existing.lng !== airfield.lng) {
        throw new Error(`Conflicting canonical airfield record: ${code}`);
      }
      existing.layers.push(layerId);
      existing.detailsByLayer[layerId] = airfield.detail;
      return;
    }
    window.AIRFIELD_LOCATIONS[code] = {
      id: `airfield:${code}`,
      code,
      name: airfield.name,
      detail: airfield.detail,
      lat: airfield.lat,
      lng: airfield.lng,
      layers: [layerId],
      detailsByLayer: { [layerId]: airfield.detail }
    };
  });
});
