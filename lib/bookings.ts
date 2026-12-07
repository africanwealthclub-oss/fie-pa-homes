// Book-a-viewing bookings. Demo storage: localStorage (admin reads the same store).
export interface Booking {
  ref: string;
  listingId: string;
  listingTitle: string;
  area: string;
  date: string; // YYYY-MM-DD
  time: string; // "10:00"
  name: string;
  phone: string;
  email: string;
  agent: string;
  status: "Pending" | "Confirmed";
  createdAt: string;
}

const KEY = "fiepa_bookings_v1";

export const TIME_SLOTS = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:30",
  "16:00",
  "17:00",
];

export function nextDays(n = 14): { iso: string; label: string }[] {
  const out: { iso: string; label: string }[] = [];
  const d = new Date();
  for (let i = 0; i < n; i++) {
    const day = new Date(d);
    day.setDate(d.getDate() + i);
    const iso = day.toISOString().slice(0, 10);
    const label = day.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
    out.push({ iso, label });
  }
  return out;
}

/** Deterministic pseudo-taken slots so the demo shows greyed-out times. */
export function takenSlots(listingId: string, date: string): string[] {
  let h = 0;
  const s = listingId + date;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return TIME_SLOTS.filter((_, i) => (h >> i) % 3 === 0);
}

export function loadBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as Booking[];
  } catch {
    return [];
  }
}

export function saveBooking(b: Booking): Booking[] {
  const all = loadBookings();
  all.unshift(b);
  localStorage.setItem(KEY, JSON.stringify(all));
  return all;
}

/** Overwrite the whole store — single source of truth for admin + customer. */
export function saveBookings(all: Booking[]): Booking[] {
  if (typeof window === "undefined") return all;
  localStorage.setItem(KEY, JSON.stringify(all));
  return all;
}

/** Flip one booking's status in the shared store and return the new list. */
export function updateBookingStatus(ref: string, status: Booking["status"]): Booking[] {
  const all = loadBookings().map((b) => (b.ref === ref ? { ...b, status } : b));
  return saveBookings(all);
}

export function seedBookings(): Booking[] {
  return [
    {
      ref: "FP-2481",
      listingId: "east-legon-villa",
      listingTitle: "4-bed detached house · East Legon",
      area: "East Legon",
      date: "2026-12-07",
      time: "10:00",
      name: "Adwoa K.",
      phone: "+233 24 111 2233",
      email: "adwoa@example.com",
      agent: "Ama Serwaa Mensah",
      status: "Confirmed",
      createdAt: "2026-12-06T09:12:00Z",
    },
    {
      ref: "FP-2482",
      listingId: "airport-apartment",
      listingTitle: "3-bed apartment · Airport Residential",
      area: "Airport Residential",
      date: "2026-12-07",
      time: "14:30",
      name: "Kwesi M.",
      phone: "+233 24 222 3344",
      email: "kwesi@example.com",
      agent: "Kwame Osei Boateng",
      status: "Pending",
      createdAt: "2026-12-06T11:40:00Z",
    },
    {
      ref: "FP-2483",
      listingId: "adjiringanor-house",
      listingTitle: "5-bed house · Adjiringanor",
      area: "Adjiringanor",
      date: "2026-12-08",
      time: "11:00",
      name: "Efua A.",
      phone: "+233 24 333 4455",
      email: "efua@example.com",
      agent: "Ama Serwaa Mensah",
      status: "Confirmed",
      createdAt: "2026-12-06T15:02:00Z",
    },
    {
      ref: "FP-2484",
      listingId: "osu-apartment",
      listingTitle: "2-bed apartment · Osu",
      area: "Osu",
      date: "2026-12-08",
      time: "16:00",
      name: "Yaw D.",
      phone: "+233 24 444 5566",
      email: "yaw@example.com",
      agent: "Efua Adjei",
      status: "Pending",
      createdAt: "2026-12-06T16:27:00Z",
    },
  ];
}
