import {
  CalendarDays,
  Check,
  ChevronDown,
  Filter,
  Headphones,
  Lock,
  Search,
  ShieldCheck,
  Tag,
} from 'lucide-react'
import { useCallback, useState } from 'react'
import useApiResource from '../../hooks/useApiResource'
import api, { getCarImageUrl, PLACEHOLDER_CAR_IMAGE } from '../../services/api'

const categories = [
  { label: 'Toutes les offres' },
  { label: 'Offres spéciales' },
  { label: 'Longue durée' },
  { label: 'Week-end' },
  { label: 'Dernière minute' },
]

const discounts = ['10% et plus', '20% et plus', '30% et plus']
const pageSize = 6
const sortOptions = ['Meilleures offres', 'Réduction', 'Plus récent', 'Prix croissant', 'Prix décroissant']

function firstValue(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== '')
}

function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
}

function displayValue(value, fallback = '') {
  if (value === undefined || value === null || value === '') {
    return fallback
  }

  if (typeof value === 'object') {
    return fallback
  }

  return String(value)
}

function getNumber(value) {
  const amount = firstValue(value?.amount, value?.price, value)
  const number = Number(String(amount ?? '').replace(/[^\d.-]/g, ''))

  return Number.isFinite(number) ? number : 0
}

function formatMoney(value) {
  const amount = getNumber(value)

  return amount > 0 ? `${amount} DH` : ''
}

function formatDate(value) {
  if (!value) {
    return ''
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return String(value).slice(0, 10)
  }

  return date.toLocaleDateString('fr-FR')
}

function getDiscountLabel(offer) {
  const discount = firstValue(
    offer.discount_value,
    offer.discountValue,
    offer.discount_amount,
    offer.discount_percent,
    offer.discountPercentage,
  )
  const value = getNumber(discount)
  const rawType = normalizeText(firstValue(offer.discount_type, offer.discountType, offer.type_reduction))

  if (discount === undefined || discount === null || discount === '') {
    return 'Offre'
  }

  if (value === 0) {
    return '-0%'
  }

  if (rawType.includes('fixed') || rawType.includes('amount') || rawType.includes('montant') || rawType.includes('dh')) {
    return `-${value} DH`
  }

  return `-${value}%`
}

function getOfferImage(offer, car) {
  const image = firstValue(offer.image_url, offer.image, offer.image_path)

  if (image) {
    return getCarImageUrl(image)
  }

  if (car) {
    return getCarImageUrl(car)
  }

  return PLACEHOLDER_CAR_IMAGE
}

function normalizeOfferItem(offer) {
  const car = firstValue(offer.car, offer.vehicle, {}) || {}
  const carBrand = displayValue(firstValue(car.brand, car.brand_name, car.marque))
  const carModel = displayValue(firstValue(car.model, car.model_name, car.modele, car.name, car.nom))
  const title = displayValue(
    firstValue(offer.title, offer.name, offer.label, [carBrand, carModel].filter(Boolean).join(' ')),
    'Offre CasaCar',
  )
  const type = displayValue(firstValue(offer.offer_type, offer.type, offer.category), 'Offre')
  const vehicleType = displayValue(
    firstValue(car.category?.name, car.category, car.category_name, car.type, offer.vehicle_type),
  )
  const priceValue = getNumber(
    firstValue(
      offer.new_price,
      offer.offer_price,
      offer.discounted_price,
      car.price_per_day,
      car.daily_price,
      car.rental_price,
      car.prix_jour,
      car.price,
    ),
  )

  return {
    ...offer,
    id: firstValue(offer.id, offer.code, title),
    title,
    description: displayValue(firstValue(offer.description, offer.details), ''),
    code: displayValue(firstValue(offer.code, offer.promo_code, offer.coupon_code), ''),
    type,
    category: type,
    discountLabel: getDiscountLabel(offer),
    discountValue: getNumber(
      firstValue(
        offer.discount_value,
        offer.discountValue,
        offer.discount_amount,
        offer.discount_percent,
        offer.discountPercentage,
      ),
    ),
    image: getOfferImage(offer, car),
    startDate: formatDate(firstValue(offer.start_date, offer.starts_at, offer.valid_from)),
    endDate: formatDate(firstValue(offer.end_date, offer.ends_at, offer.valid_until)),
    createdAt: firstValue(offer.created_at, offer.createdAt, offer.start_date),
    car,
    carBrand,
    carModel,
    carName: [carBrand, carModel].filter(Boolean).join(' '),
    vehicleType,
    priceValue,
    price: formatMoney(priceValue),
  }
}

