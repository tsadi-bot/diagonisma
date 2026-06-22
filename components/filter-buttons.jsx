// Component για τα κουμπιά φιλτραρίσματος.
// Δέχεται τη λίστα κατηγοριών, την ενεργή κατηγορία και το callback αλλαγής.
export default function FilterButtons({ categories, active, onChange }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {categories.map((category) => {
        const isActive = category === active
        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            aria-pressed={isActive}
            className={[
              'rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
              isActive
                ? 'bg-primary text-primary-foreground shadow-md shadow-primary/30 scale-105'
                : 'bg-card text-secondary-foreground border border-border hover:border-primary hover:text-primary hover:-translate-y-0.5 hover:shadow-sm',
            ].join(' ')}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
