import Hero from "@/components/Hero";
import MobileNav from "@/components/MobileNav";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <Sidebar />
      <MobileNav />
      <Hero />
    </main>
  );
}