import { ArrowLeft, ArrowRight, ChevronsUpDown, MoreVertical, Pencil } from 'lucide-react'
import CategoryIconBadge from './CategoryIconBadge'

const columns = [
  'Catégorie',
  'Description',
  'Nombre de véhicules',
  'Prix par jour (min)',
  'Actions',
]

function CategoryRow({ category }) {
  return (
    <tr className="border-b border-[#edf0f4] transition hover:bg-[#f8fafc] last:border-0">
      <td className="px-[33px] py-[18px] align-middle">
        <div className="flex min-w-0 items-center gap-[18px]">
          <CategoryIconBadge tone={category.tone} />
          <span className="truncate text-[12px] font-black text-[#111827]">{category.name}</span>
        </div>
      </td>
      <td className="px-[18px] py-[18px] align-middle">
        <p className="max-w-[330px] text-[12px] font-medium leading-[21px] text-[#0f2a4d]">
          {category.description}
        </p>
      </td>
      <td className="px-[18px] py-[18px] text-center align-middle text-[12px] font-medium text-[#0f2a4d]">
        {category.vehicleCount}
      </td>
      <td className="px-[18px] py-[18px] text-center align-middle text-[12px] font-medium text-[#0f2a4d]">
        {category.minimumPrice}
      </td>
      <td className="px-[22px] py-[18px] align-middle">
        <div className="flex items-center justify-center gap-[14px]">
          <button
            type="button"
            className="grid h-[38px] w-[38px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a] transition hover:border-slate-300 hover:bg-slate-50"
            aria-label={`Modifier ${category.name}`}
          >
            <Pencil size={16} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="grid h-[38px] w-[38px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a] transition hover:border-slate-300 hover:bg-slate-50"
            aria-label={`Actions ${category.name}`}
          >
            <MoreVertical size={17} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>
      </td>
    </tr>
  )
}

function CategoryCard({ category }) {
  return (
    <article className="rounded-[7px] border border-[#e5e7eb] bg-white p-4 shadow-[0_6px_16px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <CategoryIconBadge tone={category.tone} />
          <div className="min-w-0">
            <p className="truncate text-[13px] font-black text-[#111827]">{category.name}</p>
            <p className="mt-1 text-[12px] font-medium leading-5 text-[#0f2a4d]">
              {category.description}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            className="grid h-[34px] w-[34px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a]"
            aria-label={`Modifier ${category.name}`}
          >
            <Pencil size={15} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="grid h-[34px] w-[34px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a]"
            aria-label={`Actions ${category.name}`}
          >
            <MoreVertical size={15} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="mt-4 grid gap-2 text-[12px] font-medium text-[#0f2a4d] sm:grid-cols-2">
        <p><span className="font-black text-[#111827]">Véhicules :</span> {category.vehicleCount}</p>
        <p><span className="font-black text-[#111827]">Prix min :</span> {category.minimumPrice}</p>
      </div>
    </article>
  )
}

function CategoriesTable({ categories, loading = false, total = categories.length }) {
  return (
    <section className="mt-[28px] overflow-hidden rounded-[7px] border border-[#e5e7eb] bg-white shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
      <div className="hidden lg:block">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="border-b border-[#e5e7eb]">
              {columns.map((column) => (
                <th
                  key={column}
                  className={`h-[58px] px-[18px] text-[12px] font-black text-[#0f172a] ${
                    column === 'Catégorie' ? 'w-[19%] pl-[33px]' : ''
                  } ${column === 'Description' ? 'w-[33%]' : ''} ${
                    column === 'Nombre de véhicules' ? 'w-[21%] text-center' : ''
                  } ${column === 'Prix par jour (min)' ? 'w-[20%] text-center' : ''} ${
                    column === 'Actions' ? 'w-[14%] text-center' : ''
                  }`}
                >
                  <span className={`inline-flex items-center gap-[8px] ${column === 'Actions' ? 'justify-center' : ''}`}>
                    {column}
                    {column !== 'Actions' ? (
                      <ChevronsUpDown size={12} strokeWidth={2.1} className="text-[#0f2a4d]" aria-hidden="true" />
                    ) : null}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="px-[18px] py-8 text-center text-[13px] font-medium text-[#334155]">
                  Chargement...
                </td>
              </tr>
            ) : categories.length ? categories.map((category) => (
              <CategoryRow key={category.name} category={category} />
            )) : (
              <tr>
                <td colSpan={columns.length} className="px-[18px] py-8 text-center text-[13px] font-medium text-[#334155]">
                  Aucune categorie trouvee.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 p-4 lg:hidden">
        {loading ? (
          <p className="text-center text-[13px] font-medium text-[#334155]">Chargement...</p>
        ) : categories.length ? categories.map((category) => (
          <CategoryCard key={category.name} category={category} />
        )) : (
          <p className="text-center text-[13px] font-medium text-[#334155]">Aucune categorie trouvee.</p>
        )}
      </div>

      <footer className="flex flex-col gap-4 px-[22px] py-[16px] text-[13px] font-medium text-[#334155] sm:flex-row sm:items-center sm:justify-between">
        <p>Affichage de {total ? 1 : 0} à {categories.length} sur {total} catégories</p>
        <nav className="flex items-center gap-[13px]" aria-label="Pagination des catégories">
          <button
            type="button"
            className="grid h-[32px] w-[34px] place-items-center rounded-[6px] bg-white text-[#0f172a] transition hover:bg-slate-50"
            aria-label="Page précédente"
          >
            <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="grid h-[32px] min-w-[34px] place-items-center rounded-[6px] bg-[#ff101c] px-[10px] text-[13px] font-bold text-white shadow-[0_8px_16px_rgba(255,16,28,0.24)]"
            aria-current="page"
          >
            1
          </button>
          <button
            type="button"
            className="grid h-[32px] w-[34px] place-items-center rounded-[6px] bg-white text-[#0f172a] transition hover:bg-slate-50"
            aria-label="Page suivante"
          >
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </button>
        </nav>
      </footer>
    </section>
  )
}

export default CategoriesTable
