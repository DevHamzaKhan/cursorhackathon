"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { buildStrategies, type RiskScore } from "@/lib/strategy";
import { createClient } from "@/lib/supabase/server";

const toNumber = (value: FormDataEntryValue | null): number => {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
};

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

export async function saveOnboarding(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const income = toNumber(formData.get("income"));
  const rent = toNumber(formData.get("rent"));
  const groceries = toNumber(formData.get("groceries"));
  const utilities = toNumber(formData.get("utilities"));
  const transport = toNumber(formData.get("transport"));
  const debt = toNumber(formData.get("debt"));
  const otherExpenses = toNumber(formData.get("otherExpenses"));

  const totalExpenses = rent + groceries + utilities + transport + debt + otherExpenses;
  const availableToInvest = Math.max(0, income - totalExpenses);
  const riskScore = Math.min(5, Math.max(1, toNumber(formData.get("riskScore")))) as RiskScore;
  const timelineValue = Math.max(1, toNumber(formData.get("timelineValue")));
  const timelineUnit = String(formData.get("timelineUnit") ?? "months");

  const strategies = buildStrategies(
    riskScore,
    timelineValue,
    timelineUnit,
    availableToInvest,
  );

  const { error } = await supabase.from("onboarding_plans").insert({
    user_id: user.id,
    income,
    rent,
    groceries,
    utilities,
    transport,
    debt,
    other_expenses: otherExpenses,
    total_expenses: totalExpenses,
    available_to_invest: availableToInvest,
    risk_score: riskScore,
    timeline_value: timelineValue,
    timeline_unit: timelineUnit,
    strategies,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/plan");
  redirect("/plan");
}

export async function chooseStrategy(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const planId = String(formData.get("planId"));
  const strategyId = String(formData.get("strategyId"));

  const { error } = await supabase
    .from("onboarding_plans")
    .update({ selected_strategy_id: strategyId })
    .eq("id", planId)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/plan");
}
