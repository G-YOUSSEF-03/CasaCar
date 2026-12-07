function BrandCard({ brand }) {
  return (
    <button
      type="button"
      className={`flex h-24 min-w-[118px] flex-1 flex-col items-center justify-center rounded-[10px] border bg-white px-3 text-center shadow-[0_5px_18px_rgba(15,23,42,0.08)] transition hover:-translate-y-0.5 hover:border-red-200 2xl:h-[104px] 2xl:min-w-[132px] ${
        brand.active ? 'border-[#ff2b35]' : 'border-slate-200'
      }`}
      aria-pressed={brand.active ? 'true' : 'false'}
    >
      <span className="flex h-12 items-center justify-center">
        <img
          src={brand.logo}
          alt=""
          className="h-11 w-[82px] object-contain"
          aria-hidden="true"
        />
      </span>
      <span className="mt-2 text-[13px] font-semibold leading-none text-slate-950">
        {brand.name}
      </span>
    </button>
  )
}

export default BrandCard
