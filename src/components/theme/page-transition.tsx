"use client";

import { usePathname } from "next/navigation";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div
      key={pathname}
      className="animate-in fade-in-50 duration-300 motion-reduce:animate-none"
    >
      {children}
    </div>
  );
}


