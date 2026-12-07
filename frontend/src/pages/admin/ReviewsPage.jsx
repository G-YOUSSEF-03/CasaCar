import { Download } from 'lucide-react'
import ReviewsStats from '../../components/admin/reviews/ReviewsStats'
import ReviewsTable, { ReviewsFilters } from '../../components/admin/reviews/ReviewsTable'
import useApiResource from '../../hooks/useApiResource'
import { adminApi } from '../../services/adminApi'

function buildReviewsStats(reviews) {
  const total = reviews.length
  const average = total
    ? (reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) / total).toFixed(1)
    : '0.0'
  const colors = ['bg-[#00a63e]', 'bg-[#84cc16]', 'bg-[#f4b400]', 'bg-[#f97316]', 'bg-[#ff101c]']

  return {
    average,
    total,
    distribution: [5, 4, 3, 2, 1].map((rating, index) => {
      const count = reviews.filter((review) => Number(review.rating || 0) === rating).length
      return {
        label: `${rating} etoiles`,
        rating,
        count,
        percentage: total ? Math.round((count / total) * 100) : 0,
        color: colors[index],
      }
    }),
  }
}

function ReviewsPage() {
  const { data: reviews, loading, error } = useApiResource(adminApi.reviews)
  const stats = buildReviewsStats(reviews)

  return (
    <div className="mx-auto w-full max-w-[1338px] pb-2">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-[27px] font-black leading-tight tracking-normal text-[#05070a]">
            Avis
          </h1>
          <p className="mt-[9px] text-[13px] font-medium leading-6 text-[#334155]">
            Consultez et gérez les avis laissés par les clients.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex h-[39px] shrink-0 items-center justify-center gap-[12px] rounded-[5px] bg-[#ff101c] px-[22px] text-[13px] font-black text-white shadow-[0_8px_18px_rgba(255,16,28,0.22)] transition hover:bg-[#df0611] sm:mt-[9px]"
        >
          <Download size={16} strokeWidth={2.3} aria-hidden="true" />
          Exporter les avis
        </button>
      </header>

      <ReviewsFilters />
      {error ? <p className="mt-4 text-[13px] font-semibold text-[#ff101c]">{error}</p> : null}
      <ReviewsStats stats={stats} />
      <ReviewsTable reviews={loading ? [] : reviews} loading={loading} total={reviews.length} />
    </div>
  )
}

export default ReviewsPage
