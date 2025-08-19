"use client";

import { useState } from "react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { BackNav } from "@/components/site/back-nav";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { SeverityPill } from "@/components/site/severity-pill";
import { VulnDialog, type Vulnerability } from "@/components/site/vuln-dialog";

export function ClientDemoPage({
  target,
  subdomains,
  vulnerabilities,
}: {
  target: string;
  subdomains: string[];
  vulnerabilities: Vulnerability[];
}) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<Vulnerability | null>(null);

  const severityCounts = vulnerabilities.reduce(
    (acc, v) => {
      acc[v.severity] = (acc[v.severity] || 0) + 1;
      return acc;
    },
    { low: 0, medium: 0, high: 0, critical: 0 } as Record<
      "low" | "medium" | "high" | "critical",
      number
    >
  );

  const riskScore = Math.min(
    100,
    severityCounts.critical * 25 +
      severityCounts.high * 15 +
      severityCounts.medium * 8 +
      Math.ceil(severityCounts.low * 3)
  );

  return (
    <div className="h-dvh bg-background text-foreground flex flex-col">
      <Header />
      <main className="flex-1 px-5 py-6 overflow-hidden">
        <div className="mx-auto w-full max-w-7xl h-full flex flex-col">
          <BackNav href="/" label="New scan" />
          <Card className="shadow-none border-border flex-1 overflow-hidden">
            <CardContent className="p-6 h-full flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Target</div>
                  <div className="mt-1">
                    {target ? (
                      <Badge variant="secondary" className="text-base h-7 px-3">{target}</Badge>
                    ) : (
                      <span className="text-muted-foreground">None</span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Summary</div>
                  <div className="mt-1 text-sm text-foreground/90">
                    {subdomains.length} subdomains • {vulnerabilities.length} vulnerabilities
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded border p-3">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Risk score</div>
                  <div className="mt-2">
                    <Progress value={riskScore} />
                  </div>
                </div>
                <div className="rounded border p-3">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Critical</div>
                  <div className="mt-2 text-sm">{severityCounts.critical}</div>
                </div>
                <div className="rounded border p-3">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">High</div>
                  <div className="mt-2 text-sm">{severityCounts.high}</div>
                </div>
                <div className="rounded border p-3">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Medium</div>
                  <div className="mt-2 text-sm">{severityCounts.medium}</div>
                </div>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-2 flex-1 overflow-hidden">
                <section className="flex flex-col overflow-hidden">
                  <h3 className="text-sm uppercase tracking-wider text-muted-foreground">Discovered subdomains</h3>
                  {subdomains.length ? (
                    <ScrollArea className="mt-3 flex-1 rounded border bg-secondary/20">
                      <ul className="p-3 space-y-1.5 text-sm font-mono">
                        {subdomains.map((s) => (
                          <li key={s} className="text-foreground/90">{s}</li>
                        ))}
                      </ul>
                    </ScrollArea>
                  ) : (
                    <div className="mt-2 text-sm text-muted-foreground">No subdomains discovered</div>
                  )}
                </section>

                <section className="flex flex-col overflow-hidden">
                  <div className="flex items-end justify-between">
                    <h3 className="text-sm uppercase tracking-wider text-muted-foreground">Vulnerabilities</h3>
                    <div className="text-xs text-muted-foreground">{vulnerabilities.length} found</div>
                  </div>
                  <div className="mt-3 grid gap-2 md:grid-cols-3">
                    <Input placeholder="Search results" className="h-9 md:col-span-2" />
                    <Select defaultValue="time">
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="time">Time</SelectItem>
                        <SelectItem value="severity">Severity</SelectItem>
                        <SelectItem value="host">Host</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="mt-3 flex-1 overflow-hidden">
                    {vulnerabilities.length ? (
                      <ScrollArea className="h-full rounded border bg-secondary/20 p-1">
                        <ul className="space-y-2 p-2">
                          {vulnerabilities.map((v) => {
                            return (
                              <li
                                key={v.id}
                                className="flex items-center justify-between gap-2 text-sm rounded-md px-3 py-2 border bg-background/50 hover:bg-background/80 focus-within:bg-background/80 cursor-pointer transition-colors"
                                onClick={() => {
                                  setCurrent(v);
                                  setOpen(true);
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    setCurrent(v);
                                    setOpen(true);
                                  }
                                }}
                                tabIndex={0}
                                role="button"
                                aria-label={`View details for ${v.title}`}
                              >
                                <div className="flex items-center gap-2">
                                  <Checkbox className="pointer-events-none" />
                                  <SeverityPill severity={v.severity} />
                                  <span className="font-medium tracking-tight">{v.title}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  {Array.isArray(v.endpoints) && v.endpoints.length ? (
                                    <span>{v.endpoints.length} endpoints</span>
                                  ) : null}
                                  <span className="hidden md:inline">•</span>
                                  <span>tap for details</span>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      </ScrollArea>
                    ) : (
                      <div className="text-sm text-muted-foreground border rounded p-4 bg-secondary/20">No issues detected</div>
                    )}
                  </div>
                  <div className="mt-3 flex items-center justify-end text-xs text-muted-foreground">
                    Showing {vulnerabilities.length} results
                  </div>
                </section>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
      <VulnDialog open={open} onOpenChange={setOpen} vuln={current} />
    </div>
  );
}


