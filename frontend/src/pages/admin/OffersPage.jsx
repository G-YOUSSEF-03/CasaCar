import { Plus } from 'lucide-react'
import OffersTable from '../../components/admin/offers/OffersTable'
import useApiResource from '../../hooks/useApiResource'
import { adminApi } from '../../services/adminApi'

function OffersPage() {
  const { data: offers, loading, error } = useApiResource(adminApi.offers)

  return (
    <div className="mx-auto w-full max-w-[1338px] pb-2">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-[27px] font-black leading-tight tracking-normal text-[#05070a]">
            Offres
          </h1>
          <p className="mt-[9px] text-[13px] font-medium leading-6 text-[#334155]">
            Créez et gérez les offres et promotions pour attirer plus de clients.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex h-[40px] shrink-0 items-center justify-center gap-[12px] rounded-[5px] bg-[#ff101c] px-[22px] text-[13px] font-black text-white shadow-[0_8px_18px_rgba(255,16,28,0.22)] transition hover:bg-[#df0611] sm:mt-[10px]"
        >
          <Plus size={17} strokeWidth={2.3} aria-hidden="true" />
          Ajouter une offre
        </button>
      </header>

      {error ? <p className="mt-4 text-[13px] font-semibold text-[#ff101c]">{error}</p> : null}
      <OffersTable offers={loading ? [] : offers} loading={loading} total={offers.length} />
    </div>
  )
}

export default OffersPage
