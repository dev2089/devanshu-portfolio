"use client";

export default function PortfolioError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#060914] px-6 text-center text-slate-100">
      <div className="max-w-md rounded-3xl border border-white/15 bg-slate-950/90 p-7 shadow-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
          Recovery Mode
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold">
          Something interrupted the 3D scene
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          You can retry the interactive canvas or jump straight into the fast recruiter index with all 12 verified stations.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="min-h-[44px] rounded-full bg-sky-400 px-5 py-2.5 text-xs font-semibold text-slate-950"
          >
            Try Again
          </button>
          <a
            href="/?view=fast"
            className="inline-flex min-h-[44px] items-center rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium text-slate-100"
          >
            Open Normal View
          </a>
        </div>
      </div>
    </main>
  );
}
