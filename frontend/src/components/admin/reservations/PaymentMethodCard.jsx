import { CreditCard, ShieldCheck } from 'lucide-react'
import { FieldLabel, FormCard, SelectButton } from './ClientReservationForm'

function PaymentMethodCard() {
  return (
    <FormCard icon={CreditCard} title="Mode de paiement" className="h-full">
      <div className="mt-[30px]">
        <FieldLabel required>Mode de paiement</FieldLabel>
        <SelectButton placeholder="Sélectionnez le mode de paiement" />
      </div>

      <div className="mt-[20px] flex items-start gap-[13px] rounded-[5px] bg-[#eaf4ff] px-[13px] py-[15px]">
        <ShieldCheck size={16} strokeWidth={2.2} className="mt-[1px] shrink-0 text-[#1177ff]" aria-hidden="true" />
        <p className="text-[11px] font-medium leading-5 text-[#111827]">
          Le paiement sera traité selon le mode sélectionné.
        </p>
      </div>
    </FormCard>
  )
}

export default PaymentMethodCard
