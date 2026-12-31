export const GLOBAL_ESCORTS = [
  { section: "UK CARRIERS", ship: "HMS UKCSG Escorts: Type 23 Frigates", type: "Escort / Hard Deck", code: "N/A", role: "Anti-Submarine / General Escort Task Force", region: "Global" },
  { section: "UK CARRIERS", ship: "HMS UKCSG Escorts: Type 45 Destroyers", type: "Escort / Hard Deck", code: "N/A", role: "Air Defense Escort Task Force", region: "Global" },
  { section: "AMPHIBIOUS", ship: "ARG Escort: USS San Antonio (LPD-17)", type: "Escort / Hard Deck", code: "N/A", role: "ARG Task Force Escort", region: "Global" },
  { section: "AMPHIBIOUS", ship: "ARG Escort: USNS Mercy (T-AH-19)", type: "Escort / Hard Deck", code: "N/A", role: "Hospital Ship Support", region: "Global" },
  { section: "AMPHIBIOUS", ship: "ARG Escort: USS Lewis B. Puller (ESB-3)", type: "Escort / Hard Deck", code: "N/A", role: "Expeditionary Sea Base", region: "Global" },
  { section: "AMPHIBIOUS", ship: "USS Virginia (SSN-774)", type: "Escort / Hard Deck", code: "N/A", role: "Nuclear Attack Submarine Escort", region: "Global" }
];

export const AIR_FORCE_COLORS = {
  RAF: "#60a5fa", USAF: "#f87171", RNLAF: "#fbbf24", RAAF: "#facc15",
  Luftwaffe: "#a78bfa", "French Air and Space Force": "#818cf8",
  "Italian Air Force": "#22d3ee", "Spanish Air and Space Force": "#fb7185",
  "Polish Air Force": "#f97316", "Belgian Air Component": "#84cc16",
  "Royal Danish Air Force": "#c084fc", "Finnish Air Force": "#38bdf8",
  "Swedish Air Force": "#eab308", "Norwegian Air Force": "#14b8a6",
  "Irish Air Corps": "#4ade80", "Czech Air Force": "#ef4444", "Hungarian Air Force": "#f43f5e",
  "Portuguese Air Force": "#10b981", "Romanian Air Force": "#60a5fa", "Greek Hellenic Air Force": "#2dd4bf",
  "Croatian Air Force": "#fb923c", "Slovak Air Force": "#d946ef", "Slovenian Air Force": "#a3e635",
  "Bulgarian Air Force": "#dc2626", "Austrian Air Force": "#e11d48", "Estonian Air Force": "#0ea5e9",
  "Latvian Air Force": "#8b5cf6", "Lithuanian Air Force": "#f59e0b", "Luxembourg Armed Forces": "#67e8f9",
  "Malta Air Wing": "#be123c", "Cypriot National Guard": "#2dd4bf"
};

export const WAR_BIRDS_COLOR = "#fb923c";
export const GLIDER_AIRFIELDS_COLOR = "#a3e635";

export const NAVY_COLORS = {
  "US Navy": "#38bdf8", "Royal Navy": "#fbbf24", "Koninklijke Marine": "#c084fc",
  "US Marine Corps": "#ef4444", "Royal Navy / Royal Marines": "#fbbf24",
  "Royal Australian Navy": "#f97316", "French Navy": "#818cf8",
  "Italian Navy": "#22d3ee", "Spanish Navy": "#fb7185", "German Navy": "#a78bfa",
  "Hellenic Navy": "#2dd4bf", "Polish Navy": "#f97316", "Portuguese Navy": "#10b981",
  "Belgian Naval Component": "#84cc16", "Royal Danish Navy": "#c084fc",
  "Swedish Navy": "#eab308", "Finnish Navy": "#38bdf8", "Croatian Navy": "#fb923c"
};

export const EU_NAVY_SERVICES = ["French Navy", "Italian Navy", "German Navy", "Spanish Navy", "Hellenic Navy", "Polish Navy", "Portuguese Navy", "Belgian Naval Component", "Royal Danish Navy", "Swedish Navy", "Finnish Navy", "Croatian Navy"];
export const EU_AIR_FORCE_SERVICES = ["Luftwaffe", "French Air and Space Force", "Italian Air Force", "Spanish Air and Space Force", "Polish Air Force", "Belgian Air Component", "Austrian Air Force", "Czech Air Force", "Hungarian Air Force", "Slovak Air Force", "Slovenian Air Force", "Croatian Air Force", "Bulgarian Air Force", "Romanian Air Force", "Greek Hellenic Air Force", "Portuguese Air Force", "Irish Air Corps", "Cypriot National Guard", "Malta Air Wing", "Luxembourg Armed Forces", "Estonian Air Force", "Latvian Air Force", "Lithuanian Air Force", "Royal Danish Air Force", "Finnish Air Force", "Swedish Air Force"];

export const SECTION_COLORS = { "SUPER CARRIERS": "#38bdf8", "UK CARRIERS": "#fbbf24", AMPHIBIOUS: "#34d399" };
export const THEATERS = {
  world: { center: [10, 15], scaleRatio: 1 }, na: { center: [-96, 36], scaleRatio: 2.8 },
  europe: { center: [10, 46], scaleRatio: 3.6 }, meio: { center: [56, 17], scaleRatio: 3.1 },
  apac: { center: [130, 16], scaleRatio: 2.4 }
};
export const LAYER_LABELS = { "navy-carriers": "Navy - Carriers", "navy-shore": "Navy - Shore", airforce: "Air Force", warbirds: "Warbirds", helicopters: "Helicopters", bush: "Bush", glider: "Gliders", ga: "GA", airliners: "Airliners" };
