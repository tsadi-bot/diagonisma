'use client'

import { useState } from 'react'
import { Mail, Send, CheckCircle2 } from 'lucide-react'

// Φόρμα επικοινωνίας με ελεγχόμενα πεδία (controlled inputs) και state υποβολής.
export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Σε πραγματική εφαρμογή εδώ θα στελνόταν το μήνυμα σε κάποιο backend.
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section
      id="contact"
      className="border-t border-border bg-accent/40 py-16"
    >
      <div className="mx-auto max-w-xl px-4">
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Mail className="h-6 w-6" />
          </span>
          <h2 className="font-serif text-3xl font-bold text-foreground">
            Επικοινωνία
          </h2>
          <p className="mt-2 text-pretty text-muted-foreground">
            Έχεις μια αγαπημένη συνταγή ή μια ερώτηση; Στείλε μου ένα μήνυμα!
          </p>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-8 text-center">
            <CheckCircle2 className="h-12 w-12 text-primary" />
            <p className="font-serif text-xl font-bold text-foreground">
              Ευχαριστώ για το μήνυμά σου!
            </p>
            <p className="text-sm text-muted-foreground">
              Θα σου απαντήσω το συντομότερο δυνατό.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-2 text-sm font-medium text-primary hover:underline"
            >
              Στείλε νέο μήνυμα
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
          >
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="name"
                className="text-sm font-medium text-foreground"
              >
                Όνομα
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Το όνομά σου"
                className="rounded-lg border border-input bg-background px-4 py-2.5 text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="email"
                className="text-sm font-medium text-foreground"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="email@example.com"
                className="rounded-lg border border-input bg-background px-4 py-2.5 text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="message"
                className="text-sm font-medium text-foreground"
              >
                Μήνυμα
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Γράψε το μήνυμά σου εδώ..."
                className="resize-none rounded-lg border border-input bg-background px-4 py-2.5 text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <button
              type="submit"
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-all duration-200 hover:opacity-90 hover:shadow-md active:scale-[0.98]"
            >
              <Send className="h-4 w-4" />
              Αποστολή
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
