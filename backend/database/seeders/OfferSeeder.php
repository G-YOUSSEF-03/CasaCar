<?php

namespace Database\Seeders;

use App\Models\Car;
use App\Models\Offer;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class OfferSeeder extends Seeder
{
    public function run(): void
    {
        DB::transaction(function (): void {
            foreach ($this->offers() as $offer) {
                $car = $this->carForCategories($offer['applicable_categories']);
                $oldPrice = (float) $car->price_per_day;
                $newPrice = $offer['discount_mode'] === 'percent'
                    ? $oldPrice * (1 - ($offer['discount_value'] / 100))
                    : max(0, $oldPrice - $offer['discount_value']);

                Offer::query()->updateOrCreate(
                    ['code' => $offer['code']],
                    [
                        'car_id' => $car->id,
                        'title' => $offer['title'],
                        'description' => $offer['description'],
                        'type' => $offer['type'],
                        'discount_percent' => $offer['discount_mode'] === 'percent'
                            ? (int) $offer['discount_value']
                            : (int) round(($offer['discount_value'] / max($oldPrice, 1)) * 100),
                        'discount_value' => $offer['discount_value'],
                        'old_price' => $oldPrice,
                        'new_price' => round($newPrice, 2),
                        'duration' => $offer['duration'],
                        'start_date' => $offer['start_date'],
                        'end_date' => $offer['end_date'],
                        'status' => $offer['status'],
                        'usage_limit' => $offer['usage_limit'],
                        'minimum_amount' => $offer['minimum_amount'],
                        'applicable_categories' => $offer['applicable_categories'],
                    ]
                );
            }
        });
    }

    private function carForCategories(array $categories): Car
    {
        return Car::query()
            ->whereHas('category', fn ($query) => $query->whereIn('name', $categories))
            ->inRandomOrder()
            ->first()
            ?? Car::query()->inRandomOrder()->firstOrFail();
    }

    private function offers(): array
    {
        return [
            [
                'title' => 'Été 2026',
                'code' => 'ETE2026',
                'description' => 'Profitez de 15% de réduction sur les réservations estivales CasaCar pendant toute la saison 2026.',
                'type' => 'Pourcentage',
                'discount_mode' => 'percent',
                'discount_value' => 15,
                'start_date' => '2026-06-01',
                'end_date' => '2026-09-30',
                'status' => 'Actif',
                'usage_limit' => 300,
                'minimum_amount' => 800,
                'applicable_categories' => ['Citadine', 'SUV', 'Berline'],
                'duration' => 'Saison estivale',
            ],
            [
                'title' => 'Nouveau Client',
                'code' => 'WELCOME10',
                'description' => 'Offre de bienvenue réservée aux nouveaux clients pour leur première réservation CasaCar.',
                'type' => 'Nouveau client',
                'discount_mode' => 'percent',
                'discount_value' => 10,
                'start_date' => '2026-01-01',
                'end_date' => '2026-12-31',
                'status' => 'Actif',
                'usage_limit' => 500,
                'minimum_amount' => 500,
                'applicable_categories' => ['Citadine', 'Berline', 'SUV'],
                'duration' => 'Année 2026',
            ],
            [
                'title' => 'Week-end Promo',
                'code' => 'WEEKEND50',
                'description' => 'Réduction immédiate de 50 DH pour les locations effectuées du vendredi au dimanche.',
                'type' => 'Week-end',
                'discount_mode' => 'fixed',
                'discount_value' => 50,
                'start_date' => '2026-01-01',
                'end_date' => '2026-12-31',
                'status' => 'Actif',
                'usage_limit' => 250,
                'minimum_amount' => 350,
                'applicable_categories' => ['Citadine', 'Berline'],
                'duration' => 'Week-end',
            ],
            [
                'title' => 'Longue Durée',
                'code' => 'LONG2026',
                'description' => 'Réduction spéciale pour les locations de longue durée à partir de 7 jours.',
                'type' => 'Longue durée',
                'discount_mode' => 'percent',
                'discount_value' => 20,
                'start_date' => '2026-01-15',
                'end_date' => '2026-12-15',
                'status' => 'Actif',
                'usage_limit' => 180,
                'minimum_amount' => 2000,
                'applicable_categories' => ['SUV', 'Berline', 'Utilitaire'],
                'duration' => '7 jours et plus',
            ],
            [
                'title' => 'Premium VIP',
                'code' => 'VIP150',
                'description' => 'Avantage VIP de 150 DH sur les véhicules premium et luxe CasaCar.',
                'type' => 'Véhicules premium',
                'discount_mode' => 'fixed',
                'discount_value' => 150,
                'start_date' => '2026-02-01',
                'end_date' => '2026-12-31',
                'status' => 'Actif',
                'usage_limit' => 120,
                'minimum_amount' => 1200,
                'applicable_categories' => ['Luxe', 'SUV'],
                'duration' => 'Offre VIP',
            ],
            [
                'title' => 'Réservation Anticipée',
                'code' => 'EARLY15',
                'description' => 'Réservez votre véhicule à l’avance et bénéficiez de 15% de réduction.',
                'type' => 'Réservation anticipée',
                'discount_mode' => 'percent',
                'discount_value' => 15,
                'start_date' => '2026-01-01',
                'end_date' => '2026-11-30',
                'status' => 'Actif',
                'usage_limit' => 220,
                'minimum_amount' => 700,
                'applicable_categories' => ['Citadine', 'SUV', 'Berline', 'Electrique'],
                'duration' => 'Réservation 14 jours avant',
            ],
            [
                'title' => 'Fidélité Gold',
                'code' => 'GOLD25',
                'description' => 'Offre fidélité réservée aux clients réguliers avec 25% de réduction.',
                'type' => 'Fidélité',
                'discount_mode' => 'percent',
                'discount_value' => 25,
                'start_date' => '2026-03-01',
                'end_date' => '2026-12-31',
                'status' => 'Actif',
                'usage_limit' => 100,
                'minimum_amount' => 1500,
                'applicable_categories' => ['Berline', 'SUV', 'Luxe'],
                'duration' => 'Programme fidélité',
            ],
            [
                'title' => 'Vacances Maroc',
                'code' => 'VAC2026',
                'description' => 'Offre spéciale vacances pour explorer le Maroc avec une réduction de 12%.',
                'type' => 'Offre spéciale vacances',
                'discount_mode' => 'percent',
                'discount_value' => 12,
                'start_date' => '2026-04-01',
                'end_date' => '2026-10-31',
                'status' => 'Actif',
                'usage_limit' => 260,
                'minimum_amount' => 900,
                'applicable_categories' => ['SUV', 'Berline', 'Utilitaire'],
                'duration' => 'Vacances 2026',
            ],
            [
                'title' => 'SUV Special',
                'code' => 'SUV100',
                'description' => 'Réduction de 100 DH sur une sélection de SUV pour les trajets familiaux.',
                'type' => 'Montant fixe',
                'discount_mode' => 'fixed',
                'discount_value' => 100,
                'start_date' => '2026-01-01',
                'end_date' => '2026-12-31',
                'status' => 'Actif',
                'usage_limit' => 180,
                'minimum_amount' => 800,
                'applicable_categories' => ['SUV'],
                'duration' => 'SUV 2026',
            ],
            [
                'title' => 'Dernière Minute',
                'code' => 'LAST20',
                'description' => 'Réduction de dernière minute pour les réservations rapides selon disponibilité.',
                'type' => 'Saison estivale',
                'discount_mode' => 'percent',
                'discount_value' => 20,
                'start_date' => '2026-05-01',
                'end_date' => '2026-12-31',
                'status' => 'Actif',
                'usage_limit' => 150,
                'minimum_amount' => 600,
                'applicable_categories' => ['Citadine', 'Berline', 'Electrique'],
                'duration' => 'Dernière minute',
            ],
        ];
    }
}
