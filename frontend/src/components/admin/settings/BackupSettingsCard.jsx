import { Database, Download } from 'lucide-react'

function BackupSettingsCard() {
  return (
    <section className="rounded-[7px] border border-[#e5e7eb] bg-white p-[22px] shadow-[0_8px_22px_rgba(15,23,42,0.05)] xl:col-span-5">
      <header className="flex items-center gap-[17px]">
        <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-[#ffe1e4] text-[#ff101c]">
          <Database size={18} strokeWidth={2.1} aria-hidden="true" />
        </span>
        <h2 className="text-[16px] font-black text-[#111827]">Sauvegarde des données</h2>
      </header>

      <p className="mt-[27px] text-[12px] font-medium text-[#334155]">
        Dernière sauvegarde : 12/05/2024 à 02:30 AM
      </p>

      <button
        type="button"
        className="mt-[19px] inline-flex h-[40px] items-center justify-center gap-[10px] rounded-[5px] border border-[#d9e1ea] bg-white px-[17px] text-[12px] font-black text-[#111827] transition hover:border-slate-300 hover:bg-slate-50"
      >
        <Download size={16} strokeWidth={2.1} aria-hidden="true" />
        Sauvegarder maintenant
      </button>
    </section>
  )
}

export default BackupSettingsCard
