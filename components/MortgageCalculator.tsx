"use client";

import { useMemo, useState } from "react";
import { formatGHS } from "@\/lib/data";

/** Mortgage / affordability calculator. Live-computed, GH₵. */
export default function MortgageCalculator({
  price = 1950000,
  compact = false,
}: {
  price?: number;
  compact?: boolean;
}) {
  const [homePrice, setHomePrice] = useState(price);
  const [depositPct, setDepositPct] = useState(20);
  const [rate, setRate] = useState(18);
  const [years, setYears] = useState(15);

  const monthly = useMemo(() => {
    const loan = homePrice * (1 - depositPct / 100);
    const r = rate / 100 / 12;
    const n = years * 12;
    if (r === 0) return loan / n;
    return (loan * r) / (1 - Math.pow(1 + r, -n));
  }, [homePrice, depositPct, rate, years]);

  const loan = homePrice * (1 - depositPct / 100);
  const deposit = homePrice - loan;

  return (
    <div className={compact ? "" : "rounded-2xl bg-cream p-6"}>
      {!compact && (
        <h3 className="font-display text-xl font-bold text-brand">Mortgage calculator</h3>
      )}
      <div className="mt-4 space-y-4">
        <div>
          <label htmlFor="mc-price" className="flex justify-between text-sm font-semibold">
            <span>Home price</span>
            <span className="text-brand">{formatGHS(homePrice)}</span>
          </label>
          <input
            id="mc-price"
            type="range"
            min={200000}
            max={8000000}
            step={50000}
            value={homePrice}
            onChange={(e) => setHomePrice(Number(e.target.value))}
            className="mt-2 w-full accent-brand"
          />
          <div className="flex justify-between text-xs text-muted">
            <span>GH₵ 200,000</span>
            <span>GH₵ 8,000,000</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label htmlFor="mc-deposit" className="text-sm font-semibold">
              Deposit {depositPct}%
            </label>
            <input
              id="mc-deposit"
              type="range"
              min={0}
              max={50}
              step={5}
              value={depositPct}
              onChange={(e) => setDepositPct(Number(e.target.value))}
              className="mt-2 w-full accent-brand"
            />
            <p className="text-xs text-muted">{formatGHS(deposit)} down</p>
          </div>
          <div>
            <label htmlFor="mc-rate" className="text-sm font-semibold">
              Rate {rate}% p.a.
            </label>
            <input
              id="mc-rate"
              type="range"
              min={10}
              max={35}
              step={1}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="mt-2 w-full accent-brand"
            />
            <p className="text-xs text-muted">Ghana cedi mortgage</p>
          </div>
          <div>
            <label htmlFor="mc-years" className="text-sm font-semibold">
              Term {years} yrs
            </label>
            <input
              id="mc-years"
              type="range"
              min={5}
              max={25}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="mt-2 w-full accent-brand"
            />
            <p className="text-xs text-muted">Loan {formatGHS(loan)}</p>
          </div>
        </div>
        <p className="rounded-xl bg-white px-4 py-3 text-[15px]">
          Estimated monthly repayment:{" "}
          <strong className="text-lg text-brand">{formatGHS(Math.round(monthly))} / month</strong>
        </p>
        <p className="text-xs leading-relaxed text-muted">
          Indicative only — Ghana mortgage rates vary by bank and by borrower. Your bank will
          confirm the exact figure before you commit.
        </p>
      </div>
    </div>
  );
}
