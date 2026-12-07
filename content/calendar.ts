// Sample calendar for the staff panel mock only (admin). Closed and busy days are samples; visitor pages do not use it.

export const sampleMonth = { year: 2026, month: 11, label: "December 2026" }; // month is 0-based
export const closedDays = [9, 23];
export const busyDays = [12, 13, 19, 20, 25, 26, 27, 31];

export const weekdayShort = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function daysInMonth(year: number, month: number) {
  return new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
}

/** 0 = Monday ... 6 = Sunday */
export function weekdayIndex(year: number, month: number, day: number) {
  return (new Date(Date.UTC(year, month, day)).getUTCDay() + 6) % 7;
}

export function dayStatus(day: number): "closed" | "busy" | "open" {
  if (closedDays.includes(day)) return "closed";
  if (busyDays.includes(day)) return "busy";
  return "open";
}

export function dayLabel(day: number) {
  const w = weekdayShort[weekdayIndex(sampleMonth.year, sampleMonth.month, day)];
  return `${w} ${day} Dec`;
}
