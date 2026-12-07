import {
  Baby,
  Bus,
  Camera,
  Car,
  ChevronRight,
  CircleGauge,
  CircleParking,
  Clock3,
  CreditCard,
  Filter,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Search,
  ShieldCheck,
  Wifi,
} from 'lucide-react'
import { useCallback, useState } from 'react'
import logoImage from '../../assets/images/casacar-logo.png'
import useApiResource from '../../hooks/useApiResource'
import { agenciesApi } from '../../services/api'
import { normalizeAgency } from '../../services/normalizers'

const features = [
  { icon: Car, label: '120+ véhicules' },
  { icon: Bus, label: 'Navette gratuite' },
  { icon: CircleParking, label: 'Parking gratuit' },
  { icon: Wifi, label: 'Wi-Fi gratuit' },
]

const serviceTemplates = [
  { icon: Bus, label: 'Navette gratuite' },
  { icon: CircleParking, label: 'Parking gratuit' },
  { icon: Wifi, label: 'Wi-Fi gratuit' },
  { icon: Baby, label: 'Sièges enfants' },
  { icon: Clock3, label: 'Assistance 24/7' },
  { icon: CreditCard, label: 'Paiement CB' },
  { icon: CircleGauge, label: 'Kilométrage illimité' },
  { icon: ShieldCheck, label: 'Assurance incluse' },
]

function getServiceIcon(label) {
  const normalized = String(label || '').toLowerCase()

  if (normalized.includes('navette')) return Bus
  if (normalized.includes('parking')) return CircleParking
  if (normalized.includes('wi')) return Wifi
  if (normalized.includes('si')) return Baby
  if (normalized.includes('assistance')) return Clock3
  if (normalized.includes('paiement') || normalized.includes('cb')) return CreditCard
  if (normalized.includes('kilom')) return CircleGauge
  if (normalized.includes('assurance')) return ShieldCheck

  return ShieldCheck
}

function AgencyPhoto({ image, variant = 'terminal', large = false, name = 'Agence CasaCar' }) {
  if (image) {
    return (
      <div
        className={`relative isolate overflow-hidden rounded-[8px] bg-slate-200 ${
          large ? 'h-[236px] w-full lg:h-[252px]' : 'h-[94px] w-[156px] shrink-0 sm:w-[166px]'
        }`}
      >
        <img src={image} alt={name} className="h-full w-full object-cover" />
      </div>
    )
  }

  const isCity = variant === 'city'
  const isTerminal = variant === 'terminal'

  return (
    <div
      className={`relative isolate overflow-hidden rounded-[8px] bg-slate-200 ${
        large ? 'h-[236px] w-full lg:h-[252px]' : 'h-[94px] w-[156px] shrink-0 sm:w-[166px]'
      }`}
    >
      <div
        className={`absolute inset-0 ${
          isCity
            ? 'bg-[linear-gradient(180deg,#7fc9ef_0%,#b7e4ff_42%,#e8eef2_43%,#d9dee3_100%)]'
            : 'bg-[linear-gradient(180deg,#c6ccd3_0%,#eef1f4_39%,#d7dbe0_40%,#a5abb2_100%)]'
        }`}
      />
      <div className="absolute inset-x-0 top-0 h-1/2 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.32)_0_3px,transparent_3px_56px)]" />

      {isCity ? (
        <>
          <span className="absolute bottom-0 left-7 h-[82%] w-7 rounded-t-full bg-[linear-gradient(90deg,#7b5129,#a77138)]" />
          <span className="absolute bottom-0 right-8 h-[75%] w-6 rounded-t-full bg-[linear-gradient(90deg,#7b5129,#a77138)]" />
          <span className="absolute left-2 top-2 h-12 w-20 rounded-full bg-emerald-600/70 blur-[1px]" />
          <span className="absolute right-0 top-0 h-14 w-24 rounded-full bg-emerald-600/70 blur-[1px]" />
          <div className="absolute bottom-0 left-[12%] h-[56%] w-[76%] rounded-t-[12px] bg-[#15191f] shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
            <div className="absolute left-0 right-0 top-0 h-9 bg-white">
              <img src={logoImage} alt="" className="mx-auto mt-1 h-7 w-auto object-contain" />
            </div>
            <div className="absolute bottom-0 left-4 right-4 top-11 grid grid-cols-3 gap-2">
              <span className="bg-sky-100/70" />
              <span className="bg-sky-100/70" />
              <span className="bg-sky-100/70" />
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="absolute left-[7%] top-3 h-8 w-28 rounded bg-[#1b1c1f] text-center text-[9px] font-black leading-8 text-yellow-400">
            {isTerminal ? 'Gate B' : 'CasaCar'}
          </div>
          <div className="absolute right-[5%] top-5 h-7 w-24 rounded bg-[#1b1c1f] text-center text-[8px] font-black leading-7 text-yellow-400">
            Car Rent
          </div>
          <div
            className={`absolute left-1/2 top-[27%] -translate-x-1/2 rounded-t-[8px] bg-[#2b2f35] shadow-[0_16px_34px_rgba(0,0,0,0.35)] ${
              large ? 'h-[132px] w-[min(320px,55vw)]' : 'h-[58px] w-[112px]'
            }`}
          >
            <div className="absolute left-0 right-0 top-0 bg-white shadow-sm">
              <img
                src={logoImage}
                alt=""
                className={`mx-auto object-contain ${large ? 'h-16 py-2' : 'h-8 py-1'}`}
              />
            </div>
            <div className="absolute bottom-0 left-4 right-4 grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((item) => (
                <span key={item} className={`${large ? 'h-8' : 'h-3.5'} bg-sky-100/55`} />
              ))}
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[30%] bg-[linear-gradient(180deg,rgba(255,255,255,0.2),rgba(60,64,70,0.45))]" />
          {[12, 28, 72, 88].map((left) => (
            <span
              key={left}
              className="absolute bottom-0 top-0 w-2 bg-white/35"
              style={{ left: `${left}%` }}
            />
          ))}
        </>
      )}
    </div>
  )
}

