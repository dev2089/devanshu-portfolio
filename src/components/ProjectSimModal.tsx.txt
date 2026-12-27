"use client";

import { useEffect, useRef, useState } from "react";
import {
  SSC_STUDY_MODES,
  type PortfolioStation,
  type ThemeMode,
} from "@/data/portfolio";
import { IconExternal, IconX, safeHref } from "@/components/Icons";

interface ProjectSimModalProps {
  station: PortfolioStation | null;
  theme: ThemeMode;
  onClose: () => void;
}

function StationMiniSimulation({
  station,
  isLight,
}: {
  station: PortfolioStation;
  isLight: boolean;
}) {
  const [wafPayload, setWafPayload] = useState("' OR 1=1 --");
  const [adQuery, setAdQuery] = useState("skincare india");
  const [qaViewport, setQaViewport] = useState<"mobile" | "desktop">("mobile");
  const [androidMode, setAndroidMode] = useState<"bridge" | "fallback">("bridge");
  const [roomPreset, setRoomPreset] = useState<"studio" | "loft">("studio");
  const [pulseFilter, setPulseFilter] = useState<"all" | "high">("high");
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [sceneBeat, setSceneBeat] = useState(1);
  const [waveStage, setWaveStage] = useState<"audit" | "finals">("finals");
  const [chetakNode, setChetakNode] = useState<"ingest" | "relay">("relay");
  const [sscMode, setSscMode] = useState<(typeof SSC_STUDY_MODES)[number]>("TIMED MOCK");
  const [defenceTrack, setDefenceTrack] = useState<"nda" | "async">("nda");

  const panelClass = isLight
    ? "border-slate-900/10 bg-slate-50 text-slate-800"
    : "border-white/10 bg-white/5 text-slate-200";
  const btnBase = isLight
    ? "border-slate-900/15 bg-white text-slate-800 hover:border-sky-500"
    : "border-white/15 bg-slate-900/70 text-slate-200 hover:border-sky-400";
  const btnActive = "border-sky-400 bg-sky-500 text-slate-950 font-semibold";

  const wafRisk =
    /('|--|union|script|<|>|drop\s+table)/i.test(wafPayload)
      ? { verdict: "BLOCKED (SQLi / XSS Signature + 18-Feature ML)", latency: "4.4ms" }
      : { verdict: "ALLOWED (Benign Traffic — 0% FPR Guard)", latency: "4.1ms" };

  return (
    <div className={`rounded-2xl border p-4 ${panelClass}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-400">
          Illustrative Client-Side Demo
        </span>
        <span className="font-mono text-[10px] opacity-70">{station.code} Interactive Sandbox</span>
      </div>

      {station.id === "waf-ml" && (
        <div className="space-y-2.5 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {["' OR 1=1 --", "<script>alert(1)</script>", "/api/v1/health?ok=true"].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setWafPayload(sample)}
                className={`rounded-full border px-2.5 py-1 font-mono text-[11px] ${
                  wafPayload === sample ? btnActive : btnBase
                }`}
              >
                {sample}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-2.5 font-mono">
            <div>Input: {wafPayload}</div>
            <div className="mt-1 text-sky-400">
              Verdict: {wafRisk.verdict} · Est. p50 {wafRisk.latency}
            </div>
          </div>
        </div>
      )}

      {station.id === "ad-intel" && (
        <div className="space-y-2.5 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {["skincare india", "d2c coffee", "saas workflow"].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setAdQuery(q)}
                className={`rounded-full border px-2.5 py-1 ${adQuery === q ? btnActive : btnBase}`}
              >
                Query: {q}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-2.5 font-mono">
            Collector: Zero-Paid-API Playwright Snapshot · Topic: &ldquo;{adQuery}&rdquo; → Hook
            clusters extracted + landing-page CTA diff ready.
          </div>
        </div>
      )}

      {station.id === "krayproof" && (
        <div className="space-y-2.5 text-xs">
          <div className="flex gap-2">
            {(["mobile", "desktop"] as const).map((vp) => (
              <button
                key={vp}
                type="button"
                onClick={() => setQaViewport(vp)}
                className={`rounded-full border px-3 py-1 capitalize ${
                  qaViewport === vp ? btnActive : btnBase
                }`}
              >
                {vp} 25-Pt Audit
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-2.5 font-mono">
            {qaViewport === "mobile"
              ? "390×844 Check: Sticky ATC visibility, UPI intent handoff, coupon error clarity, zero horizontal overflow."
              : "1440×900 Check: Cart drawer latency, shipping-threshold sync, COD/prepaid toggle state, checkout console errors."}
          </div>
        </div>
      )}

      {station.id === "divya" && (
        <div className="space-y-2.5 text-xs">
          <div className="flex gap-2">
            {(["bridge", "fallback"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setAndroidMode(m)}
                className={`rounded-full border px-3 py-1 ${androidMode === m ? btnActive : btnBase}`}
              >
                {m === "bridge" ? "ADB + Termux Bridge" : "Offline Local Fallback"}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-2.5 font-mono">
            {androidMode === "bridge"
              ? "Android 11 / 4GB RAM Guard: Wake-lock keepalive + bounded tool-call queue + structured screenshot inspection."
              : "Zero-Network Mode: Local Termux command queue paused cleanly with deterministic retry backoff."}
          </div>
        </div>
      )}

      {station.id === "ai-mansion" && (
        <div className="space-y-2.5 text-xs">
          <div className="flex gap-2">
            {(["studio", "loft"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setRoomPreset(p)}
                className={`rounded-full border px-3 py-1 capitalize ${
                  roomPreset === p ? btnActive : btnBase
                }`}
              >
                {p} Spatial Preset
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-2.5 font-mono">
            {roomPreset === "studio"
              ? "Three.js Scene Graph: Soft HDRI key + orbital camera bounds + low-draw-call architectural mesh."
              : "Loft Preset: Warm grazing rim light + glass reflection pass + clamped DPR ≤ 2."}
          </div>
        </div>
      )}

      {station.id === "news-pulse" && (
        <div className="space-y-2.5 text-xs">
          <div className="flex gap-2">
            {(["high", "all"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setPulseFilter(f)}
                className={`rounded-full border px-3 py-1 ${pulseFilter === f ? btnActive : btnBase}`}
              >
                {f === "high" ? "High-Signal Only" : "Full Feed Stream"}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-2.5 font-mono">
            {pulseFilter === "high"
              ? "Deduplicated clusters: Primary sources surfaced, duplicate wire syndications collapsed."
              : "Raw stream view: Multi-source ingestion timestamps normalized to UTC + IST."}
          </div>
        </div>
      )}

      {station.id === "hanovia" && (
        <div className="space-y-2.5 text-xs">
          <div className="flex gap-2">
            {(["INR", "USD"] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                className={`rounded-full border px-3 py-1 ${currency === c ? btnActive : btnBase}`}
              >
                Display {c}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-2.5 font-mono">
            Storefront State ({currency}): Editorial product gallery, variant stock guard, and
            one-tap bag drawer synced cleanly.
          </div>
        </div>
      )}

      {station.id === "dev-hermes" && (
        <div className="space-y-2.5 text-xs">
          <div className="flex gap-2">
            {[1, 2, 3].map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setSceneBeat(b)}
                className={`rounded-full border px-3 py-1 ${sceneBeat === b ? btnActive : btnBase}`}
              >
                Beat 0{b}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-2.5 font-mono">
            {sceneBeat === 1
              ? "00:00–00:03 Hook Beat: High-contrast 3D visual shift + kinetic speech-aligned caption."
              : sceneBeat === 2
              ? "00:03–00:48 Retention Engine: 3-second visual rhythm + -15 LUFS mastered voiceover."
              : "00:48–00:54 Stealth Loop: Clean silence drop + seamless narrative handoff."}
          </div>
        </div>
      )}

      {station.id === "hackaverse" && (
        <div className="space-y-2.5 text-xs">
          <div className="flex gap-2">
            {(["audit", "finals"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setWaveStage(s)}
                className={`rounded-full border px-3 py-1 capitalize ${
                  waveStage === s ? btnActive : btnBase
                }`}
              >
                {s} Mode
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-2.5 font-mono">
            {waveStage === "finals"
              ? "Hackaverse Wave 6 Finals: Live end-to-end demo path hardened for judge stress-testing."
              : "Pre-Pitch Audit: Fallbacks verified for unstable venue Wi-Fi and cold-start latency."}
          </div>
        </div>
      )}

      {station.id === "team-chetak" && (
        <div className="space-y-2.5 text-xs">
          <div className="flex gap-2">
            {(["ingest", "relay"] as const).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setChetakNode(n)}
                className={`rounded-full border px-3 py-1 capitalize ${
                  chetakNode === n ? btnActive : btnBase
                }`}
              >
                {n} Pipeline
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-2.5 font-mono">
            {chetakNode === "relay"
              ? "Autonomous Relay: Deterministic event routing with explicit human-in-the-loop checkpoints."
              : "Telemetry Ingest: Schema-validated payloads logged for reproducible debugging."}
          </div>
        </div>
      )}

      {station.id === "yogesh-ssc" && (
        <div className="space-y-2.5 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {SSC_STUDY_MODES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setSscMode(m)}
                className={`rounded-full border px-2.5 py-1 font-mono text-[10px] ${
                  sscMode === m ? btnActive : btnBase
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-2.5 font-mono">
            Active CBT Drill: {sscMode} · Bilingual toggle + negative-marking simulation + mistake
            re-queue active.
          </div>
        </div>
      )}

      {station.id === "defence-edu" && (
        <div className="space-y-2.5 text-xs">
          <div className="flex gap-2">
            {(["nda", "async"] as const).map((tr) => (
              <button
                key={tr}
                type="button"
                onClick={() => setDefenceTrack(tr)}
                className={`rounded-full border px-3 py-1 ${
                  defenceTrack === tr ? btnActive : btnBase
                }`}
              >
                {tr === "nda" ? "NDA / SSB Track" : "Async Execution"}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-2.5 font-mono">
            {defenceTrack === "nda"
              ? "3× UPSC NDA Written Qualified · Separate SSB interview attempts across Naval / Services boards."
              : "Operating Discipline: Build → test → audit → prove → improve across remote async sprints."}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectSimModal({
  station,
  theme,
  onClose,
}: ProjectSimModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!station) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      prevFocus?.focus();
    };
  }, [station, onClose]);

  if (!station) return null;

  const isLight = theme === "light";
  const githubHref = safeHref(station.githubUrl);
  const liveHref = safeHref(station.liveUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-md sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="station-modal-title"
        className={`relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border p-5 shadow-2xl sm:p-7 ${
          isLight
            ? "border-slate-900/15 bg-white text-slate-900"
            : "border-white/15 bg-slate-950 text-slate-100"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              {station.code} · {station.category}
            </div>
            <h2 id="station-modal-title" className="mt-1 font-display text-2xl sm:text-3xl">
              {station.title}
            </h2>
            <p className={`mt-1 text-sm ${isLight ? "text-slate-600" : "text-slate-300"}`}>
              {station.tagline}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close station details"
            className={`rounded-full border p-2 transition ${
              isLight
                ? "border-slate-900/15 hover:bg-slate-100"
                : "border-white/15 hover:bg-white/10"
            }`}
          >
            <IconX />
          </button>
        </div>

        <p className={`mt-4 text-sm leading-relaxed ${isLight ? "text-slate-700" : "text-slate-300"}`}>
          {station.summary}
        </p>

        {/* Verified Metrics */}
        {station.metrics.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {station.metrics.map((m) => (
              <div
                key={m.label}
                className={`rounded-2xl border p-3 ${
                  isLight ? "border-slate-900/10 bg-slate-50" : "border-white/10 bg-white/5"
                }`}
              >
                <div className="font-mono text-[10px] uppercase tracking-wider opacity-65">
                  {m.label}
                </div>
                <div className="mt-1 text-sm font-semibold">{m.value}</div>
              </div>
            ))}
          </div>
        )}

        {/* Interactive Mini-Simulation */}
        <div className="mt-5">
          <StationMiniSimulation station={station} isLight={isLight} />
        </div>

        {/* Engineering Proof Breakdown */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div
            className={`rounded-2xl border p-3.5 ${
              isLight ? "border-slate-900/10 bg-slate-50" : "border-white/10 bg-white/5"
            }`}
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-400">
              Problem
            </div>
            <p className="mt-1.5 text-xs leading-relaxed opacity-85">{station.problem}</p>
          </div>
          <div
            className={`rounded-2xl border p-3.5 ${
              isLight ? "border-slate-900/10 bg-slate-50" : "border-white/10 bg-white/5"
            }`}
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-400">
              What I Built
            </div>
            <p className="mt-1.5 text-xs leading-relaxed opacity-85">{station.built}</p>
          </div>
          <div
            className={`rounded-2xl border p-3.5 sm:col-span-2 ${
              isLight ? "border-amber-500/25 bg-amber-50/70" : "border-amber-400/20 bg-amber-500/5"
            }`}
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-400">
              What Broke → How I Fixed It
            </div>
            <p className="mt-1.5 text-xs leading-relaxed opacity-90">
              <strong>Broke:</strong> {station.whatBroke}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed opacity-90">
              <strong>Fixed:</strong> {station.howFixed}
            </p>
          </div>
        </div>

        {/* Stack + External Links */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {station.stack.map((tech) => (
              <span
                key={tech}
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                  isLight ? "border-slate-900/10 bg-slate-100" : "border-white/15 bg-white/5"
                }`}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {githubHref && (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/50 bg-sky-500/15 px-3.5 py-1.5 text-xs font-medium text-sky-400 hover:bg-sky-500/25"
              >
                GitHub <IconExternal />
              </a>
            )}
            {liveHref && (
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400"
              >
                Live Link <IconExternal />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
