export function Hero() {
  return (
    <div className="mb-10 text-center relative">
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-48 w-48 md:h-64 md:w-64 rounded-full bg-primary/5 blur-3xl" />
      </div>
      <h1 className="text-6xl md:text-7xl tracking-tight font-semibold leading-[1.05] bg-gradient-to-b from-foreground to-foreground/60 dark:from-foreground dark:to-foreground/70 bg-clip-text text-transparent">
        Qasly Labs
      </h1>
      <p className="text-base md:text-lg text-muted-foreground mt-2">
        Find vulnerabilities in vibe-coded apps.
      </p>
      <p className="mt-3 text-sm md:text-base text-muted-foreground font-mono tracking-tight">
        There are vulnerabilities in the code that has been written and in the code that hasn’t been written yet.
      </p>
    </div>
  );
}


