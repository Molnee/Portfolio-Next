interface CardProps {
  children: React.ReactNode;
}

export default function Card({ children }: CardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-bg1 p-4 sm:p-6">
      {children}
    </div>
  );
}
