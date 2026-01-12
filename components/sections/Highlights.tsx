import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";

const items = [
  {
    title: "Webbutveckling",
    text: "Jag bygger moderna, snabba webbsidor och webappar med fokus på struktur, tillgänglighet och en genomtänkt UI-hierarki.",
    detail:
      "Komponentbaserade gränssnitt i React/Next.js med tydlig kodstruktur och återanvändbara mönster.",
  },
  {
    title: "Konsultation",
    text: "Jag hjälper företag och organisationer att fatta bra beslut kring webb, teknikval och prioriteringar.",
    detail:
      "Vi bryter ner problemet, prioriterar rätt saker och sätter en enkel plan som går att genomföra.",
  },
  {
    title: "Problemlösning",
    text: "Jag gillar att ta itu med buggar, sega sidor och röriga gränssnitt och göra dem enkla och tydliga.",
    detail:
      "Fokus på prestanda, små förbättringar som gör stor skillnad och tydlig kommunikation längs vägen.",
  },
];

export default function Highlights() {
  return (
    <section
      id="specialitet"
      className="py-16 sm:py-20 md:py-28 lg:py-32 bg-bg1/50"
    >
      <Container>
        <SectionHeading
          title="Vad jag erbjuder"
          subtitle="Tre områden där jag snabbt kan skapa värde – från första idé till något som faktiskt går att använda."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item, index) => (
            <article
              key={item.title}
              className="transition duration-300 hover:-translate-y-2 group"
            >
              <Card>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-xs font-semibold text-gold">
                      0{index + 1}
                    </span>
                    <h3 className="text-lg sm:text-xl font-semibold tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-fg1 leading-relaxed">
                    {item.text}
                  </p>

                  <p className="text-xs sm:text-sm text-fg1/80 leading-relaxed border-l border-white/10 pl-3">
                    {item.detail}
                  </p>
                </div>
              </Card>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
