import { useEffect, useState } from 'react'
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  User,
  UserPlus,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import logoImage from '../../assets/images/casacar-logo.png'
import registerHero from '../../assets/images/casacar-register-hero.png'
import { useAuth } from '../../context/AuthContext'
import { getApiError } from '../../services/api'
import { register } from '../../services/authService'

const inputClass =
  'h-[52px] w-full rounded-lg border border-slate-200 bg-white pl-12 pr-4 text-[15px] font-medium text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-[#E60012] focus:ring-4 focus:ring-red-50 md:h-[clamp(44px,5.9vh,54px)]'

function TextInput({ icon: Icon, type = 'text', placeholder, ...inputProps }) {
  return (
    <label className="relative block">
      <Icon
        size={21}
        strokeWidth={1.8}
        className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-slate-600"
        aria-hidden="true"
      />
      <input className={inputClass} type={type} placeholder={placeholder} {...inputProps} />
    </label>
  )
}

function PasswordInput({ placeholder, ...inputProps }) {
  const [visible, setVisible] = useState(false)

  return (
    <label className="relative block">
      <Lock
        size={21}
        strokeWidth={1.8}
        className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-slate-600"
        aria-hidden="true"
      />
      <input
        className={`${inputClass} pr-12`}
        type={visible ? 'text' : 'password'}
        placeholder={placeholder}
        {...inputProps}
      />
      <button
        type="button"
        className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-600 transition hover:text-[#E60012]"
        onClick={() => setVisible((current) => !current)}
        aria-label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
      >
        {visible ? (
          <EyeOff size={20} strokeWidth={1.8} aria-hidden="true" />
        ) : (
          <Eye size={20} strokeWidth={1.8} aria-hidden="true" />
        )}
      </button>
    </label>
  )
}

function Register() {
  const navigate = useNavigate()
  const { clearAuth } = useAuth()
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    password: '',
    password_confirmation: '',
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
      const payload = {
        name: `${formData.first_name} ${formData.last_name}`.trim(),
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        password_confirmation: formData.password_confirmation,
      }
      await register(payload)
      clearAuth()
      navigate('/login', {
        replace: true,
        state: { success: 'Compte créé avec succès. Veuillez vous connecter.' },
      })
    } catch (apiError) {
      setError(getApiError(apiError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="fixed inset-0 z-[100] flex min-h-[100svh] w-screen flex-col overflow-y-auto overflow-x-hidden bg-white text-[#05070A] md:h-screen md:min-h-0 md:flex-row md:overflow-hidden">
      <div className="relative z-20 flex w-full flex-col bg-white px-6 py-7 md:h-full md:w-[42%] md:min-w-0 md:px-[clamp(2rem,4.3vw,4rem)] md:py-[clamp(0.9rem,2.4vh,2.15rem)]">
        <img
          src={logoImage}
          alt="CasaCar"
          className="h-auto w-[160px] shrink-0 md:w-[clamp(126px,9.9vw,170px)]"
        />

        <div className="mt-10 w-full max-w-[456px] md:mt-[clamp(1.4rem,4vh,3.6rem)]">
          <h1 className="text-[clamp(2.7rem,4vw,3.5rem)] font-black leading-tight tracking-normal md:text-[clamp(2.38rem,3.5vw,3.35rem)]">
            Créer un <span className="text-[#E60012]">compte</span>
          </h1>

          <p className="mt-3 max-w-[390px] text-base font-medium leading-[1.45] text-slate-600 md:mt-2 md:text-[clamp(0.86rem,1vw,1rem)] md:leading-[1.38]">
            Rejoignez CasaCar et profitez d'une expérience de location simple,
            rapide et sécurisée.
          </p>

          <form
            className="mt-6 space-y-3 md:mt-[clamp(0.9rem,2.15vh,1.35rem)] md:space-y-[clamp(0.42rem,1vh,0.65rem)]"
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-[clamp(0.6rem,1.35vw,0.9rem)]">
              <TextInput
                icon={User}
                name="first_name"
                placeholder="Prénom"
                value={formData.first_name}
                onChange={handleChange}
                disabled={loading}
                required
              />
              <TextInput
                icon={User}
                name="last_name"
                placeholder="Nom"
                value={formData.last_name}
                onChange={handleChange}
                disabled={loading}
                required
              />
            </div>

            <TextInput
              icon={Mail}
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
              required
            />
            <TextInput
              icon={Phone}
              name="phone"
              type="tel"
              placeholder="Téléphone"
              value={formData.phone}
              onChange={handleChange}
              disabled={loading}
              required
            />
            <PasswordInput
              name="password"
              placeholder="Mot de passe"
              value={formData.password}
              onChange={handleChange}
              disabled={loading}
              required
            />
            <PasswordInput
              name="password_confirmation"
              placeholder="Confirmer le mot de passe"
              value={formData.password_confirmation}
              onChange={handleChange}
              disabled={loading}
              required
            />

            <label className="flex items-start gap-3 pt-2 text-[13px] font-semibold leading-relaxed text-[#05070A] md:pt-[clamp(0.1rem,0.65vh,0.35rem)] md:text-[clamp(0.68rem,0.86vw,0.82rem)] md:leading-[1.45]">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-[#E60012] focus:ring-[#E60012]"
              />
              <span>
                J'accepte les{' '}
                <a href="#" className="text-[#E60012] hover:underline">
                  Conditions Générales d'Utilisation
                </a>{' '}
                et la{' '}
                <a href="#" className="text-[#E60012] hover:underline">
                  Politique de Confidentialité
                </a>
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-[56px] w-full items-center justify-center gap-3 rounded-md bg-gradient-to-r from-[#F00012] to-[#D90011] text-base font-bold text-white shadow-[0_14px_30px_rgba(230,0,18,0.18)] transition hover:from-[#d90011] hover:to-[#bf0010] md:h-[clamp(50px,6.8vh,58px)]"
            >
              <UserPlus size={22} strokeWidth={2} aria-hidden="true" />
              <span>{loading ? 'Création...' : 'Créer mon compte'}</span>
            </button>

            {error ? (
              <p className="rounded-md bg-red-50 px-4 py-3 text-sm font-semibold text-[#E60012]">
                {error}
              </p>
            ) : null}
          </form>

          <div className="mt-6 flex items-center gap-4 text-sm font-medium text-slate-500 md:mt-[clamp(0.75rem,2vh,1.3rem)]">
            <span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
            <span>OU</span>
            <span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
          </div>

          <p className="mt-5 text-center text-sm font-medium text-slate-600 md:mt-[clamp(0.7rem,1.75vh,1.15rem)]">
            Vous avez déjà un compte ?{' '}
            <Link to="/login" className="font-semibold text-[#E60012] underline-offset-4 hover:underline">
              Se connecter
            </Link>
          </p>
        </div>
      </div>

      <div className="relative h-[44svh] w-full overflow-hidden md:h-full md:w-[58%]">
        <img
          src={registerHero}
          alt="Mercedes noire devant le tramway de Casablanca"
          className="h-full w-full object-cover object-center"
        />

        <svg
          className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-[28vw] max-w-[285px] text-white md:block"
          viewBox="0 0 285 1024"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0 0H247C204 85 156 181 99 292C40 406 24 486 58 577C82 642 100 817 89 1024H0Z"
          />
        </svg>
      </div>
    </section>
  )
}

export default Register
