"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import {
  CERTIFICATIONS,
  DEVRAYOG_SERVICES,
  DOSSIER_TIMELINE,
  IDENTITY,
  PROJECTS,
  STACK_GROUPS,
  type PortfolioMode,
  type ProjectCaseStudy,
} from "@/data/portfolio";
import { GyroCanvas } from "@/components/GyroCanvas";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";

export function PortfolioShell() {
  const searchParams = useSearchParams();
  const initialMode: PortfolioMode =
    searchParams.get("mode") === "devrayog" ? "devrayog" : "engineering";

  const [mode, setMode] = useState<PortfolioMode>(initialMode);
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);
  const [copiedToast, setCopiedToast] = useState(false);

  useEffect(() => {
    const paramMode = searchParams.get("mode");
    if (paramMode === "devrayog" || paramMode === "engineering") {
      setMode(paramMode);
    }
  }, [searchParams]);

  const handleModeChange = useCallback((nextMode: PortfolioMode) => {
    setMode(nextMode);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("mode", nextMode);
      window.history.replaceState({}, "", url.toString());
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopiedToast(true);
      window.setTimeout(() => setCopiedToast(false), 2600);
    } catch {
      window.location.href = `mailto:${IDENTITY.email}`;
    }
  }, []);

  return (
    <div className="min-h-screen bg-paper text-obsidian">
      <header className="sticky top-0 z-30 border-b border-hairline bg-paper/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#top" className="flex items-baseline gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal">
            <span className="font-serif text-xl tracking-tight text-obsidian sm:text-2xl">{IDENTITY.name}</span>
            <span className="hidden font-mono text-xs text-slateink sm:inline">· New Delhi &amp; Rajasthan</span>
          </a>
          <div role="tablist" aria-label="Portfolio audience mode" className="inline-flex rounded-sm border border-hairline bg-linen p-0.5">
            <button type="button" role="tab" aria-selected={mode === "engineering"} onClick={() => handleModeChange("engineering")} className={`btn-tactile min-h-[40px] px-3.5 text-xs font-medium sm:px-4 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${mode === "engineering" ? "bg-obsidian text-paper" : "text-slateink"}`}>
              Engineering
            </button>
            <button type="button" role="tab" aria-selected={mode === "devrayog"} onClick={() => handleModeChange("devrayog")} className={`btn-tactile min-h-[40px] px-3.5 text-xs font-medium sm:px-4 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${mode === "devrayog" ? "bg-signal text-paper" : "text-slateink"}`}>
              DEVRAYOG Studio
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-5 sm:px-8">
        <section className="grid grid-cols-1 items-center gap-10 border-b border-hairline py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-slateink tabular-nums">
              {mode === "engineering" ? "01 / PROOF-OF-WORK ENGINEERING LEDGER · ⚡🛠🎯" : "02 / DEVRAYOG SETU LAB · TECHNICAL SERVICES · ⚡🛠🎯"}
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.03] tracking-tight text-obsidian sm:text-6xl lg:text-[68px]">
              {mode === "engineering" ? "Systems built under discipline, verified by tests." : "Proof-first audits, pure-code 3D media, and web builds."}
            </h1>
            <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-slateink sm:text-lg">
              {mode === "engineering" ? `${IDENTITY.tagline} ${IDENTITY.ethos}` : "DEVRAYOG is my independent studio umbrella—delivering live-browser Indian D2C checkout audits (KrayProof), zero-AI-video-model 3D production, and PRD-first Next.js engineering asynchronously."}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {mode === "engineering" ? (
                <>
                  <a href="#proof-ledger" className="btn-tactile btn-primary-signal inline-flex min-h-[44px] items-center gap-2 bg-signal px-5 py-2.5 text-sm font-medium text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-obsidian">
                    Inspect proof ledger
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button type="button" onClick={() => handleModeChange("devrayog")} className="btn-tactile btn-secondary-ink inline-flex min-h-[44px] items-center gap-2 border border-obsidian px-5 py-2.5 text-sm font-medium text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal">
                    Explore DEVRAYOG services
                  </button>
                </>
              ) : (
                <>
                  <a href={`mailto:${IDENTITY.email}?subject=${encodeURIComponent("DEVRAYOG Async Project / Audit Brief")}`} className="btn-tactile btn-primary-signal inline-flex min-h-[44px] items-center gap-2 bg-signal px-5 py-2.5 text-sm font-medium text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-obsidian">
                    Send async project brief
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button type="button" onClick={() => handleModeChange("engineering")} className="btn-tactile btn-secondary-ink inline-flex min-h-[44px] items-center gap-2 border border-obsidian px-5 py-2.5 text-sm font-medium text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal">
                    View engineering proof
                  </button>
                </>
              )}
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-hairline pt-6">
              <div><dt className="text-xs text-slateink">Verified Tests</dt><dd className="mt-1 font-mono text-lg font-medium text-obsidian tabular-nums sm:text-xl">393+</dd></div>
              <div><dt className="text-xs text-slateink">NDA Written</dt><dd className="mt-1 font-mono text-lg font-medium text-obsidian tabular-nums sm:text-xl">3× Cleared</dd></div>
              <div><dt className="text-xs text-slateink">Operating Mode</dt><dd className="mt-1 font-mono text-lg font-medium text-obsidian sm:text-xl">100% Async</dd></div>
            </dl>
          </div>
          <div className="lg:col-span-5">
            <div className="relative h-[340px] w-full border border-hairline bg-linen/50 sm:h-[420px]">
              <GyroCanvas mode={mode} />
            </div>
          </div>
        </section>

        {mode === "engineering" ? (
          <section id="proof-ledger" className="border-b border-hairline py-14 sm:py-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-serif text-3xl tracking-tight text-obsidian sm:text-4xl">Proof-of-Work Ledger</h2>
                <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-slateink">Six shipped systems with verifiable test counts, latency benchmarks, and candid engineering self-audits. Select any row to open the full technical dossier.</p>
              </div>
              <span className="font-mono text-xs text-slateink tabular-nums">{PROJECTS.length} VERIFIED RELEASES</span>
            </div>
            <div className="mt-8 border-t border-hairline">
              {PROJECTS.map((project) => (
                <button key={project.id} type="button" onClick={() => setSelectedProject(project)} className="ledger-row group grid w-full grid-cols-1 items-baseline gap-2 border-b border-hairline px-2 py-5 text-left focus-visible:bg-linen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-signal sm:grid-cols-12 sm:gap-4 sm:px-3">
                  <span className="font-mono text-xs text-slateink tabular-nums sm:col-span-1">{project.index}</span>
                  <div className="sm:col-span-4">
                    <span className="font-serif text-2xl text-obsidian">{project.title}</span>
                    <span className="mt-0.5 block font-mono text-xs text-slateink">{project.category}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-slateink sm:col-span-4">{project.oneLiner}</p>
                  <div className="mt-2 flex items-center justify-between gap-3 sm:col-span-3 sm:mt-0 sm:justify-end">
                    <span className="font-mono text-xs font-medium text-obsidian tabular-nums">{project.headlineMetric}</span>
                    <ArrowRight className="ledger-arrow h-4 w-4 shrink-0 text-slateink" aria-hidden="true" />
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {STACK_GROUPS.map((group) => (
                <div key={group.label} className="border-t border-hairline pt-4">
                  <h3 className="font-mono text-xs font-medium text-slateink">{group.label}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-obsidian">{group.items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section id="devrayog-services" className="border-b border-hairline py-14 sm:py-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-serif text-3xl tracking-tight text-obsidian sm:text-4xl">DEVRAYOG Technical Services</h2>
                <p className="mt-2 max-w-[64ch] text-sm leading-relaxed text-slateink">Three focused capabilities operated under Devrayog Setu Lab. Every engagement starts with written scope, verifiable proof artifacts, and zero discovery calls.</p>
              </div>
              <span className="font-mono text-xs text-slateink">CUSTOM SCOPE · ASYNC DELIVERY</span>
            </div>
            <div className="mt-8 space-y-6">
              {DEVRAYOG_SERVICES.map((service) => (
                <article key={service.id} className="grid grid-cols-1 gap-6 border border-hairline bg-linen/45 p-6 sm:p-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3 font-mono text-xs text-slateink tabular-nums">
                      <span>{service.index}</span><span aria-hidden="true">/</span><span>{service.unit}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-3xl leading-tight text-obsidian">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slateink">{service.summary}</p>
                  </div>
                  <div className="flex flex-col justify-between gap-6 border-t border-hairline pt-5 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <div>
                      <h4 className="font-mono text-xs font-medium text-slateink">Concrete Deliverables</h4>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-obsidian">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-4">
                      {service.proofReference.url && (
                        <a href={service.proofReference.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-mono text-xs text-obsidian underline decoration-hairline underline-offset-4 hover:decoration-signal">
                          <span>{service.proofReference.label}:</span>
                          <span className="text-signal">{service.proofReference.detail}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <a href={`mailto:${IDENTITY.email}?subject=${encodeURIComponent(service.ctaSubject)}`} className="btn-tactile btn-secondary-ink inline-flex min-h-[44px] items-center gap-2 border border-obsidian px-4 py-2 text-xs font-medium text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal">
                        {service.ctaLabel}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section id="dossier" className="border-b border-hairline py-14 sm:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-3xl tracking-tight text-obsidian sm:text-4xl">Defence &amp; Academic Dossier</h2>
              <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-slateink">Engineering discipline shaped by national defence preparation, science fundamentals, and grassroots operations.</p>
            </div>
            <div className="space-y-8 lg:col-span-8">
              {DOSSIER_TIMELINE.map((item) => (
                <div key={item.title} className="grid grid-cols-1 gap-2 border-t border-hairline pt-5 sm:grid-cols-12 sm:gap-4">
                  <div className="font-mono text-xs text-slateink tabular-nums sm:col-span-3">{item.period}</div>
                  <div className="sm:col-span-9">
                    <h3 className="font-serif text-2xl text-obsidian">{item.title}</h3>
                    <p className="mt-0.5 font-mono text-xs text-signal">{item.organization}</p>
                    <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-slateink">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-14 border-t border-hairline pt-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-mono text-xs font-medium text-slateink">Verified Certifications &amp; Job Simulations (2026)</h3>
              <span className="font-mono text-xs text-slateink tabular-nums">{CERTIFICATIONS.length} COMPLETED</span>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {CERTIFICATIONS.map((cert) => (
                <div key={`${cert.issuer}-${cert.title}`} className="flex items-baseline justify-between gap-3 border-b border-hairline pb-3">
                  <div>
                    <p className="text-sm font-medium text-obsidian">{cert.title}</p>
                    <p className="mt-0.5 font-mono text-xs text-slateink">{cert.issuer}</p>
                  </div>
                  <span className="font-mono text-xs text-slateink tabular-nums">{cert.year}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-signal">ASYNC-FIRST COMMUNICATION</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight text-obsidian sm:text-5xl">Send the brief, role, or bug report directly.</h2>
            <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-slateink">No calendar links or discovery calls. Write with the problem, repository, or storefront URL and I will respond with concrete notes.</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={`mailto:${IDENTITY.email}`} className="btn-tactile btn-primary-signal inline-flex min-h-[44px] items-center gap-2 bg-signal px-5 py-2.5 text-sm font-medium text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-obsidian">
                <Mail className="h-4 w-4" aria-hidden="true" />
                {IDENTITY.email}
              </a>
              <button type="button" onClick={handleCopyEmail} className="btn-tactile btn-secondary-ink inline-flex min-h-[44px] items-center gap-2 border border-obsidian px-4 py-2.5 text-sm font-medium text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal">
                {copiedToast ? (<><Check className="h-4 w-4 text-signal" aria-hidden="true" />Email copied</>) : (<><Copy className="h-4 w-4" aria-hidden="true" />Copy email</>)}
              </button>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-6 border-t border-hairline pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <h3 className="font-mono text-xs font-medium text-slateink">Verified Profiles</h3>
              <ul className="mt-4 space-y-2.5">
                {IDENTITY.socials.map((social) => (
                  <li key={social.label}>
                    <a href={social.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border-b border-hairline pb-2 text-sm text-obsidian hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal">
                      <span>{social.label}</span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slateink">{social.handle}<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="font-mono text-xs text-slateink">© {new Date().getFullYear()} {IDENTITY.name} · Built with Next.js, Three.js &amp; verified proof.</p>
          </div>
        </div>
      </footer>

      {copiedToast && (
        <div role="status" aria-live="polite" className="animate-toast-in fixed bottom-5 right-5 z-50 border border-obsidian bg-obsidian px-4 py-2.5 font-mono text-xs text-paper shadow-lg">
          Email copied — {IDENTITY.email}
        </div>
      )}
      <CaseStudyDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
