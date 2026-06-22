'use client'

import { useEffect } from 'react'
import { X, Clock, Users } from 'lucide-react'

// Modal που εμφανίζει τα πλήρη στοιχεία της συνταγής (υλικά + οδηγίες).
export default function RecipeModal({ recipe, onClose }) {
  // Κλείσιμο με το πλήκτρο Escape και κλείδωμα του scroll στο body.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!recipe) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-card shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 shrink-0 sm:h-64">
          <img
            src={recipe.image || '/placeholder.svg'}
            alt={recipe.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Κλείσιμο"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-card/90 text-foreground backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-5 right-5">
            <span className="mb-2 inline-block rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
              {recipe.category}
            </span>
            <h2
              id="recipe-modal-title"
              className="font-serif text-3xl font-bold text-background"
            >
              {recipe.title}
            </h2>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <p className="text-pretty leading-relaxed text-muted-foreground">
            {recipe.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-4 text-sm text-foreground">
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-primary" />
              {recipe.time}
            </span>
            {recipe.servings && (
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-primary" />
                {recipe.servings}
              </span>
            )}
          </div>

          <div className="mt-7">
            <h3 className="font-serif text-xl font-bold text-foreground">
              Υλικά
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {recipe.ingredients.map((ingredient) => (
                <li
                  key={ingredient}
                  className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2 text-sm text-secondary-foreground"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <h3 className="font-serif text-xl font-bold text-foreground">
              Εκτέλεση
            </h3>
            <ol className="mt-3 flex flex-col gap-4">
              {recipe.steps.map((step, index) => (
                <li key={index} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <p className="pt-0.5 leading-relaxed text-foreground">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
