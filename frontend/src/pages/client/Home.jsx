import { ArrowRight, CalendarX, MapPin, ShieldCheck, Tag } from 'lucide-react'
import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import BrandCard from '../../components/client/cars/BrandCard'
import CarCard from '../../components/client/cars/CarCard'
import { brands } from '../../data/cars'
import heroImage from '../../assets/images/client-home-hero.png'
import useApiResource from '../../hooks/useApiResource'
import useFavorites from '../../hooks/useFavorites'
import { carsApi } from '../../services/api'
import { normalizeCar } from '../../services/normalizers'

const benefits = [
  {
    title: 'Assurance incluse',
    text: 'Roulez en toute sécurité avec notre assurance tous risques.',
    icon: ShieldCheck,
  },
  {
    title: 'Annulation flexible',
    text: "Annulez ou modifiez votre réservation gratuitement jusqu'à 48h avant.",
    icon: CalendarX,
  },
  {
    title: 'Meilleurs prix',
    text: 'Profitez des tarifs les plus compétitifs du marché.',
    icon: Tag,
  },
  {
    title: 'Agences partout',
    text: 'Disponible dans plusieurs villes pour mieux vous servir.',
    icon: MapPin,
  },
]

function Home() {
  const { isFavorite, isUpdating, toggleFavorite, error: favoritesError } = useFavorites()
  const carouselBrands = [...brands, ...brands]
  const loadCars = useCallback(async () => {
    const items = await carsApi.list({ per_page: 4 })
    return (Array.isArray(items) ? items : []).map((car) => normalizeCar(car)).slice(0, 4)
  }, [])
  const { data: cars, loading, error } = useApiResource(loadCars)

  return (
    <div className="relative left-1/2 -mb-10 -mt-10 w-screen -translate-x-1/2 overflow-x-hidden bg-white pb-8 text-slate-950">
      <section className="relative min-h-[330px] overflow-hidden bg-white md:min-h-[360px]">
        <img
          src={heroImage}
          alt=""
          className="absolute inset-y-0 right-0 h-full w-full object-cover object-right md:w-[72%]"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white from-[0%] via-white/95 via-[34%] to-white/0 to-[56%]" />

        <div className="relative z-10 mx-auto flex min-h-[330px] w-full max-w-[1410px] items-center px-6 py-8 sm:px-10 md:min-h-[360px] lg:px-16">
          <div className="max-w-[590px]">
            <h1 className="text-[clamp(2.15rem,3.2vw,2.75rem)] font-black leading-[1.16] tracking-normal text-slate-950">
              Trouvez la <span className="text-[#ff101c]">voiture idéale</span>
              <br />
              pour chaque occasion
            </h1>
            <p className="mt-6 max-w-[450px] text-[clamp(1rem,1.25vw,1.1rem)] font-medium leading-8 text-slate-950">
              Large choix de véhicules, prix compétitifs et réservation en toute simplicité.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1410px] px-6 sm:px-10 lg:px-16">
        <section className="mt-6 overflow-hidden pb-2 sm:mt-8">
          <div className="brand-carousel-track flex w-max gap-[var(--brand-gap)] [--brand-gap:0.75rem] [--brand-half-gap:0.375rem] 2xl:[--brand-gap:1rem] 2xl:[--brand-half-gap:0.5rem]">
            {carouselBrands.map((brand, index) => (
              <BrandCard key={`${brand.name}-${index}`} brand={brand} />
            ))}
          </div>
        </section>

        <section className="mt-5">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h2 className="text-[22px] font-black leading-8 text-slate-950">
              Véhicules populaires
            </h2>
            <Link
              to="/vehicles"
              className="inline-flex shrink-0 items-center gap-2 text-[14px] font-extrabold text-slate-950 transition hover:text-[#ff101c]"
            >
              Voir tous les véhicules
              <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {loading ? (
              <p className="text-[14px] font-medium text-slate-600">Chargement des véhicules...</p>
            ) : null}
            {!loading && error ? (
              <p className="text-[14px] font-medium text-[#ff101c]">{error}</p>
            ) : null}
            {!loading && !error && favoritesError ? (
              <p className="text-[14px] font-medium text-[#ff101c]">{favoritesError}</p>
            ) : null}
            {!loading && !error
              ? cars.map((car) => (
                  <CarCard
                    key={car.id}
                    car={car}
                    isFavorite={isFavorite(car.id)}
                    favoriteLoading={isUpdating(car.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                ))
              : null}
          </div>
        </section>

        <section className="mt-5 rounded-[10px] border border-slate-200 bg-white shadow-[0_7px_24px_rgba(15,23,42,0.08)]">
          <div className="grid md:grid-cols-2 xl:grid-cols-4">
            {benefits.map(({ title, text, icon: Icon }, index) => (
              <article
                key={title}
                className={`flex items-center gap-5 px-5 py-5 ${
                  index > 0 ? 'border-t border-slate-200 md:border-t-0' : ''
                } ${index % 2 === 1 ? 'md:border-l md:border-slate-200' : ''} ${
                  index > 0 ? 'xl:border-l xl:border-slate-200' : ''
                }`}
              >
                <span className="grid h-[58px] w-[58px] shrink-0 place-items-center rounded-full border border-red-200 text-[#ff101c]">
                  <Icon size={31} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span>
                  <h3 className="text-[15px] font-extrabold leading-5 text-slate-950">{title}</h3>
                  <p className="mt-2 max-w-[250px] text-[13px] font-medium leading-6 text-slate-700">
                    {text}
                  </p>
                </span>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default Home
