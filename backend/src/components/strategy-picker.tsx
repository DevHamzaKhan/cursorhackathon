import { chooseStrategy } from "@/app/actions";
import type { InvestmentStrategy } from "@/lib/strategy";

type StrategyPickerProps = {
  planId: string;
  selectedStrategyId: string | null;
  availableToInvest: number;
  strategies: InvestmentStrategy[];
};

export function StrategyPicker({
  planId,
  selectedStrategyId,
  availableToInvest,
  strategies,
}: StrategyPickerProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {strategies.map((strategy) => {
        const isSelected = selectedStrategyId === strategy.id;

        return (
          <article
            key={strategy.id}
            className={`rounded-2xl border p-5 shadow-sm ${
              isSelected ? "border-emerald-500 bg-emerald-50/60" : "border-zinc-200 bg-white"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-semibold text-zinc-900">{strategy.name}</h3>
              <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-700">
                {strategy.volatility}
              </span>
            </div>
            <p className="mt-3 text-sm text-zinc-600">{strategy.summary}</p>

            <div className="mt-4 space-y-2">
              {strategy.allocation.map((slice) => (
                <div key={slice.label} className="flex items-center justify-between text-sm">
                  <span className="text-zinc-700">{slice.label}</span>
                  <span className="font-medium text-zinc-900">{slice.percent}%</span>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl bg-zinc-50 p-3 text-sm text-zinc-700">
              Suggested monthly invest:{" "}
              <span className="font-semibold text-zinc-900">
                ${Math.max(50, Math.round(availableToInvest * 0.6)).toLocaleString()}
              </span>
            </div>

            <form action={chooseStrategy} className="mt-4">
              <input type="hidden" name="planId" value={planId} />
              <input type="hidden" name="strategyId" value={strategy.id} />
              <button
                type="submit"
                className={`w-full rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  isSelected
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "border border-zinc-300 text-zinc-800 hover:border-zinc-500"
                }`}
              >
                {isSelected ? "Selected strategy" : "Choose this strategy"}
              </button>
            </form>
          </article>
        );
      })}
    </div>
  );
}
