// Shared formatting, data caching, and utility helpers

export const COMMODITY_COLORS = {
  Cocoa: "#6B3E26",
  Coffee: "#D4812A",
  Wood: "#2D6A4F",
  Rubber: "#3B5B8A",
  "Oil Palm": "#D9A21B",
  Soya: "#6C9871",
  Cattle: "#B85042"
};

const cache = new Map();

export async function fetchJSON(path) {
  if (cache.has(path)) return cache.get(path);
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Failed to load ${path} (${res.status})`);
  const data = await res.json();
  cache.set(path, data);
  return data;
}

export function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function fmtEur(val) {
  const n = Number(val) || 0;
  if (n >= 1e9) return `€${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `€${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `€${(n / 1e3).toFixed(0)}K`;
  return `€${n.toFixed(0)}`;
}

export function fmtTonnes(val) {
  const n = Number(val) || 0;
  if (n >= 1e6) return `${(n / 1e6).toFixed(2)}M t`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K t`;
  return `${n.toFixed(0)} t`;
}

export function downloadTextFile(filename, content, mime = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function buildSpacedRetrievalICS(countryName = "your country") {
  const offsets = [
    { days: 2, label: "2-Day Check: Firms comply; government enables", prompt: `Scenario: An EU buyer asks ${countryName}'s trade ministry to issue an official EUDR compliance certificate for every cocoa/timber shipment. What is government's real role?` },
    { days: 7, label: "1-Week Check: Verify, do not just accept declarations", prompt: `Scenario: A new national plot registry shows 90% of plots registered in 6 months via self-declaration. What warning sign should you check first?` },
    { days: 30, label: "1-Month Check: Fund people & running costs", prompt: `Scenario: A donor offers €4M to build a new traceability software platform with zero domestic opex plan. Which two countries' experiences guide your counter-proposal?` },
    { days: 90, label: "3-Month Check: Sequence & complementarities", prompt: `Scenario: Your task force wants to launch a shared processing hub and EU benchmarking dialogue before mapping plots or securing raw supply. What breaks first?` }
  ];
  const now = new Date();
  const fmtICS = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const events = offsets.map((o, idx) => {
    const dt = new Date(now.getTime() + o.days * 86400000);
    const dtEnd = new Date(dt.getTime() + 1800000);
    return [
      "BEGIN:VEVENT",
      `UID:eudr-navigator-${idx}-${now.getTime()}@plot-to-port`,
      `DTSTAMP:${fmtICS(now)}`,
      `DTSTART:${fmtICS(dt)}`,
      `DTEND:${fmtICS(dtEnd)}`,
      `SUMMARY:EUDR Readiness Recall — ${o.label}`,
      `DESCRIPTION:${o.prompt.replace(/\n/g, "\\n")}`,
      "END:VEVENT"
    ].join("\r\n");
  });
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//From Plot to Port//EUDR Readiness Navigator//EN",
    ...events,
    "END:VCALENDAR"
  ].join("\r\n");
}
