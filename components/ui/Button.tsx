import Link from "next/link";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "ghost";
}

export default function Button({
  href,
  children,
  variant = "gold",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-6 py-3 text-base md:text-lg font-semibold transition";
  const styles =
    variant === "gold"
      ? "bg-gold/90 text-bg0 hover:bg-gold"
      : "border border-white/12 bg-transparent text-fg0 hover:border-gold/40";

  // Use regular anchor for external URLs, Next.js Link for internal
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");

  if (isExternal) {
    return (
      <a
        className={`${base} ${styles}`}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link className={`${base} ${styles}`} href={href}>
      {children}
    </Link>
  );
}
