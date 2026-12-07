const typeStyles = {
  Pourcentage: 'bg-[#dbeafe] text-[#0068ff]',
  'Montant fixe': 'bg-[#eadcff] text-[#7c3aed]',
}

function OfferTypeBadge({ type }) {
  return (
    <span
      className={`inline-flex rounded-[4px] px-[8px] py-[5px] text-[11px] font-black leading-none ${
        typeStyles[type] || typeStyles.Pourcentage
      }`}
    >
      {type}
    </span>
  )
}

export default OfferTypeBadge
