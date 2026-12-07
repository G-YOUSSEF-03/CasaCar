import { CarFront } from 'lucide-react'

const toneStyles = {
  purple: 'bg-[#efe1ff] text-[#7c3aed]',
  blue: 'bg-[#dff0ff] text-[#0b7bff]',
  green: 'bg-[#d8f6e3] text-[#00a94f]',
  yellow: 'bg-[#fff3d8] text-[#f59e0b]',
  pink: 'bg-[#ffe1ea] text-[#ff2d68]',
  cyan: 'bg-[#d9f7fb] text-[#06a8c4]',
  orange: 'bg-[#ffe9df] text-[#ff5a1f]',
}

function CategoryIconBadge({ tone }) {
  return (
    <span
      className={`grid h-[50px] w-[50px] shrink-0 place-items-center rounded-full ${
        toneStyles[tone] || toneStyles.purple
      }`}
      aria-hidden="true"
    >
      <CarFront size={21} strokeWidth={2.4} />
    </span>
  )
}

export default CategoryIconBadge
