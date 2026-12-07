import { Filter, Plus, Search } from 'lucide-react'
import ClientsTable from '../../components/admin/clients/ClientsTable'
import useApiResource from '../../hooks/useApiResource'
import { adminApi } from '../../services/adminApi'

function ClientsPage() {
  const { data: clients, loading, error } = useApiResource(adminApi.clients)

  return (
    <div className="mx-auto w-full max-w-[1338px] pb-2">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-[27px] font-black leading-tight tracking-normal text-[#05070a]">
            Clients
          </h1>
          <p className="mt-[9px] text-[13px] font-medium leading-6 text-[#334155]">
            Gérez et consultez tous vos clients.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-[17px] sm:pt-[3px]">
          <button
            type="button"
            className="inline-flex h-[39px] items-center justify-center gap-[12px] rounded-[5px] border border-[#e5e7eb] bg-white px-[20px] text-[13px] font-black text-[#111827] shadow-[0_4px_14px_rgba(15,23,42,0.03)] transition hover:border-slate-300"
          >
            <Filter size={17} strokeWidth={2.2} aria-hidden="true" />
            Filtres
          </button>
          <button
            type="button"
            className="inline-flex h-[39px] items-center justify-center gap-[11px] rounded-[5px] bg-[#ff101c] px-[22px] text-[13px] font-black text-white shadow-[0_8px_18px_rgba(255,16,28,0.22)] transition hover:bg-[#df0611]"
          >
            <Plus size={17} strokeWidth={2.3} aria-hidden="true" />
            Nouveau client
          </button>
        </div>
      </header>

      <section className="mt-[31px]">
        <label className="flex h-[42px] w-full max-w-[356px] items-center gap-[15px] rounded-[5px] border border-[#e5e7eb] bg-white px-[17px] shadow-[0_4px_14px_rgba(15,23,42,0.03)] focus-within:border-[#ff101c] focus-within:ring-4 focus-within:ring-red-50">
          <Search size={18} strokeWidth={2} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
          <input
            className="min-w-0 flex-1 bg-transparent text-[13px] font-medium text-[#111827] outline-none placeholder:text-[#64748b]"
            placeholder="Rechercher par nom, email ou téléphone..."
          />
        </label>
      </section>

      {error ? <p className="mt-4 text-[13px] font-semibold text-[#ff101c]">{error}</p> : null}
      <ClientsTable clients={loading ? [] : clients} loading={loading} total={clients.length} />
    </div>
  )
}

export default ClientsPage
