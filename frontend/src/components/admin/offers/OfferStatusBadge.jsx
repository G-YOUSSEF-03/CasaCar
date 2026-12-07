import { CircleCheck, CircleX } from 'lucide-react'

const statusStyles = {
  Active: 'bg-[#d8f6e3] text-[#00a94f]',
  Inactive: 'bg-[#ffe1e4] text-[#ff101c]',
}

function OfferStatusBadge({ status }) {
  const Icon = status === 'Active' ? CircleCheck : CircleX

  return (
    <span
      className={`inline-flex items-center gap-[6px] rounded-[5px] px-[9px] py-[6px] text-[11px] font-black leading-none ${
        statusStyles[status] || statusStyles.Active
      }`}
    >
      <Icon size={12} strokeWidth={2.5} aria-hidden="true" />
      {status}
    </span>
  )
}

export default OfferStatusBadge
