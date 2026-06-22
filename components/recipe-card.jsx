'use client'

import { useState } from 'react'
import { Heart, Clock } from 'lucide-react'

// Component για την κάθε κάρτα συνταγής ξεχωριστά.
// Κρατάει το δικό του state για το κουμπί "Like".
export default function RecipeCard({ recipe, onSelect }) {
  const [liked, setLiked] = useState(false)

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelect(recipe)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(recipe)
        }
      }}
      aria-label={`Δες τη συνταγή: ${recipe.title}`}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={recipe.image || '/placeholder.svg'}
          alt={recipe.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-card/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
          {recipe.category}
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            setLiked((prev) => !prev)
          }}
          aria-label={liked ? 'Αφαίρεση από αγαπημένα' : 'Προσθήκη στα αγαπημένα'}
          aria-pressed={liked}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-card/90 backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-95"
        >
          <Heart
            className={[
              'h-5 w-5 transition-all duration-200',
              liked
                ? 'fill-primary text-primary scale-110'
                : 'text-muted-foreground',
            ].join(' ')}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-serif text-xl font-bold text-foreground transition-colors group-hover:text-primary">
          {recipe.title}
        </h3>

        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>{recipe.time}</span>
        </div>

        <span className="text-xs font-medium text-primary">
          Δες τη συνταγή →
        </span>

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {recipe.ingredients.map((ingredient) => (
            <span
              key={ingredient}
              className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
            >
              {ingredient}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
