import ClientReservationForm from '../../components/admin/reservations/ClientReservationForm'
import PaymentMethodCard from '../../components/admin/reservations/PaymentMethodCard'
import ReservationDetails from '../../components/admin/reservations/ReservationDetails'
import ReservationNotes from '../../components/admin/reservations/ReservationNotes'
import ReservationOptions from '../../components/admin/reservations/ReservationOptions'
import ReservationSummary from '../../components/admin/reservations/ReservationSummary'
import VehicleSelection from '../../components/admin/reservations/VehicleSelection'

function CreateReservationPage() {
  return (
    <div className="mx-auto w-full max-w-[1308px] pb-2">
      <header>
        <h1 className="text-[27px] font-black leading-tight tracking-normal text-[#05070a]">
          Nouvelle réservation
        </h1>
        <p className="mt-[9px] text-[13px] font-medium leading-6 text-[#0f2a4d]">
          Créez une nouvelle réservation pour un client.
        </p>
      </header>

      <main className="mt-[29px] grid min-w-0 gap-[10px] xl:grid-cols-[minmax(0,1.12fr)_minmax(0,0.94fr)_minmax(0,1.14fr)_minmax(0,1.18fr)]">
        <ClientReservationForm />
        <ReservationDetails />
        <VehicleSelection />
        <ReservationSummary />

        <div className="xl:col-span-3">
          <ReservationOptions />
        </div>
        <PaymentMethodCard />

        <div className="xl:col-span-3">
          <ReservationNotes />
        </div>
      </main>
    </div>
  )
}

export default CreateReservationPage
