export function createInitialState() {
  return {
    search: "", section: "ALL", type: "ALL", ship: "ALL", selectedId: null,
    selectedAirfield: null, activeTab: "locations", showCarriers: true,
    showAirForce: false, showNavyShore: false, showWarbirds: false, showGliders: false,
    activeLayer: "navy-carriers", curatedLayer: null, curatedSearch: "",
    airForceSearch: "", airForceHiddenServices: new Set(), navyShoreSearch: "",
    navyShoreHiddenServices: new Set(), curatedHiddenCategories: {
      helicopters: new Set(), bush: new Set(), ga: new Set(), airliners: new Set(), glider: new Set()
    }, warbirdsSearch: "", gliderSearch: "", showFlightPlan: false,
    flightPlanMapPlacement: false, flightPlanMapSelection: null,
    flightPlan: { departure: null, waypoints: [], arrival: null }
  };
}
