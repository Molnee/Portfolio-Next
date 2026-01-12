# Portfolio

Min personliga portfoliosida byggd med Next.js och TypeScript. Här visar jag upp mina projekt och hur jag arbetar.

## Tekniker

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Geist & Geist Mono fonts

## Komma igång

```bash
npm install
npm run dev
```

Öppna [http://localhost:3000](http://localhost:3000) i webbläsaren.

## Projektstruktur

```
porfolio/
├── app/              # Next.js App Router
├── components/       # React-komponenter
│   ├── sections/    # Sektioner (Hero, About, etc.)
│   └── ui/          # Återanvändbara UI-komponenter
├── lib/             # Data och typer
└── public/          # Statiska filer
```

## Bygga för produktion

```bash
npm run build
npm start
```

## Deployment

Projektet är optimerat för Vercel men fungerar på alla plattformar som stödjer Next.js.
Projektet är inte deployat.

## Färger och styling

Färger definieras i `app/globals.css` med Tailwind's `@theme`:

- `bg0` / `bg1` - Bakgrundsfärger
- `fg0` / `fg1` - Textfärger
- `gold` - Accentfärg

## Noteringar

- Kontaktformuläret visar för närvarande bara en success-meddelande.
