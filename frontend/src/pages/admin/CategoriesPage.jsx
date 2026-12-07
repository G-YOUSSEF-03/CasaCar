import { Filter, Plus, Search } from 'lucide-react'
import CategoriesTable from '../../components/admin/categories/CategoriesTable'
import useApiResource from '../../hooks/useApiResource'
import { adminApi } from '../../services/adminApi'

function CategoriesPage() {
  const { data: categories, loading, error } = useApiResource(adminApi.categories)

  return (
    <div className="mx-auto w-full max-w-[1338px] pb-2">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-[27px] font-black leading-tight tracking-normal text-[#05070a]">
            Catégories
          </h1>
          <p className="mt-[9px] text-[13px] font-medium leading-6 text-[#334155]">
            Gérez les catégories de véhicules.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex h-[40px] shrink-0 items-center justify-center gap-[12px] rounded-[5px] bg-[#ff101c] px-[22px] text-[13px] font-black text-white shadow-[0_8px_18px_rgba(255,16,28,0.22)] transition hover:bg-[#df0611] sm:mt-[12px]"
        >
          <Plus size={17} strokeWidth={2.3} aria-hidden="true" />
          Nouvelle catégorie
        </button>
      </header>

      <section className="mt-[30px] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex h-[44px] w-full max-w-[344px] items-center gap-[15px] rounded-[5px] border border-[#e5e7eb] bg-white px-[18px] shadow-[0_4px_14px_rgba(15,23,42,0.03)] focus-within:border-[#ff101c] focus-within:ring-4 focus-within:ring-red-50">
          <Search size={18} strokeWidth={2} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
          <input
            className="min-w-0 flex-1 bg-transparent text-[13px] font-medium text-[#111827] outline-none placeholder:text-[#64748b]"
            placeholder="Rechercher par nom ou description..."
          />
        </label>

        <button
          type="button"
          className="inline-flex h-[44px] w-full items-center justify-center gap-[12px] rounded-[5px] border border-[#e5e7eb] bg-white px-[20px] text-[13px] font-black text-[#111827] shadow-[0_4px_14px_rgba(15,23,42,0.03)] transition hover:border-slate-300 hover:bg-slate-50 sm:w-auto"
        >
          <Filter size={17} strokeWidth={2.2} aria-hidden="true" />
          Filtres
        </button>
      </section>

      {error ? <p className="mt-4 text-[13px] font-semibold text-[#ff101c]">{error}</p> : null}
      <CategoriesTable categories={loading ? [] : categories} loading={loading} total={categories.length} />
    </div>
  )
}

export default CategoriesPage