function getCategoryMatch(offer, selectedCategory) {
  if (selectedCategory === 'Toutes les offres') {
    return true
  }

  const selected = normalizeText(selectedCategory)
  const searchable = normalizeText(`${offer.category} ${offer.type} ${offer.title} ${offer.description}`)

  if (selected.includes('speciales')) {
    return searchable.includes('special') || searchable.includes('promotion') || searchable.includes('offre')
  }

  if (selected.includes('longue')) {
    return searchable.includes('longue') || searchable.includes('long')
  }

  if (selected.includes('week-end')) {
    return searchable.includes('week-end') || searchable.includes('weekend')
  }

  if (selected.includes('derniere')) {
    return searchable.includes('derniere') || searchable.includes('last')
  }

  return searchable.includes(selected)
}

function sortOffers(offers, sortBy) {
  if (sortBy === 'Réduction') {
    return [...offers].sort((a, b) => b.discountValue - a.discountValue)
  }

  if (sortBy === 'Plus récent') {
    return [...offers].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
  }

  if (sortBy === 'Prix croissant') {
    return [...offers].sort((a, b) => (a.priceValue || Infinity) - (b.priceValue || Infinity))
  }

  if (sortBy === 'Prix décroissant') {
    return [...offers].sort((a, b) => b.priceValue - a.priceValue)
  }

  return offers
}

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Annulation gratuite',
    text: "Annulez sans frais jusqu'à 48h avant le début de votre location.",
  },
  {
    icon: Tag,
    title: 'Meilleurs prix garantis',
    text: 'Nous vous garantissons les meilleurs prix du marché.',
  },
  {
    icon: Headphones,
    title: 'Support 24/7',
    text: 'Notre équipe est disponible toute la journée pour vous aider.',
  },
  {
    icon: Lock,
    title: 'Paiement sécurisé',
    text: 'Vos informations sont protégées par un cryptage SSL.',
  },
]

function Checkbox({ label, checked = false, onChange }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className="flex items-center gap-3 text-left text-[14px] font-medium text-[#05070A] transition hover:text-[#E60012]"
    >
      <span
        className={`grid h-4 w-4 shrink-0 place-items-center rounded-[3px] border ${
          checked ? 'border-[#E60012] bg-[#E60012]' : 'border-slate-300 bg-white'
        }`}
      >
        {checked ? <Check size={12} strokeWidth={3} className="text-white" /> : null}
      </span>
      {label}
    </button>
  )
}

