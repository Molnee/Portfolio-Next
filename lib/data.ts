export interface Project {
  title: string;
  description: string;
  stack: string[];
  live: string;
  github?: string;
  image: string;
  highlight: boolean;
}

export const projects: Project[] = [
  {
    title: "Next.js mot React Router",
    description:
      "Mitt examensarbete där jag byggde en webbapplikation med Next.js och React Router för att jämföra prestanda.",
    stack: ["Next.js", "React Router", "TypeScript", "Prisma", "Vercel"],
    live: "/Molnå_Jonathan.pdf",
    image: "/examensarebete.PNG",
    highlight: true,
  },
  {
    title: "Hemsida för HelaFalun",
    description:
      "Hjälpte föreningen HelaFalun att skapa en hemsida med SquareSpace för att öka deras synlighet online.",
    stack: ["SquareSpace"],
    live: "https://helafalun.se",
    image: "/helafalun.PNG",
    highlight: true,
  },
];