function AgencyCard({ agency, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(agency.id)}
      className={`group flex min-w-0 items-center gap-4 rounded-xl border bg-white p-3 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(15,23,42,0.08)] ${
        agency.active
          ? 'border-[#E60012] bg-red-50/35 shadow-[0_8px_28px_rgba(230,0,18,0.08)]'
          : 'border-[#E5E7EB] shadow-[0_8px_24px_rgba(15,23,42,0.045)]'
      }`}
    >
      <AgencyPhoto image={agency.imageUrl || agency.image} variant={agency.variant} name={agency.name} />
      <div className="min-w-0 flex-1 py-1">
        <h2 className="text-left text-base font-black leading-5 text-[#05070A]">{agency.name}</h2>
        <p className="mt-2 flex items-start gap-2 text-xs font-medium leading-5 text-[#4B5563]">
          <MapPin size={14} strokeWidth={1.8} className="mt-0.5 shrink-0 text-[#05070A]" />
          <span>
            {agency.address[0]}
            <br />
            {agency.address[1]}
          </span>
        </p>
        <p className="mt-2 flex items-center gap-2 text-xs font-bold text-[#16A34A]">
          <span className="h-2.5 w-2.5 rounded-full border border-[#16A34A]" />
          {agency.status}
        </p>
      </div>
      <ChevronRight
        size={21}
        strokeWidth={2}
        className={`shrink-0 ${agency.active ? 'text-[#E60012]' : 'text-[#05070A]'}`}
        aria-hidden="true"
      />
    </button>
  )
}

function Feature({ icon: Icon, label, showDivider }) {
  return (
    <div
      className={`flex min-w-0 items-center gap-2 px-2 py-2 text-sm font-bold text-[#05070A] ${
        showDivider ? '2xl:border-r 2xl:border-[#E5E7EB]' : ''
      }`}
    >
      <Icon size={18} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
      <span className="min-w-0 whitespace-nowrap">{label}</span>
    </div>
  )
}

