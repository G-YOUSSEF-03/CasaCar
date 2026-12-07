<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::query()->firstOrCreate(
            ['email' => 'admin@casacar.ma'],
            [
                'name' => 'CasaCar Admin',
                'password' => 'password',
                'role' => 'admin',
            ]
        );

        User::query()->firstOrCreate(
            ['email' => 'client@casacar.ma'],
            [
                'name' => 'CasaCar Client',
                'password' => 'password',
                'role' => 'client',
            ]
        );

        $this->call(AgencySeeder::class);
        $this->call(VehicleSeeder::class);
        $this->call(OfferSeeder::class);
    }
}
