import { CalendarDays, ChevronDown, Filter, Search } from 'lucide-react'

function FilterSelect({ label, value }) {
  return (
    <button
      type="button"
      className="flex h-[70px] min-w-0 items-center justify-between gap-4 rounded-[6px] border border-[#e5e7eb] bg-white px-[16px] text-left shadow-[0_4px_14px_rgba(15,23,42,0.03)] transition hover:border-slate-300"
    >
      <span className="min-w-0">
        <span className="block text-[10px] font-semibold leading-none text-[#64748b]">{label}</span>
        <span className="mt-[14px] block text-[12px] font-black leading-none text-[#111827]">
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
      className="flex h-[70px] min-w-0 items-center justify-between gap-4 rounded-[6px] border border-[#e5e7eb] bg-white px-[20px] text-left text-[13px] font-medium text-[#64748b] shadow-[0_4px_14px_rgba(15,23,42,0.03)] transition hover:border-slate-300"
    >
      <span className="inline-flex min-w-0 items-center gap-[14px]">
        <CalendarDays size={17} strokeWidth={2} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
        <span className="truncate">{label}</span>
      </span>
      <CalendarDays size={15} strokeWidth={2} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
    </button>
  )
}

function PaymentFilters() {
  return (
    <section className="mt-[34px] grid gap-[14px] md:grid-cols-2 xl:grid-cols-[minmax(300px,1.72fr)_minmax(180px,0.84fr)_minmax(180px,0.84fr)_160px_160px_158px]">
      <label className="flex h-[70px] min-w-0 items-center gap-[18px] rounded-[6px] border border-[#e5e7eb] bg-white px-[18px] shadow-[0_4px_14px_rgba(15,23,42,0.03)] focus-within:border-[#ff101c] focus-within:ring-4 focus-within:ring-red-50 md:col-span-2 xl:col-span-1">
        <Search size={20} strokeWidth={2} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
        <input
          className="min-w-0 flex-1 bg-transparent text-[13px] font-medium text-[#111827] outline-none placeholder:text-[#64748b]"
          placeholder="Rechercher par référence, client ou réservation..."
        />
      </label>

      <DateButton label="Date début" />
      <DateButton label="Date fin" />
      <FilterSelect label="Méthode" value="Tous" />
      <FilterSelect label="Statut" value="Tous" />

      <button
        type="button"
        className="inline-flex h-[70px] items-center justify-center gap-[13px] rounded-[6px] border border-[#e5e7eb] bg-white px-[18px] text-[13px] font-black text-[#111827] shadow-[0_4px_14px_rgba(15,23,42,0.03)] transition hover:border-slate-300 hover:bg-slate-50"
      >
        <Filter size={18} strokeWidth={2.2} aria-hidden="true" />
        Filtres
      </button>
    </section>
  )
}

export default PaymentFilters
