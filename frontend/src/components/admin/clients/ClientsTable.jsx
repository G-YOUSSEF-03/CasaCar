import { ArrowLeft, ArrowRight, ChevronsUpDown, Eye, MoreVertical } from 'lucide-react'
import ClientAvatar from './ClientAvatar'

const columns = ['Client', 'Âge', 'Téléphone', 'Email', 'Réservations', 'Inscription', 'Actions']

function ClientRow({ client }) {
  return (
    <tr className="border-b border-[#e5e7eb] transition hover:bg-[#f8fafc] last:border-0">
      <td className="px-[25px] py-[14px] align-middle">
        <div className="flex min-w-0 items-center gap-[17px]">
          <ClientAvatar initials={client.initials} tone={client.tone} />
          <span className="truncate text-[13px] font-black text-[#111827]">{client.name}</span>
        </div>
      </td>
      <td className="px-[18px] py-[14px] align-middle text-[13px] font-medium text-[#0f2a4d]">
        {client.age}
      </td>
      <td className="px-[18px] py-[14px] align-middle text-[13px] font-medium text-[#0f2a4d]">
        {client.phone}
      </td>
      <td className="px-[18px] py-[14px] align-middle text-[13px] font-medium text-[#0f2a4d]">
        {client.email}
      </td>
      <td className="px-[18px] py-[14px] align-middle text-center text-[13px] font-medium text-[#0f2a4d]">
        {client.reservations}
      </td>
      <td className="px-[18px] py-[14px] align-middle text-[13px] font-medium text-[#0f2a4d]">
        {client.registeredAt}
      </td>
      <td className="px-[22px] py-[14px] align-middle">
        <div className="flex items-center justify-center gap-[15px]">
          <button
            type="button"
            className="grid h-[38px] w-[38px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a] transition hover:border-slate-300 hover:bg-slate-50"
            aria-label={`Voir ${client.name}`}
          >
            <Eye size={16} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="grid h-[38px] w-[38px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a] transition hover:border-slate-300 hover:bg-slate-50"
            aria-label={`Actions ${client.name}`}
          >
            <MoreVertical size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </td>
    </tr>
  )
}

function ClientCard({ client }) {
  return (
    <article className="rounded-[7px] border border-[#e5e7eb] bg-white p-4 shadow-[0_6px_16px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <ClientAvatar initials={client.initials} tone={client.tone} />
          <div className="min-w-0">
            <p className="truncate text-[13px] font-black text-[#111827]">{client.name}</p>
            <p className="mt-1 text-[12px] font-medium text-[#0f2a4d]">{client.email}</p>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            className="grid h-[34px] w-[34px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a]"
            aria-label={`Voir ${client.name}`}
          >
            <Eye size={15} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="grid h-[34px] w-[34px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a]"
            aria-label={`Actions ${client.name}`}
          >
            <MoreVertical size={15} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="mt-4 grid gap-2 text-[12px] font-medium text-[#0f2a4d] sm:grid-cols-2">
        <p><span className="font-black text-[#111827]">Âge :</span> {client.age}</p>
        <p><span className="font-black text-[#111827]">Téléphone :</span> {client.phone}</p>
        <p><span className="font-black text-[#111827]">Réservations :</span> {client.reservations}</p>
        <p><span className="font-black text-[#111827]">Inscription :</span> {client.registeredAt}</p>
      </div>
    </article>
  )
}

function ClientsTable({ clients, loading = false, total = clients.length }) {
  return (
    <section className="mt-[22px] overflow-hidden rounded-[7px] border border-[#e5e7eb] bg-white shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
      <div className="hidden lg:block">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="border-b border-[#e5e7eb]">
              {columns.map((column) => (
                <th
                  key={column}
                  className={`h-[57px] px-[18px] text-[12px] font-black text-[#0f172a] ${
                    column === 'Client' ? 'w-[25%] pl-[25px]' : ''
                  } ${column === 'Âge' ? 'w-[8%]' : ''} ${
                    column === 'Téléphone' ? 'w-[15%]' : ''
                  } ${column === 'Email' ? 'w-[19%]' : ''} ${
                    column === 'Réservations' ? 'w-[13%] text-center' : ''
                  } ${column === 'Inscription' ? 'w-[13%]' : ''} ${
                    column === 'Actions' ? 'w-[12%] text-center' : ''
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
            ) : clients.length ? clients.map((client) => (
              <ClientRow key={client.email} client={client} />
            )) : (
              <tr>
                <td colSpan={columns.length} className="px-[18px] py-8 text-center text-[13px] font-medium text-[#334155]">
                  Aucun client trouve.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 p-4 lg:hidden">
        {loading ? (
          <p className="text-center text-[13px] font-medium text-[#334155]">Chargement...</p>
        ) : clients.length ? clients.map((client) => (
          <ClientCard key={client.email} client={client} />
        )) : (
          <p className="text-center text-[13px] font-medium text-[#334155]">Aucun client trouve.</p>
        )}
      </div>

      <footer className="flex flex-col gap-4 px-[24px] py-[11px] text-[13px] font-medium text-[#334155] sm:flex-row sm:items-center sm:justify-between">
        <p>Affichage de {total ? 1 : 0} à {clients.length} sur {total} clients</p>
        <nav className="flex items-center gap-[10px]" aria-label="Pagination des clients">
          <button
            type="button"
            className="grid h-[32px] w-[34px] place-items-center rounded-[6px] bg-white text-[#0f172a] transition hover:bg-slate-50"
            aria-label="Page précédente"
          >
            <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
          </button>
          {['1', '2', '3', '4', '5', '...', '13'].map((page) => (
            <button
              key={page}
              type="button"
              className={`grid h-[32px] min-w-[34px] place-items-center rounded-[6px] px-[10px] text-[13px] font-bold transition ${
                page === '1'
                  ? 'bg-[#ff101c] text-white shadow-[0_8px_16px_rgba(255,16,28,0.24)]'
                  : 'bg-white text-[#0f172a] hover:bg-slate-50'
              }`}
              aria-current={page === '1' ? 'page' : undefined}
            >
              {page}
            </button>
          ))}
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

export default ClientsTable
