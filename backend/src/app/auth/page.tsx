import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { createClient } from "@/lib/supabase/server";

export default async function AuthPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/onboarding");
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
      <section className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm">
        <h1 className="text-3xl font-semibold text-zinc-900">Welcome to CalmVest</h1>
        <p className="mt-3 text-zinc-600">
          Create your account to get a personalized investment strategy built around your comfort
          level and timeline.
        </p>
        <ul className="mt-5 space-y-3 text-sm text-zinc-700">
          <li>- Automatic available-to-invest calculation from your monthly budget</li>
          <li>- Risk scale with plain-language context (1 to 5)</li>
          <li>- Three practical strategy options you can pick instantly</li>
        </ul>
      </section>
      <AuthForm />
    </div>
  );
}
