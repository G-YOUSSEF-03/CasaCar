import { CalendarDays, ChevronDown, Filter, Search } from 'lucide-react'

function FilterSelect({ label, value }) {
  return (
    <button
      type="button"
      className="flex h-[56px] min-w-0 items-center justify-between gap-4 rounded-[6px] border border-[#e5e7eb] bg-white px-[17px] text-left shadow-[0_4px_14px_rgba(15,23,42,0.03)] transition hover:border-slate-300"
    >
      <span className="min-w-0">
        <span className="block text-[10px] font-medium leading-none text-[#475569]">{label}</span>
        <span className="mt-[10px] block text-[12px] font-black leading-none text-[#111827]">
          {value}
        </span>
      </span>
      <ChevronDown size={16} strokeWidth={2.2} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
    </button>
  )
}

function DateButton({ label }) {
  return (
    <button
      type="button"
      className="flex h-[56px] min-w-0 items-center justify-between gap-4 rounded-[6px] border border-[#e5e7eb] bg-white px-[17px] text-left text-[13px] font-medium text-[#475569] shadow-[0_4px_14px_rgba(15,23,42,0.03)] transition hover:border-slate-300"
    >
      <span className="inline-flex min-w-0 items-center gap-[14px]">
        <CalendarDays size={18} strokeWidth={2} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
        <span className="truncate">{label}</span>
      </span>
      <CalendarDays size={15} strokeWidth={2} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
    </button>
  )
}

function ReservationsFilters() {
  return (
    <section className="mt-[31px] grid gap-[15px] md:grid-cols-2 xl:grid-cols-[minmax(290px,1.7fr)_174px_174px_172px_172px_150px]">
      <label className="flex h-[56px] min-w-0 items-center gap-[15px] rounded-[6px] border border-[#e5e7eb] bg-white px-[18px] shadow-[0_4px_14px_rgba(15,23,42,0.03)] focus-within:border-[#ff101c] focus-within:ring-4 focus-within:ring-red-50 md:col-span-2 xl:col-span-1">
        <Search size={21} strokeWidth={2} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
        <input
          className="min-w-0 flex-1 bg-transparent text-[13px] font-medium text-[#111827] outline-none placeholder:text-[#64748b]"
          placeholder="Rechercher par client, véhicule, référence..."
        />
      </label>

      <DateButton label="Date début" />
      <DateButton label="Date fin" />
      <FilterSelect label="Statut" value="Tous" />
      <FilterSelect label="Paiement" value="Tous" />

      <button
        type="button"
        className="inline-flex h-[56px] items-center justify-center gap-[13px] rounded-[6px] border border-[#e5e7eb] bg-white px-[18px] text-[13px] font-black text-[#111827] shadow-[0_4px_14px_rgba(15,23,42,0.03)] transition hover:border-slate-300"
      >
        <Filter size={18} strokeWidth={2.2} aria-hidden="true" />
        Filtres
      </button>
    </section>
  )
}

export default ReservationsFilters
