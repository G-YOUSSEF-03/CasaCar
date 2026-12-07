import { Bell, ChevronDown, Heart, User } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import logoImage from "../../../assets/images/casacar-logo.png";
import { useAuth } from "../../../context/AuthContext";

const links = [
  { to: "/home", label: "Accueil" },
  { to: "/vehicles", label: "Véhicules" },
  { to: "/reservations", label: "Réservations" },
  { to: "/offers", label: "Offres" },
  { to: "/agencies", label: "Agences" },
  { to: "/about", label: "À propos" },
];

function getGreetingName(user) {
  const firstName = user?.first_name;
  const fullName = user?.name;

  if (typeof firstName === "string" && firstName.trim()) {
    return firstName.trim();
  }

  if (typeof fullName === "string" && fullName.trim()) {
    return fullName.trim().split(/\s+/)[0];
  }

  return "";
}

function ClientNavbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const greetingName = getGreetingName(user);
  const greeting = greetingName ? `Bonjour, ${greetingName}` : "Bonjour";

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className="border-b border-slate-100 bg-white shadow-[0_2px_16px_rgba(15,23,42,0.08)]">
      <nav className="mx-auto flex min-h-[88px] w-full max-w-[1450px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2 sm:px-6 lg:flex-nowrap lg:px-10">
        <Link
          to="/home"
          className="flex shrink-0 items-center"
          aria-label="CasaCar accueil"
        >
          <img
            src={logoImage}
            alt="CasaCar"
            className="h-auto w-[132px] sm:w-[148px]"
          />
        </Link>

        <div className="order-3 flex w-full items-center gap-1 overflow-x-auto text-[15px] font-bold text-slate-950 lg:order-2 lg:w-auto lg:justify-center lg:overflow-visible">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `relative shrink-0 px-3 py-3 transition hover:text-[#ff101c] xl:px-5 ${
                  isActive ? "text-[#ff101c]" : "text-slate-950"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{label}</span>
                  {isActive ? (
                    <span className="absolute bottom-1 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-[#ff101c]" />
                  ) : null}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="order-2 flex shrink-0 items-center gap-3 text-[14px] font-semibold text-slate-950 sm:gap-5 lg:order-3">
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `inline-flex items-center gap-2 transition hover:text-[#ff101c] ${
                isActive ? "text-[#ff101c]" : "text-slate-950"
              }`
            }
          >
            <Heart size={24} strokeWidth={1.8} aria-hidden="true" />
            <span className="hidden sm:inline">Favoris</span>
          </NavLink>

          <button
            type="button"
            className="relative rounded-full p-1 transition hover:bg-slate-100"
            aria-label="Notifications"
          >
            <Bell size={24} strokeWidth={1.9} aria-hidden="true" />
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#ff101c] px-1 text-[11px] font-black leading-none text-white">
              2
            </span>
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full py-1"
            aria-label="Se déconnecter"
            onClick={handleLogout}
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-700">
              <User size={22} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span className="hidden max-w-[132px] truncate sm:inline">
              {greeting}
            </span>
            <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
}

export default ClientNavbar;
