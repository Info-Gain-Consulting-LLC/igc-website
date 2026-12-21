const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function deadlineDate(value) {
  const match = value?.match(/([A-Za-z]+) (\d{1,2}), (\d{4})$/);
  if (!match) return null;
  const month = months.indexOf(match[1]);
  if (month < 0) return null;
  const iso = `${match[3]}-${String(month + 1).padStart(2, "0")}-${match[2].padStart(2, "0")}`;
  const parsed = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== iso ? null : iso;
}

export function groupJobListings(jobs, now = new Date()) {
  const parts = new Intl.DateTimeFormat("en", { timeZone: "Africa/Nairobi", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  const part = type => parts.find(item => item.type === type).value;
  const today = `${part("year")}-${part("month")}-${part("day")}`;
  const current = [], previous = [];
  for (const job of jobs) {
    const deadline = deadlineDate(job.applicationDeadline);
    // An unknown date is shown for review, never silently labeled as closed.
    const entry = { ...job, deadline };
    (deadline && deadline < today ? previous : current).push(entry);
  }
  const newestFirst = (a, b) => (b.date || "").localeCompare(a.date || "");
  return { current: current.sort(newestFirst), previous: previous.sort(newestFirst) };
}
