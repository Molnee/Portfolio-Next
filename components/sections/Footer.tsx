import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <Container>
        <div className="flex flex-col gap-4 text-sm text-fg1 md:flex-row md:items-center md:justify-between">
          <p className="leading-relaxed">
            © {new Date().getFullYear()} Jonathan Molnå
          </p>
          <p className="leading-relaxed">
            Built with <span className="text-gold font-semibold">Next.js</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
