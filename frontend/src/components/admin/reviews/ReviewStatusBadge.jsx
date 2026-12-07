const statusStyles = {
  Approuvé: 'bg-[#d8f6e3] text-[#00a94f]',
  'En attente': 'bg-[#ffe1e4] text-[#ff101c]',
}

function ReviewStatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-[5px] px-[10px] py-[6px] text-[11px] font-black leading-none ${
        statusStyles[status] || statusStyles.Approuvé
      }`}
    >
      {status}
    </span>
  )
}

export default ReviewStatusBadge
