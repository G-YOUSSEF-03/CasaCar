import { CircleCheck, CircleX } from 'lucide-react'

const statusStyles = {
  Actif: 'bg-[#d8f6e3] text-[#00a94f]',
  Inactif: 'bg-[#ffe1e4] text-[#ff101c]',
}

function UserStatusBadge({ status }) {
  const Icon = status === 'Actif' ? CircleCheck : CircleX

  return (
    <span
      className={`inline-flex items-center gap-[6px] rounded-[5px] px-[9px] py-[6px] text-[11px] font-black leading-none ${
        statusStyles[status] || statusStyles.Actif
      }`}
    >
      <Icon size={12} strokeWidth={2.5} aria-hidden="true" />
      {status}
    </span>
  )
}

export default UserStatusBadge
