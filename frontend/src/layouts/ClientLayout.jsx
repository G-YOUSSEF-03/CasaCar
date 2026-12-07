import { Outlet } from 'react-router-dom'
import ClientFooter from '../components/client/layout/ClientFooter'
import ClientNavbar from '../components/client/layout/ClientNavbar'

function ClientLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <ClientNavbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-10">
        <Outlet />
      </main>
      <ClientFooter />
    </div>
  )
}

export default ClientLayout
