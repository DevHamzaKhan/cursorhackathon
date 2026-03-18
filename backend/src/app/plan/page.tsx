import Link from "next/link";
import { redirect } from "next/navigation";
import type { InvestmentStrategy } from "@/lib/strategy";
import { StrategyPicker } from "@/components/strategy-picker";
import { createClient } from "@/lib/supabase/server";

type PlanRow = {
  id: string;
  available_to_invest: number;
  selected_strategy_id: string | null;
  strategies: InvestmentStrategy[];
  created_at: string;
};

export default async function PlanPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth?mode=signin");
  }

  const { data: latestPlanRaw, error } = await supabase
    .from("onboarding_plans")
    .select("id, available_to_invest, selected_strategy_id, strategies, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const latestPlan = latestPlanRaw as PlanRow | null;

  if (error) {
    throw new Error(error.message);
  }

  if (!latestPlan) {
    return (
      <div className="mx-auto max-w-3xl rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-semibold text-zinc-900">No plan yet</h1>
        <p className="mt-2 text-zinc-600">
          Complete onboarding and we will generate three strategies for you.
        </p>
        <Link
          href="/onboarding"
          className="mt-5 inline-block rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Go to onboarding
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">Your strategy options</h1>
        <p className="mt-2 text-zinc-600">
          Based on your onboarding answers, here are three portfolio paths you can choose from.
        </p>
      </section>

      <StrategyPicker
        planId={latestPlan.id}
        selectedStrategyId={latestPlan.selected_strategy_id}
        availableToInvest={latestPlan.available_to_invest}
        strategies={latestPlan.strategies}
      />
    </div>
  );
}
