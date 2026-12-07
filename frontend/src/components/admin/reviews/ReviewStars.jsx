import { Star } from 'lucide-react'

function ReviewStars({ rating = 5, size = 14 }) {
  return (
    <span className="inline-flex items-center gap-[2px]" aria-label={`${rating} sur 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={size}
          strokeWidth={2}
          className={index < rating ? 'fill-[#f4b400] text-[#f4b400]' : 'fill-[#cbd5e1] text-[#cbd5e1]'}
          aria-hidden="true"
        />
      ))}
    </span>
  )
}

export default ReviewStars
