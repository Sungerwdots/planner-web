import { useState } from 'react'
import { CATEGORIES, PRIORITIES, getUrgency } from '../interfaces/Task.js'

const editField =
  'rounded-lg border border-forest/25 bg-cream/80 px-3 py-2 text-sm text-forest outline-none focus:border-forest focus:ring-2 focus:ring-forest/30'

// Aciliyet seviyesine göre kartın sol şeridi ve sayaç rozeti
const URGENCY_STYLES = {
  none: { bar: 'border-l-4 border-l-forest/25', badge: '' },
  mild: { bar: 'border-l-4 border-l-accent/60', badge: 'bg-cream text-forest ring-2 ring-accent/60' },
  strong: { bar: 'border-l-4 border-l-accent', badge: 'bg-accent text-cream shadow-md' },
  critical: { bar: 'border-l-8 border-l-accent', badge: 'bg-accent text-cream shadow-lg ring-4 ring-accent/30' },
}

/** Tek plan kartı: GÜNCELLE (düzenle / tamamla) ve SİL işlemleri */
export default function TaskItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(task)
  const [confirmDelete, setConfirmDelete] = useState(false)

  function startEdit() {
    setDraft(task)
    setIsEditing(true)
  }

  function saveEdit(e) {
    e.preventDefault()
    if (!draft.title.trim()) return
    onUpdate(task.id, {
      title: draft.title.trim(),
      description: draft.description.trim(),
      category: draft.category,
      dueDate: draft.dueDate,
      priority: draft.priority,
    })
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <li className="rounded-xl border-2 border-cream bg-linear-to-br from-cream to-sand p-4 shadow-md">
        <form onSubmit={saveEdit} className="flex flex-col gap-2">
          <input
            autoFocus
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            className={editField}
          />
          <textarea
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            rows={2}
            placeholder="Not"
            className={`${editField} resize-none`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} className={editField}>
              {Object.entries(CATEGORIES).map(([key, c]) => (
                <option key={key} value={key}>{c.emoji} {c.label}</option>
              ))}
            </select>
            <input type="date" value={draft.dueDate} onChange={(e) => setDraft({ ...draft, dueDate: e.target.value })} className={editField} />
            <select value={draft.priority} onChange={(e) => setDraft({ ...draft, priority: e.target.value })} className={editField}>
              {Object.entries(PRIORITIES).map(([key, p]) => (
                <option key={key} value={key}>{p.label}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setIsEditing(false)} className="rounded-lg px-3 py-1.5 text-sm font-medium text-forest hover:bg-forest/10">
              Vazgeç
            </button>
            <button type="submit" className="rounded-lg bg-linear-to-r from-forest to-teal px-3 py-1.5 text-sm font-semibold text-cream hover:brightness-125">
              Kaydet
            </button>
          </div>
        </form>
      </li>
    )
  }

  const priority = PRIORITIES[task.priority] ?? PRIORITIES.medium
  const category = CATEGORIES[task.category] ?? CATEGORIES.home
  const { level, left } = getUrgency(task)
  const style = URGENCY_STYLES[level]
  const emphasized = level !== 'none'

  const dueText = task.dueDate
    ? new Date(task.dueDate + 'T00:00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
    : null

  // Vurgulu sayaç rozeti: büyük sayı + küçük etiket
  let badgeNumber = left
  let badgeLabel = 'gün kaldı'
  if (left === 0) { badgeNumber = 'Bugün'; badgeLabel = 'son gün!' }
  if (left < 0) { badgeNumber = -left; badgeLabel = 'gün gecikti' }
  // Vurgusuz durumda sönük, küçük bilgi satırı
  const quietNote = left > 0 ? `${left} gün kaldı` : left < 0 ? `${-left} gün gecikti` : 'bugün'

  return (
    <li
      className={`flex items-start gap-3 rounded-xl bg-linear-to-br p-4 shadow-md shadow-deep/40 ring-1 ring-cream/25 transition ${style.bar} ${
        task.completed ? 'from-cream/60 to-sand/60' : 'from-cream to-sand'
      }`}
    >
      <button
        onClick={() => onUpdate(task.id, { completed: !task.completed })}
        aria-label={task.completed ? 'Tamamlanmadı olarak işaretle' : 'Tamamlandı olarak işaretle'}
        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
          task.completed ? 'border-forest bg-forest text-cream' : 'border-forest/50 hover:border-forest'
        }`}
      >
        {task.completed && (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        )}
      </button>

      <div className="min-w-0 flex-1">
        <h3 className={`font-semibold break-words ${task.completed ? 'text-forest/50 line-through' : 'text-forest'}`}>
          {task.title}
        </h3>
        {task.description && (
          <p className={`mt-1 text-sm break-words ${task.completed ? 'text-forest/40' : 'text-forest/75'}`}>{task.description}</p>
        )}
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-forest px-2 py-0.5 font-medium text-cream">
            {category.emoji} {category.label}
          </span>
          <span className={`rounded-full px-2 py-0.5 font-medium ${priority.className}`}>{priority.label}</span>
          {dueText && (
            <span className={task.completed ? 'text-forest/40' : 'text-forest/70'}>
              📅 {dueText}{!emphasized && !task.completed && ` · ${quietNote}`}
            </span>
          )}
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-2">
        {emphasized && (
          <div className={`min-w-[4.25rem] rounded-lg px-2.5 py-1.5 text-center leading-tight ${style.badge}`}>
            <div className={`font-extrabold ${typeof badgeNumber === 'number' ? 'text-2xl' : 'text-lg'}`}>{badgeNumber}</div>
            <div className="text-[0.65rem] font-semibold uppercase tracking-wide">{badgeLabel}</div>
          </div>
        )}
        <div className="flex gap-1">
          {confirmDelete ? (
            <>
              <button onClick={() => onDelete(task.id)} className="rounded-lg bg-accent px-2.5 py-1 text-xs font-semibold text-cream hover:brightness-110">
                Sil
              </button>
              <button onClick={() => setConfirmDelete(false)} className="rounded-lg px-2.5 py-1 text-xs font-medium text-forest hover:bg-forest/10">
                İptal
              </button>
            </>
          ) : (
            <>
              <IconButton label="Düzenle" onClick={startEdit} className="hover:bg-forest/10 hover:text-forest">
                <path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z" />
              </IconButton>
              <IconButton label="Sil" onClick={() => setConfirmDelete(true)} className="hover:bg-accent/10 hover:text-accent">
                <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />
              </IconButton>
            </>
          )}
        </div>
      </div>
    </li>
  )
}

function IconButton({ label, onClick, className, children }) {
  return (
    <button onClick={onClick} aria-label={label} title={label} className={`rounded-lg p-2 text-forest/60 transition ${className}`}>
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </button>
  )
}
