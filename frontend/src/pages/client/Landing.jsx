import {
  BadgePercent,
  ChevronDown,
  Globe2,
  Headphones,
  ShieldCheck,
  User,
  UserPlus,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import heroImage from '../../assets/images/casacar-landing-hero.png'
import logoImage from '../../assets/images/casacar-logo.png'

const features = [
  {
    label: 'Réservation sécurisée',
    icon: ShieldCheck,
  },
  {
    label: 'Meilleurs prix garantis',
    icon: BadgePercent,
  },
  {
    label: 'Service client 24/7',
    icon: Headphones,
  },
]

function Landing() {
  return (
    <section className="flex min-h-[100svh] w-screen flex-col overflow-x-hidden bg-white text-[#05070A] md:h-screen md:min-h-0 md:flex-row md:overflow-hidden">
      <div className="relative z-20 flex w-full flex-col bg-white px-6 py-6 md:h-full md:w-[43%] md:min-w-0 md:px-[clamp(2.5rem,4.7vw,4.4rem)] md:py-[clamp(1.25rem,3.5vh,2.45rem)]">
        <img
          src={logoImage}
          alt="CasaCar"
          className="h-auto w-[168px] shrink-0 md:w-[clamp(150px,12vw,190px)]"
        />

        <div className="mt-10 flex flex-1 flex-col md:mt-0 md:min-h-0 md:justify-center md:py-[clamp(1rem,2.8vh,2rem)]">
          <div className="max-w-[540px]">
          <div className="flex items-center gap-4">
            <span className="h-[2px] w-7 bg-[#E60012]" aria-hidden="true" />
            <p className="text-sm font-extrabold uppercase tracking-[0.08em] text-[#E60012] md:text-[clamp(0.75rem,0.98vw,0.95rem)]">
              BIENVENUE CHEZ CASACAR
            </p>
          </div>

          <h1 className="mt-8 text-[clamp(3rem,5vw,4.75rem)] font-black leading-[0.98] tracking-normal md:mt-[clamp(1.55rem,4vh,2.4rem)]">
            Votre liberté
            <br />
            commence <span className="text-[#E60012]">ici.</span>
          </h1>

          <p className="mt-6 max-w-[520px] text-[clamp(1rem,1.32vw,1.25rem)] font-medium leading-[1.48] text-slate-600 md:mt-[clamp(1rem,2.7vh,1.55rem)]">
            Louez le véhicule idéal parmi une large sélection et profitez d’un
            service fiable, rapide et sécurisé.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row md:mt-[clamp(1.35rem,3.6vh,2rem)]">
            <Link
              to="/login"
              className="inline-flex h-[60px] w-full items-center justify-center gap-3 rounded-md bg-[#E60012] px-6 text-base font-bold text-white shadow-[0_14px_30px_rgba(230,0,18,0.18)] transition hover:bg-[#c90010] sm:w-[202px] md:h-[clamp(58px,7.9vh,64px)] md:w-[clamp(188px,14.7vw,210px)]"
            >
              <User size={22} strokeWidth={1.8} aria-hidden="true" />
              <span>Se connecter</span>
            </Link>

            <Link
              to="/register"
              className="inline-flex h-[60px] w-full items-center justify-center gap-3 rounded-md border border-[#E60012] bg-white px-6 text-base font-bold text-[#05070A] transition hover:bg-red-50 sm:w-[230px] md:h-[clamp(58px,7.9vh,64px)] md:w-[clamp(214px,16.4vw,236px)]"
            >
              <UserPlus size={22} strokeWidth={1.8} aria-hidden="true" />
              <span>Créer un compte</span>
            </Link>
          </div>
          </div>
        </div>

        <div className="mt-10 grid max-w-[540px] shrink-0 grid-cols-1 gap-5 sm:grid-cols-3 md:mt-0 md:gap-3">
          {features.map(({ label, icon: Icon }, index) => (
            <div
              key={label}
              className={`flex items-center gap-3 ${
                index > 0
                  ? 'sm:border-l sm:border-slate-200 sm:pl-[clamp(0.8rem,1.25vw,1.35rem)]'
                  : ''
              }`}
            >
              <Icon
                size={34}
                strokeWidth={1.9}
                className="shrink-0 text-[#E60012]"
                aria-hidden="true"
              />
              <p className="max-w-[112px] text-[13px] font-bold leading-snug text-[#05070A] md:text-[clamp(0.75rem,0.94vw,0.88rem)]">
                {label}
              </p>
            </div>
          ))}
        </div>

        <div className="landing-dot-pattern" aria-hidden="true" />
      </div>

      <div className="relative h-[42svh] w-full overflow-hidden md:h-full md:w-[57%]">
        <img
          src={heroImage}
          alt="Voiture CasaCar devant la Mosquée Hassan II"
          className="h-full w-full object-cover object-center"
        />

        <svg
          className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-[29vw] max-w-[285px] text-white md:block"
          viewBox="0 0 285 1024"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0 0H247C204 85 156 181 99 292C40 406 24 486 58 577C82 642 100 817 89 1024H0Z"
          />
        </svg>

        <div className="absolute right-[clamp(2rem,2.55vw,2.65rem)] top-[clamp(1.8rem,6.2vh,4rem)] z-10 hidden items-center gap-3 text-[#05070A] md:flex">
          <Globe2 size={29} strokeWidth={2.1} aria-hidden="true" />
          <span className="text-lg font-bold tracking-wide">FR</span>
          <ChevronDown size={18} strokeWidth={2.2} aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}

export default Landing
