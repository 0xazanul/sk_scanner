export function Footer() {
  return (
    <footer className="border-t border-border text-xs text-muted-foreground">
      <div className="mx-auto w-full max-w-5xl px-5">
        <div className="relative h-14 flex items-center justify-between">
          <span>© {new Date().getFullYear()} QaslyLabs</span>
          <div className="absolute left-1/2 -translate-x-1/2 pointer-events-none text-center">
            <span className="text-foreground/80">Independent Security Research Lab</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}


