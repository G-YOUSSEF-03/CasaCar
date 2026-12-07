import { CalendarDays } from "lucide-react";
import {
  FormCard,
  FormField,
  SelectInput,
  TextInput,
} from "./VehicleFormControls";

const brandOptions = [
  "Audi",
  "BMW",
  "Cupra",
  "Dacia",
  "Ford",
  "Hyundai",
  "Kia",
  "Mercedes-Benz",
  "Peugeot",
  "Renault",
  "Toyota",
  "Volkswagen",
  "Range Rover",
  "Nissan",
  "Opel",
  "Suzuki",
  "Citroen",
  "Fiat",
].map((brand) => ({ value: brand, label: brand }));

const transmissionOptions = ["Automatique", "Manuelle"].map((item) => ({
  value: item,
  label: item,
}));
const fuelOptions = ["Essence", "Diesel", "Hybride", "Electrique"].map(
  (item) => ({ value: item, label: item }),
);

function VehicleGeneralInfoForm({
  vehicle,
  categories = [],
  agencies = [],
  onChange,
}) {
  return (
    <FormCard title="Informations générales">
      <div className="mt-[27px] grid gap-x-[26px] gap-y-[20px] md:grid-cols-2 xl:grid-cols-3">
        <FormField label="Marque" required>
          <SelectInput
            name="brand"
            placeholder="Sélectionnez la marque"
            value={vehicle.brand}
            options={brandOptions}
            onChange={onChange}
            required
          />
        </FormField>
        <FormField label="Modèle" required>
          <TextInput
            name="model"
            placeholder="Entrez le modèle"
            value={vehicle.model}
            onChange={onChange}
            required
          />
        </FormField>
        <FormField label="Année" required>
          <TextInput
            name="year"
            type="number"
            placeholder="Sélectionnez l'année"
            icon={CalendarDays}
            value={vehicle.year}
            onChange={onChange}
            required
          />
        </FormField>
        <FormField label="Catégorie" required>
          <SelectInput
            name="category_id"
            placeholder="Sélectionnez la catégorie"
            value={vehicle.category_id}
            options={categories}
            onChange={onChange}
            required
          />
        </FormField>
        <FormField label="Agence" required>
          <SelectInput
            name="agency_id"
            placeholder="Sélectionnez l'agence"
            value={vehicle.agency_id}
            options={agencies}
            onChange={onChange}
            required
          />
        </FormField>
        <FormField label="Immatriculation" required>
          <TextInput
            name="matricule"
            placeholder="Entrez l'immatriculation"
            value={vehicle.matricule}
            onChange={onChange}
            required
          />
        </FormField>
        <FormField label="Transmission">
          <SelectInput
            name="transmission"
            placeholder="Sélectionnez la transmission"
            value={vehicle.transmission}
            options={transmissionOptions}
            onChange={onChange}
          />
        </FormField>
        <FormField label="Carburant">
          <SelectInput
            name="fuel"
            placeholder="Sélectionnez le carburant"
            value={vehicle.fuel}
            options={fuelOptions}
            onChange={onChange}
          />
        </FormField>
        <FormField label="Nombre de places">
          <TextInput
            name="seats"
            type="number"
            placeholder="Entrez le nombre de places"
            value={vehicle.seats}
            onChange={onChange}
          />
        </FormField>
        <FormField label="Nombre de bagages">
          <TextInput
            name="bags"
            type="number"
            placeholder="Entrez le nombre de bagages"
            value={vehicle.bags}
            onChange={onChange}
          />
        </FormField>
        <FormField label="Portes">
          <TextInput
            name="doors"
            type="number"
            placeholder="Entrez le nombre de portes"
            value={vehicle.doors}
            onChange={onChange}
          />
        </FormField>
        <FormField label="Puissance">
          <TextInput
            name="power"
            placeholder="Ex: 150 CH"
            value={vehicle.power}
            onChange={onChange}
          />
        </FormField>
      </div>
    </FormCard>
  );
}

export default VehicleGeneralInfoForm;
