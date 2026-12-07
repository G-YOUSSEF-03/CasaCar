<?php

namespace Database\Seeders;

use App\Models\Agency;
use App\Models\Car;
use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CarSeeder extends Seeder
{
    public function run(): void
    {
        DB::transaction(function (): void {
            $categories = $this->categories();
            $agency = $this->agency();

            foreach ($this->cars() as $index => $carData) {
                $car = Car::query()->firstOrNew([
                    'brand' => $carData['brand'],
                    'model' => $carData['model'],
                    'year' => $carData['year'],
                ]);

                if (! $car->exists) {
                    $car->matricule = $this->matricule(sprintf('CASA-%04d', 2001 + $index));
                }

                $car->fill([
                    'category_id' => $categories[$carData['category']]->id,
                    'agency_id' => $agency->id,
                    'transmission' => $carData['transmission'],
                    'fuel' => $carData['fuel_type'],
                    'seats' => $carData['seats'],
                    'bags' => $carData['bags'],
                    'doors' => $carData['doors'],
                    'power' => $carData['power'],
                    'price_per_day' => $carData['price_per_day'],
                    'consumption' => $carData['consumption'],
                    'status' => 'disponible',
                    'image' => null,
                    'equipments' => $carData['equipments'],
                    'description' => $carData['description'],
                ]);

                $car->save();
            }
        });
    }

    private function categories(): array
    {
        return collect([
            ['name' => 'Citadine', 'icon' => 'car-front'],
            ['name' => 'SUV', 'icon' => 'truck'],
        ])->mapWithKeys(fn (array $category) => [
            $category['name'] => Category::query()->firstOrCreate(
                ['name' => $category['name']],
                ['icon' => $category['icon']]
            ),
        ])->all();
    }

    private function agency(): Agency
    {
        return Agency::query()->oldest('id')->firstOrFail();
    }

    private function matricule(string $preferred): string
    {
        if (! Car::query()->where('matricule', $preferred)->exists()) {
            return $preferred;
        }

        $number = 3001;

        do {
            $matricule = sprintf('CASA-%04d', $number++);
        } while (Car::query()->where('matricule', $matricule)->exists());

        return $matricule;
    }

    private function cars(): array
    {
        return [
            [
                'brand' => 'Dacia',
                'model' => 'Logan',
                'year' => 2024,
                'category' => 'Citadine',
                'transmission' => 'Manuelle',
                'fuel_type' => 'Diesel',
                'seats' => 5,
                'bags' => 2,
                'doors' => 4,
                'power' => '90 CH',
                'price_per_day' => 200,
                'consumption' => '5.2 L/100km',
                'equipments' => ['Climatisation', 'Bluetooth', 'USB', 'Vitres électriques'],
                'description' => 'Véhicule économique, confortable et idéal pour les trajets urbains.',
            ],
            [
                'brand' => 'Renault',
                'model' => 'Clio',
                'year' => 2023,
                'category' => 'Citadine',
                'transmission' => 'Manuelle',
                'fuel_type' => 'Essence',
                'seats' => 5,
                'bags' => 2,
                'doors' => 5,
                'power' => '100 CH',
                'price_per_day' => 250,
                'consumption' => '5.6 L/100km',
                'equipments' => ['Climatisation', 'GPS', 'Bluetooth', 'USB'],
                'description' => 'Voiture compacte, moderne et pratique pour les déplacements quotidiens.',
            ],
            [
                'brand' => 'Hyundai',
                'model' => 'Tucson',
                'year' => 2022,
                'category' => 'SUV',
                'transmission' => 'Automatique',
                'fuel_type' => 'Diesel',
                'seats' => 5,
                'bags' => 4,
                'doors' => 5,
                'power' => '136 CH',
                'price_per_day' => 600,
                'consumption' => '6.5 L/100km',
                'equipments' => ['Climatisation', 'GPS', 'Caméra de recul', 'Bluetooth', 'Régulateur de vitesse'],
                'description' => 'SUV spacieux et confortable, adapté aux familles et aux longs trajets.',
            ],
        ];
    }
}
