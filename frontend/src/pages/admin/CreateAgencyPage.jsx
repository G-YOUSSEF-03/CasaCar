import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import AgencyGeneralForm from '../../components/admin/agencies/AgencyGeneralForm'
import AgencyImageUpload from '../../components/admin/agencies/AgencyImageUpload'
import AgencyServices from '../../components/admin/agencies/AgencyServices'

function CreateAgencyPage() {
  return (
    <div className="mx-auto w-full max-w-[1338px] pb-2">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-[27px] font-black leading-tight tracking-normal text-[#05070a]">
            Ajouter une nouvelle agence
          </h1>
          <p className="mt-[9px] text-[13px] font-medium leading-6 text-[#334155]">
            Remplissez les informations pour créer une nouvelle agence.
          </p>
        </div>

        <Link
          to="/admin/agencies"
          className="inline-flex h-[43px] shrink-0 items-center justify-center gap-[12px] rounded-[5px] border border-[#d9e1ea] bg-white px-[20px] text-[13px] font-black text-[#111827] shadow-[0_4px_14px_rgba(15,23,42,0.03)] transition hover:border-slate-300 hover:bg-slate-50 sm:mt-[13px]"
        >
          <ArrowLeft size={17} strokeWidth={2.2} aria-hidden="true" />
          Retour à la liste
        </Link>
      </header>

      <form className="mt-[39px]">
        <AgencyGeneralForm />

        <div className="mt-[17px] grid gap-[12px] xl:grid-cols-[1fr_1fr]">
          <AgencyImageUpload />
          <AgencyServices />
        </div>

        <footer className="rounded-b-[7px] border border-t-0 border-[#e5e7eb] bg-white px-[27px] py-[27px] shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link
              to="/admin/agencies"
              className="inline-flex h-[43px] w-full items-center justify-center rounded-[5px] border border-[#d9e1ea] bg-white px-[25px] text-[13px] font-black text-[#111827] transition hover:border-slate-300 hover:bg-slate-50 sm:w-auto"
            >
              Annuler
            </Link>
            <button
              type="button"
              className="inline-flex h-[43px] w-full items-center justify-center rounded-[5px] bg-[#ff101c] px-[28px] text-[13px] font-black text-white shadow-[0_8px_18px_rgba(255,16,28,0.22)] transition hover:bg-[#df0611] sm:w-auto"
            >
              Enregistrer l'agence
            </button>
          </div>
        </footer>
      </form>
    </div>
  )
}

export default CreateAgencyPage
