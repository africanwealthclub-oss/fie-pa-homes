// Demo session persistence (localStorage). The /customer and /admin logins are
// client-side demo gates only — not real auth — but a signed-in user must stay
// signed in across reloads and navigation, on every page including the header.
// Customer and admin sessions are stored separately, so signing into /admin
// never logs you out of /customer (and vice versa).
export type SessionRole = "customer" | "admin";

export interface Session {
  email: string;
  role: SessionRole;
  signedInAt: string;
}

const KEY = "fiepa_session_v1";

type Store = Partial<Record<SessionRole, Session>>;

function readStore(): Store {
  if (typeof window === "undefined") return {};
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Store;
    const out: Store = {};
    for (const role of ["customer", "admin"] as const) {
      const v = s[role];
      if (v && typeof v.email === "string" && v.role === role) out[role] = v;
    }
    return out;
  } catch {
    return {};
  }
}

function notify() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("fiepa-session"));
  }
}

export function loadSession(role: SessionRole): Session | null {
  return readStore()[role] ?? null;
}

/** True when either role is signed in (for the header). */
export function loadAnySession(): Session | null {
  const s = readStore();
  return s.customer ?? s.admin ?? null;
}

export function saveSession(email: string, role: SessionRole): Session {
  const s: Session = { email, role, signedInAt: new Date().toISOString() };
  const store = readStore();
  store[role] = s;
  localStorage.setItem(KEY, JSON.stringify(store));
  notify();
  return s;
}

/** Clear one role's session, or all sessions when no role is given. */
export function clearSession(role?: SessionRole) {
  if (!role) {
    localStorage.removeItem(KEY);
  } else {
    const store = readStore();
    delete store[role];
    localStorage.setItem(KEY, JSON.stringify(store));
  }
  notify();
}
