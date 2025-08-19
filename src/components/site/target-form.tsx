"use client";

import { useMemo, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Loader2, AlertCircle, CheckCircle2 } from "lucide-react";

export function TargetForm() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [discover, setDiscover] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const lines = useMemo(
    () =>
      value
        .split(/\r?\n|,|\s+/)
        .map((x) => x.trim())
        .filter(Boolean),
    [value]
  );

  const containsSubdomains = useMemo(() => {
    return lines.some((l) => l.split(".").length >= 3);
  }, [lines]);

  function validateInput(input: string): string | null {
    if (!input.trim()) return "Please enter at least one domain";
    const domains = input.split(/\r?\n|,|\s+/).map(x => x.trim()).filter(Boolean);
    if (domains.length === 0) return "Please enter at least one domain";
    
    for (const domain of domains) {
      if (!/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(domain)) {
        return `Invalid domain format: ${domain}`;
      }
    }
    return null;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    
    const validationError = validateInput(value);
    if (validationError) {
      setError(validationError);
      textareaRef.current?.focus();
      return;
    }
    
    setError(null);
    setIsSubmitting(true);
    
    // Simulate brief processing delay for better UX
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const query = new URLSearchParams({
      target: value.trim(),
      discover: (discover || containsSubdomains) ? "1" : "0",
    });
    const path = (discover || containsSubdomains) ? "/scan" : "/demo";
    router.push(`${path}?${query.toString()}`);
  }

  return (
    <Card className="border-border shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label
              htmlFor="targets"
              className="text-xs uppercase tracking-wider text-muted-foreground font-medium"
            >
              Domain or subdomains
            </Label>
            <Textarea
              ref={textareaRef}
              id="targets"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError(null);
              }}
              placeholder={
                "example.com or api.example.com\napi.example.com, cdn.example.com"
              }
              className={`min-h-40 resize-y text-base transition-colors ${
                error ? 'border-destructive focus-visible:ring-destructive/20' : ''
              }`}
              disabled={isSubmitting}
              aria-describedby={error ? "input-error" : undefined}
            />
            {error && (
              <div id="input-error" className="flex items-center gap-2 text-sm text-destructive animate-in fade-in-50 duration-200">
                <AlertCircle className="h-4 w-4" />
                {error}
              </div>
            )}
            {lines.length > 0 && !error && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                {lines.length} domain{lines.length !== 1 ? 's' : ''} detected
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-3 text-sm text-muted-foreground cursor-pointer">
              <Switch 
                checked={discover} 
                onCheckedChange={setDiscover}
                disabled={isSubmitting}
              />
              Discover subdomains
            </label>
            <Button 
              type="submit" 
              className="h-11 px-8 text-base min-w-[120px]"
              disabled={isSubmitting || !value.trim()}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Starting...
                </>
              ) : (
                'Start Scan'
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}


