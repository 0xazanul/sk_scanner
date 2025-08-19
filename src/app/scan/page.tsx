"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { BackNav } from "@/components/site/back-nav";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Check, Loader2, ArrowRight } from "lucide-react";

export default function ScanPage() {
  const router = useRouter();
  const params = useSearchParams();
  const target = (params.get("target") || "").trim();
  const discover = params.get("discover") === "1";

  const glueSubdomains = useMemo(
    () => [
      "app.staging.glue.ai",
      "api.staging.glue.ai",
      "staging.glue.ai",
      "app.glue.ai",
      "webflow.glue.ai",
      "docs.glue.ai",
      "status.glue.ai",
      "releases.glue.ai",
      "trust.glue.ai",
      "ph.glue.ai",
      "api2.staging.glue.ai",
      "www.glue.ai",
      "releases-staging.glue.ai",
    ],
    []
  );

  const subdomains = useMemo(() => {
    const isGlue = target.toLowerCase().includes("glue.ai");
    return isGlue ? glueSubdomains : [];
  }, [target, glueSubdomains]);

  const total = subdomains.length;
  const [visibleCount, setVisibleCount] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);

  const reasoning = useMemo(() => {
    const lines: { tag: string; text: string }[] = [
      { tag: "Plan", text: `Understanding scope: \"${target || "(none)"}\"` },
      { tag: "Action", text: "Check DNS delegation and responsiveness" },
      { tag: "Observation", text: "Authoritative servers respond within expected latency" },
      { tag: "Action", text: "Seed candidates from passive DNS and certificate transparency" },
      { tag: "Observation", text: `Initial candidate set prepared (${subdomains.length} hosts)` },
    ];
    const probeOutcomes = [
      "HTTP 200 OK",
      "301 → www.glue.ai",
      "TLS OK, 200",
      "DNS resolved, port closed",
      "200 with CDN",
      "302 → app.glue.ai",
      "Healthy 200",
      "Slight delay, 200",
      "OK (cache)",
      "200 with HSTS",
      "Legacy redirect",
      "200 SPA",
      "200 releases feed",
    ];
    subdomains.forEach((host, idx) => {
      lines.push({ tag: "Found", text: `Candidate discovered: ${host}` });
      lines.push({ tag: "Probe", text: `${host} → ${probeOutcomes[idx % probeOutcomes.length]}` });
    });
    lines.push({ tag: "Note", text: "Noise filtered; wildcard artifacts removed" });
    lines.push({ tag: "Plan", text: "Finalize discovery set and continue to vulnerability checks" });
    return lines;
  }, [target, subdomains]);
  const [visibleReasoning, setVisibleReasoning] = useState(0);
  const logEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!discover) {
      // Skip to results
      const search = new URLSearchParams({ target, discover: "0" });
      router.replace(`/demo?${search.toString()}`);
      return;
    }

    if (total === 0) {
      // Nothing to discover; short delay then continue
      const t = setTimeout(() => {
        const search = new URLSearchParams({ target, discover: "1" });
        router.replace(`/demo?${search.toString()}`);
      }, 900);
      return () => clearTimeout(t);
    }

    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setVisibleCount((c) => Math.min(total, c + 1));
      if (i >= total) {
        clearInterval(interval);
        // brief pause to let the last item render
        setTimeout(() => {
          const search = new URLSearchParams({ target, discover: "1" });
          router.replace(`/demo?${search.toString()}`);
        }, 1200);
      }
    }, 380);

    return () => clearInterval(interval);
  }, [discover, target, total, router]);

  useEffect(() => {
    const startedAt = Date.now();
    const tick = setInterval(() => setElapsedMs(Date.now() - startedAt), 100);
    return () => clearInterval(tick);
  }, []);

  useEffect(() => {
    // Reveal reasoning lines progressively for a human-like trace
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setVisibleReasoning((c) => Math.min(reasoning.length, c + 1));
      if (i >= reasoning.length) clearInterval(t);
    }, 250);
    return () => clearInterval(t);
  }, [reasoning.length]);

  useEffect(() => {
    // Auto-scroll reasoning to the latest line
    logEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [visibleReasoning]);

  const progress = total > 0 ? Math.round((visibleCount / total) * 100) : 35;

  return (
    <div className="min-h-dvh bg-background text-foreground flex flex-col relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-72 md:h-96 md:w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-muted/50 blur-3xl" />
      </div>
      <Header />
      <main className="flex-1 flex items-start justify-center px-5 py-12">
        <div className="w-full max-w-3xl space-y-8">
          <BackNav href="/" label="Back to home" />
          <div className="text-center">
            <h1 className="text-2xl font-medium tracking-tight">Discovering subdomains</h1>
            <div className="mt-2 text-sm text-muted-foreground flex items-center justify-center gap-2">
              <span>Target</span>
              {target ? <Badge variant="secondary">{target}</Badge> : null}
            </div>
          </div>

          <div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-foreground/80 to-foreground/60 transition-[width] duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-2 text-xs text-muted-foreground flex items-center justify-between">
              <span>
                Discovered {Math.min(visibleCount, total)} of {total || "?"}
              </span>
              <span>{Math.max(1, Math.round(elapsedMs / 1000))}s</span>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <section className="md:col-span-2">
              <div className="mb-3 text-xs uppercase tracking-wider text-muted-foreground">Reasoning</div>
              <div className="relative">
                <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
                <ScrollArea className="h-64 pl-4" aria-live="polite">
                  <ul className="space-y-3 text-sm font-mono">
                    {reasoning.slice(0, visibleReasoning).map((r, idx) => (
                      <li
                        key={idx}
                        className="group flex items-start gap-2 animate-[fadeUp_220ms_ease-out_forwards] opacity-0"
                        style={{ animationDelay: `${idx * 60}ms` }}
                      >
                        <ArrowRight className="mt-[2px] h-3.5 w-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
                        <div className="flex-1">
                          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{r.tag}</div>
                          <div className="text-foreground/90 leading-relaxed">{r.text}</div>
                        </div>
                      </li>
                    ))}
                    {visibleReasoning === 0 && (
                      <li className="flex items-center gap-2 text-muted-foreground">
                        <ArrowRight className="h-3.5 w-3.5" />
                        <span>Preparing…</span>
                      </li>
                    )}
                    {visibleReasoning < reasoning.length && (
                      <li className="flex items-center gap-2 text-muted-foreground">
                        <ArrowRight className="h-3.5 w-3.5" />
                        <span className="inline-flex gap-1">
                          <span className="animate-bounce [animation-delay:-0.2s]">.</span>
                          <span className="animate-bounce [animation-delay:0s]">.</span>
                          <span className="animate-bounce [animation-delay:0.2s]">.</span>
                        </span>
                      </li>
                    )}
                    <div ref={logEndRef} />
                  </ul>
                </ScrollArea>
              </div>
            </section>

            <section>
              <div className="mb-3 text-xs uppercase tracking-wider text-muted-foreground">Discovered</div>
              <ScrollArea className="h-64">
                <ul className="text-sm space-y-2">
                  {subdomains.slice(0, visibleCount).map((s, idx) => (
                    <li
                      key={s}
                      className="flex items-center justify-between gap-2 animate-[fadeUp_240ms_ease-out_forwards] opacity-0 will-change-transform"
                      style={{ animationDelay: `${idx * 40}ms` }}
                    >
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-foreground" />
                        <span className="text-foreground/90">{s}</span>
                      </div>
                      <span className="text-[10px] text-muted-foreground">HTTP 200</span>
                    </li>
                  ))}
                  {visibleCount === 0 && (
                    <li className="flex items-center gap-2 text-muted-foreground">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Starting…</span>
                    </li>
                  )}
                </ul>
              </ScrollArea>
            </section>
          </div>
        </div>
      </main>
      <Footer />
      <style>{`
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(6px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}


