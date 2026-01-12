import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Container>
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold text-gold mb-4">404</h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Sidan kunde inte hittas
          </h2>
          <p className="text-lg text-fg1 mb-8">
            Sidan du letar efter finns inte eller har flyttats.
          </p>
          <div className="flex gap-4 justify-center">
            <Button href="/">Tillbaka till startsidan</Button>
            <Button href="/#contact" variant="ghost">
              Kontakta mig
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
