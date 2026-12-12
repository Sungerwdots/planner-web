import { useState } from 'react'
import { CATEGORIES, PRIORITIES } from '../interfaces/Task.js'

const fieldClass =
  'w-full rounded-lg border border-forest/25 bg-cream/80 px-3 py-2.5 text-sm text-forest outline-none placeholder:text-forest/50 focus:border-forest focus:ring-2 focus:ring-forest/30'

/** EKLE işlemi: yeni plan formu */
export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('travel')
  const [dueDate, setDueDate] = useState('')
  const [priority, setPriority] = useState('medium')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) {
      setError('Plan başlığı boş olamaz.')
      return
    }
    onAdd({ title, description, category, dueDate, priority })
    setTitle('')
    setDescription('')
    setDueDate('')
    setPriority('medium')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6 rounded-2xl bg-linear-to-br from-cream to-sand p-4 shadow-lg shadow-deep/40 ring-1 ring-cream/30 sm:p-5">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-forest/80">Yeni plan ekle</h2>
      <div className="flex flex-col gap-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Örn: 20 Mart için uçak bileti al"
          maxLength={100}
          className={fieldClass + ' text-base'}
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Not (isteğe bağlı) — fiyat, saat, yer, hatırlatma…"
          rows={2}
          maxLength={300}
          className={fieldClass + ' resize-none'}
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="text-xs font-medium text-forest/80">
            Kategori
            <select value={category} onChange={(e) => setCategory(e.target.value)} className={`${fieldClass} mt-1`}>
              {Object.entries(CATEGORIES).map(([key, c]) => (
                <option key={key} value={key}>{c.emoji} {c.label}</option>
              ))}
            </select>
          </label>
          <label className="text-xs font-medium text-forest/80">
            Son tarih
            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className={`${fieldClass} mt-1`} />
          </label>
          <label className="text-xs font-medium text-forest/80">
            Öncelik
            <select value={priority} onChange={(e) => setPriority(e.target.value)} className={`${fieldClass} mt-1`}>
              {Object.entries(PRIORITIES).map(([key, p]) => (
                <option key={key} value={key}>{p.label}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-accent">{error}</p>
          <button
            type="submit"
            className="rounded-lg bg-linear-to-r from-forest to-teal px-5 py-2.5 font-semibold text-cream shadow-sm transition hover:brightness-110 active:scale-95"
          >
            + Ekle
          </button>
        </div>
      </div>
    </form>
  )
}
