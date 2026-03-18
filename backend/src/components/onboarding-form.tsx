"use client";

import { useMemo, useState } from "react";
import { saveOnboarding } from "@/app/actions";

export function OnboardingForm() {
  const [income, setIncome] = useState(5000);
  const [rent, setRent] = useState(1800);
  const [groceries, setGroceries] = useState(500);
  const [utilities, setUtilities] = useState(250);
  const [transport, setTransport] = useState(300);
  const [debt, setDebt] = useState(300);
  const [otherExpenses, setOtherExpenses] = useState(250);
  const [riskScore, setRiskScore] = useState(3);

  const availableToInvest = useMemo(() => {
    const totalExpenses = rent + groceries + utilities + transport + debt + otherExpenses;
    return Math.max(0, income - totalExpenses);
  }, [income, rent, groceries, utilities, transport, debt, otherExpenses]);

  return (
    <form action={saveOnboarding} className="space-y-8">
      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-zinc-900">1) Monthly cash flow</h2>
        <p className="mt-1 text-sm text-zinc-600">
          We use this to estimate how much you can safely invest.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-zinc-700">
            Income ($/month)
            <input
              name="income"
              type="number"
              min={0}
              value={income}
              onChange={(event) => setIncome(Number(event.target.value))}
              className="mt-1 w-full rounded-xl border border-zinc-300 px-4 py-2.5 outline-none ring-emerald-300 transition focus:border-emerald-500 focus:ring-2"
            />
          </label>

          <label className="text-sm text-zinc-700">
            Rent / housing
            <input
              name="rent"
              type="number"
              min={0}
              value={rent}
              onChange={(event) => setRent(Number(event.target.value))}
              className="mt-1 w-full rounded-xl border border-zinc-300 px-4 py-2.5 outline-none ring-emerald-300 transition focus:border-emerald-500 focus:ring-2"
            />
          </label>

          <label className="text-sm text-zinc-700">
            Groceries
            <input
              name="groceries"
              type="number"
              min={0}
              value={groceries}
              onChange={(event) => setGroceries(Number(event.target.value))}
              className="mt-1 w-full rounded-xl border border-zinc-300 px-4 py-2.5 outline-none ring-emerald-300 transition focus:border-emerald-500 focus:ring-2"
            />
          </label>

          <label className="text-sm text-zinc-700">
            Utilities
            <input
              name="utilities"
              type="number"
              min={0}
              value={utilities}
              onChange={(event) => setUtilities(Number(event.target.value))}
              className="mt-1 w-full rounded-xl border border-zinc-300 px-4 py-2.5 outline-none ring-emerald-300 transition focus:border-emerald-500 focus:ring-2"
            />
          </label>

          <label className="text-sm text-zinc-700">
            Transport
            <input
              name="transport"
              type="number"
              min={0}
              value={transport}
              onChange={(event) => setTransport(Number(event.target.value))}
              className="mt-1 w-full rounded-xl border border-zinc-300 px-4 py-2.5 outline-none ring-emerald-300 transition focus:border-emerald-500 focus:ring-2"
            />
          </label>

          <label className="text-sm text-zinc-700">
            Debt payments
            <input
              name="debt"
              type="number"
              min={0}
              value={debt}
              onChange={(event) => setDebt(Number(event.target.value))}
              className="mt-1 w-full rounded-xl border border-zinc-300 px-4 py-2.5 outline-none ring-emerald-300 transition focus:border-emerald-500 focus:ring-2"
            />
          </label>

          <label className="text-sm text-zinc-700 sm:col-span-2">
            Other expenses
            <input
              name="otherExpenses"
              type="number"
              min={0}
              value={otherExpenses}
              onChange={(event) => setOtherExpenses(Number(event.target.value))}
              className="mt-1 w-full rounded-xl border border-zinc-300 px-4 py-2.5 outline-none ring-emerald-300 transition focus:border-emerald-500 focus:ring-2"
            />
          </label>
        </div>

        <div className="mt-5 rounded-xl bg-emerald-50 p-4">
          <p className="text-sm text-emerald-900">Available to invest (auto-calculated)</p>
          <p className="mt-1 text-2xl font-semibold text-emerald-700">
            ${availableToInvest.toLocaleString()}
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-zinc-900">2) Risk comfort</h2>
        <p className="mt-1 text-sm text-zinc-600">
          Pick what feels right for you. Higher scores can rise and fall more.
        </p>

        <div className="mt-4 grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((value) => (
            <label key={value} className="cursor-pointer text-center">
              <input
                type="radio"
                className="peer sr-only"
                name="riskScore"
                value={value}
                checked={riskScore === value}
                onChange={() => setRiskScore(value)}
              />
              <div className="rounded-xl border border-zinc-300 px-2 py-3 text-sm text-zinc-700 peer-checked:border-emerald-500 peer-checked:bg-emerald-50 peer-checked:text-emerald-800">
                {value}
              </div>
            </label>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs text-zinc-500">
          <span>1 = Very cautious</span>
          <span>5 = Comfortable with swings</span>
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-zinc-900">3) Timeline</h2>
        <p className="mt-1 text-sm text-zinc-600">
          How long can you leave this money in the market before using it?
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-zinc-700">
            Number
            <input
              name="timelineValue"
              type="number"
              min={1}
              defaultValue={5}
              className="mt-1 w-full rounded-xl border border-zinc-300 px-4 py-2.5 outline-none ring-emerald-300 transition focus:border-emerald-500 focus:ring-2"
            />
          </label>
          <label className="text-sm text-zinc-700">
            Unit
            <select
              name="timelineUnit"
              defaultValue="years"
              className="mt-1 w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 outline-none ring-emerald-300 transition focus:border-emerald-500 focus:ring-2"
            >
              <option value="weeks">Weeks</option>
              <option value="months">Months</option>
              <option value="years">Years</option>
            </select>
          </label>
        </div>
      </section>

      <button
        type="submit"
        className="w-full rounded-xl bg-black px-5 py-3.5 text-sm font-medium text-white transition hover:bg-zinc-800"
      >
        Build my 3 strategy options
      </button>
    </form>
  );
}
