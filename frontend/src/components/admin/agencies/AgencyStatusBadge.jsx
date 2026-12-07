import { CircleCheck } from 'lucide-react'

function AgencyStatusBadge({ status }) {
  return (
    <span className="inline-flex items-center gap-[6px] rounded-[5px] bg-[#d8f6e3] px-[9px] py-[6px] text-[11px] font-black leading-none text-[#00a94f]">
      <CircleCheck size={12} strokeWidth={2.5} aria-hidden="true" />
      {status}
    </span>
  )
}

export default AgencyStatusBadge
