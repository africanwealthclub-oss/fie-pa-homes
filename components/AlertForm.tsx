"use client";

import { useState } from "react";
import { saveAlert } from "@/lib/saved";

export default function AlertForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <form
      className="flex w-full max-w-md gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        if (!email.trim()) return;
        saveAlert(email.trim(), "All Accra");
        setDone(true);
      }}
    >
      <label htmlFor="alert-email" className="sr-only">
        Email address for property alerts
      </label>
      <input
        id="alert-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={done ? "Thanks — alerts are on (demo)" : "Your email address"}
        className="w-full rounded-full bg-white px-5 py-3.5 text-[15px] outline-none focus:ring-2 focus:ring-gold"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-gold px-6 py-3.5 text-[15px] font-bold text-ink transition hover:brightness-95"
      >
        {done ? "You're in ✓" : "Alert me"}
      </button>
    </form>
  );
}
