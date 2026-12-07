import { ChevronRight, Shield } from 'lucide-react'
import { Toggle } from './NotificationSettingsCard'

const securityItems = [
  {
    title: 'Changer le mot de passe',
    description: 'Mettez à jour votre mot de passe',
    action: 'arrow',
  },
  {
    title: 'Authentification à deux facteurs',
    description: 'Renforcez la sécurité de votre compte',
    action: 'toggle',
  },
  {
    title: 'Sessions actives',
    description: "Gérez vos sessions actives sur d'autres appareils",
    action: 'arrow',
  },
]

function SecuritySettingsCard() {
  return (
    <section className="rounded-[7px] border border-[#e5e7eb] bg-white p-[22px] shadow-[0_8px_22px_rgba(15,23,42,0.05)] xl:col-span-4">
      <header className="flex items-center gap-[17px]">
        <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-[#ffe1e4] text-[#ff101c]">
          <Shield size={18} strokeWidth={2.1} aria-hidden="true" />
        </span>
        <h2 className="text-[16px] font-black text-[#111827]">Sécurité</h2>
      </header>

      <div className="mt-[36px] divide-y divide-[#e5e7eb]">
        {securityItems.map((item) => (
          <div key={item.title} className="flex items-center justify-between gap-4 py-[17px] first:pt-0 last:pb-0">
            <div className="min-w-0">
              <p className="text-[12px] font-black text-[#111827]">{item.title}</p>
              <p className="mt-[7px] text-[12px] font-medium text-[#334155]">{item.description}</p>
            </div>
            {item.action === 'toggle' ? (
              <Toggle enabled={false} />
            ) : (
              <ChevronRight size={18} strokeWidth={2.1} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default SecuritySettingsCard
