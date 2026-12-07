import { Star } from 'lucide-react'
import ReviewStars from './ReviewStars'

function ReviewsStats({ stats }) {
  return (
    <section className="mt-[28px] grid gap-[16px] md:grid-cols-2 xl:grid-cols-6">
      <article className="rounded-[7px] border border-[#e5e7eb] bg-white p-[22px] shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
        <p className="text-[14px] font-medium text-[#0f172a]">Note moyenne</p>
        <div className="mt-[22px] flex items-center gap-[13px]">
          <Star size={26} strokeWidth={2} className="fill-[#f4b400] text-[#f4b400]" aria-hidden="true" />
          <p className="text-[27px] font-black leading-none text-[#111827]">
            {stats.average} <span className="text-[14px] font-black">/ 5</span>
          </p>
        </div>
        <p className="mt-[15px] text-[12px] font-medium text-[#0f2a4d]">Basée sur {stats.total} avis</p>
      </article>

      {stats.distribution.map((item) => (
        <article
          key={item.label}
          className="rounded-[7px] border border-[#e5e7eb] bg-white p-[22px] shadow-[0_8px_22px_rgba(15,23,42,0.05)]"
        >
          <p className="text-[14px] font-medium text-[#0f172a]">{item.label}</p>
          <div className="mt-[19px]">
            <ReviewStars rating={item.rating} size={17} />
          </div>
          <p className="mt-[14px] text-[12px] font-medium text-[#0f2a4d]">
            {item.count} avis ({item.percentage}%)
          </p>
          <div className="mt-[13px] h-[4px] overflow-hidden rounded-full bg-[#eef2f7]">
            <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.percentage}%` }} />
          </div>
        </article>
      ))}
    </section>
  )
}

export default ReviewsStats
