import { useState } from 'react'

function ReservationNotes() {
  const [notes, setNotes] = useState('')

  return (
    <section className="rounded-[7px] border border-[#e5e7eb] bg-white p-[16px] shadow-[0_8px_22px_rgba(15,23,42,0.04)]">
      <h2 className="text-[15px] font-black leading-none text-[#111827]">
        Informations supplémentaires (optionnel)
      </h2>

      <label className="mt-[17px] block">
        <span className="mb-[9px] block text-[12px] font-black leading-none text-[#111827]">Notes</span>
        <span className="relative block">
          <textarea
            className="min-h-[77px] w-full resize-none rounded-[5px] border border-[#dbe1ea] bg-white px-[13px] py-[12px] text-[12px] font-medium leading-5 text-[#111827] outline-none shadow-[0_1px_2px_rgba(15,23,42,0.02)] placeholder:text-[#64748b] focus:border-[#ff101c] focus:ring-4 focus:ring-red-50"
            maxLength={500}
            placeholder="Ajoutez des notes ou des demandes spéciales..."
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
          <span className="absolute bottom-[12px] right-[12px] text-[12px] font-medium text-[#64748b]">
            {notes.length}/500
          </span>
        </span>
      </label>
    </section>
  )
}

export default ReservationNotes
