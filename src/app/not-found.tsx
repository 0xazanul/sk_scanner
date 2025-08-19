import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-dvh bg-background text-foreground flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center px-5">
        <div className="text-center">
          <h1 className="text-4xl font-semibold mb-2">404</h1>
          <p className="text-muted-foreground mb-4">Page not found</p>
          <Button asChild>
            <Link href="/">Go home</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}


