<?php

namespace Tests\Feature;

use App\Models\Agency;
use App\Models\Car;
use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class AuthPhoneAndReservationValidationTest extends TestCase
{
    use RefreshDatabase;

    public function test_register_saves_phone_and_user_endpoint_returns_it(): void
    {
        $response = $this->postJson('/api/register', [
            'name' => 'Youssef Client',
            'email' => 'youssef@example.com',
            'password' => 'password123',
            'phone' => '0612345678',
        ]);

        $response
            ->assertCreated()
            ->assertJsonPath('user.phone', '0612345678');

        $this->assertDatabaseHas('users', [
            'email' => 'youssef@example.com',
            'phone' => '0612345678',
        ]);

        $token = $response->json('token');

        $this->withHeader('Authorization', "Bearer {$token}")
            ->getJson('/api/user')
            ->assertOk()
            ->assertJsonPath('phone', '0612345678');
    }

    public function test_register_requires_phone(): void
    {
        $this->postJson('/api/register', [
            'name' => 'Youssef Client',
            'email' => 'missing-phone@example.com',
            'password' => 'password123',
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('phone');
    }

    public function test_reservation_rejects_underage_driver_with_expected_message(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $car = $this->createCar();

        $this->postJson('/api/reservations', [
            'car_id' => $car->id,
            'pickup_agency_id' => $car->agency_id,
            'return_agency_id' => $car->agency_id,
            'start_date' => now()->addDay()->toDateString(),
            'end_date' => now()->addDays(2)->toDateString(),
            'driver_name' => 'Young Driver',
            'driver_email' => 'young@example.com',
            'driver_phone' => '0612345678',
            'age' => 17,
            'total_price' => 400,
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['driver_age'])
            ->assertJsonPath('errors.driver_age.0', 'Age not valid');
    }

    private function createCar(): Car
    {
        $category = Category::query()->create(['name' => 'Economy']);
        $agency = Agency::query()->create([
            'name' => 'Casa Center',
            'city' => 'Casablanca',
            'address' => '1 Main Street',
            'phone' => '0600000000',
            'status' => 'active',
        ]);

        return Car::query()->create([
            'brand' => 'Dacia',
            'model' => 'Logan',
            'year' => 2024,
            'matricule' => fake()->unique()->bothify('####-??-##'),
            'price_per_day' => 250,
            'status' => 'available',
            'category_id' => $category->id,
            'agency_id' => $agency->id,
        ]);
    }
}
