import {
  ArrowRight,
  BadgeCheck,
  CarFront,
  Clock3,
  Headphones,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  WalletCards,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import agencyImage from '../../assets/images/about-agency-building.png'
import handoffImage from '../../assets/images/about-keys-handoff.png'

const stats = [
  { value: '12K+', label: 'clients satisfaits' },
  { value: '120+', label: 'véhicules disponibles' },
  { value: '15', label: 'agences partenaires' },
  { value: '4.9/5', label: 'note moyenne' },
]

const history = [
  {
    year: '2018',
    title: 'Première agence à Casablanca',
    text: 'CasaCar démarre avec une idée simple : rendre la location claire, rapide et fiable.',
  },
  {
    year: '2021',
    title: 'Une flotte plus large',
    text: 'Nous élargissons notre sélection avec des citadines, berlines, SUV et modèles premium.',
  },
  {
    year: '2024',
    title: 'Une expérience 100% digitale',
    text: 'Recherche, réservation et suivi deviennent plus fluides depuis une interface unique.',
  },
]

const features = [
  {
    icon: ShieldCheck,
    title: 'Réservation sécurisée',
    text: 'Paiement protégé, contrats clairs et assurance incluse sur chaque location.',
  },
  {
    icon: WalletCards,
    title: 'Prix transparents',
    text: 'Aucun frais caché : vous comparez les offres et choisissez en toute confiance.',
  },
  {
    icon: Clock3,
    title: 'Service rapide',
    text: 'Validation simple, remise des clés efficace et assistance disponible à chaque étape.',
  },
]

const values = [
  {
    icon: HeartHandshake,
    title: 'Confiance',
    text: 'Nous construisons une relation durable avec chaque client et chaque agence.',
  },
  {
    icon: BadgeCheck,
    title: 'Qualité',
    text: 'Chaque véhicule est contrôlé pour offrir une expérience propre, sûre et confortable.',
  },
  {
    icon: Headphones,
    title: 'Écoute',
    text: 'Notre équipe accompagne les conducteurs avant, pendant et après la location.',
  },
  {
    icon: Sparkles,
    title: 'Innovation',
    text: 'Nous améliorons continuellement le parcours pour rendre la mobilité plus simple.',
  },
]

function StatCard({ value, label }) {
  return (
    <article className="min-w-0 rounded-[8px] border border-[#E5E7EB] bg-white px-5 py-5 text-center shadow-[0_8px_24px_rgba(15,23,42,0.045)]">
      <strong className="block text-[30px] font-black leading-none text-[#E60012] sm:text-[34px]">
        {value}
      </strong>
      <p className="mt-3 text-[14px] font-bold leading-5 text-[#05070A]">{label}</p>
    </article>
  )
}

function FeatureCard({ icon: Icon, title, text }) {
  return (
    <article className="min-w-0 rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-[0_8px_26px_rgba(15,23,42,0.055)]">
      <span className="grid h-[62px] w-[62px] place-items-center rounded-full border border-red-100 bg-red-50 text-[#E60012]">
        <Icon size={31} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-[18px] font-black leading-6 text-[#05070A]">{title}</h3>
      <p className="mt-3 text-[14px] font-medium leading-6 text-[#374151]">{text}</p>
    </article>
  )
}

function ValueItem({ icon: Icon, title, text }) {
  return (
    <article className="flex min-w-0 gap-4 rounded-[8px] border border-[#E5E7EB] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.045)]">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#05070A] text-white">
        <Icon size={23} strokeWidth={1.9} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <h3 className="text-[16px] font-black leading-5 text-[#05070A]">{title}</h3>
        <p className="mt-2 text-[13px] font-medium leading-6 text-[#4B5563]">{text}</p>
      </div>
    </article>
  )
}

function About() {
  return (
    <div className="relative left-1/2 -mb-10 -mt-10 w-screen -translate-x-1/2 overflow-x-hidden bg-[#F9FAFB] pb-10 text-[#05070A]">
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto grid min-h-[420px] w-full max-w-[1450px] grid-cols-1 gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(420px,1.05fr)] lg:items-center lg:px-10 lg:py-12">
          <div className="relative z-10 w-full min-w-0 max-w-[600px]">
            <div className="flex items-center gap-4">
              <span className="h-[2px] w-8 bg-[#E60012]" aria-hidden="true" />
              <p className="text-[13px] font-black uppercase tracking-[0.08em] text-[#E60012]">
                À propos de CasaCar
              </p>
            </div>
            <h1 className="mt-6 max-w-full break-words text-[clamp(1.9rem,7.7vw,4.1rem)] font-black leading-[1.05] tracking-normal text-[#05070A]">
              La location de voiture, plus simple et plus humaine.
            </h1>
            <p className="mt-6 max-w-full break-words text-[16px] font-medium leading-8 text-[#374151] sm:max-w-[530px]">
              CasaCar connecte les conducteurs aux meilleures agences du Maroc avec une
              expérience claire, rapide et sécurisée, du choix du véhicule à la remise des clés.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/vehicles"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[7px] bg-[#E60012] px-6 text-[15px] font-black text-white shadow-[0_12px_24px_rgba(230,0,18,0.22)] transition hover:bg-[#c90010]"
              >
                Voir nos véhicules
                <ArrowRight size={18} strokeWidth={2.1} aria-hidden="true" />
              </Link>
              <Link
                to="/agencies"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[7px] border border-[#D5DAE2] bg-white px-6 text-[15px] font-black text-[#05070A] transition hover:border-red-200 hover:text-[#E60012]"
              >
                Nos agences
              </Link>
            </div>
          </div>

          <div className="relative h-[280px] min-w-0 overflow-hidden rounded-xl bg-slate-100 shadow-[0_24px_60px_rgba(15,23,42,0.16)] sm:h-[330px] lg:h-[350px]">
            <img
              src={handoffImage}
              alt="Remise des clés CasaCar"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute bottom-5 left-5 right-5 grid gap-3 rounded-[8px] bg-white/95 p-4 shadow-[0_14px_34px_rgba(15,23,42,0.18)] backdrop-blur sm:left-auto sm:w-[300px]">
              <p className="flex items-center gap-2 text-[14px] font-black text-[#05070A]">
                <Star size={18} fill="#E60012" strokeWidth={0} className="text-[#E60012]" />
                4.9/5 expérience client
              </p>
              <p className="text-[13px] font-medium leading-5 text-[#4B5563]">
                Des véhicules prêts, des prix clairs et une équipe disponible.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1450px] px-5 py-8 sm:px-8 lg:px-10">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </section>

        <section className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-[minmax(380px,0.92fr)_minmax(0,1.08fr)] lg:items-center">
          <div className="h-[280px] min-w-0 overflow-hidden rounded-xl border border-[#E5E7EB] bg-slate-100 shadow-[0_12px_32px_rgba(15,23,42,0.08)] sm:h-[340px] lg:h-[410px]">
            <img
              src={agencyImage}
              alt="Agence CasaCar"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-4">
              <span className="h-[2px] w-8 bg-[#E60012]" aria-hidden="true" />
              <p className="text-[13px] font-black uppercase tracking-[0.08em] text-[#E60012]">
                Notre histoire
              </p>
            </div>
            <h2 className="mt-5 max-w-full break-words text-[clamp(1.75rem,7vw,2rem)] font-black leading-tight tracking-normal text-[#05070A] sm:max-w-[620px]">
              Une plateforme née pour rendre la mobilité plus accessible.
            </h2>
            <p className="mt-4 max-w-full break-words text-[15px] font-medium leading-7 text-[#374151] sm:max-w-[640px]">
              Nous avons réuni agences locales, véhicules fiables et outils digitaux pour offrir
              une location plus fluide aux particuliers comme aux professionnels.
            </p>

            <div className="mt-7 grid gap-4">
              {history.map((item) => (
                <article key={item.year} className="flex gap-4">
                  <div className="flex w-[78px] shrink-0 flex-col items-center">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-[#E60012] text-[13px] font-black text-white">
                      {item.year}
                    </span>
                    <span className="mt-2 h-full min-h-8 w-px bg-[#E5E7EB]" />
                  </div>
                  <div className="min-w-0 pb-4">
                    <h3 className="text-[17px] font-black leading-6 text-[#05070A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] font-medium leading-6 text-[#4B5563]">
                      {item.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-10 min-w-0">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="max-w-full break-words text-[clamp(1.75rem,7vw,1.875rem)] font-black leading-tight tracking-normal text-[#05070A]">
                Pourquoi choisir CasaCar ?
              </h2>
              <p className="mt-2 max-w-full break-words text-[15px] font-medium leading-6 text-[#4B5563] sm:max-w-[560px]">
                Des services pensés pour louer plus vite, comparer plus facilement et rouler avec
                sérénité.
              </p>
            </div>
            <p className="flex items-center gap-2 text-[14px] font-black text-[#05070A]">
              <CarFront size={19} strokeWidth={1.9} aria-hidden="true" />
              Flotte vérifiée chaque semaine
            </p>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div className="w-full min-w-0">
            <div className="flex items-center gap-4">
              <span className="h-[2px] w-8 bg-[#E60012]" aria-hidden="true" />
              <p className="text-[13px] font-black uppercase tracking-[0.08em] text-[#E60012]">
                Nos valeurs
              </p>
            </div>
            <h2 className="mt-5 max-w-full break-words text-[clamp(1.75rem,7vw,1.875rem)] font-black leading-tight tracking-normal text-[#05070A]">
              Des engagements simples, visibles à chaque réservation.
            </h2>
            <p className="mt-4 max-w-full break-words text-[15px] font-medium leading-7 text-[#4B5563] sm:max-w-[470px]">
              CasaCar avance avec une exigence constante : proposer une expérience fiable,
              transparente et agréable, quel que soit votre trajet.
            </p>
          </div>

          <div className="grid min-w-0 gap-4 sm:grid-cols-2">
            {values.map((value) => (
              <ValueItem key={value.title} {...value} />
            ))}
          </div>
        </section>

        <section className="mt-10 overflow-hidden rounded-xl bg-[#05070A] text-white shadow-[0_18px_44px_rgba(15,23,42,0.18)]">
          <div className="grid gap-6 px-6 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:px-10">
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-[14px] font-black text-[#FF3A45]">
                <MapPin size={18} strokeWidth={2} aria-hidden="true" />
                Disponible dans plusieurs villes du Maroc
              </p>
              <h2 className="mt-3 text-[30px] font-black leading-tight tracking-normal">
                Prêt à prendre la route avec CasaCar ?
              </h2>
              <p className="mt-3 max-w-[650px] text-[15px] font-medium leading-7 text-white/78">
                Trouvez le véhicule adapté à votre prochain déplacement et réservez en quelques
                clics.
              </p>
            </div>

            <Link
              to="/vehicles"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[7px] bg-[#E60012] px-6 text-[15px] font-black text-white transition hover:bg-[#c90010] sm:w-auto"
            >
              Réserver maintenant
              <ArrowRight size={18} strokeWidth={2.1} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}

export default About
