// Sample shift/tip records for the Shift Earnings Explorer.
// hourly rate = tips / hours. Some shifts fall below $12/hr on purpose,
// and several share the same `hours` so a group-by has multi-item buckets.
const SHIFTS = [
  { id: 1, place: "Blue Bottle",   tips: 62,  hours: 5, note: "brunch rush" },
  { id: 2, place: "Blue Bottle",   tips: 40,  hours: 5, note: "slow afternoon" },
  { id: 3, place: "Verve Coffee",  tips: 60,  hours: 4, note: "patio double" },
  { id: 4, place: "Verve Coffee",  tips: 40,  hours: 4, note: "rainy, dead" },
  { id: 5, place: "Night Owl Bar", tips: 120, hours: 8, note: "late night" },
  { id: 6, place: "Night Owl Bar", tips: 45,  hours: 3, note: "happy hour" },
  { id: 7, place: "Pier Grill",    tips: 90,  hours: 6, note: "weekend patio" },
  { id: 8, place: "Pier Grill",    tips: 20,  hours: 2, note: "opening shift" },
  { id: 9, place: "Dockside Cafe", tips: 78,  hours: 5, note: "brunch rush" },
];
