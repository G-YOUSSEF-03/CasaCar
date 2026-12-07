import { useMemo, useState } from 'react'
import { Filter, Plus, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import AgenciesTable from '../../components/admin/agencies/AgenciesTable'
import useApiResource from '../../hooks/useApiResource'
import { adminApi } from '../../services/adminApi'

function matchesSearch(agency, search) {
  if (!search.trim()) return true

  const query = search.trim().toLowerCase()
  return [agency.name, agency.city, agency.address]
    .filter(Boolean)
    .some((value) => String(value).toLowerCase().includes(query))
}

function AgenciesPage() {
  const [search, setSearch] = useState('')
  const { data: agencies, loading, error } = useApiResource(adminApi.agencies)
  const filteredAgencies = useMemo(
    () => agencies.filter((agency) => matchesSearch(agency, search)),
    [agencies, search],
  )

  return (
    <div className="mx-auto w-full max-w-[1338px] pb-2">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-[27px] font-black leading-tight tracking-normal text-[#05070a]">
            Agences
          </h1>
          <p className="mt-[9px] text-[13px] font-medium leading-6 text-[#334155]">
            Gérez vos agences et leurs informations.
          </p>
        </div>

        <Link
          to="/admin/agencies/create"
          className="inline-flex h-[43px] shrink-0 items-center justify-center gap-[12px] rounded-[5px] bg-[#ff101c] px-[22px] text-[13px] font-black text-white shadow-[0_8px_18px_rgba(255,16,28,0.22)] transition hover:bg-[#df0611] sm:mt-[11px]"
        >
          <Plus size={17} strokeWidth={2.3} aria-hidden="true" />
          Nouvelle agence
        </Link>
      </header>

      <section className="mt-[32px] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex h-[46px] w-full max-w-[426px] items-center gap-[15px] rounded-[5px] border border-[#e5e7eb] bg-white px-[18px] shadow-[0_4px_14px_rgba(15,23,42,0.03)] focus-within:border-[#ff101c] focus-within:ring-4 focus-within:ring-red-50">
          <Search size={18} strokeWidth={2} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
          <input
            className="min-w-0 flex-1 bg-transparent text-[13px] font-medium text-[#111827] outline-none placeholder:text-[#64748b]"
            placeholder="Rechercher par nom, ville ou adresse..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <button
          type="button"
          className="inline-flex h-[46px] w-full items-center justify-center gap-[12px] rounded-[5px] border border-[#e5e7eb] bg-white px-[20px] text-[13px] font-black text-[#111827] shadow-[0_4px_14px_rgba(15,23,42,0.03)] transition hover:border-slate-300 hover:bg-slate-50 sm:w-auto"
        >
          <Filter size={17} strokeWidth={2.2} aria-hidden="true" />
          Filtres
        </button>
      </section>

      {error ? <p className="mt-4 text-[13px] font-semibold text-[#ff101c]">{error}</p> : null}
      <AgenciesTable agencies={loading ? [] : filteredAgencies} loading={loading} total={filteredAgencies.length} />
    </div>
  )
}

export default AgenciesPage
