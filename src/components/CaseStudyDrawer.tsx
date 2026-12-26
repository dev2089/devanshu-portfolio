"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectCaseStudy } from "@/data/portfolio";

interface CaseStudyDrawerProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-labelledby="case-study-drawer-title">
      <div className="animate-backdrop-in fixed inset-0 bg-obsidian/35 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
      <aside className="animate-drawer-in relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-hairline bg-paper text-obsidian shadow-[-16px_0_48px_rgba(20,20,19,0.12)]">
        <div className="flex items-center justify-between border-b border-hairline px-6 py-5 sm:px-8">
          <div className="flex items-center gap-3 font-mono text-xs text-slateink tabular-nums">
            <span>DOSSIER {project.index}</span>
            <span aria-hidden="true">/</span>
            <span>{project.category}</span>
          </div>
          <button ref={closeButtonRef} type="button" onClick={onClose} aria-label="Close case study drawer" className="btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-sm border border-hairline bg-paper text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="case-study-drawer-title" className="font-serif text-4xl leading-[1.05] tracking-tight text-obsidian sm:text-5xl">{project.title}</h2>
            <span className="font-mono text-xs text-slateink tabular-nums">{project.year}</span>
          </div>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slateink">{project.oneLiner}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="border border-hairline bg-linen px-2.5 py-1 font-mono text-xs text-obsidian">{tech}</span>
            ))}
          </div>
          <section className="mt-8 border-t border-hairline pt-6">
            <h3 className="font-mono text-xs font-medium text-slateink">Verified Proof</h3>
            <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
              {project.verifiedProof.map((metric) => (
                <div key={metric.label} className="border-l border-hairline pl-3">
                  <dt className="text-xs text-slateink">{metric.label}</dt>
                  <dd className="mt-1 font-mono text-sm font-medium text-obsidian tabular-nums">{metric.value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="mt-8 border-t border-hairline pt-6">
            <h3 className="font-mono text-xs font-medium text-slateink">Problem</h3>
            <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-obsidian">{project.problem}</p>
          </section>
          <section className="mt-8 border-t border-hairline pt-6">
            <h3 className="font-mono text-xs font-medium text-slateink">System Architecture</h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-obsidian">
              {project.architecture.map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="mt-8 border-t border-hairline bg-linen/70 p-5">
            <h3 className="font-mono text-xs font-medium text-signal">Engineering Self-Audit</h3>
            <p className="mt-2 text-sm leading-relaxed text-obsidian">{project.selfAudit}</p>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-paper px-6 py-4 sm:px-8">
          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-tactile btn-primary-signal inline-flex min-h-[44px] items-center gap-2 bg-signal px-5 py-2.5 text-sm font-medium text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-obsidian">
                Open live deployment
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-tactile btn-secondary-ink inline-flex min-h-[44px] items-center gap-2 border border-obsidian px-5 py-2.5 text-sm font-medium text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal">
                Inspect repository
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
          <button type="button" onClick={onClose} className="btn-tactile min-h-[44px] px-3 text-sm text-slateink underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal">
            Back to ledger
          </button>
        </div>
      </aside>
    </div>
  );
}
