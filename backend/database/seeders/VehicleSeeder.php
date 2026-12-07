<?php

namespace Database\Seeders;

use App\Models\Agency;
use App\Models\Car;
use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class VehicleSeeder extends Seeder
{
    private const EQUIPMENTS = [
        'Climatisation',
        'GPS',
        'Bluetooth',
        'Caméra de recul',
        'Régulateur de vitesse',
        'USB',
        'Sièges en cuir',
        'Vitres électriques',
    ];

    private const IMAGES = [
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1610647752706-3bb12232b3eb?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1625231334168-35067f8853ed?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1642784353782-1b8f6a27917a?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1652509525608-6b44097ea5a4?auto=format&fit=crop&w=1200&q=80',
    ];

    public function run(): void
    {
        DB::transaction(function (): void {
            $categories = $this->categories();
            $agencyIds = Agency::query()->pluck('id')->values();

            if ($agencyIds->isEmpty()) {
                $this->command?->error('No agencies found. Please seed agencies before vehicles.');

                return;
            }

            foreach ($this->vehicles() as $index => $vehicle) {
                $matricule = sprintf('CC-2026-%04d', $index + 1);

                Car::query()->updateOrCreate(
                    ['matricule' => $matricule],
                    [
                        'brand' => $vehicle['brand'],
                        'model' => $vehicle['model'],
                        'year' => $vehicle['year'],
                        'category_id' => $categories[$vehicle['category']]->id,
                        'agency_id' => $agencyIds->random(),
                        'transmission' => $vehicle['transmission'],
                        'fuel' => $vehicle['fuel'],
                        'seats' => $vehicle['seats'],
                        'bags' => $vehicle['bags'],
                        'doors' => $vehicle['doors'],
                        'power' => $vehicle['power'].' CH',
                        'price_per_day' => $vehicle['price_per_day'],
                        'consumption' => $vehicle['consumption'],
                        'description' => $this->description($vehicle),
                        'status' => 'available',
                        'image' => self::IMAGES[$index % count(self::IMAGES)],
                        'equipments' => $this->equipments($index, $vehicle['category']),
                    ]
                );
            }
        });
    }

    private function categories(): array
    {
        return collect([
            ['name' => 'Citadine', 'icon' => 'car-front'],
            ['name' => 'SUV', 'icon' => 'truck'],
            ['name' => 'Berline', 'icon' => 'car'],
            ['name' => 'Luxe', 'icon' => 'gem'],
            ['name' => 'Utilitaire', 'icon' => 'van'],
            ['name' => 'Electrique', 'icon' => 'zap'],
        ])->mapWithKeys(fn (array $category): array => [
            $category['name'] => Category::query()->firstOrCreate(
                ['name' => $category['name']],
                ['icon' => $category['icon']]
            ),
        ])->all();
    }

    private function equipments(int $index, string $category): array
    {
        $count = in_array($category, ['Luxe', 'Electrique'], true) ? 8 : 5 + ($index % 4);

        return collect(array_merge(
            array_slice(self::EQUIPMENTS, $index % count(self::EQUIPMENTS)),
            array_slice(self::EQUIPMENTS, 0, $index % count(self::EQUIPMENTS))
        ))
            ->take($count)
            ->values()
            ->all();
    }

    private function description(array $vehicle): string
    {
        return sprintf(
            '%s %s %d %s, %s, %s places, idéale pour la location à Casablanca avec confort moderne et conduite fiable.',
            $vehicle['brand'],
            $vehicle['model'],
            $vehicle['year'],
            strtolower($vehicle['category']),
            strtolower($vehicle['fuel']),
            $vehicle['seats']
        );
    }

    private function vehicles(): array
    {
        $vehicles = [
            ['Ford', 'Fiesta', 'Citadine', 'Essence', 'Manuelle', 5, 2, 5, 95, 320, '5.3 L/100km'],
            ['Ford', 'Focus', 'Berline', 'Diesel', 'Manuelle', 5, 3, 5, 120, 420, '4.8 L/100km'],
            ['Ford', 'Puma', 'SUV', 'Hybride', 'Automatique', 5, 3, 5, 125, 520, '5.1 L/100km'],
            ['Ford', 'Kuga', 'SUV', 'Hybride', 'Automatique', 5, 4, 5, 190, 750, '5.7 L/100km'],
            ['Ford', 'Transit Custom', 'Utilitaire', 'Diesel', 'Manuelle', 3, 8, 4, 130, 680, '7.2 L/100km'],
            ['Ford', 'Mustang Mach-E', 'Electrique', 'Electrique', 'Automatique', 5, 4, 5, 269, 1350, '17.2 kWh/100km'],
            ['Opel', 'Corsa', 'Citadine', 'Essence', 'Manuelle', 5, 2, 5, 100, 310, '5.2 L/100km'],
            ['Opel', 'Astra', 'Berline', 'Diesel', 'Automatique', 5, 3, 5, 130, 430, '4.6 L/100km'],
            ['Opel', 'Mokka', 'SUV', 'Essence', 'Automatique', 5, 3, 5, 130, 520, '5.9 L/100km'],
            ['Opel', 'Grandland', 'SUV', 'Hybride', 'Automatique', 5, 4, 5, 180, 690, '5.5 L/100km'],
            ['Opel', 'Combo Cargo', 'Utilitaire', 'Diesel', 'Manuelle', 2, 7, 4, 100, 500, '5.4 L/100km'],
            ['Suzuki', 'Swift', 'Citadine', 'Hybride', 'Manuelle', 5, 2, 5, 83, 300, '4.7 L/100km'],
            ['Suzuki', 'Baleno', 'Citadine', 'Essence', 'Manuelle', 5, 2, 5, 90, 290, '5.1 L/100km'],
            ['Suzuki', 'Vitara', 'SUV', 'Hybride', 'Automatique', 5, 3, 5, 129, 520, '5.4 L/100km'],
            ['Suzuki', 'S-Cross', 'SUV', 'Hybride', 'Automatique', 5, 4, 5, 129, 560, '5.6 L/100km'],
            ['Suzuki', 'Jimny', 'SUV', 'Essence', 'Manuelle', 4, 1, 3, 102, 650, '6.8 L/100km'],
            ['Citroen', 'C3', 'Citadine', 'Essence', 'Manuelle', 5, 2, 5, 83, 300, '5.4 L/100km'],
            ['Citroen', 'C4', 'Berline', 'Diesel', 'Automatique', 5, 3, 5, 130, 460, '4.7 L/100km'],
            ['Citroen', 'C5 Aircross', 'SUV', 'Hybride', 'Automatique', 5, 4, 5, 180, 720, '5.8 L/100km'],
            ['Citroen', 'Berlingo', 'Utilitaire', 'Diesel', 'Manuelle', 5, 5, 5, 100, 480, '5.5 L/100km'],
            ['Citroen', 'e-C4', 'Electrique', 'Electrique', 'Automatique', 5, 3, 5, 136, 780, '15.3 kWh/100km'],
            ['Fiat', '500', 'Citadine', 'Essence', 'Manuelle', 4, 1, 3, 70, 280, '4.9 L/100km'],
            ['Fiat', 'Panda', 'Citadine', 'Essence', 'Manuelle', 5, 2, 5, 70, 270, '5.0 L/100km'],
            ['Fiat', 'Tipo', 'Berline', 'Diesel', 'Manuelle', 5, 3, 5, 130, 380, '4.9 L/100km'],
            ['Fiat', '500X', 'SUV', 'Essence', 'Automatique', 5, 3, 5, 120, 480, '6.1 L/100km'],
            ['Fiat', 'Ducato', 'Utilitaire', 'Diesel', 'Manuelle', 3, 10, 4, 140, 750, '7.8 L/100km'],
            ['Volkswagen', 'Polo', 'Citadine', 'Essence', 'Manuelle', 5, 2, 5, 95, 340, '5.2 L/100km'],
            ['Volkswagen', 'Golf', 'Berline', 'Diesel', 'Automatique', 5, 3, 5, 150, 520, '4.8 L/100km'],
            ['Volkswagen', 'T-Roc', 'SUV', 'Essence', 'Automatique', 5, 3, 5, 150, 650, '6.0 L/100km'],
            ['Volkswagen', 'Tiguan', 'SUV', 'Diesel', 'Automatique', 5, 4, 5, 150, 780, '5.7 L/100km'],
            ['Volkswagen', 'ID.4', 'Electrique', 'Electrique', 'Automatique', 5, 4, 5, 204, 950, '16.8 kWh/100km'],
            ['Volkswagen', 'Caddy', 'Utilitaire', 'Diesel', 'Manuelle', 5, 5, 5, 122, 560, '5.6 L/100km'],
            ['Mercedes-Benz', 'Classe A', 'Luxe', 'Essence', 'Automatique', 5, 3, 5, 163, 950, '6.2 L/100km'],
            ['Mercedes-Benz', 'Classe C', 'Luxe', 'Diesel', 'Automatique', 5, 3, 4, 200, 1250, '5.0 L/100km'],
            ['Mercedes-Benz', 'GLA', 'SUV', 'Diesel', 'Automatique', 5, 3, 5, 150, 1050, '5.6 L/100km'],
            ['Mercedes-Benz', 'GLC', 'Luxe', 'Hybride', 'Automatique', 5, 4, 5, 313, 1700, '2.7 L/100km'],
            ['Mercedes-Benz', 'Vito', 'Utilitaire', 'Diesel', 'Automatique', 8, 6, 5, 163, 980, '7.3 L/100km'],
            ['Mercedes-Benz', 'EQA', 'Electrique', 'Electrique', 'Automatique', 5, 3, 5, 190, 1350, '16.5 kWh/100km'],
            ['BMW', 'Série 1', 'Luxe', 'Essence', 'Automatique', 5, 3, 5, 136, 900, '5.9 L/100km'],
            ['BMW', 'Série 3', 'Luxe', 'Diesel', 'Automatique', 5, 3, 4, 190, 1250, '4.8 L/100km'],
            ['BMW', 'X1', 'SUV', 'Diesel', 'Automatique', 5, 4, 5, 150, 980, '5.3 L/100km'],
            ['BMW', 'X3', 'Luxe', 'Hybride', 'Automatique', 5, 4, 5, 292, 1650, '2.6 L/100km'],
            ['BMW', 'iX1', 'Electrique', 'Electrique', 'Automatique', 5, 4, 5, 313, 1450, '17.1 kWh/100km'],
            ['Audi', 'A1 Sportback', 'Citadine', 'Essence', 'Automatique', 5, 2, 5, 110, 620, '5.6 L/100km'],
            ['Audi', 'A3', 'Berline', 'Diesel', 'Automatique', 5, 3, 5, 150, 850, '4.7 L/100km'],
            ['Audi', 'A4', 'Luxe', 'Diesel', 'Automatique', 5, 3, 4, 163, 1150, '4.9 L/100km'],
            ['Audi', 'Q3', 'SUV', 'Essence', 'Automatique', 5, 3, 5, 150, 1050, '6.4 L/100km'],
            ['Audi', 'Q5', 'Luxe', 'Hybride', 'Automatique', 5, 4, 5, 299, 1650, '2.8 L/100km'],
            ['Audi', 'Q4 e-tron', 'Electrique', 'Electrique', 'Automatique', 5, 4, 5, 204, 1400, '16.9 kWh/100km'],
            ['Cupra', 'Born', 'Electrique', 'Electrique', 'Automatique', 5, 3, 5, 231, 1100, '15.8 kWh/100km'],
            ['Cupra', 'Formentor', 'SUV', 'Hybride', 'Automatique', 5, 3, 5, 204, 980, '1.7 L/100km'],
            ['Cupra', 'Leon', 'Berline', 'Essence', 'Automatique', 5, 3, 5, 150, 780, '6.0 L/100km'],
            ['Cupra', 'Ateca', 'SUV', 'Essence', 'Automatique', 5, 4, 5, 300, 1200, '7.7 L/100km'],
            ['Peugeot', '208', 'Citadine', 'Essence', 'Manuelle', 5, 2, 5, 100, 330, '5.2 L/100km'],
            ['Peugeot', '308', 'Berline', 'Diesel', 'Automatique', 5, 3, 5, 130, 520, '4.6 L/100km'],
            ['Peugeot', '2008', 'SUV', 'Essence', 'Automatique', 5, 3, 5, 130, 560, '5.9 L/100km'],
            ['Peugeot', '3008', 'SUV', 'Hybride', 'Automatique', 5, 4, 5, 225, 760, '5.4 L/100km'],
            ['Peugeot', '5008', 'SUV', 'Diesel', 'Automatique', 7, 5, 5, 130, 850, '5.8 L/100km'],
            ['Peugeot', 'e-208', 'Electrique', 'Electrique', 'Automatique', 5, 2, 5, 136, 680, '15.9 kWh/100km'],
            ['Peugeot', 'Partner', 'Utilitaire', 'Diesel', 'Manuelle', 3, 6, 4, 100, 480, '5.4 L/100km'],
            ['Range Rover', 'Evoque', 'Luxe', 'Diesel', 'Automatique', 5, 3, 5, 163, 1500, '6.6 L/100km'],
            ['Range Rover', 'Velar', 'Luxe', 'Hybride', 'Automatique', 5, 4, 5, 404, 2100, '2.8 L/100km'],
            ['Range Rover', 'Sport', 'Luxe', 'Diesel', 'Automatique', 5, 5, 5, 300, 2400, '7.4 L/100km'],
            ['Range Rover', 'Defender 110', 'SUV', 'Diesel', 'Automatique', 7, 5, 5, 250, 2200, '8.1 L/100km'],
            ['Toyota', 'Yaris', 'Citadine', 'Hybride', 'Automatique', 5, 2, 5, 116, 360, '3.8 L/100km'],
            ['Toyota', 'Corolla', 'Berline', 'Hybride', 'Automatique', 5, 3, 5, 140, 520, '4.4 L/100km'],
            ['Toyota', 'C-HR', 'SUV', 'Hybride', 'Automatique', 5, 3, 5, 140, 620, '4.9 L/100km'],
            ['Toyota', 'RAV4', 'SUV', 'Hybride', 'Automatique', 5, 4, 5, 218, 850, '5.6 L/100km'],
            ['Toyota', 'Hilux', 'Utilitaire', 'Diesel', 'Manuelle', 5, 6, 4, 150, 780, '7.1 L/100km'],
            ['Toyota', 'Land Cruiser', 'SUV', 'Diesel', 'Automatique', 7, 5, 5, 204, 1600, '8.0 L/100km'],
            ['Hyundai', 'i10', 'Citadine', 'Essence', 'Manuelle', 4, 1, 5, 67, 250, '4.8 L/100km'],
            ['Hyundai', 'i20', 'Citadine', 'Essence', 'Manuelle', 5, 2, 5, 100, 300, '5.3 L/100km'],
            ['Hyundai', 'Elantra', 'Berline', 'Essence', 'Automatique', 5, 3, 4, 150, 460, '6.0 L/100km'],
            ['Hyundai', 'Tucson', 'SUV', 'Diesel', 'Automatique', 5, 4, 5, 136, 680, '6.3 L/100km'],
            ['Hyundai', 'Santa Fe', 'SUV', 'Hybride', 'Automatique', 7, 5, 5, 230, 950, '6.1 L/100km'],
            ['Hyundai', 'Kona Electric', 'Electrique', 'Electrique', 'Automatique', 5, 3, 5, 204, 850, '15.4 kWh/100km'],
            ['Kia', 'Picanto', 'Citadine', 'Essence', 'Manuelle', 4, 1, 5, 67, 250, '5.0 L/100km'],
            ['Kia', 'Rio', 'Citadine', 'Essence', 'Manuelle', 5, 2, 5, 100, 300, '5.4 L/100km'],
            ['Kia', 'Ceed', 'Berline', 'Diesel', 'Automatique', 5, 3, 5, 136, 430, '4.9 L/100km'],
            ['Kia', 'Sportage', 'SUV', 'Hybride', 'Automatique', 5, 4, 5, 230, 720, '5.8 L/100km'],
            ['Kia', 'Sorento', 'SUV', 'Diesel', 'Automatique', 7, 5, 5, 202, 950, '6.5 L/100km'],
            ['Kia', 'EV6', 'Electrique', 'Electrique', 'Automatique', 5, 4, 5, 229, 1250, '16.6 kWh/100km'],
            ['Nissan', 'Micra', 'Citadine', 'Essence', 'Manuelle', 5, 2, 5, 92, 290, '5.2 L/100km'],
            ['Nissan', 'Juke', 'SUV', 'Essence', 'Automatique', 5, 3, 5, 114, 480, '5.9 L/100km'],
            ['Nissan', 'Qashqai', 'SUV', 'Hybride', 'Automatique', 5, 4, 5, 158, 650, '5.5 L/100km'],
            ['Nissan', 'X-Trail', 'SUV', 'Hybride', 'Automatique', 7, 5, 5, 213, 880, '6.1 L/100km'],
            ['Nissan', 'Leaf', 'Electrique', 'Electrique', 'Automatique', 5, 3, 5, 150, 700, '16.7 kWh/100km'],
            ['Nissan', 'Navara', 'Utilitaire', 'Diesel', 'Manuelle', 5, 6, 4, 190, 780, '7.0 L/100km'],
            ['Renault', 'Clio', 'Citadine', 'Essence', 'Manuelle', 5, 2, 5, 100, 310, '5.3 L/100km'],
            ['Renault', 'Megane', 'Berline', 'Diesel', 'Automatique', 5, 3, 5, 115, 430, '4.7 L/100km'],
            ['Renault', 'Captur', 'SUV', 'Hybride', 'Automatique', 5, 3, 5, 145, 520, '5.0 L/100km'],
            ['Renault', 'Austral', 'SUV', 'Hybride', 'Automatique', 5, 4, 5, 200, 760, '4.7 L/100km'],
            ['Renault', 'Kangoo', 'Utilitaire', 'Diesel', 'Manuelle', 5, 5, 5, 95, 430, '5.4 L/100km'],
            ['Renault', 'Zoe', 'Electrique', 'Electrique', 'Automatique', 5, 2, 5, 135, 620, '17.2 kWh/100km'],
            ['Dacia', 'Sandero', 'Citadine', 'Essence', 'Manuelle', 5, 2, 5, 90, 260, '5.3 L/100km'],
            ['Dacia', 'Logan', 'Berline', 'Diesel', 'Manuelle', 5, 3, 4, 95, 280, '4.9 L/100km'],
            ['Dacia', 'Duster', 'SUV', 'Diesel', 'Manuelle', 5, 4, 5, 115, 450, '5.6 L/100km'],
            ['Dacia', 'Jogger', 'SUV', 'Essence', 'Manuelle', 7, 5, 5, 110, 520, '5.9 L/100km'],
            ['Dacia', 'Spring', 'Electrique', 'Electrique', 'Automatique', 4, 2, 5, 65, 390, '13.9 kWh/100km'],
            ['Dacia', 'Dokker', 'Utilitaire', 'Diesel', 'Manuelle', 5, 5, 5, 95, 360, '5.3 L/100km'],
        ];

        return array_map(
            fn (array $vehicle, int $index): array => [
                'brand' => $vehicle[0],
                'model' => $vehicle[1],
                'year' => 2021 + ($index % 6),
                'category' => $vehicle[2],
                'fuel' => $vehicle[3],
                'transmission' => $vehicle[4],
                'seats' => $vehicle[5],
                'bags' => $vehicle[6],
                'doors' => $vehicle[7],
                'power' => $vehicle[8],
                'price_per_day' => $vehicle[9],
                'consumption' => $vehicle[10],
            ],
            $vehicles,
            array_keys($vehicles)
        );
    }
}
