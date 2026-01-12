import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";

const approach = [
  {
    title: "Användarcentrerat",
    description:
      "Jag börjar alltid med användarens behov och bygger utifrån det. Varje beslut tas med användarupplevelsen i fokus.",
  },
  {
    title: "Prestanda först",
    description:
      "Snabb laddning och smidig interaktion är avgörande. Jag optimerar för prestanda från dag ett, inte efteråt.",
  },
  {
    title: "Tillgänglighet",
    description:
      "Webben ska vara tillgänglig för alla. Jag bygger med WCAG-riktlinjer i åtanke och testar med skärmläsare.",
  },
  {
    title: "Ren kod",
    description:
      "Läsbar, underhållbar kod som är lätt att förstå. TypeScript, tydliga komponenter och bra dokumentation.",
  },
];

const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Prisma",
  "Git",
];

export default function ProcessStack() {
  return (
    <section
      id="workflow"
      className="py-16 sm:py-20 md:py-28 lg:py-32 bg-bg1/50"
    >
      <Container>
        <SectionHeading
          title="Hur jag arbetar"
          subtitle="Min filosofi och det jag värderar när jag bygger digitala lösningar."
        />

        <div className="grid gap-6 md:grid-cols-2 mb-12">
          {approach.map((item, idx) => (
            <article key={idx}>
              <Card>
                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full border-2 border-gold/30 bg-gold/10 flex items-center justify-center text-xs font-semibold text-gold"
                    aria-hidden="true"
                  >
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-fg0 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-fg1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Card>
            </article>
          ))}
        </div>

        <section aria-labelledby="tech-stack-heading">
          <h2
            id="tech-stack-heading"
            className="text-xl sm:text-2xl font-bold text-fg0 mb-4"
          >
            Tech stack
          </h2>
          <ul className="flex flex-wrap gap-2 list-none">
            {stack.map((tech) => (
              <li key={tech}>
                <span className="inline-flex items-center rounded-full border border-white/10 bg-bg1 px-4 py-2 text-sm text-fg1 transition-colors hover:border-gold/40 hover:text-gold">
                  {tech}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </section>
  );
}
