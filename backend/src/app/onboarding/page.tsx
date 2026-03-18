import { redirect } from "next/navigation";
import { OnboardingForm } from "@/components/onboarding-form";
import { createClient } from "@/lib/supabase/server";

export default async function OnboardingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth?mode=signup");
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">Onboarding</h1>
        <p className="mt-2 text-zinc-600">
          This takes less than 2 minutes and builds your first plan.
        </p>
      </div>
      <OnboardingForm />
    </div>
  );
}
