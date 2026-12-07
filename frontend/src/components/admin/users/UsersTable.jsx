import { ArrowLeft, ArrowRight, ChevronsUpDown, MoreVertical, Pencil } from 'lucide-react'
import UserRoleBadge from './UserRoleBadge'
import UserStatusBadge from './UserStatusBadge'

const columns = ['Utilisateur', 'Email', 'Rôle', 'Statut', 'Dernière connexion', 'Actions']

const avatarStyles = {
  rose: 'bg-[#ffe1ea] text-[#ff101c]',
  blue: 'bg-[#dbeafe] text-[#0068ff]',
  green: 'bg-[#dff4d8] text-[#18a000]',
  purple: 'bg-[#eadcff] text-[#7c3aed]',
  orange: 'bg-[#ffe8cf] text-[#f97316]',
  cyan: 'bg-[#d9f2ff] text-[#0b7bff]',
}

function UserAvatar({ user }) {
  return (
    <span
      className={`grid h-[50px] w-[50px] shrink-0 place-items-center rounded-full text-[17px] font-black ${
        avatarStyles[user.tone] || avatarStyles.blue
      }`}
    >
      {user.initial}
    </span>
  )
}

function UserIdentity({ user }) {
  return (
    <div className="flex min-w-0 items-center gap-[18px]">
      <UserAvatar user={user} />
      <div className="min-w-0">
        <p className="truncate text-[14px] font-black leading-6 text-[#111827]">{user.name}</p>
        <p className="mt-[2px] truncate text-[12px] font-medium text-[#0f2a4d]">{user.subtitle}</p>
      </div>
    </div>
  )
}

function ActionButtons({ name, compact = false }) {
  const size = compact ? 'h-[34px] w-[34px]' : 'h-[42px] w-[42px]'
  const iconSize = compact ? 15 : 16

  return (
    <div className="flex items-center justify-center gap-[12px]">
      <button
        type="button"
        className={`grid ${size} place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a] transition hover:border-slate-300 hover:bg-slate-50`}
        aria-label={`Modifier ${name}`}
      >
        <Pencil size={iconSize} strokeWidth={2} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={`grid ${size} place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a] transition hover:border-slate-300 hover:bg-slate-50`}
        aria-label={`Actions ${name}`}
      >
        <MoreVertical size={iconSize + 1} strokeWidth={2.2} aria-hidden="true" />
      </button>
    </div>
  )
}

function UserRow({ user }) {
  return (
    <tr className="border-b border-[#edf0f4] transition hover:bg-[#f8fafc] last:border-0">
      <td className="px-[24px] py-[22px] align-middle">
        <UserIdentity user={user} />
      </td>
      <td className="px-[18px] py-[22px] align-middle text-[13px] font-medium text-[#0f2a4d]">
        {user.email}
      </td>
      <td className="px-[18px] py-[22px] align-middle">
        <UserRoleBadge role={user.role} />
      </td>
      <td className="px-[18px] py-[22px] align-middle">
        <UserStatusBadge status={user.status} />
      </td>
      <td className="px-[18px] py-[22px] align-middle text-[13px] font-medium text-[#0f2a4d]">
        {user.lastLogin}
      </td>
      <td className="px-[18px] py-[22px] align-middle">
        <ActionButtons name={user.name} />
      </td>
    </tr>
  )
}

function UserCard({ user }) {
  return (
    <article className="rounded-[7px] border border-[#e5e7eb] bg-white p-4 shadow-[0_6px_16px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between gap-4">
        <UserIdentity user={user} />
        <UserStatusBadge status={user.status} />
      </div>
      <div className="mt-4 grid gap-2 text-[12px] font-medium text-[#0f2a4d] sm:grid-cols-2">
        <p><span className="font-black text-[#111827]">Email :</span> {user.email}</p>
        <p><span className="font-black text-[#111827]">Rôle :</span> <UserRoleBadge role={user.role} /></p>
        <p className="sm:col-span-2">
          <span className="font-black text-[#111827]">Dernière connexion :</span> {user.lastLogin}
        </p>
      </div>
      <div className="mt-4 flex justify-end">
        <ActionButtons name={user.name} compact />
      </div>
    </article>
  )
}

function UsersTable({ users, loading = false, total = users.length }) {
  return (
    <section className="mt-[30px] overflow-hidden rounded-[7px] border border-[#e5e7eb] bg-white shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
      <div className="hidden lg:block">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="border-b border-[#e5e7eb]">
              {columns.map((column) => (
                <th
                  key={column}
                  className={`h-[68px] px-[18px] text-[13px] font-black text-[#0f172a] ${
                    column === 'Utilisateur' ? 'w-[22%] pl-[24px]' : ''
                  } ${column === 'Email' ? 'w-[20%]' : ''} ${
                    column === 'Rôle' ? 'w-[16%]' : ''
                  } ${column === 'Statut' ? 'w-[12%]' : ''} ${
                    column === 'Dernière connexion' ? 'w-[18%]' : ''
                  } ${column === 'Actions' ? 'w-[11%] text-center' : ''}`}
                >
                  <span className={`inline-flex items-center gap-[8px] ${column === 'Actions' ? 'justify-center' : ''}`}>
                    {column}
                    {column !== 'Actions' ? (
                      <ChevronsUpDown size={12} strokeWidth={2.1} className="text-[#0f2a4d]" aria-hidden="true" />
                    ) : null}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="px-[18px] py-8 text-center text-[13px] font-medium text-[#334155]">
                  Chargement...
                </td>
              </tr>
            ) : users.length ? users.map((user) => (
              <UserRow key={user.email} user={user} />
            )) : (
              <tr>
                <td colSpan={columns.length} className="px-[18px] py-8 text-center text-[13px] font-medium text-[#334155]">
                  Aucun utilisateur trouve.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 p-4 lg:hidden">
        {loading ? (
          <p className="text-center text-[13px] font-medium text-[#334155]">Chargement...</p>
        ) : users.length ? users.map((user) => (
          <UserCard key={user.email} user={user} />
        )) : (
          <p className="text-center text-[13px] font-medium text-[#334155]">Aucun utilisateur trouve.</p>
        )}
      </div>

      <footer className="flex flex-col gap-4 px-[22px] py-[25px] text-[13px] font-medium text-[#334155] sm:flex-row sm:items-center sm:justify-between">
        <p>Affichage de {total ? 1 : 0} à {users.length} sur {total} utilisateurs</p>
        <nav className="flex items-center gap-[13px]" aria-label="Pagination des utilisateurs">
          <button
            type="button"
            className="grid h-[32px] w-[34px] place-items-center rounded-[6px] bg-white text-[#0f172a] transition hover:bg-slate-50"
            aria-label="Page précédente"
          >
            <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="grid h-[36px] min-w-[36px] place-items-center rounded-[6px] bg-[#ff101c] px-[10px] text-[13px] font-bold text-white shadow-[0_8px_16px_rgba(255,16,28,0.24)]"
            aria-current="page"
          >
            1
          </button>
          <button
            type="button"
            className="grid h-[32px] w-[34px] place-items-center rounded-[6px] bg-white text-[#0f172a] transition hover:bg-slate-50"
            aria-label="Page suivante"
          >
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </button>
        </nav>
      </footer>
    </section>
  )
}

export default UsersTable