function ServiceBadge({ icon: Icon, label }) {
  return (
    <span className="inline-flex min-w-0 items-center justify-center gap-2 rounded-[7px] border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-medium text-[#05070A]">
      <Icon size={17} strokeWidth={1.9} className="shrink-0 text-[#E60012]" aria-hidden="true" />
      {label}
    </span>
  )
}

function Agencies() {
  const [selectedAgencyId, setSelectedAgencyId] = useState(null)
  const loadAgencies = useCallback(async () => {
    const items = await agenciesApi.list()
    return (Array.isArray(items) ? items : []).map((agency, index) =>
      normalizeAgency(agency, index),
    )
  }, [])
  const { data: agencies, loading, error } = useApiResource(loadAgencies)
  const activeAgency = agencies.find((agency) => String(agency.id) === String(selectedAgencyId)) || agencies[0] || null
  const activeAgencyId = activeAgency?.id
  const selectedAddress = activeAgency?.address || []
  const displayedServices = activeAgency?.services?.length
    ? activeAgency.services.map((label) => ({ label, icon: getServiceIcon(label) }))
    : serviceTemplates
  const displayedHours = activeAgency?.openingHours?.length
    ? activeAgency.openingHours
    : [
        ['Lundi - Dimanche', 'Ouvert 24h/24'],
        ['Jours feries', 'Ouvert 24h/24'],
      ]

  return (
    <div className="relative left-1/2 -mb-10 -mt-10 w-screen -translate-x-1/2 overflow-x-hidden bg-[#F9FAFB] pb-10 text-[#05070A]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8">
        <header className="grid gap-6 lg:grid-cols-[410px_minmax(0,1fr)] xl:grid-cols-[430px_minmax(0,1fr)] lg:items-start">
          <div>
            <h1 className="text-3xl font-black leading-tight tracking-normal text-[#05070A]">
              Nos agences
            </h1>
            <p className="mt-2 max-w-[370px] text-sm font-medium leading-6 text-[#05070A]">
              Trouvez l'agence CasaCar la plus proche de vous
              <br className="hidden sm:block" />
              et récupérez votre véhicule facilement.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_132px]">
            <label className="relative block min-w-0">
              <Search
                size={20}
                strokeWidth={1.9}
                className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[#05070A]"
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Rechercher une agence, une ville, un aéroport..."
                className="h-12 w-full rounded-[7px] border border-[#D5DAE2] bg-white pl-14 pr-4 text-sm font-medium text-[#05070A] outline-none transition placeholder:text-[#6B7280] focus:border-[#E60012] focus:ring-4 focus:ring-red-50"
              />
            </label>

            <button
              type="button"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[7px] border border-[#D5DAE2] bg-white px-4 text-sm font-black text-[#05070A] transition hover:border-red-200 hover:text-[#E60012]"
            >
              <Filter size={19} strokeWidth={1.9} aria-hidden="true" />
              Filtres
            </button>
          </div>
        </header>

        <main className="mt-7 grid gap-6 lg:grid-cols-[410px_minmax(0,1fr)] xl:grid-cols-[430px_minmax(0,1fr)]">
          <aside className="grid gap-3 lg:self-start">
            {loading ? (
              <p className="text-sm font-medium text-[#05070A]">Chargement des agences...</p>
            ) : null}
            {!loading && error ? (
              <p className="text-sm font-medium text-[#E60012]">{error}</p>
            ) : null}
            {!loading && !error && agencies.length === 0 ? (
              <p className="text-sm font-medium text-[#05070A]">
                Aucune agence disponible pour le moment.
              </p>
            ) : null}
            {!loading && !error
              ? agencies.map((agency) => (
                  <AgencyCard
                    key={agency.id || agency.name}
                    agency={{ ...agency, active: String(agency.id) === String(activeAgencyId) }}
                    onSelect={setSelectedAgencyId}
                  />
                ))
              : null}
          </aside>

          <section className="min-w-0 rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-[0_8px_28px_rgba(15,23,42,0.06)] sm:p-5">
            <div className="relative">
              <AgencyPhoto
                image={activeAgency?.imageUrl || activeAgency?.image}
                variant={activeAgency?.variant || 'terminal'}
                name={activeAgency?.name}
                large
              />
              <span className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-[6px] bg-black/75 px-3 py-2 text-[13px] font-black leading-none text-white">
                <Camera size={15} strokeWidth={2} aria-hidden="true" />1 / 6
              </span>
            </div>

            <div className="mt-5 grid gap-5 2xl:grid-cols-[minmax(0,1fr)_306px]">
              <div className="min-w-0">
                <h2 className="text-2xl font-black leading-tight text-[#05070A]">
                  {activeAgency?.name || 'CasaCar'}
                </h2>
                <p className="mt-2 flex min-w-0 items-center gap-2 text-sm font-medium text-[#05070A]">
                  <MapPin size={18} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
                  <span className="min-w-0">{selectedAddress.filter(Boolean).join(', ')}</span>
                </p>
                <span className="mt-3 inline-flex rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold leading-none text-[#16A34A]">
                  {activeAgency?.status || 'Ouverte'}
                </span>

                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  {features.map((feature, index) => (
                    <Feature
                      key={feature.label}
                      {...feature}
                      showDivider={index < features.length - 1}
                    />
                  ))}
                </div>

                <p className="mt-5 max-w-[665px] text-sm font-medium leading-6 text-[#374151]">
                  {activeAgency?.description ||
                    "Notre agence CasaCar vous accueille avec un service rapide et confortable pour votre location."}
                </p>
              </div>

              <aside className="min-w-0 rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.045)]">
                <h3 className="text-base font-black leading-6 text-[#05070A]">
                  Informations pratiques
                </h3>
                <div className="mt-4 grid gap-3 text-xs font-medium leading-5 text-[#05070A]">
                  <p className="flex min-w-0 items-center gap-3">
                    <Phone size={17} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
                    {activeAgency?.phone || '+212 5 22 53 90 00'}
                  </p>
                  <p className="flex min-w-0 items-center gap-3">
                    <Mail size={17} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
                    <span className="min-w-0 break-all">
                      {activeAgency?.email || 'contact@casacar.ma'}
                    </span>
                  </p>
                  <p className="flex min-w-0 items-start gap-3">
                    <MapPin size={17} strokeWidth={1.8} className="mt-0.5 shrink-0" />
                    <span>
                      {selectedAddress[0] || 'Adresse CasaCar'}
                      <br />
                      {selectedAddress[1] || ''}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[6px] border border-[#E60012] bg-white px-4 text-sm font-black text-[#E60012] transition hover:bg-red-50"
                >
                  <Navigation size={18} strokeWidth={1.9} aria-hidden="true" />
                  Itinéraire
                </button>
              </aside>
            </div>

            <div className="my-5 h-px bg-[#E5E7EB]" />

            <div className="grid gap-4 2xl:grid-cols-[290px_minmax(0,1fr)]">
              <section className="min-w-0 rounded-xl border border-[#E5E7EB] bg-white p-4">
                <h3 className="flex items-center gap-2 text-base font-black text-[#05070A]">
                  <Clock3 size={19} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
                  Horaires d'ouverture
                </h3>
                <div className="mt-4 grid gap-3">
                  {displayedHours.map(([day, value]) => (
                    <div
                      key={day}
                      className="flex items-center justify-between gap-3 rounded-[7px] border border-[#E5E7EB] px-3 py-2.5 text-xs font-medium text-[#05070A]"
                    >
                      <span>{day}</span>
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="min-w-0 rounded-xl border border-[#E5E7EB] bg-white p-4">
                <h3 className="text-base font-black text-[#05070A]">Services disponibles</h3>
                <div className="mt-4 flex flex-wrap gap-3">
                  {displayedServices.map((service) => (
                    <ServiceBadge key={service.label} {...service} />
                  ))}
                </div>
              </section>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default Agencies
