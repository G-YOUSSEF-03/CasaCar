import { Bell, Database, Globe2, Palette, Settings, Shield } from 'lucide-react'

const tabs = [
  { label: 'Général', icon: Settings, active: true },
  { label: 'Notifications', icon: Bell },
  { label: 'Sécurité', icon: Shield },
  { label: 'Apparence', icon: Palette },
  { label: 'Régional', icon: Globe2 },
  { label: 'Sauvegarde', icon: Database },
]

function SettingsTabs() {
  return (
    <nav className="mt-[25px] overflow-hidden rounded-[7px] border border-[#e5e7eb] bg-white shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
      <div className="flex min-w-0 overflow-x-auto px-[22px]">
        {tabs.map(({ label, icon: Icon, active }) => (
          <button
            key={label}
            type="button"
            className={`relative inline-flex h-[58px] shrink-0 items-center gap-[12px] px-[15px] text-[13px] font-black transition ${
              active ? 'text-[#ff101c]' : 'text-[#0f172a] hover:text-[#ff101c]'
            }`}
          >
            <Icon size={17} strokeWidth={2.1} aria-hidden="true" />
            {label}
            {active ? <span className="absolute bottom-0 left-[15px] right-[15px] h-[2px] bg-[#ff101c]" /> : null}
          </button>
        ))}
      </div>
    </nav>
  )
}

export default SettingsTabs
