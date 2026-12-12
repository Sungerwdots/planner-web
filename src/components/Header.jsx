export default function Header({ total, completed }) {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <header className="mb-8">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-cream to-sand text-2xl shadow-lg shadow-deep/40">
          🗓️
        </div>
        <div>
          <h1 className="bg-linear-to-r from-cream to-sand bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
            Hayat Planlayıcı
          </h1>
          <p className="text-sm text-sand/80">Bilet, kurs, hediye… unutmak istemediklerin burada</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <Stat label="Toplam plan" value={total} />
        <Stat label="Tamamlanan" value={completed} />
        <Stat label="Yapılacak" value={total - completed} />
      </div>

      <div className="mt-4">
        <div className="mb-1 flex justify-between text-xs font-medium text-sand/80">
          <span>İlerleme</span>
          <span>%{percent}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-deep/60">
          <div className="h-full rounded-full bg-linear-to-r from-sand to-cream transition-all duration-500" style={{ width: `${percent}%` }} />
        </div>
      </div>
    </header>
  )
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl bg-linear-to-br from-teal/60 to-forest/60 p-3 text-center ring-1 ring-sand/25 backdrop-blur-sm">
      <div className="text-2xl font-bold text-cream">{value}</div>
      <div className="text-xs text-sand/80">{label}</div>
    </div>
  )
}
