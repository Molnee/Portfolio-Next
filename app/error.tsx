"use client";

import { useEffect } from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to error reporting service in production
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Container>
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold text-gold mb-4">500</h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Något gick fel
          </h2>
          <p className="text-lg text-fg1 mb-8">
            Ett oväntat fel uppstod. Försök igen eller kontakta mig om problemet
            kvarstår.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={reset}
              className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition bg-gold/90 text-bg0 hover:bg-gold"
            >
              Försök igen
            </button>
            <Button href="/" variant="ghost">
              Tillbaka till startsidan
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
