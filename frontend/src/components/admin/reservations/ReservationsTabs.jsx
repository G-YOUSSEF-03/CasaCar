import { ChevronDown } from 'lucide-react'

function ReservationsTabs({ tabs }) {
  return (
    <div className="flex min-w-0 flex-col gap-4 border-b border-[#e5e7eb] px-[18px] sm:flex-row sm:items-center sm:justify-between">
      <nav className="flex min-w-0 gap-[8px] overflow-x-auto" aria-label="Filtres des réservations">
        {tabs.map((tab, index) => {
          const active = index === 0

          return (
            <button
              key={tab.label}
              type="button"
              className={`relative h-[54px] shrink-0 px-[3px] text-[12px] font-black transition ${
                active ? 'text-[#ff101c]' : 'text-[#0f172a] hover:text-[#ff101c]'
              }`}
            >
              {tab.label} ({tab.count})
              {active ? (
                <span className="absolute inset-x-0 bottom-[-1px] h-[2px] rounded-full bg-[#ff101c]" />
              ) : null}
            </button>
          )
        })}
      </nav>

      <div className="flex shrink-0 items-center gap-[9px] pb-4 text-[12px] font-medium text-[#475569] sm:pb-0">
        <span>Trier par :</span>
        <button
          type="button"
          className="flex h-[34px] min-w-[129px] items-center justify-between gap-3 rounded-[6px] border border-[#e5e7eb] bg-white px-[13px] text-[12px] font-black text-[#111827] transition hover:border-slate-300"
        >
          Plus récent
          <ChevronDown size={15} strokeWidth={2} className="text-[#0f172a]" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default ReservationsTabs
