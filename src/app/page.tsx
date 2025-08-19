import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { TargetForm } from "@/components/site/target-form";

export default function Home() {
  return (
    <div className="min-h-dvh bg-background text-foreground flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-2xl">
          <Hero />
          <TargetForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
