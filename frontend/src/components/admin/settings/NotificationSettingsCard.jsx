import { Bell } from 'lucide-react'

const notifications = [
  {
    title: 'Nouvelle réservation',
    description: 'Recevoir une notification pour chaque nouvelle réservation',
    enabled: true,
  },
  {
    title: 'Nouvelle inscription client',
    description: 'Recevoir une notification pour chaque nouveau client',
    enabled: true,
  },
  {
    title: 'Paiement reçu',
    description: "Recevoir une notification lors d'un paiement",
    enabled: true,
  },
  {
    title: 'Avis client',
    description: 'Recevoir une notification pour les nouveaux avis',
    enabled: false,
  },
  {
    title: 'Offres & Promotions',
    description: 'Recevoir une notification pour les nouvelles offres',
    enabled: true,
  },
]

function Toggle({ enabled }) {
  return (
    <button
      type="button"
      className={`relative h-[23px] w-[42px] shrink-0 rounded-full transition ${
        enabled ? 'bg-[#ff101c]' : 'bg-[#cbd5e1]'
      }`}
      aria-pressed={enabled}
    >
      <span
        className={`absolute top-[2px] h-[19px] w-[19px] rounded-full bg-white shadow transition ${
          enabled ? 'left-[21px]' : 'left-[2px]'
        }`}
      />
    </button>
  )
}

function NotificationSettingsCard() {
  return (
    <section className="rounded-[7px] border border-[#e5e7eb] bg-white p-[22px] shadow-[0_8px_22px_rgba(15,23,42,0.05)] xl:col-span-5">
      <header className="flex items-center gap-[17px]">
        <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-[#ffe1e4] text-[#ff101c]">
          <Bell size={18} strokeWidth={2.1} aria-hidden="true" />
        </span>
        <h2 className="text-[16px] font-black text-[#111827]">Notifications</h2>
      </header>

      <div className="mt-[23px] grid gap-[19px]">
        {notifications.map((item) => (
          <div key={item.title} className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[12px] font-black text-[#111827]">{item.title}</p>
              <p className="mt-[6px] text-[12px] font-medium text-[#334155]">{item.description}</p>
            </div>
            <Toggle enabled={item.enabled} />
          </div>
        ))}
      </div>
    </section>
  )
}

export { Toggle }
export default NotificationSettingsCard
