import { useEffect, useMemo, useState } from 'react'
import {
  CalendarDays,
  Car,
  ChevronDown,
  DollarSign,
  MoreVertical,
  TrendingUp,
  Users,
} from 'lucide-react'
import { getAdminDashboard } from '../../services/adminApi'
import { getApiError, getAssetUrl, PLACEHOLDER_CAR_IMAGE } from '../../services/api'

const statIcons = {
  car: Car,
  calendar: CalendarDays,
  revenue: DollarSign,
  users: Users,
}

const statStyles = {
  red: {
    shell: 'bg-[#fff0f1] text-[#ff101c]',
    ring: 'border-[#ff101c]',
  },
  blue: {
    shell: 'bg-[#eaf2ff] text-[#2563eb]',
    ring: 'border-[#2563eb]',
  },
  green: {
    shell: 'bg-[#e9f9ef] text-[#16a34a]',
    ring: 'border-[#16a34a]',
  },
  orange: {
    shell: 'bg-[#fff3e8] text-[#f97316]',
    ring: 'border-[#f97316]',
  },
}

const statusStyles = {
  Confirmée: 'bg-[#e8f9ee] text-[#00a63e]',
  'En cours': 'bg-[#fff1df] text-[#f97316]',
  'En attente': 'bg-[#eaf2ff] text-[#2563eb]',
  Annulée: 'bg-[#ffe8ea] text-[#ff101c]',
}

const categoryStyles = {
  Berline: 'bg-[#eaf2ff] text-[#2563eb]',
  SUV: 'bg-[#e8f9ee] text-[#00a63e]',
  Citadine: 'bg-[#f1e8ff] text-[#7c3aed]',
}

const statusColors = ['#3b82f6', '#f97316', '#ff101c', '#00a63e', '#7c3aed']

function formatMoney(value) {
  return `${Number(value || 0).toLocaleString('fr-FR')} DH`
}

function imageUrl(path) {
  if (!path) return PLACEHOLDER_CAR_IMAGE
  if (/^(https?:|data:|blob:|\/src\/|\/assets\/)/i.test(String(path))) return path
  return getAssetUrl(path)
}

function vehicleName(car) {
  return [car?.brand, car?.model].filter(Boolean).join(' ') || car?.name || 'Vehicule'
}

function statusLabel(status) {
  const labels = {
    pending: 'En attente',
    confirmed: 'Confirmée',
    active: 'En cours',
    completed: 'Terminée',
    cancelled: 'Annulée',
    canceled: 'Annulée',
  }

  return labels[status] || status || 'En attente'
}

function normalizeDashboard(data) {
  const reservationsByStatus = Array.isArray(data?.reservationsByStatus)
    ? data.reservationsByStatus.map((item, index) => ({
        label: statusLabel(item.status || item.label),
        value: Number(item.count || item.value || 0),
        percent: Number(item.percent || 0),
        color: item.color || statusColors[index % statusColors.length],
      }))
    : []

  return {
    totalVehicles: Number(data?.totalVehicles || 0),
    totalReservations: Number(data?.totalReservations || 0),
    totalClients: Number(data?.totalClients || 0),
    totalRevenue: Number(data?.totalRevenue || 0),
    reservationsByStatus,
    reservationsEvolution: Array.isArray(data?.reservationsEvolution)
      ? data.reservationsEvolution.map((item) => ({
          day: item.day || item.date || '',
          value: Number(item.count || item.value || 0),
        }))
      : [],
    recentReservations: Array.isArray(data?.recentReservations)
      ? data.recentReservations.map((reservation) => ({
          id: `#RES-${String(reservation.id || 0).padStart(6, '0')}`,
          image: imageUrl(reservation.car?.image),
          client: reservation.user?.name || reservation.driver_name || 'Client',
          vehicle: vehicleName(reservation.car),
          status: statusLabel(reservation.status),
          date: String(reservation.created_at || '').slice(0, 10),
          amount: formatMoney(reservation.payment?.amount || reservation.total_price),
        }))
      : [],
    popularVehicles: Array.isArray(data?.popularVehicles)
      ? data.popularVehicles.map((car, index) => ({
          rank: index + 1,
          image: imageUrl(car.image),
          vehicle: vehicleName(car),
          category: car.category?.name || 'Vehicule',
          reservations: Number(car.reservations_count || 0),
        }))
      : [],
  }
}

