// Decision data: type, browser storage and small pure helpers.

export type Decision = {
  id: string;
  title: string;
  options: string[];
  chosen: string;
  reason: string;
  date: string; // yyyy-mm-dd
  createdAt: number;
};

const STORAGE_KEY = "paatospaivakirja.decisions";

/** True only if the value has every Decision field with the right type. */
function isDecision(value: unknown): value is Decision {
  if (typeof value !== "object" || value === null) return false;
  const d = value as Record<string, unknown>;
  return (
    typeof d.id === "string" &&
    typeof d.title === "string" &&
    Array.isArray(d.options) &&
    d.options.every((o) => typeof o === "string") &&
    typeof d.chosen === "string" &&
    typeof d.reason === "string" &&
    typeof d.date === "string" &&
    typeof d.createdAt === "number"
  );
}

export function loadDecisions(): Decision[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isDecision) : [];
  } catch {
    return [];
  }
}

export function saveDecisions(decisions: Decision[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(decisions));
  } catch {
    // Storage full or blocked: the list still works for this visit.
  }
}

/** One option per line; empty lines are ignored. */
export function parseOptions(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "");
}

/** Newest date first; same-day decisions by when they were added. */
export function sortNewestFirst(decisions: Decision[]): Decision[] {
  return [...decisions].sort(
    (a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt,
  );
}

export function filterByTitle(decisions: Decision[], query: string): Decision[] {
  const q = query.trim().toLowerCase();
  if (q === "") return decisions;
  return decisions.filter((d) => d.title.toLowerCase().includes(q));
}

export function todayIso(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

/** 2026-12-09 -> 9.12.2026 */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return iso;
  return `${Number(day)}.${Number(month)}.${year}`;
}
