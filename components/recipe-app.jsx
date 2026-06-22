'use client'

import { useState } from 'react'
import Header from './header'
import FilterButtons from './filter-buttons'
import RecipeCard from './recipe-card'
import RecipeModal from './recipe-modal'
import ContactForm from './contact-form'
import { recipes, categories } from './recipes-data'

// Κεντρικό component: κρατάει το state φιλτραρίσματος και τα δεδομένα.
export default function RecipeApp() {
  const [activeCategory, setActiveCategory] = useState('Όλα')
  const [selectedRecipe, setSelectedRecipe] = useState(null)

  // Υπολογισμός των φιλτραρισμένων συνταγών με βάση το state.
  const filteredRecipes =
    activeCategory === 'Όλα'
      ? recipes
      : recipes.filter((recipe) => recipe.category === activeCategory)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <FilterButtons
          categories={categories}
          active={activeCategory}
          onChange={setActiveCategory}
        />

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {filteredRecipes.length}{' '}
          {filteredRecipes.length === 1 ? 'συνταγή' : 'συνταγές'}
        </p>

        <section className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onSelect={setSelectedRecipe}
            />
          ))}
        </section>
      </main>

      <ContactForm />

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        Φτιαγμένο με αγάπη για το φαγητό.
      </footer>

      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </div>
  )
}
