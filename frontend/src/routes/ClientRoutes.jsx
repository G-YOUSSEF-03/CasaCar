import { Navigate, Route } from 'react-router-dom'
import ClientLayout from '../layouts/ClientLayout'
import About from '../pages/client/About'
import Agencies from '../pages/client/Agencies'
import Favorites from '../pages/client/Favorites'
import Home from '../pages/client/Home'
import Landing from '../pages/client/Landing'
import Login from '../pages/client/Login'
import Offers from '../pages/client/Offers'
import Register from '../pages/client/Register'
import Reservations from '../pages/client/Reservations'
import VehicleDetails from '../pages/client/VehicleDetails'
import Vehicles from '../pages/client/Vehicles'
import ProtectedRoute from './ProtectedRoute'

function ClientRoutes() {
  return (
    <>
      <Route path="/" element={<Landing />} />
      <Route element={<ClientLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<Home />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/vehicles/:id" element={<VehicleDetails />} />
          <Route path="/reservations" element={<Navigate to="/vehicles" replace />} />
          <Route path="/reservations/:vehicleId" element={<Reservations />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/agencies" element={<Agencies />} />
          <Route path="/about" element={<About />} />
          <Route path="/favorites" element={<Favorites />} />
        </Route>
      </Route>
    </>
  )
}

export default ClientRoutes
