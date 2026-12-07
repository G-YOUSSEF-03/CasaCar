import {
  BadgePercent,
  Bell,
  Building2,
  CalendarDays,
  Car,
  ChevronRight,
  CreditCard,
  Grid2X2,
  Home,
  LogOut,
  Settings,
  Star,
  User,
  Users,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import logoImage from '../../../assets/images/casacar-logo.png'
import { logout } from '../../../services/authService'

const sidebarItems = [
  { to: '/admin/dashboard', label: 'Tableau de bord', icon: Home, end: true },
  { to: '/admin/vehicles', label: 'Véhicules', icon: Car },
  { to: '/admin/reservations', label: 'Réservations', icon: CalendarDays },
  { to: '/admin/clients', label: 'Clients', icon: Users },
  { to: '/admin/payments', label: 'Paiements', icon: CreditCard },
  { to: '/admin/categories', label: 'Catégories', icon: Grid2X2 },
  { to: '/admin/agencies', label: 'Agences', icon: Building2 },
  { to: '/admin/users', label: 'Utilisateurs', icon: User },
  { to: '/admin/offers', label: 'Offres & Promotions', icon: BadgePercent },
  { to: '/admin/reviews', label: 'Avis', icon: Star },
  { to: '/admin/settings', label: 'Paramètres', icon: Settings },
]

function AdminSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[222px] border-r border-[#e5e7eb] bg-white lg:flex lg:flex-col">
      <NavLink to="/admin/dashboard" className="flex h-[114px] items-center px-9">
        <img src={logoImage} alt="CasaCar" className="h-[69px] w-[134px] object-contain" />
      </NavLink>

      <nav className="flex flex-1 flex-col gap-[8px] px-5 pt-[14px]">
        {sidebarItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `group flex h-[44px] items-center gap-[13px] rounded-[6px] px-[14px] text-[13px] font-semibold leading-none transition ${
                isActive
                  ? 'bg-[#fff0f1] text-[#ff101c]'
                  : 'text-[#0f172a] hover:bg-slate-50 hover:text-[#ff101c]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`grid h-5 w-5 shrink-0 place-items-center ${
                    isActive ? 'text-[#ff101c]' : 'text-[#111827]'
                  }`}
                >
                  <Icon size={18} strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1 truncate">{label}</span>
                {!isActive ? (
                  <ChevronRight size={15} strokeWidth={2.2} className="shrink-0 text-[#111827]" />
                ) : null}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="px-5 pb-[40px]">
        <button
          type="button"
          className="flex h-[45px] w-full items-center gap-[13px] rounded-[6px] border border-[#e5e7eb] bg-white px-[14px] text-[13px] font-medium text-[#374151]"
          onClick={logout}
        >
          <LogOut size={18} strokeWidth={2} aria-hidden="true" />
          Déconnexion
        </button>
      </div>

      <span className="sr-only">
        <Bell size={1} aria-hidden="true" />
      </span>
    </aside>
  )
}

export default AdminSidebar
