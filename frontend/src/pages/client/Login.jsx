import { useEffect, useState } from 'react'
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  UserRound,
  UserPlus,
} from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import logoImage from '../../assets/images/casacar-logo.png'
import loginHero from '../../assets/images/casacar-login-hero.png'
import { useAuth } from '../../context/AuthContext'
import { getApiError } from '../../services/api'
import { getRedirectPath } from '../../services/authService'

const inputClass =
  'h-[50px] w-full rounded-lg border border-[#E5E7EB] bg-white pl-11 pr-4 text-[14px] font-medium text-[#05070A] outline-none transition placeholder:text-slate-400 focus:border-[#E60012] focus:ring-4 focus:ring-red-50 md:h-[clamp(44px,6.1dvh,52px)]'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { user } = await login(formData)
      navigate(getRedirectPath(user), { replace: true })
    } catch (apiError) {
      setError(getApiError(apiError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="fixed inset-0 z-[100] flex h-[100dvh] w-screen flex-col overflow-y-auto overflow-x-hidden bg-white text-[#05070A] md:flex-row md:overflow-hidden">
      <div className="relative z-20 flex w-full flex-col bg-white px-6 py-8 md:h-full md:w-[45%] md:min-w-0 md:px-[clamp(2.4rem,5vw,4.4rem)] md:py-[clamp(1rem,2.45dvh,1.8rem)]">
        <img
          src={logoImage}
          alt="CasaCar"
          className="mx-auto h-auto w-[156px] shrink-0 md:w-[clamp(132px,10.7vw,160px)]"
        />

        <div className="mt-8 w-full max-w-[430px] md:mt-[clamp(1.35rem,4.2dvh,2.55rem)]">
          <h1 className="text-[clamp(2.5rem,4vw,3.55rem)] font-black leading-tight tracking-normal md:text-[clamp(2.5rem,3.65vw,3.25rem)]">
            Bon <span className="text-[#E60012]">retour</span> !
          </h1>

          <p className="mt-2 max-w-[360px] text-base font-medium leading-[1.38] text-[#4B5563] md:text-[clamp(0.9rem,1.1vw,1rem)]">
            Connectez-vous à votre compte pour continuer à louer en toute
            simplicité.
          </p>

          <form
            className="mt-6 space-y-4 md:mt-[clamp(0.85rem,2.15dvh,1.2rem)] md:space-y-[clamp(0.55rem,1.4dvh,0.85rem)]"
            onSubmit={handleSubmit}
          >
            <div>
              <label className="text-[13px] font-bold text-[#05070A]" htmlFor="login-email">
                Email
              </label>
              <div className="relative mt-1.5">
                <Mail
                  size={19}
                  strokeWidth={1.8}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-600"
                  aria-hidden="true"
                />
                <input
                  id="login-email"
                  name="email"
                  className={inputClass}
                  type="email"
                  placeholder="Entrez votre email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-[13px] font-bold text-[#05070A]" htmlFor="login-password">
                Mot de passe
              </label>
              <div className="relative mt-1.5">
                <Lock
                  size={19}
                  strokeWidth={1.8}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-600"
                  aria-hidden="true"
                />
                <input
                  id="login-password"
                  name="password"
                  className={`${inputClass} pr-12`}
                  type={passwordVisible ? 'text' : 'password'}
                  placeholder="Entrez votre mot de passe"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  required
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 transition hover:text-[#E60012]"
                  onClick={() => setPasswordVisible((current) => !current)}
                  aria-label={
                    passwordVisible
                      ? 'Masquer le mot de passe'
                      : 'Afficher le mot de passe'
                  }
                >
                  {passwordVisible ? (
                    <EyeOff size={18} strokeWidth={1.8} aria-hidden="true" />
                  ) : (
                    <Eye size={18} strokeWidth={1.8} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 text-[13px] font-semibold">
              <label className="flex items-center gap-3 text-[#05070A]">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-[#E60012] focus:ring-[#E60012]"
                />
                <span>Se souvenir de moi</span>
              </label>
              <a href="#" className="shrink-0 text-[#E60012] underline-offset-4 hover:underline">
                Mot de passe oublié ?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-[54px] w-full items-center justify-center gap-3 rounded-md bg-[#E60012] text-base font-bold text-white shadow-[0_14px_30px_rgba(230,0,18,0.18)] transition hover:bg-[#c90010] md:h-[clamp(48px,6.3dvh,54px)]"
            >
              <UserRound size={20} strokeWidth={2} aria-hidden="true" />
              <span>{loading ? 'Connexion...' : 'Se connecter'}</span>
            </button>

            {error ? (
              <p className="rounded-md bg-red-50 px-4 py-3 text-sm font-semibold text-[#E60012]">
                {error}
              </p>
            ) : null}
            {location.state?.success ? (
              <p className="rounded-md bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                {location.state.success}
              </p>
            ) : null}
          </form>

          <div className="mt-6 flex items-center gap-5 text-sm font-medium text-slate-500 md:mt-[clamp(0.65rem,1.75dvh,1rem)]">
            <span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
            <span>OU</span>
            <span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
          </div>

          <Link
            to="/register"
            className="mt-5 inline-flex h-[54px] w-full items-center justify-center gap-3 rounded-lg border border-[#E5E7EB] bg-white text-base font-bold text-[#05070A] transition hover:border-[#E60012] hover:bg-red-50 md:mt-[clamp(0.65rem,1.75dvh,1rem)] md:h-[clamp(48px,6.3dvh,54px)]"
          >
            <UserPlus size={20} strokeWidth={2} aria-hidden="true" />
            <span>Créer un compte</span>
          </Link>

          <p className="mt-6 flex items-center justify-center gap-3 text-center text-sm font-medium text-[#4B5563] md:mt-[clamp(0.75rem,2dvh,1.15rem)] md:justify-start">
            <ShieldCheck
              size={22}
              strokeWidth={1.9}
              className="shrink-0 text-[#E60012]"
              aria-hidden="true"
            />
            <span>Vos données sont sécurisées avec nous.</span>
          </p>
        </div>
      </div>

      <div className="relative h-[42svh] w-full overflow-hidden md:h-full md:w-[55%]">
          <img
            src={loginHero}
            alt="Mercedes noire sur une route au coucher du soleil"
            className="h-full w-full object-cover object-center"
          />

          <svg
            className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-[28vw] max-w-[265px] text-white md:block"
            viewBox="0 0 265 1024"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M0 0H265C218 109 171 222 119 349C83 438 72 512 99 594C126 679 160 808 198 1024H0Z"
            />
          </svg>
        </div>
    </section>
  )
}

export default Login
