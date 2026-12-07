import PaymentFilters from '../../components/admin/payments/PaymentFilters'
import PaymentsTable from '../../components/admin/payments/PaymentsTable'
import useApiResource from '../../hooks/useApiResource'
import { adminApi } from '../../services/adminApi'

function PaymentsPage() {
  const { data: payments, loading, error } = useApiResource(adminApi.payments)

  return (
    <div className="mx-auto w-full max-w-[1338px] pb-2">
      <header>
        <h1 className="text-[27px] font-black leading-tight tracking-normal text-[#05070a]">
          Paiements
        </h1>
        <p className="mt-[9px] text-[13px] font-medium leading-6 text-[#334155]">
          Consultez et gérez tous les paiements effectués.
        </p>
      </header>

      <PaymentFilters />
      {error ? <p className="mt-4 text-[13px] font-semibold text-[#ff101c]">{error}</p> : null}
      <PaymentsTable payments={loading ? [] : payments} loading={loading} total={payments.length} />
    </div>
  )
}

export default PaymentsPage
