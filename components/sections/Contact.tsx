"use client";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // För nu, bara visa ett success-meddelande
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 md:py-28 lg:py-32 bg-bg1/50"
    >
      <Container>
        <SectionHeading
          title="Låt oss samarbeta"
          subtitle="Har du ett projekt, utmaning eller ett jobb? Skicka ett meddelande eller kontakta mig direkt."
        />

        <div className="max-w-4xl mx-auto">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
            {/* Contact Info */}
            <address className="space-y-6 not-italic">
              <div className="rounded-2xl border border-gold/20 bg-gradient-to-br from-bg1 to-bg0 p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-bold text-fg0 mb-6">
                  Kontakta mig
                </h3>

                <div className="space-y-6">
                  <div>
                    <div className="text-xs tracking-widest uppercase text-fg1 mb-2">
                      Email
                    </div>
                    <a
                      href="mailto:jonathan.molna1998@gmail.com"
                      className="text-lg md:text-xl font-semibold text-gold hover:text-gold/80 transition-colors focus:outline-none focus:ring-2 focus:ring-gold/50 rounded inline-block"
                    >
                      jonathan.molna1998@gmail.com
                    </a>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <div className="text-xs tracking-widest uppercase text-fg1 mb-3">
                      Socialt
                    </div>
                    <nav aria-label="Sociala länkar">
                      <ul className="flex flex-col gap-3 list-none">
                        <li>
                          <a
                            className="group flex items-center gap-3 text-base text-fg1 hover:text-gold transition-colors"
                            href="https://www.linkedin.com/in/jonathan-moln%C3%A5-19b342307/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Besök min LinkedIn-profil"
                          >
                            <span
                              className="w-1 h-1 rounded-full bg-gold/50 group-hover:bg-gold transition-colors"
                              aria-hidden="true"
                            />
                            LinkedIn
                          </a>
                        </li>
                        <li>
                          <a
                            className="group flex items-center gap-3 text-base text-fg1 hover:text-gold transition-colors"
                            href="https://github.com/Molnee/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Besök min GitHub-profil"
                          >
                            <span
                              className="w-1 h-1 rounded-full bg-gold/50 group-hover:bg-gold transition-colors"
                              aria-hidden="true"
                            />
                            GitHub
                          </a>
                        </li>
                      </ul>
                    </nav>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <a
                      href="/Molnå_Jonathan.pdf"
                      className="inline-flex items-center justify-center w-full rounded-xl px-5 py-3 text-sm font-semibold transition border-2 border-gold/30 bg-gold/10 text-gold hover:border-gold hover:bg-gold/20"
                    >
                      📄 Ladda ner CV
                    </a>
                  </div>
                </div>
              </div>
            </address>

            {/* Contact Form */}
            <Card>
              <h3 className="text-xl md:text-2xl font-bold text-fg0 mb-6">
                Skicka ett meddelande
              </h3>
              {submitted ? (
                <div
                  className="rounded-xl bg-gold/10 border-2 border-gold/30 p-6 text-center"
                  role="status"
                  aria-live="polite"
                >
                  <div className="text-3xl mb-3" aria-hidden="true">
                    ✓
                  </div>
                  <p className="text-gold font-semibold text-lg">
                    Tack för ditt meddelande!
                  </p>
                  <p className="mt-2 text-sm text-fg1">
                    Jag återkommer så snart jag kan.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  aria-label="Kontaktformulär"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-fg0 mb-2"
                    >
                      Namn
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl bg-bg0 border-2 border-white/10 px-4 py-3 text-fg0 placeholder-fg1 transition focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20"
                      placeholder="Ditt namn"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-fg0 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl bg-bg0 border-2 border-white/10 px-4 py-3 text-fg0 placeholder-fg1 transition focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20"
                      placeholder="din@email.se"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-fg0 mb-2"
                    >
                      Meddelande
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full rounded-xl bg-bg0 border-2 border-white/10 px-4 py-3 text-fg0 placeholder-fg1 transition focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 resize-none"
                      placeholder="Berätta om ditt projekt..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center rounded-xl px-6 py-3 text-base font-semibold transition bg-gold/90 text-bg0 hover:bg-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                  >
                    Skicka meddelande
                  </button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
