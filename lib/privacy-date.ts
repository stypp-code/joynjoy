/**
 * The day from which the privacy text applies. It comes from PRIVACY_EFFECTIVE_DATE, written like 2027-01-15, when the
 * site is built, and it is the release day. While it is not set, the page shows no date. A wrong date stops the build.
 */
const day = (process.env.PRIVACY_EFFECTIVE_DATE ?? "").trim();
const date = new Date(`${day}T00:00:00Z`);

if (day && !(/^\d{4}-\d{2}-\d{2}$/.test(day) && !Number.isNaN(date.getTime()) && date.toISOString().startsWith(day))) {
  throw new Error("PRIVACY_EFFECTIVE_DATE must be a real day, written like 2027-01-15.");
}

export const privacyDate = day ? { day, label: date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) } : undefined;
