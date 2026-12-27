"use client";

import { useEffect, useRef, useState } from "react";
import {
  CREDENTIALS,
  PROFILE,
  STATIONS,
  type AudienceMode,
  type PortfolioStation,
  type ThemeMode,
} from "@/data/portfolio";
import { IconCheck, IconCopy, IconExternal, IconX, safeHref } from "@/components/Icons";

interface RecruiterFastModalProps {
  open: boolean;
  theme: ThemeMode;
  audience: AudienceMode;
  onClose: () => void;
  onSelectStation: (station: PortfolioStation) => void;
}

export default function RecruiterFastModal({
  open,
  theme,
  audience,
  onClose,
  onSelectStation,
}: RecruiterFastModalProps) {
  const [filter, setFilter] = useState<"all" | "engineering" | "devrayog">("all");
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    setFilter(audience === "devrayog" ? "devrayog" : "all");
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
  }, [open, audience, onClose]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!open) return null;

  const isLight = theme === "light";
  const panelCls = isLight
    ? "bg-white/95 text-slate-900 border-slate-900/15"
    : "bg-[#090d18]/95 text-slate-100 border-white/15";
  const cardCls = isLight
    ? "bg-slate-50 border-slate-900/10"
    : "bg-white/5 border-white/10";
  const subtleCls = isLight ? "text-slate-600" : "text-slate-300";
  const pillIdle = isLight
    ? "border-slate-900/15 text-slate-700 hover:bg-slate-100"
    : "border-white/15 text-slate-300 hover:bg-white/10";
  const pillActive = isLight
    ? "bg-slate-900 text-white border-slate-900"
    : "bg-sky-400 text-slate-950 border-sky-400";

  const filtered = STATIONS.filter((st) => {
    if (filter === "all") return true;
    return st.audienceFocus === "both" || st.audienceFocus === filter;
  });

  const mailHref = safeHref(`mailto:${PROFILE.email}`);
  const ghHref = safeHref(PROFILE.github);
  const liHref = safeHref(PROFILE.linkedin);
  const ytHref = safeHref(PROFILE.youtube);
  const igHref = safeHref(PROFILE.instagram);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const ta = document.createElement("textarea");
        ta.value = PROFILE.email;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (!ok) throw new Error("Copy failed");
      }
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fast-view-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className={`relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border shadow-2xl ${panelCls}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-7 ${
            isLight ? "border-slate-900/10" : "border-white/10"
          }`}
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-500">
              Normal View · Fast Recruiter &amp; Founder Index
            </p>
            <h2 id="fast-view-title" className="font-display text-2xl font-semibold sm:text-3xl">
              {PROFILE.name}{" "}
              <span className={`text-base font-normal ${subtleCls}`}>({PROFILE.handle})</span>
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close Normal View"
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border transition ${pillIdle}`}
          >
            <IconX />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          <div className={`mb-6 rounded-2xl border p-4 sm:p-5 ${cardCls}`}>
            <p className="text-sm font-medium sm:text-base">
              {audience === "devrayog" ? PROFILE.headlineDevrayog : PROFILE.headlineEngineering}
            </p>
            <p className={`mt-1 text-xs sm:text-sm ${subtleCls}`}>
              {PROFILE.locations} · {PROFILE.motto} · {PROFILE.backbone}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition ${pillActive}`}
              >
                {copied ? <IconCheck /> : <IconCopy />}
                <span>{copied ? "Copied Email" : PROFILE.email}</span>
              </button>

              {mailHref && (
                <a
                  href={mailHref}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition ${pillIdle}`}
                >
                  <span>Email Async</span>
                  <IconExternal />
                </a>
              )}

              {ghHref && (
                <a
                  href={ghHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition ${pillIdle}`}
                >
                  <span>GitHub</span>
                  <IconExternal />
                </a>
              )}

              {liHref && (
                <a
                  href={liHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition ${pillIdle}`}
                >
                  <span>LinkedIn</span>
                  <IconExternal />
                </a>
              )}

              {ytHref && (
                <a
                  href={ytHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition ${pillIdle}`}
                >
                  <span>YouTube @Hermesdev8</span>
                  <IconExternal />
                </a>
              )}

              {igHref && (
                <a
                  href={igHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition ${pillIdle}`}
                >
                  <span>Instagram</span>
                  <IconExternal />
                </a>
              )}
            </div>
          </div>

          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-sky-500">
              All 12 Verified Stations ({filtered.length})
            </h3>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter stations">
              {(
                [
                  { id: "all", label: "All 12" },
                  { id: "engineering", label: "Engineering Proof" },
                  { id: "devrayog", label: "DEVRAYOG Studio" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[44px] rounded-full border px-4 text-xs font-medium transition ${
                    filter === tab.id ? pillActive : pillIdle
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filtered.map((st) => {
              const gh = safeHref(st.githubUrl);
              const live = safeHref(st.liveUrl);
              return (
                <article
                  key={st.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 ${cardCls}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-sky-500">
                        {st.code}
                      </span>
                      <span className={`font-mono text-[10px] uppercase tracking-wider ${subtleCls}`}>
                        {st.category}
                      </span>
                    </div>
                    <h4 className="mt-1 text-base font-semibold">{st.title}</h4>
                    <p className={`mt-1 text-xs leading-relaxed ${subtleCls}`}>{st.summary}</p>

                    <div className="mt-3 grid grid-cols-2 gap-1.5">
                      {st.metrics.slice(0, 4).map((m) => (
                        <div
                          key={m.label}
                          className={`rounded-lg border px-2.5 py-1.5 ${
                            isLight
                              ? "border-slate-900/10 bg-white"
                              : "border-white/10 bg-black/30"
                          }`}
                        >
                          <div className={`text-[10px] ${subtleCls}`}>{m.label}</div>
                          <div className="font-mono text-xs font-semibold">{m.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectStation(st)}
                      className={`min-h-[44px] rounded-full border px-3.5 text-xs font-medium transition ${pillActive}`}
                    >
                      Open Interactive Demo
                    </button>
                    {gh && (
                      <a
                        href={gh}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-[44px] items-center gap-1 rounded-full border px-3.5 text-xs font-medium transition ${pillIdle}`}
                      >
                        <span>GitHub</span>
                        <IconExternal />
                      </a>
                    )}
                    {live && (
                      <a
                        href={live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-[44px] items-center gap-1 rounded-full border px-3.5 text-xs font-medium transition ${pillIdle}`}
                      >
                        <span>Live</span>
                        <IconExternal />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
            <section className={`rounded-2xl border p-4 sm:p-5 ${cardCls}`}>
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-sky-500">
                Indian Navy &amp; Defence Track
              </h3>

              <h4 className="mt-3 text-xs font-semibold uppercase tracking-wider">
                NDA Written Qualifications (3×)
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs">
                {CREDENTIALS.ndaWritten.map((item) => (
                  <li key={item.exam} className="flex flex-wrap justify-between gap-1">
                    <span className="font-semibold">{item.exam}</span>
                    <span className={subtleCls}>{item.detail}</span>
                  </li>
                ))}
              </ul>

              <h4 className="mt-4 text-xs font-semibold uppercase tracking-wider">
                SSB Interviews &amp; Board Schedule
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs">
                {CREDENTIALS.ssbTrack.map((item) => (
                  <li key={item.board} className="flex flex-wrap justify-between gap-1">
                    <span className="font-semibold">
                      {item.board} ({item.date})
                    </span>
                    <span className={subtleCls}>{item.outcome}</span>
                  </li>
                ))}
              </ul>

              <h4 className="mt-4 text-xs font-semibold uppercase tracking-wider">
                Athletics, Coaching &amp; Leadership
              </h4>
              <ul className={`mt-2 list-disc space-y-1 pl-4 text-xs ${subtleCls}`}>
                {CREDENTIALS.leadershipAthletics.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className={`rounded-2xl border p-4 sm:p-5 ${cardCls}`}>
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-sky-500">
                Education &amp; Certifications
              </h3>
              <ul className="mt-3 space-y-2.5 text-xs">
                {CREDENTIALS.education.map((edu) => (
                  <li key={edu.title}>
                    <div className="font-semibold">
                      {edu.title} · <span className={subtleCls}>{edu.period}</span>
                    </div>
                    <div className={subtleCls}>
                      {edu.org} — {edu.score}
                    </div>
                  </li>
                ))}
              </ul>

              <h4 className="mt-4 text-xs font-semibold uppercase tracking-wider">
                Verified Certifications ({CREDENTIALS.certifications.length})
              </h4>
              <ul className={`mt-2 list-disc space-y-1 pl-4 text-xs ${subtleCls}`}>
                {CREDENTIALS.certifications.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
