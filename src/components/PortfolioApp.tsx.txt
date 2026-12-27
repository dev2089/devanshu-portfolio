"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import {
  PROFILE,
  STATIONS,
  type AudienceMode,
  type FreqMode,
  type MaterialMode,
  type PortfolioStation,
  type ThemeMode,
} from "@/data/portfolio";
import { audioEngine } from "@/lib/audioEngine";
import LiquidRibbonCanvas from "@/components/LiquidRibbonCanvas";
import ProjectSimModal from "@/components/ProjectSimModal";
import RecruiterFastModal from "@/components/RecruiterFastModal";

const FreeRoamWorld = dynamic(() => import("@/components/FreeRoamWorld"), {
  ssr: false,
  loading: () => (
    <div className="flex h-screen w-full items-center justify-center bg-slate-950 font-mono text-xs uppercase tracking-[0.24em] text-sky-300">
      Initializing 3D Archipelago…
    </div>
  ),
});

export default function PortfolioApp() {
  const [bootProgress, setBootProgress] = useState(0);
  const [bootDone, setBootDone] = useState(false);
  const [inWorld, setInWorld] = useState(false);

  const [audience, setAudience] = useState<AudienceMode>("engineering");
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [material, setMaterial] = useState<MaterialMode>("titanium");
  const [freq, setFreq] = useState<FreqMode>(528);
  const [audioActive, setAudioActive] = useState(false);

  const [normalOpen, setNormalOpen] = useState(false);
  const [selectedStation, setSelectedStation] = useState<PortfolioStation | null>(null);

  // Hydrate saved theme/material preferences + handle /?view=fast error recovery
  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem("dev2089_theme");
      if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
      const savedMat = window.localStorage.getItem("dev2089_material");
      if (savedMat === "glass" || savedMat === "titanium") setMaterial(savedMat);

      const params = new URLSearchParams(window.location.search);
      if (params.get("view") === "fast") {
        setBootDone(true);
        setNormalOpen(true);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("dev2089_theme", theme);
      window.localStorage.setItem("dev2089_material", material);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme, material]);

  // Subscribe to audio engine state
  useEffect(() => {
    const unsub = audioEngine.onStateChange((playing) => {
      setAudioActive(playing);
    });
    return () => {
      unsub();
      audioEngine.stop();
    };
  }, []);

  // 1.25s Cinematic Boot Loader with Escape skip
  useEffect(() => {
    if (bootDone) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setBootProgress(100);
      setBootDone(true);
      return;
    }

    const start = performance.now();
    const duration = 1250;
    let rafId = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setBootProgress(pct);
      if (pct >= 100) {
        setBootDone(true);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setBootProgress(100);
        setBootDone(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKey);
    };
  }, [bootDone]);

  const toggleAudio = async () => {
    if (audioActive) {
      audioEngine.stop();
      setAudioActive(false);
    } else {
      const ok = await audioEngine.start(freq);
      setAudioActive(ok);
    }
  };

  const toggleFreq = () => {
    const next: FreqMode = freq === 528 ? 432 : 528;
    setFreq(next);
    if (audioActive) {
      audioEngine.setFrequency(next);
    }
  };

  const isLight = theme === "light";
  const modalOpen = normalOpen || selectedStation !== null;

  const dockClass = isLight
    ? "border-slate-900/15 bg-white/80 text-slate-900 shadow-lg shadow-sky-900/5"
    : "border-white/15 bg-slate-950/75 text-slate-100 shadow-2xl shadow-black/40";

  const pillBtn = isLight
    ? "border-slate-900/15 bg-slate-900/5 text-slate-800 hover:border-sky-500"
    : "border-white/15 bg-white/5 text-slate-200 hover:border-sky-400";

  const featuredStations = STATIONS.filter((st) =>
    audience === "devrayog"
      ? st.audienceFocus === "devrayog" || st.audienceFocus === "both"
      : st.audienceFocus === "engineering" || st.audienceFocus === "both"
  ).slice(0, 4);

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${
        isLight ? "bg-slate-50 text-slate-900" : "bg-slate-950 text-slate-100"
      }`}
    >
      {/* 1.25s Cinematic Boot Loader */}
      {!bootDone && (
        <div
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-6 transition-colors ${
            isLight ? "bg-slate-50 text-slate-900" : "bg-slate-950 text-slate-100"
          }`}
        >
          <div className="font-mono text-xs uppercase tracking-[0.28em] text-sky-400">
            DEVANSHU SHARMA · {PROFILE.handle}
          </div>
          <div className="mt-4 font-display text-5xl tabular-nums sm:text-6xl">
            {bootProgress}%
          </div>
          <div className="mt-5 h-1 w-56 overflow-hidden rounded-full bg-slate-500/20">
            <div
              className="h-full bg-sky-400 transition-all duration-75"
              style={{ width: `${bootProgress}%` }}
            />
          </div>
          <button
            type="button"
            onClick={() => setBootDone(true)}
            className="mt-6 rounded-full border border-sky-400/40 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-sky-400 hover:bg-sky-400/10"
          >
            Skip [Esc]
          </button>
        </div>
      )}

      {/* Living Pill / Floating Top Dock (360px-safe, zero horizontal overflow) */}
      <header className="pointer-events-none fixed inset-x-0 top-3 z-30 flex justify-center px-2 sm:px-4">
        <nav
          aria-label="Global portfolio controls"
          className={`pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border px-2.5 py-1.5 backdrop-blur-xl sm:gap-2 sm:px-3.5 ${dockClass}`}
        >
          <button
            type="button"
            onClick={() => setTheme(isLight ? "dark" : "light")}
            className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${pillBtn}`}
          >
            {isLight ? "Light" : "Dark"}
          </button>

          <button
            type="button"
            onClick={() => setMaterial(material === "titanium" ? "glass" : "titanium")}
            className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${pillBtn}`}
          >
            {material === "titanium" ? "Titanium" : "Glass"}
          </button>

          <button
            type="button"
            onClick={toggleAudio}
            aria-pressed={audioActive}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
              audioActive ? "border-sky-400 bg-sky-500 text-slate-950" : pillBtn
            }`}
          >
            <span className={`eq-bars ${audioActive ? "on" : ""}`} aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span>{audioActive ? "Audio On" : "Audio"}</span>
          </button>

          <button
            type="button"
            onClick={toggleFreq}
            className={`rounded-full border px-2 py-1 font-mono text-[10px] transition ${pillBtn}`}
            title="Switch harmonic resonance frequency"
          >
            {freq}Hz
          </button>

          <button
            type="button"
            onClick={() => setNormalOpen(true)}
            className="rounded-full bg-sky-500 px-3 py-1 text-[11px] font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            Normal View
          </button>
        </nav>
      </header>

      {/* Main View: Pre-Entry Stage OR Playable 3D World */}
      {inWorld ? (
        <FreeRoamWorld
          theme={theme}
          material={material}
          audience={audience}
          paused={modalOpen}
          audioActive={audioActive}
          getAudioPulse={() => audioEngine.getPulse()}
          onInspectStation={(st) => setSelectedStation(st)}
          onOpenNormalView={() => setNormalOpen(true)}
          onExitWorld={() => setInWorld(false)}
        />
      ) : (
        <section className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden">
          <LiquidRibbonCanvas
            theme={theme}
            material={material}
            audioActive={audioActive}
            paused={modalOpen}
            getAudioPulse={() => audioEngine.getPulse()}
          />

          <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 pb-12 pt-24 sm:px-8">
            {/* Equal First-5-Second Audience Toggle */}
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <div
                role="tablist"
                aria-label="Portfolio focus mode"
                className={`inline-flex max-w-full rounded-full border p-1 backdrop-blur-xl ${dockClass}`}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={audience === "engineering"}
                  onClick={() => setAudience("engineering")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    audience === "engineering"
                      ? "bg-sky-500 text-slate-950"
                      : isLight
                      ? "text-slate-700 hover:text-slate-950"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  Engineering Proof
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={audience === "devrayog"}
                  onClick={() => setAudience("devrayog")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    audience === "devrayog"
                      ? "bg-sky-500 text-slate-950"
                      : isLight
                      ? "text-slate-700 hover:text-slate-950"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  DEVRAYOG Studio
                </button>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-400">
                12 Verified Stations
              </span>
            </div>

            <h1 className="max-w-3xl font-display text-4xl leading-[1.06] tracking-tight sm:text-6xl">
              {PROFILE.name}
            </h1>

            <p
              className={`mt-3 max-w-2xl text-base leading-relaxed sm:text-lg ${
                isLight ? "text-slate-700" : "text-slate-200"
              }`}
            >
              {audience === "engineering" ? PROFILE.headlineEngineering : PROFILE.headlineDevrayog}
            </p>

            <p
              className={`mt-2 font-mono text-xs tracking-wide ${
                isLight ? "text-slate-600" : "text-slate-400"
              }`}
            >
              {PROFILE.motto} · {PROFILE.backbone}
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setInWorld(true)}
                className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/25 transition hover:scale-[1.02] hover:bg-sky-400"
              >
                Enter 3D World →
              </button>
              <button
                type="button"
                onClick={() => setNormalOpen(true)}
                className={`rounded-full border px-5 py-3 text-sm font-medium backdrop-blur-md transition hover:border-sky-400 ${dockClass}`}
              >
                Read Fast Normal View
              </button>
            </div>

            {/* Featured Station Preview Cards */}
            <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {featuredStations.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setSelectedStation(st)}
                  className={`group rounded-2xl border p-4 text-left backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-sky-400 ${dockClass}`}
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-400">
                    {st.code}
                  </div>
                  <div className="mt-1 text-sm font-semibold group-hover:text-sky-400">
                    {st.title}
                  </div>
                  <p
                    className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${
                      isLight ? "text-slate-600" : "text-slate-300"
                    }`}
                  >
                    {st.tagline}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Station Detail & Interactive Simulation Modal */}
      <ProjectSimModal
        station={selectedStation}
        theme={theme}
        onClose={() => setSelectedStation(null)}
      />

      {/* Recruiter / Client Fast Normal View Modal */}
      <RecruiterFastModal
        open={normalOpen}
        theme={theme}
        audience={audience}
        onClose={() => setNormalOpen(false)}
        onSelectStation={(st) => {
          setNormalOpen(false);
          setSelectedStation(st);
        }}
      />
    </main>
  );
}
