const avatarStyles = {
  blue: 'bg-[#e5f1ff] text-[#1475ff]',
  green: 'bg-[#dff7e6] text-[#00a63e]',
  purple: 'bg-[#efe4ff] text-[#7c3aed]',
  amber: 'bg-[#fff2c9] text-[#f59e0b]',
  red: 'bg-[#ffe5e9] text-[#ff101c]',
}

function ClientAvatar({ initials, tone = 'blue' }) {
  return (
    <span
      className={`grid h-[39px] w-[39px] shrink-0 place-items-center rounded-full text-[12px] font-black ${avatarStyles[tone] || avatarStyles.blue}`}
      aria-hidden="true"
    >
      {initials}
    </span>
  )
}

export default ClientAvatar
