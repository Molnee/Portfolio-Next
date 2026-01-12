interface ContainerProps {
  children: React.ReactNode;
}

export default function Container({ children }: ContainerProps) {
  return <div className="mx-auto w-full max-w-6xl px-4 sm:px-5">{children}</div>;
}
