import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm md:p-12">
        <p className="mb-4 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
          Financial planning for first-time investors
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-900 md:text-5xl">
          Investing should feel calm, clear, and built around your life.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-zinc-600">
          CalmVest helps Linda move from fear to confidence with simple onboarding, clear risk
          guidance, and three personalized strategy options.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/auth?mode=signup"
            className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-800"
          >
            Start planning
          </Link>
          <Link
            href="/auth?mode=signin"
            className="rounded-full border border-zinc-300 px-5 py-3 text-sm font-medium text-zinc-800 transition hover:border-zinc-500"
          >
            I already have an account
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-zinc-900">Personalized onboarding</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Input income, expenses, risk tolerance, and timeline to generate a plan that matches
            real life.
          </p>
        </article>
        <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-zinc-900">Three strategy options</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Compare conservative, balanced, and growth paths with ETF and stock allocations.
          </p>
        </article>
        <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-zinc-900">Built for confidence</h2>
          <p className="mt-2 text-sm text-zinc-600">
            A clean Wealthsimple-inspired interface with clear explanations and green progress
            highlights.
          </p>
        </article>
      </section>
    </div>
  );
}
