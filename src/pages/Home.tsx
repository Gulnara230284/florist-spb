import { useReveal } from "@/hooks/use-reveal";
import { Lightbox } from "@/components/Lightbox";
import { Header } from "@/sections/Header";
import { Hero } from "@/sections/Hero";
import { Catalog } from "@/sections/Catalog";
import { About } from "@/sections/About";
import { Gallery } from "@/sections/Gallery";
import { Articles } from "@/sections/Articles";
import { Contacts } from "@/sections/Contacts";
import { Footer } from "@/sections/Footer";

export default function Home() {
  useReveal();

  return (
    <div className="min-h-[100dvh]">
      <Header />
      <main>
        <Hero />
        <Catalog />
        <About />
        <Gallery />
        <Articles />
        <Contacts />
      </main>
      <Footer />
      <Lightbox />
    </div>
  );
}
