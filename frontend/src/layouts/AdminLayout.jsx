import { Outlet } from 'react-router-dom'
import AdminSidebar from '../components/admin/layout/AdminSidebar'
import AdminTopbar from '../components/admin/layout/AdminTopbar'

function AdminLayout() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f8fafc] font-sans text-[#0f172a]">
      <AdminSidebar />
      <div className="min-h-screen lg:pl-[222px]">
        <AdminTopbar />
        <main className="min-w-0 px-4 py-[30px] sm:px-6 lg:px-6 xl:px-[24px]">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
