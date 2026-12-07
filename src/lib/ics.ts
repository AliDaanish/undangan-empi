import { wedding, coupleTitle } from "@/config/wedding";

// 2027-03-20T08:00:00+07:00 -> 20270320T010000Z
const toUtc = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

const info = () => ({
  title: `Pernikahan ${coupleTitle}`,
  start: toUtc(wedding.date),
  end: toUtc(wedding.endDate),
  location: `${wedding.venue.name}, ${wedding.venue.address}`,
});

export function googleCalendarUrl() {
  const e = info();
  const p = new URLSearchParams({ action: "TEMPLATE", text: e.title, dates: `${e.start}/${e.end}`, location: e.location });
  return `https://calendar.google.com/calendar/render?${p}`;
}

export function downloadIcs() {
  const e = info();
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//ID", "BEGIN:VEVENT",
    `UID:${e.start}@wedding-invitation`, `DTSTAMP:${e.start}`, `DTSTART:${e.start}`, `DTEND:${e.end}`,
    `SUMMARY:${e.title}`, `LOCATION:${e.location}`, "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "undangan-pernikahan.ics";
  a.click();
  URL.revokeObjectURL(url);
}
