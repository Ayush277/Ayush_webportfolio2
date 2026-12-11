// ─── One-line switch for all seasonal decorations ───────────────────────────
// "auto"      Christmas 1–26 Dec, New Year 27 Dec–10 Jan, nothing otherwise
// "christmas" | "newyear"  force one theme
// "off"       remove everything
export type HolidayMode = "auto" | "christmas" | "newyear" | "off";

export const HOLIDAY_THEME: HolidayMode = "auto";
