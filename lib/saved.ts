// Saved homes + property alerts. Demo storage: localStorage (same browser only).
export interface PropertyAlert {
  id: string;
  email: string;
  area: string;
  createdAt: string;
}

const SAVED_KEY = "fiepa_saved_v1";
const ALERTS_KEY = "fiepa_alerts_v1";

export function loadSaved(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

export function toggleSaved(id: string): string[] {
  const saved = loadSaved();
  const next = saved.includes(id) ? saved.filter((s) => s !== id) : [...saved, id];
  localStorage.setItem(SAVED_KEY, JSON.stringify(next));
  return next;
}

export function loadAlerts(): PropertyAlert[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(ALERTS_KEY) ?? "[]") as PropertyAlert[];
  } catch {
    return [];
  }
}

export function saveAlert(email: string, area: string): PropertyAlert[] {
  const all = loadAlerts();
  const alert: PropertyAlert = {
    id: `AL-${Date.now().toString(36)}`,
    email,
    area,
    createdAt: new Date().toISOString(),
  };
  all.unshift(alert);
  localStorage.setItem(ALERTS_KEY, JSON.stringify(all));
  return all;
}
