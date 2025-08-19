import { ThemeToggle } from "@/components/site/theme-toggle";

export function Header() {
  return (
    <header className="h-14 border-b border-border flex items-center justify-between px-5">
      <div className="flex items-center gap-2">
        <span className="text-lg font-semibold tracking-tight">QaslyLabs</span>
        <span className="text-[10px] px-1.5 py-0.5 rounded-full border text-muted-foreground">beta</span>
      </div>
      <div className="flex items-center gap-2">
        <nav className="hidden sm:flex items-center gap-4 text-xs text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">Docs</a>
          <a href="#" className="hover:text-foreground transition-colors">GitHub</a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}


