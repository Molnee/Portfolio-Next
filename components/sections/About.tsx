import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-28 lg:py-32">
      <Container>
        <SectionHeading
          kicker="About"
          title="Vad jag brinner för"
          subtitle="Att hjälpa andra att lösa verkliga problem genom konsultuppdrag och webbutveckling."
        />
        <div className="grid gap-6 md:grid-cols-[280px_1fr]">
          <div className="rounded-2xl border border-gold/20 bg-gradient-to-br from-bg1 to-bg0 p-6 shadow-lg">
            <div className="relative h-64 w-full mx-auto rounded-2xl border-2 border-gold/30 overflow-hidden bg-bg0/40 shadow-lg">
              <Image
                src="/jonathan-bättre.webp"
                alt="Jonathan Molnå"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw"
              />
            </div>
            <p className="mt-6 text-sm text-fg0 leading-relaxed text-center">
              <span className="text-gold font-semibold">Baserad på Åland</span>
              <br />
              <span className="text-fg1">
                Öppen för jobb på distans eller på plats
              </span>
            </p>
          </div>

          <Card>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-fg0 leading-relaxed mb-6 md:mb-8">
              Jag älskar att arbeta nära kunder för att förstå deras utmaningar
              och leverera lösningar som verkligen gör skillnad. Oavsett om det
              är webbsidor, webappar eller konsultation – jag fokuserar på att
              skapa värde och bygga långsiktiga samarbeten.
            </p>
            <dl className="space-y-3 md:space-y-4 pt-4 md:pt-6 border-t border-white/10">
              <div className="flex items-start gap-3 md:gap-4">
                <dt className="text-gold font-semibold text-sm md:text-base lg:text-lg min-w-[100px] md:min-w-[120px]">
                  Specialitet:
                </dt>
                <dd className="text-fg1 text-sm md:text-base lg:text-lg">
                  Konsultuppdrag & webbutveckling
                </dd>
              </div>
              <div className="flex items-start gap-3 md:gap-4">
                <dt className="text-gold font-semibold text-sm md:text-base lg:text-lg min-w-[100px] md:min-w-[120px]">
                  Fokus:
                </dt>
                <dd className="text-fg1 text-sm md:text-base lg:text-lg">
                  Förståelse, kvalitet, långsiktig värde
                </dd>
              </div>
              <div className="flex items-start gap-3 md:gap-4">
                <dt className="text-gold font-semibold text-sm md:text-base lg:text-lg min-w-[100px] md:min-w-[120px]">
                  Arbetar med:
                </dt>
                <dd className="text-fg1 text-sm md:text-base lg:text-lg">
                  React/Next.js, UI/UX, tillgänglighet
                </dd>
              </div>
            </dl>
          </Card>
        </div>
      </Container>
    </section>
  );
}
