"use client";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-black/60 bg-blend-multiply overflow-hidden flex items-center py-16 sm:py-20 md:py-24 lg:py-32"
      style={{
        backgroundImage: "url('/Bakgrund-noder.png')",
        backgroundAttachment: "scroll",
      }}
      aria-label="Hero section"
    >
      <Container>
        <div className="max-w-4xl space-y-6 sm:space-y-8">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-tight">
            Webbutvecklare som bygger snabba, moderna upplevelser
            <span className="text-gold">.</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-fg0/90 leading-relaxed max-w-3xl">
            Fokus på React/Next.js, tillgänglighet och prestanda. Jag gillar
            rena komponenter, tydlig UI-hierarki och att leverera snabbt utan
            att tumma på kvalitet.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <Button href="#projekt">Se projekt</Button>
            <Button href="/cv.pdf" variant="ghost">
              Ladda ner CV
            </Button>
            <a
              className="text-center sm:text-left text-base md:text-lg text-fg1 hover:text-gold transition-colors py-2"
              href="https://github.com/username"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my GitHub profile"
            >
              GitHub →
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
