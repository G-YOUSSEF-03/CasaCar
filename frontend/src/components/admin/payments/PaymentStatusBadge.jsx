import { CircleCheck, CircleX, Clock3 } from 'lucide-react'

const statusStyles = {
  Payé: 'bg-[#d8f6e3] text-[#00a94f]',
  'En attente': 'bg-[#fff1df] text-[#f97316]',
  Remboursé: 'bg-[#ffe1e4] text-[#ff101c]',
}

function StatusIcon({ status }) {
  if (status === 'Payé') {
    return <CircleCheck size={12} strokeWidth={2.5} aria-hidden="true" />
  }

  if (status === 'Remboursé') {
    return <CircleX size={12} strokeWidth={2.5} aria-hidden="true" />
  }

  return <Clock3 size={12} strokeWidth={2.2} aria-hidden="true" />
}

function PaymentStatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-[6px] rounded-[5px] px-[9px] py-[6px] text-[11px] font-black leading-none ${
        statusStyles[status] || statusStyles.Payé
      }`}
    >
      <StatusIcon status={status} />
      {status}
    </span>
  )
}

export default PaymentStatusBadge
