import { ChevronDown, Filter, Plus, Search } from 'lucide-react'
import { Link } from 'react-router-dom'

const filters = [
  { key: 'category', label: 'Catégorie' },
  { key: 'status', label: 'Statut' },
  { key: 'transmission', label: 'Transmission' },
  { key: 'fuel', label: 'Carburant' },
]

function FilterSelect({ label, value, options, onChange }) {
  return (
    <label
      className="flex h-[48px] min-w-0 items-center justify-between gap-4 rounded-[6px] border border-[#e5e7eb] bg-white px-[15px] text-left shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
    >
      <span className="min-w-0">
        <span className="block text-[10px] font-medium leading-none text-[#64748b]">{label}</span>
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="mt-[5px] block w-full min-w-0 appearance-none bg-transparent pr-6 text-[13px] font-semibold leading-none text-[#0f172a] outline-none"
        >
          <option value="">{label === 'Statut' || label === 'Carburant' ? 'Tous' : 'Toutes'}</option>
          {options.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </span>
      <ChevronDown size={16} strokeWidth={2} className="shrink-0 text-[#0f172a]" />
    </label>
  )
}

function VehicleFilters({ search, filters: activeFilters, filterOptions, onSearchChange, onFilterChange }) {
  return (
    <section className="mt-[30px]">
      <div className="grid gap-4 xl:grid-cols-[minmax(240px,310px)_minmax(0,1fr)_auto_auto] xl:items-center">
        <label className="relative block w-full">
          <Search
            size={20}
            strokeWidth={2}
            className="pointer-events-none absolute left-[16px] top-1/2 -translate-y-1/2 text-[#0f172a]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            className="h-[48px] w-full rounded-[6px] border border-[#e5e7eb] bg-white pl-[45px] pr-4 text-[13px] font-medium text-[#0f172a] outline-none shadow-[0_1px_2px_rgba(15,23,42,0.03)] placeholder:text-[#64748b] focus:border-[#ff101c] focus:ring-4 focus:ring-red-50"
            placeholder="Rechercher un véhicule..."
          />
        </label>

        <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filters.map((filter) => (
            <FilterSelect
              key={filter.key}
              label={filter.label}
              value={activeFilters[filter.key]}
              options={filterOptions[filter.key]}
              onChange={(value) => onFilterChange(filter.key, value)}
            />
          ))}
        </div>

        <button
          type="button"
          className="inline-flex h-[48px] shrink-0 items-center justify-center gap-[12px] rounded-[6px] border border-[#e5e7eb] bg-white px-[24px] text-[13px] font-extrabold text-[#0f172a] shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:border-slate-300"
        >
          <Filter size={18} strokeWidth={2.3} aria-hidden="true" />
          Filtres
        </button>

        <Link
          to="/admin/vehicles/add"
          className="inline-flex h-[48px] shrink-0 items-center justify-center gap-[10px] rounded-[6px] bg-[#ff101c] px-[18px] text-[13px] font-black text-white shadow-[0_8px_18px_rgba(255,16,28,0.22)] transition hover:bg-[#df0611]"
        >
          <Plus size={17} strokeWidth={2.4} aria-hidden="true" />
          Ajouter un véhicule
        </Link>
      </div>
    </section>
  )
}

export default VehicleFilters