function SelectBox({ value, options, onChange }) {
  return (
    <label className="relative mt-3 block">
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full appearance-none rounded-[6px] border border-[#D5DAE2] bg-white px-4 pr-10 text-left text-[14px] font-medium text-[#05070A] outline-none transition focus:border-[#E60012] focus:ring-4 focus:ring-red-50"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <ChevronDown
        size={17}
        strokeWidth={1.9}
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
        aria-hidden="true"
      />
    </label>
  )
}

function FilterSection({ title, children }) {
  return (
    <section className="border-b border-[#E5E7EB] py-5 first:pt-0 last:border-b-0">
      <h3 className="text-[14px] font-black leading-none text-[#05070A]">{title}</h3>
      {children}
    </section>
  )
}

function OfferCard({ offer }) {
  return (
    <article className="flex min-h-[430px] flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.055)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(15,23,42,0.10)]">
      <div className="flex items-center justify-between gap-3 px-5 pt-5">
        <span className="rounded-full bg-red-50 px-3 py-1.5 text-[12px] font-black leading-none text-[#B9000E]">
          {offer.type}
        </span>
        <span className="rounded-[6px] bg-[#E60012] px-3 py-2 text-[13px] font-black leading-none text-white shadow-[0_7px_16px_rgba(230,0,18,0.22)]">
          {offer.discountLabel}
        </span>
      </div>

      <div className="mx-5 mt-5 flex h-[150px] items-center justify-center rounded-lg bg-[#F8FAFC] px-6 py-4">
        <img
          src={offer.image}
          alt={offer.title}
          className="max-h-full w-full object-contain"
          onError={(event) => {
            event.currentTarget.src = PLACEHOLDER_CAR_IMAGE
          }}
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="min-w-0 flex-1">
          <h3
            className="text-[18px] font-black leading-6 text-[#05070A]"
            style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
          >
            {offer.title}
          </h3>
          {offer.description ? (
            <p
              className="mt-2 text-[14px] font-medium leading-5 text-[#4B5563]"
              style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
            >
              {offer.description}
            </p>
          ) : null}
        </div>

        <div className="mt-4 grid gap-3 border-t border-[#EEF2F7] pt-4 text-[13px] font-medium text-[#05070A]">
          {offer.code ? (
            <div className="flex items-center justify-between gap-3 rounded-[7px] bg-[#F8FAFC] px-3 py-2">
              <span className="text-[#6B7280]">Code offre</span>
              <span className="font-black tracking-wide text-[#E60012]">{offer.code}</span>
            </div>
          ) : null}

          {offer.startDate || offer.endDate ? (
            <div className="flex items-center gap-2 text-[#4B5563]">
              <CalendarDays size={16} strokeWidth={1.8} className="shrink-0 text-[#E60012]" />
              <span>
                {offer.startDate || 'Date flexible'}{offer.endDate ? ` - ${offer.endDate}` : ''}
              </span>
            </div>
          ) : null}

          {offer.carName ? (
            <div className="text-[#4B5563]">
              Véhicule : <span className="font-bold text-[#05070A]">{offer.carName}</span>
            </div>
          ) : null}

          {offer.price ? (
            <div>
              <span className="text-[20px] font-black leading-none text-[#E60012]">{offer.price}</span>
              <span className="ml-1 text-[13px] font-medium text-[#05070A]">/ jour</span>
            </div>
          ) : null}

          <button
            type="button"
            className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-[7px] bg-[#E60012] px-4 text-[14px] font-black text-white shadow-[0_10px_20px_rgba(230,0,18,0.18)] transition hover:bg-[#c90010]"
          >
            Voir l'offre
          </button>
        </div>
      </div>
    </article>
  )
}

function Benefit({ icon: Icon, title, text, showDivider }) {
  return (
    <div
      className={`flex min-w-0 gap-5 px-6 py-6 ${
        showDivider ? 'lg:border-r lg:border-[#DDE2EA]' : ''
      }`}
    >
      <span className="grid h-[66px] w-[66px] shrink-0 place-items-center rounded-full border border-red-100 bg-white text-[#E60012] shadow-[0_0_0_12px_rgba(230,0,18,0.035)]">
        <Icon size={33} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <div className="min-w-0 pt-1">
        <h3 className="text-[15px] font-black leading-5 text-[#05070A]">{title}</h3>
        <p className="mt-2 text-[14px] font-medium leading-6 text-[#05070A]">{text}</p>
      </div>
    </div>
  )
}

function Offers() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Toutes les offres')
  const [selectedVehicleType, setSelectedVehicleType] = useState('Tous les types')
  const [selectedDiscount, setSelectedDiscount] = useState('')
  const [sortBy, setSortBy] = useState('Meilleures offres')
  const [page, setPage] = useState(1)
  const loadOffers = useCallback(async () => {
    const response = await api.get('/offers')
    const offersData = response.data.data || response.data

    return (Array.isArray(offersData) ? offersData : []).map((offer) => normalizeOfferItem(offer))
  }, [])
  const { data: offers, loading, error } = useApiResource(loadOffers)
  const vehicleTypes = [
    'Tous les types',
    ...Array.from(new Set(offers.map((offer) => offer.vehicleType).filter(Boolean))),
  ]
  const normalizedSearch = normalizeText(searchTerm)
  const filteredOffers = sortOffers(
    offers.filter((offer) => {
      const matchesSearch = normalizedSearch
        ? [offer.title, offer.code, offer.description, offer.carBrand, offer.carModel]
            .some((value) => normalizeText(value).includes(normalizedSearch))
        : true
      const matchesCategory = getCategoryMatch(offer, selectedCategory)
      const matchesVehicleType = selectedVehicleType === 'Tous les types' || offer.vehicleType === selectedVehicleType
      const minDiscount = selectedDiscount ? Number(selectedDiscount.match(/\d+/)?.[0] || 0) : 0
      const matchesDiscount = minDiscount ? offer.discountValue >= minDiscount : true

      return matchesSearch && matchesCategory && matchesVehicleType && matchesDiscount
    }),
    sortBy,
  )
  const totalPages = Math.max(1, Math.ceil(filteredOffers.length / pageSize))
  const pageStart = (page - 1) * pageSize
  const paginatedOffers = filteredOffers.slice(pageStart, pageStart + pageSize)
  const showPagination = totalPages > 1

  function resetPage() {
    setPage(1)
  }

  function resetFilters() {
    setSearchTerm('')
    setSelectedCategory('Toutes les offres')
    setSelectedVehicleType('Tous les types')
    setSelectedDiscount('')
    setSortBy('Meilleures offres')
    setPage(1)
  }

  return (
    <div className="relative left-1/2 -mb-10 -mt-10 w-screen -translate-x-1/2 overflow-x-hidden bg-[#F9FAFB] pb-10 text-[#05070A]">
      <div className="mx-auto w-full max-w-[1450px] px-4 py-8 sm:px-8 lg:px-10">
        <header className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_586px] lg:items-start">
          <div>
            <h1 className="text-[32px] font-black leading-tight tracking-normal text-[#05070A]">
              Nos offres
            </h1>
            <p className="mt-3 max-w-[390px] text-[15px] font-medium leading-6 text-[#05070A]">
              Profitez de nos meilleures offres et économisez
              <br className="hidden sm:block" />
              sur vos locations de voiture.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_142px]">
            <label className="relative block min-w-0">
              <Search
                size={20}
                strokeWidth={1.9}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#05070A]"
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Rechercher une offre, une voiture..."
                value={searchTerm}
                onChange={(event) => {
                  setSearchTerm(event.target.value)
                  resetPage()
                }}
                className="h-[54px] w-full rounded-[7px] border border-[#D5DAE2] bg-white pl-14 pr-4 text-[15px] font-medium text-[#05070A] outline-none transition placeholder:text-[#6B7280] focus:border-[#E60012] focus:ring-4 focus:ring-red-50"
              />
            </label>

            <button
              type="button"
              className="inline-flex h-[54px] items-center justify-center gap-3 rounded-[7px] border border-[#D5DAE2] bg-white px-5 text-[15px] font-black text-[#05070A] transition hover:border-red-200 hover:text-[#E60012]"
            >
              <Filter size={19} strokeWidth={1.9} aria-hidden="true" />
              Filtres
            </button>
          </div>
        </header>

        <div className="mt-8 grid gap-6 lg:grid-cols-[276px_minmax(0,1fr)]">
          <aside className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_8px_26px_rgba(15,23,42,0.055)] lg:self-start">
            <h2 className="text-[18px] font-black leading-tight text-[#05070A]">Filtres</h2>

            <FilterSection title="Catégories">
              <div className="mt-5 grid gap-4">
                {categories.map((category) => (
                  <Checkbox
                    key={category.label}
                    label={category.label}
                    checked={selectedCategory === category.label}
                    onChange={() => {
                      setSelectedCategory(category.label)
                      resetPage()
                    }}
                  />
                ))}
              </div>
            </FilterSection>

            <FilterSection title="Type de véhicule">
              <SelectBox
                value={selectedVehicleType}
                options={vehicleTypes}
                onChange={(value) => {
                  setSelectedVehicleType(value)
                  resetPage()
                }}
              />
            </FilterSection>

            <FilterSection title="Réduction">
              <div className="mt-5 grid gap-4">
                {discounts.map((discount) => (
                  <Checkbox
                    key={discount}
                    label={discount}
                    checked={selectedDiscount === discount}
                    onChange={() => {
                      setSelectedDiscount(selectedDiscount === discount ? '' : discount)
                      resetPage()
                    }}
                  />
                ))}
              </div>
            </FilterSection>

            <FilterSection title="Durée de location">
              <SelectBox value="Toutes les durées" options={["Toutes les durées"]} onChange={resetPage} />
            </FilterSection>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 inline-flex h-11 w-full items-center justify-center gap-3 rounded-[6px] bg-[#E60012] px-4 text-[15px] font-black text-white shadow-[0_10px_20px_rgba(230,0,18,0.22)] transition hover:bg-[#c90010]"
            >
              <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent" />
              Réinitialiser
            </button>
          </aside>

          <main className="min-w-0">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[16px] font-medium text-[#05070A]">
                {loading ? 'Chargement des offres...' : `${filteredOffers.length} offres disponibles`}
              </p>

              <div className="flex items-center gap-3 self-start sm:self-auto">
                <span className="text-[14px] font-medium text-[#05070A]">Trier par :</span>
                <label className="relative">
                  <select
                    value={sortBy}
                    onChange={(event) => {
                      setSortBy(event.target.value)
                      resetPage()
                    }}
                    className="h-11 min-w-[170px] appearance-none rounded-[6px] border border-[#D5DAE2] bg-white px-4 pr-10 text-[14px] font-medium text-[#05070A] outline-none transition focus:border-[#E60012] focus:ring-4 focus:ring-red-50"
                  >
                    {sortOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                  <ChevronDown size={17} strokeWidth={1.9} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                </label>
              </div>
            </div>

            <section className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {!loading && error ? (
                <p className="text-[14px] font-medium text-[#E60012]">{error}</p>
              ) : null}
              {!loading && !error && filteredOffers.length === 0 ? (
                <p className="col-span-full py-8 text-center text-[14px] font-medium text-[#05070A]">
                  Aucune offre trouvée
                </p>
              ) : null}
              {!loading && !error
                ? paginatedOffers.map((offer) => <OfferCard key={offer.id} offer={offer} />)
                : null}
            </section>

            {showPagination ? (
              <nav className="mt-7 flex items-center justify-center gap-1.5" aria-label="Pagination">
                <button
                  type="button"
                  onClick={() => setPage((currentPage) => Math.max(1, currentPage - 1))}
                  className="h-9 rounded-md border border-[#D5DAE2] bg-white px-3 text-[14px] font-bold text-[#05070A] transition hover:border-red-200 hover:text-[#E60012] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-[#D5DAE2] disabled:hover:text-[#05070A]"
                  disabled={page === 1}
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber)}
                    className={`grid h-9 w-9 place-items-center rounded-md border bg-white text-[14px] font-bold transition ${
                      pageNumber === page
                        ? 'border-[#E60012] text-[#E60012]'
                        : 'border-[#D5DAE2] text-[#05070A] hover:border-red-200 hover:text-[#E60012]'
                    }`}
                    aria-current={pageNumber === page ? 'page' : undefined}
                    disabled={pageNumber === page}
                  >
                    {pageNumber}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setPage((currentPage) => Math.min(totalPages, currentPage + 1))}
                  className="h-9 rounded-md border border-[#D5DAE2] bg-white px-3 text-[14px] font-bold text-[#05070A] transition hover:border-red-200 hover:text-[#E60012] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-[#D5DAE2] disabled:hover:text-[#05070A]"
                  disabled={page === totalPages}
                >
                  Next
                </button>
              </nav>
            ) : null}
          </main>
        </div>

        <section className="mt-10 rounded-xl border border-[#E5E7EB] bg-white shadow-[0_8px_26px_rgba(15,23,42,0.06)]">
          <div className="grid md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => (
              <Benefit
                key={benefit.title}
                {...benefit}
                showDivider={index < benefits.length - 1}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default Offers
