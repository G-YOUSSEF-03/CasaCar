import { Navigate, Route } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import AddVehiclePage from '../pages/admin/AddVehiclePage'
import Agencies from '../pages/admin/Agencies'
import AdminDashboard from '../pages/admin/AdminDashboard'
import Categories from '../pages/admin/Categories'
import Clients from '../pages/admin/Clients'
import CreateAgencyPage from '../pages/admin/CreateAgencyPage'
import CreateReservationPage from '../pages/admin/CreateReservationPage'
import EditAgencyPage from '../pages/admin/EditAgencyPage'
import EditVehiclePage from '../pages/admin/EditVehiclePage'
import Offers from '../pages/admin/Offers'
import Payments from '../pages/admin/Payments'
import Reservations from '../pages/admin/Reservations'
import Reviews from '../pages/admin/Reviews'
import Settings from '../pages/admin/Settings'
import Users from '../pages/admin/Users'
import Vehicles from '../pages/admin/Vehicles'
import ProtectedRoute from './ProtectedRoute'

function AdminRoutes() {
  return (
    <Route element={<ProtectedRoute requireAdmin />}>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="vehicles/add" element={<AddVehiclePage />} />
        <Route path="vehicles/edit/:id" element={<EditVehiclePage />} />
        <Route path="vehicles" element={<Vehicles />} />
        <Route path="reservations/create" element={<CreateReservationPage />} />
        <Route path="reservations" element={<Reservations />} />
        <Route path="clients" element={<Clients />} />
        <Route path="payments" element={<Payments />} />
        <Route path="categories" element={<Categories />} />
        <Route path="agencies">
          <Route index element={<Agencies />} />
          <Route path="create" element={<CreateAgencyPage />} />
          <Route path="edit/:id" element={<EditAgencyPage />} />
        </Route>
        <Route path="users" element={<Users />} />
        <Route path="offers" element={<Offers />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Route>
  )
}

export default AdminRoutes
