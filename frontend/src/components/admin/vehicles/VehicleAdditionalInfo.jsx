const details = [
  ['Ajouté le :', '15/05/2024 à 10:30'],
  ['Dernière modification :', '20/05/2024 à 14:25'],
  ['Modifié par :', 'Admin'],
]

function VehicleAdditionalInfo() {
  return (
    <aside className="min-h-[195px] rounded-[5px] bg-[#e8f8ef] px-[16px] py-[17px] text-[#0f172a]">
      <h3 className="text-[13px] font-black leading-none">Informations supplémentaires</h3>

      <dl className="mt-[26px] grid gap-[19px]">
        {details.map(([label, value]) => (
          <div key={label} className="grid gap-2 sm:grid-cols-[1fr_auto] lg:grid-cols-1 xl:grid-cols-[1fr_auto]">
            <dt className="text-[12px] font-medium text-[#334155]">{label}</dt>
            <dd className="text-[12px] font-medium text-[#334155]">{value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}

export default VehicleAdditionalInfo
