// Header / Navbar component με τον τίτλο της σελίδας.
export default function Header() {
  return (
    <header className="border-b border-border bg-card/60 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-12 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground">
          Ελληνική Κουζίνα
        </span>
        <h1 className="text-balance font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Οι Αγαπημένες μου Συνταγές
        </h1>
        <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
          Μια προσωπική συλλογή από γλυκές και αλμυρές γεύσεις. Φιλτράρισε ανά
          κατηγορία και κράτησε αυτές που αγαπάς.
        </p>
      </div>
    </header>
  )
}
