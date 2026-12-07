import { ArrowLeft, ArrowRight, ChevronsUpDown, MoreVertical, Pencil } from 'lucide-react'
import { Link } from 'react-router-dom'
import fallbackAgencyImage from '../../../assets/images/about-agency-building.png'
import AgencyStatusBadge from './AgencyStatusBadge'

const columns = ['Agence', 'Ville', 'Adresse', 'Téléphone', 'Email', 'Statut', 'Actions']

function AgencyName({ agency }) {
  return (
    <div className="flex min-w-0 items-center gap-[18px]">
      <img
        src={agency.image}
        alt=""
        className="h-[78px] w-[120px] shrink-0 rounded-[5px] object-cover"
        style={{ objectPosition: agency.imagePosition }}
        onError={(event) => {
          event.currentTarget.src = fallbackAgencyImage
        }}
      />
      <span className="min-w-0 text-[13px] font-black leading-[23px] text-[#111827]">
        {agency.name}
      </span>
    </div>
  )
}

function AgencyActions({ agency, compact = false }) {
  const size = compact ? 'h-[34px] w-[34px]' : 'h-[43px] w-[43px]'
  const iconSize = compact ? 15 : 16
  const name = agency.name
  const editPath = `/admin/agencies/edit/${agency.id}`

  return (
    <div className="flex items-center justify-center gap-[12px]">
      <Link
        to={editPath}
        className={`grid ${size} place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a] transition hover:border-slate-300 hover:bg-slate-50`}
        aria-label={`Modifier ${name}`}
      >
        <Pencil size={iconSize} strokeWidth={2} aria-hidden="true" />
      </Link>
      <button
        type="button"
        className={`grid ${size} place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a] transition hover:border-slate-300 hover:bg-slate-50`}
        aria-label={`Actions ${name}`}
      >
        <MoreVertical size={iconSize + 1} strokeWidth={2.2} aria-hidden="true" />
      </button>
    </div>
  )
}

function AgencyRow({ agency }) {
  return (
    <tr className="border-b border-[#edf0f4] transition hover:bg-[#f8fafc] last:border-0">
      <td className="px-[16px] py-[16px] align-middle">
        <AgencyName agency={agency} />
      </td>
      <td className="px-[18px] py-[16px] align-middle text-[13px] font-medium text-[#0f2a4d]">
        {agency.city}
      </td>
      <td className="px-[18px] py-[16px] align-middle">
        <p className="text-[13px] font-medium leading-[24px] text-[#0f2a4d]">{agency.address}</p>
      </td>
      <td className="px-[18px] py-[16px] align-middle text-[13px] font-medium text-[#0f2a4d]">
        {agency.phone}
      </td>
      <td className="px-[18px] py-[16px] align-middle">
        <p className="break-words text-[13px] font-medium leading-[24px] text-[#0f2a4d]">{agency.email}</p>
      </td>
      <td className="px-[18px] py-[16px] align-middle">
        <AgencyStatusBadge status={agency.status} />
      </td>
      <td className="px-[16px] py-[16px] align-middle">
        <AgencyActions agency={agency} />
      </td>
    </tr>
  )
}

function AgencyCard({ agency }) {
  return (
    <article className="rounded-[7px] border border-[#e5e7eb] bg-white p-4 shadow-[0_6px_16px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={agency.image}
            alt=""
            className="h-[58px] w-[88px] shrink-0 rounded-[5px] object-cover"
            style={{ objectPosition: agency.imagePosition }}
            onError={(event) => {
              event.currentTarget.src = fallbackAgencyImage
            }}
          />
          <div className="min-w-0">
            <p className="text-[13px] font-black leading-5 text-[#111827]">{agency.name}</p>
            <p className="mt-1 text-[12px] font-medium text-[#0f2a4d]">{agency.city}</p>
          </div>
        </div>
        <AgencyStatusBadge status={agency.status} />
      </div>

      <div className="mt-4 grid gap-2 text-[12px] font-medium leading-5 text-[#0f2a4d] sm:grid-cols-2">
        <p><span className="font-black text-[#111827]">Adresse :</span> {agency.address}</p>
        <p><span className="font-black text-[#111827]">Téléphone :</span> {agency.phone}</p>
        <p className="sm:col-span-2"><span className="font-black text-[#111827]">Email :</span> {agency.email}</p>
      </div>

      <div className="mt-4 flex justify-end">
        <AgencyActions agency={agency} compact />
      </div>
    </article>
  )
}

function AgenciesTable({ agencies, loading = false, total = agencies.length }) {
  return (
    <section className="mt-[28px] overflow-hidden rounded-[7px] border border-[#e5e7eb] bg-white shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
      <div className="hidden lg:block">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="border-b border-[#e5e7eb]">
              {columns.map((column) => (
                <th
                  key={column}
                  className={`h-[70px] px-[18px] text-[13px] font-black text-[#0f172a] ${
                    column === 'Agence' ? 'w-[22%] pl-[66px]' : ''
                  } ${column === 'Ville' ? 'w-[12%]' : ''} ${
                    column === 'Adresse' ? 'w-[19%]' : ''
                  } ${column === 'Téléphone' ? 'w-[14%]' : ''} ${
                    column === 'Email' ? 'w-[17%]' : ''
                  } ${column === 'Statut' ? 'w-[10%]' : ''} ${
                    column === 'Actions' ? 'w-[10%] text-center' : ''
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
            ) : agencies.length ? agencies.map((agency) => (
              <AgencyRow key={agency.id || agency.email || agency.name} agency={agency} />
            )) : (
              <tr>
                <td colSpan={columns.length} className="px-[18px] py-8 text-center text-[13px] font-medium text-[#334155]">
                  Aucune agence trouvee.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 p-4 lg:hidden">
        {loading ? (
          <p className="text-center text-[13px] font-medium text-[#334155]">Chargement...</p>
        ) : agencies.length ? agencies.map((agency) => (
          <AgencyCard key={agency.id || agency.email || agency.name} agency={agency} />
        )) : (
          <p className="text-center text-[13px] font-medium text-[#334155]">Aucune agence trouvee.</p>
        )}
      </div>

      <footer className="flex flex-col gap-4 px-[22px] py-[26px] text-[13px] font-medium text-[#334155] sm:flex-row sm:items-center sm:justify-between">
        <p>Affichage de {total ? 1 : 0} à {agencies.length} sur {total} agences</p>
        <nav className="flex items-center gap-[13px]" aria-label="Pagination des agences">
          <button
            type="button"
            className="grid h-[32px] w-[34px] place-items-center rounded-[6px] bg-white text-[#0f172a] transition hover:bg-slate-50"
            aria-label="Page précédente"
          >
            <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="grid h-[38px] min-w-[38px] place-items-center rounded-[6px] bg-[#ff101c] px-[10px] text-[13px] font-bold text-white shadow-[0_8px_16px_rgba(255,16,28,0.24)]"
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

export default AgenciesTable
