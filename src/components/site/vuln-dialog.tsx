export type Vulnerability = {
  id: string;
  title: string;
  severity: "low" | "medium" | "high" | "critical";
  cvss?: number;
  description?: string;
  affected?: string[];
  verifyCurl?: string;
  remediation?: string;
  cve?: string;
  cwe?: string;
  category?: string;
  references?: { label: string; url: string }[];
  evidence?: string;
  endpoints?: string[];
};

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function VulnDialog({
  open,
  onOpenChange,
  vuln,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  vuln: Vulnerability | null;
}) {
  if (!vuln) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl md:max-w-4xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span>{vuln.title}</span>
            <Badge variant={vuln.severity === "low" ? "secondary" : "default"}>{vuln.severity}</Badge>
            {typeof vuln.cvss === "number" ? (
              <span className="text-xs text-muted-foreground">CVSS {vuln.cvss.toFixed(1)}</span>
            ) : null}
          </DialogTitle>
          <DialogDescription>
            ID: {vuln.id}
          </DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="verify">Verify</TabsTrigger>
            <TabsTrigger value="fix">Remediation</TabsTrigger>
            <TabsTrigger value="evidence">Evidence</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="text-xs text-muted-foreground">Category</div>
              <div className="text-sm">{vuln.category || "-"}</div>
              <div className="text-xs text-muted-foreground">CVE / CWE</div>
              <div className="text-sm">{vuln.cve || vuln.cwe || "-"}</div>
            </div>
            <div className="text-sm leading-relaxed text-foreground/90">
              {vuln.description || "No description available."}
            </div>
            {vuln.affected && vuln.affected.length ? (
              <div className="text-sm">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Affected</div>
                <ul className="list-disc pl-5 space-y-1">
                  {vuln.affected.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {vuln.references && vuln.references.length ? (
              <div className="text-sm">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">References</div>
                <ul className="list-disc pl-5 space-y-1">
                  {vuln.references.map((r) => (
                    <li key={r.url}>
                      <a className="underline underline-offset-4" href={r.url} target="_blank" rel="noreferrer">
                        {r.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </TabsContent>
          <TabsContent value="verify" className="space-y-3">
            <div className="text-sm text-muted-foreground">Use the cURL below to verify the issue manually.</div>
            <pre className="text-xs bg-secondary/30 rounded border p-3 overflow-auto">
{vuln.verifyCurl}
            </pre>
            <div className="flex gap-2">
              <Button variant="default" onClick={() => navigator.clipboard.writeText(vuln.verifyCurl || "")}>Copy cURL</Button>
              <Button variant="secondary" onClick={() => onOpenChange(false)}>Close</Button>
            </div>
          </TabsContent>
          <TabsContent value="fix" className="space-y-3">
            <div className="text-sm leading-relaxed text-foreground/90 whitespace-pre-wrap">
              {vuln.remediation || "No remediation provided."}
            </div>
            <div className="flex gap-2">
              <Button variant="default">Mark as Resolved</Button>
              <Button variant="secondary">Ignore</Button>
            </div>
          </TabsContent>
          <TabsContent value="evidence" className="space-y-3">
            <div className="text-sm text-muted-foreground">Collected proof to support the finding.</div>
            {vuln.endpoints && vuln.endpoints.length ? (
              <div className="text-sm">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Endpoints</div>
                <ul className="list-disc pl-5 space-y-1">
                  {vuln.endpoints.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            <pre className="text-xs bg-secondary/30 rounded border p-3 overflow-auto whitespace-pre-wrap">
{vuln.evidence || "No evidence captured."}
            </pre>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}


