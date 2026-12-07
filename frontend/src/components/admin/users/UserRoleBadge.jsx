const roleStyles = {
  Administrateur: 'bg-[#ffe1e4] text-[#ff101c]',
  Gestionnaire: 'bg-[#dbeafe] text-[#0068ff]',
  Agent: 'bg-[#fff1df] text-[#f97316]',
  Support: 'bg-[#eadcff] text-[#7c3aed]',
}

function UserRoleBadge({ role }) {
  return (
    <span
      className={`inline-flex rounded-[4px] px-[9px] py-[6px] text-[12px] font-black leading-none ${
        roleStyles[role] || roleStyles.Agent
      }`}
    >
      {role}
    </span>
  )
}

export default UserRoleBadge
