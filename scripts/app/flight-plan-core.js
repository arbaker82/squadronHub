export function getFlightPlanStops(flightPlan) {
  return [
    ...(flightPlan.departure ? [{ role: "departure", airport: flightPlan.departure }] : []),
    ...flightPlan.waypoints.map((airport, index) => ({ role: "waypoint", index, airport })),
    ...(flightPlan.arrival ? [{ role: "arrival", airport: flightPlan.arrival }] : [])
  ];
}

export function computeFlightPlanDistanceNm(flightPlan) {
  const stops = getFlightPlanStops(flightPlan);
  if (stops.length < 2) return 0;
  const radians = Math.PI / 180;
  return stops.slice(1).reduce((distance, stop, index) => {
    const previous = stops[index].airport;
    const current = stop.airport;
    const lat1 = previous.lat * radians;
    const lat2 = current.lat * radians;
    const dLat = (current.lat - previous.lat) * radians;
    const dLng = (current.lng - previous.lng) * radians;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
    return distance + 3440.065 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }, 0);
}

export function createUserWaypoint(lng, lat, name = "Custom map point", detail = "User waypoint") {
  return { code: `USER-${Date.now()}`, name, detail, lat, lng, plnType: "User" };
}