function StatCard({ stat }) {
  const Icon = statIcons[stat.icon]
  const styles = statStyles[stat.tone]

  return (
    <article className="flex min-h-[116px] items-center gap-[26px] rounded-[7px] border border-[#e5e7eb] bg-white px-6 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      <span className={`grid h-[60px] w-[60px] shrink-0 place-items-center rounded-full ${styles.shell}`}>
        <span className={`grid h-8 w-8 place-items-center rounded-[7px] border-2 ${styles.ring}`}>
          <Icon size={22} strokeWidth={2.2} aria-hidden="true" />
        </span>
      </span>
      <span className="min-w-0">
        <span className="block text-[12px] font-medium text-[#334155]">{stat.label}</span>
        <strong className="mt-[7px] block text-[22px] font-black leading-none text-[#0f172a]">
          {stat.value}
        </strong>
        <span className="mt-[11px] inline-flex items-center gap-1 text-[12px] font-semibold text-[#00a63e]">
          {stat.change}
          <TrendingUp size={13} strokeWidth={2.2} aria-hidden="true" />
        </span>
      </span>
    </article>
  )
}

function ReservationLineChart({ data }) {
  const chartWidth = 616
  const chartHeight = 210
  const left = 42
  const right = 18
  const top = 20
  const bottom = 28
  const reservationEvolution = data.length
    ? data
    : ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((day) => ({ day, value: 0 }))
  const max = Math.max(60, ...reservationEvolution.map((item) => item.value))
  const xStep = reservationEvolution.length > 1 ? (chartWidth - left - right) / (reservationEvolution.length - 1) : 0
  const yFor = (value) => top + (chartHeight - top - bottom) * (1 - value / max)
  const points = reservationEvolution.map((item, index) => ({
    ...item,
    x: left + index * xStep,
    y: yFor(item.value),
  }))
  const areaPath = `M ${points[0].x} ${chartHeight - bottom} L ${points
    .map((point) => `${point.x} ${point.y}`)
    .join(' L ')} L ${points[points.length - 1].x} ${chartHeight - bottom} Z`
  const linePath = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ')

  return (
    <section className="rounded-[7px] border border-[#e5e7eb] bg-white p-[22px] shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
      <div className="mb-[13px] flex items-center justify-between gap-4">
        <h2 className="text-[16px] font-black text-[#0f172a]">Évolution des réservations</h2>
        <button
          type="button"
          className="inline-flex h-[31px] items-center gap-8 rounded-[6px] border border-[#e5e7eb] bg-white px-[13px] text-[12px] font-medium text-[#0f172a]"
        >
          Les 7 derniers jours
          <ChevronDown size={14} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <div className="h-[260px] w-full min-w-0">
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="adminLineFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#ff101c" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#ff101c" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 10, 20, 30, 40, 50, 60].map((tick) => {
            const y = yFor(tick)
            return (
              <g key={tick}>
                <line x1={left} x2={chartWidth - right} y1={y} y2={y} stroke="#e5e7eb" strokeWidth="1" />
                <text x="8" y={y + 4} fill="#475569" fontSize="12">
                  {tick}
                </text>
              </g>
            )
          })}
          <path d={areaPath} fill="url(#adminLineFill)" />
          <path d={linePath} fill="none" stroke="#ff101c" strokeLinecap="round" strokeWidth="2" />
          {points.map((point) => (
            <g key={point.day}>
              <circle cx={point.x} cy={point.y} r="5" fill="#ff101c" stroke="#fff" strokeWidth="2" />
              <text x={point.x - 18} y={chartHeight - 5} fill="#475569" fontSize="12">
                {point.day}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  )
}

function ReservationDonutChart({ status, total }) {
  const radius = 76
  const circumference = 2 * Math.PI * radius
  const reservationStatus = status.length ? status : []
  const segments = reservationStatus.reduce((items, item) => {
    const previousOffset = items.reduce((total, segment) => total + segment.dash, 0)
    const dash = (item.percent / 100) * circumference

    return [
      ...items,
      {
        ...item,
        dash,
        strokeDasharray: `${dash} ${circumference - dash}`,
        strokeDashoffset: -previousOffset,
      },
    ]
  }, [])

  return (
    <section className="rounded-[7px] border border-[#e5e7eb] bg-white px-[22px] py-[22px] shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
      <h2 className="text-[16px] font-black text-[#0f172a]">Réservations par statut</h2>

      <div className="mt-[21px] grid min-h-[226px] items-center gap-5 md:grid-cols-[220px_1fr]">
        <div className="relative mx-auto h-[214px] w-[214px]">
          <svg viewBox="0 0 190 190" className="h-full w-full -rotate-90">
            {segments.map((item) => (
              <circle
                key={item.label}
                cx="95"
                cy="95"
                r={radius}
                fill="none"
                stroke={item.color}
                strokeDasharray={item.strokeDasharray}
                strokeDashoffset={item.strokeDashoffset}
                strokeLinecap="butt"
                strokeWidth="39"
              />
            ))}
            {!segments.length ? (
              <circle cx="95" cy="95" r={radius} fill="none" stroke="#e5e7eb" strokeWidth="39" />
            ) : null}
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center">
              <p className="text-[28px] font-black leading-none text-[#0f172a]">{total}</p>
              <p className="mt-2 text-[14px] font-medium text-[#334155]">Total</p>
            </div>
          </div>
        </div>

        <div className="grid gap-[25px] pr-1">
          {reservationStatus.map((item) => (
            <div key={item.label} className="grid grid-cols-[1fr_auto] items-center gap-6 text-[13px]">
              <span className="inline-flex items-center gap-3 font-medium text-[#334155]">
                <span className="h-[10px] w-[10px] rounded-full" style={{ backgroundColor: item.color }} />
                {item.label}
              </span>
              <strong className="font-black text-[#0f172a]">
                {item.value} ({item.percent}%)
              </strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ReservationsTable({ reservations }) {
  return (
    <section className="rounded-[7px] border border-[#e5e7eb] bg-white px-[22px] py-[21px] shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
      <div className="mb-[17px] flex items-center justify-between">
        <h2 className="text-[16px] font-black text-[#0f172a]">Réservations récentes</h2>
        <button className="h-[31px] rounded-[6px] border border-[#e5e7eb] bg-white px-[15px] text-[12px] font-semibold text-[#0f172a]" type="button">
          Voir toutes
        </button>
      </div>

      <div className="overflow-hidden">
        <table className="w-full table-fixed border-collapse text-left text-[11px]">
          <thead>
            <tr className="border-b border-[#e5e7eb] text-[#0f172a]">
              <th className="w-[22%] py-[13px] font-black">Réservation</th>
              <th className="w-[19%] py-[13px] font-black">Client</th>
              <th className="w-[21%] py-[13px] font-black">Véhicule</th>
              <th className="w-[16%] py-[13px] font-black">Statut</th>
              <th className="w-[14%] py-[13px] font-black">Date</th>
              <th className="w-[8%] py-[13px] text-right font-black">Montant</th>
              <th className="w-[22px]" />
            </tr>
          </thead>
          <tbody>
            {reservations.length ? reservations.map((item) => (
              <tr key={item.id} className="border-b border-[#e5e7eb] last:border-0">
                <td className="py-[12px]">
                  <span className="flex items-center gap-3">
                    <img src={item.image} alt="" className="h-[24px] w-[43px] object-contain" />
                    <span className="truncate font-medium text-[#0f172a]">{item.id}</span>
                  </span>
                </td>
                <td className="truncate py-[12px] font-medium text-[#0f172a]">{item.client}</td>
                <td className="truncate py-[12px] font-medium text-[#0f172a]">{item.vehicle}</td>
                <td className="py-[12px]">
                  <span className={`rounded-[7px] px-[11px] py-[6px] text-[11px] font-semibold ${statusStyles[item.status] || statusStyles['En attente']}`}>
                    {item.status}
                  </span>
                </td>
                <td className="py-[12px] font-medium text-[#0f172a]">{item.date}</td>
                <td className="py-[12px] text-right font-black text-[#0f172a]">{item.amount}</td>
                <td className="py-[12px] text-right">
                  <MoreVertical size={16} strokeWidth={2.2} aria-hidden="true" />
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="7" className="py-8 text-center font-medium text-[#334155]">
                  Aucune reservation recente.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function PopularVehiclesTable({ vehicles }) {
  return (
    <section className="rounded-[7px] border border-[#e5e7eb] bg-white px-[22px] py-[21px] shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
      <div className="mb-[17px] flex items-center justify-between">
        <h2 className="text-[16px] font-black text-[#0f172a]">Véhicules populaires</h2>
        <button className="h-[31px] rounded-[6px] border border-[#e5e7eb] bg-white px-[15px] text-[12px] font-semibold text-[#0f172a]" type="button">
          Voir tous
        </button>
      </div>

      <table className="w-full table-fixed border-collapse text-left text-[12px]">
        <thead>
          <tr className="border-b border-[#e5e7eb] text-[#0f172a]">
            <th className="w-[8%] py-[13px] font-black">#</th>
            <th className="w-[54%] py-[13px] font-black">Véhicule</th>
            <th className="w-[20%] py-[13px] font-black">Catégorie</th>
            <th className="w-[18%] py-[13px] font-black">Réservations</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.length ? vehicles.map((item) => (
            <tr key={item.rank} className="border-b border-[#e5e7eb] last:border-0">
              <td className="py-[11px] font-medium text-[#0f172a]">{item.rank}</td>
              <td className="py-[11px]">
                <span className="flex items-center gap-[13px]">
                  <img src={item.image} alt="" className="h-[27px] w-[53px] object-contain" />
                  <strong className="truncate text-[13px] font-black text-[#0f172a]">{item.vehicle}</strong>
                </span>
              </td>
              <td className="py-[11px]">
                <span className={`rounded-[7px] px-[11px] py-[6px] text-[11px] font-semibold ${categoryStyles[item.category] || categoryStyles.Berline}`}>
                  {item.category}
                </span>
              </td>
              <td className="py-[11px] font-medium text-[#0f172a]">{item.reservations}</td>
            </tr>
          )) : (
            <tr>
              <td colSpan="4" className="py-8 text-center font-medium text-[#334155]">
                Aucun vehicule populaire.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  )
}

function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadDashboard() {
      setLoading(true)
      setError('')

      try {
        const result = await getAdminDashboard()
        if (active) setDashboard(normalizeDashboard(result))
      } catch (loadError) {
        if (active) {
          setDashboard(normalizeDashboard({}))
          setError(getApiError(loadError))
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadDashboard()

    return () => {
      active = false
    }
  }, [])

  const data = dashboard || normalizeDashboard({})
  const adminStats = useMemo(() => [
    { label: 'Total véhicules', value: data.totalVehicles, change: loading ? 'Chargement...' : '+0%', icon: 'car', tone: 'red' },
    { label: 'Réservations', value: data.totalReservations, change: loading ? 'Chargement...' : '+0%', icon: 'calendar', tone: 'blue' },
    { label: 'Revenus', value: formatMoney(data.totalRevenue), change: loading ? 'Chargement...' : '+0%', icon: 'revenue', tone: 'green' },
    { label: 'Clients', value: data.totalClients, change: loading ? 'Chargement...' : '+0%', icon: 'users', tone: 'orange' },
  ], [data, loading])

  return (
    <div className="mx-auto grid w-full max-w-[1172px] gap-[22px]">
      {error ? <p className="text-[13px] font-semibold text-[#ff101c]">{error}</p> : null}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {adminStats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.36fr_1fr]">
        <ReservationLineChart data={data.reservationsEvolution} />
        <ReservationDonutChart status={data.reservationsByStatus} total={data.totalReservations} />
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_0.965fr]">
        <ReservationsTable reservations={data.recentReservations} />
        <PopularVehiclesTable vehicles={data.popularVehicles} />
      </section>
    </div>
  )
}

export default AdminDashboard
