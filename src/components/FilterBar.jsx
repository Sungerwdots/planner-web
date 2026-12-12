import { CATEGORIES, FILTERS } from '../interfaces/Task.js'

export default function FilterBar({
  filter, onFilterChange, category, onCategoryChange, search, onSearchChange, onClearCompleted, hasCompleted,
}) {
  return (
    <div className="mb-4 flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex self-start rounded-lg bg-deep/60 p-1 ring-1 ring-sand/15">
          {Object.entries(FILTERS).map(([key, label]) => (
            <button
              key={key}
              onClick={() => onFilterChange(key)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                filter === key ? 'bg-linear-to-br from-cream to-sand text-forest shadow-sm' : 'text-sand hover:text-cream'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Ara..."
            className="w-full rounded-lg border border-forest/25 bg-cream/90 px-3 py-1.5 text-sm text-forest outline-none placeholder:text-forest/50 focus:ring-2 focus:ring-sand sm:w-40"
          />
          {hasCompleted && (
            <button onClick={onClearCompleted} className="whitespace-nowrap text-sm font-medium text-sand/80 hover:text-cream">
              Tamamlananları sil
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Chip active={category === 'all'} onClick={() => onCategoryChange('all')}>Tüm kategoriler</Chip>
        {Object.entries(CATEGORIES).map(([key, c]) => (
          <Chip key={key} active={category === key} onClick={() => onCategoryChange(key)}>
            {c.emoji} {c.label}
          </Chip>
        ))}
      </div>
    </div>
  )
}

function Chip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
        active ? 'border-transparent bg-linear-to-br from-cream to-sand text-forest' : 'border-sand/30 text-sand hover:bg-sand/10'
      }`}
    >
      {children}
    </button>
  )
}
