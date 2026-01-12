import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Image from "next/image";
import { projects } from "@/lib/data";

export default function FeaturedProjects() {
  return (
    <section id="projekt" className="py-16 sm:py-20 md:py-28 lg:py-32">
      <Container>
        <SectionHeading
          kicker="Selected work"
          title="Projekt som visar hur jag bygger"
        />

        <div className="grid gap-5">
          {projects.map((p) => (
            <article key={p.title} className="transition hover:-translate-y-1">
              <div className="rounded-2xl p-[1px] hover:bg-gold/30">
                <Card>
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                        {p.title}{" "}
                        <span className="text-gold" aria-hidden="true">
                          ↗
                        </span>
                      </h3>
                      <p className="mt-3 text-base sm:text-lg text-fg1 leading-relaxed">
                        {p.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {p.stack.map((s) => (
                          <span
                            key={s}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-fg1"
                          >
                            {s}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex gap-4 text-sm">
                        <a
                          className="text-gold hover:underline transition-colors focus:outline-none focus:ring-2 focus:ring-gold/50 rounded"
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${p.title} live site`}
                        >
                          Live
                        </a>
                        {p.github && (
                          <a
                            className="text-fg1 hover:text-gold transition-colors focus:outline-none focus:ring-2 focus:ring-gold/50 rounded"
                            href={p.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${p.title} on GitHub`}
                          >
                            Code
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="relative h-40 w-full rounded-xl border border-white/10 bg-bg0/40 overflow-hidden md:h-32 md:w-56">
                      <Image
                        src={p.image}
                        alt={`${p.title} screenshot`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 224px"
                      />
                    </div>
                  </div>
                </Card>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
