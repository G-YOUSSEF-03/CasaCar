<?php

namespace Database\Seeders;

use App\Models\Agency;
use Illuminate\Database\Seeder;

class AgencySeeder extends Seeder
{
    public function run(): void
    {
        $agencies = [
            [
                'name' => 'CasaCar Casablanca Centre',
                'address' => '123, Boulevard Mohammed V',
                'city' => 'Casablanca',
                'phone' => '+212 5 22 12 34 56',
                'email' => 'casablanca@casacar.ma',
                'opening_hours' => 'Lundi - Dimanche : 08:00 - 20:00',
                'services' => ['Navette gratuite', 'Parking gratuit', 'Wi-Fi gratuit', 'Assistance 24/7'],
                'description' => 'Agence principale CasaCar au cœur de Casablanca.',
                'status' => 'active',
            ],
            [
                'name' => 'CasaCar Aéroport Mohammed V',
                'address' => 'Aéroport International Mohammed V, Terminal 1',
                'city' => 'Nouaceur',
                'phone' => '+212 5 22 53 90 00',
                'email' => 'aeroport@casacar.ma',
                'opening_hours' => 'Lundi - Dimanche : 24h/24',
                'services' => ['Navette gratuite', 'Assistance 24/7', 'Sièges enfants'],
                'description' => 'Point de retrait disponible 24h/24 à l\'aéroport.',
                'status' => 'active',
            ],
            [
                'name' => 'CasaCar Rabat Agdal',
                'address' => '45, Avenue Fal Ould Oumeir',
                'city' => 'Rabat',
                'phone' => '+212 5 37 68 12 34',
                'email' => 'rabat@casacar.ma',
                'opening_hours' => 'Lundi - Samedi : 08:30 - 19:30',
                'services' => ['Parking gratuit', 'Wi-Fi gratuit', 'Assistance 24/7'],
                'description' => 'Agence CasaCar au centre de Rabat.',
                'status' => 'active',
            ],
            [
                'name' => 'CasaCar Marrakech Guéliz',
                'address' => '18, Avenue Mohammed VI',
                'city' => 'Marrakech',
                'phone' => '+212 5 24 42 56 78',
                'email' => 'marrakech@casacar.ma',
                'opening_hours' => 'Lundi - Dimanche : 08:00 - 21:00',
                'services' => ['Navette gratuite', 'Wi-Fi gratuit', 'Sièges enfants'],
                'description' => 'Louez votre voiture au cœur de Marrakech.',
                'status' => 'active',
            ],
        ];

        foreach ($agencies as $agency) {
            Agency::query()->updateOrCreate(
                ['name' => $agency['name']],
                $agency,
            );
        }
    }
}
