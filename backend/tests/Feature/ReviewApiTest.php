<?php

namespace Tests\Feature;

use App\Models\Agency;
use App\Models\Car;
use App\Models\Category;
use App\Models\Review;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ReviewApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_review_can_be_saved_for_authenticated_user(): void
    {
        $user = User::factory()->create(['name' => 'Nadia Client']);
        $car = $this->createCar();

        Sanctum::actingAs($user);

        $this->postJson('/api/reviews', [
            'car_id' => $car->id,
            'rating' => 5,
            'comment' => 'Great car.',
        ])
            ->assertCreated()
            ->assertJsonPath('car_id', $car->id)
            ->assertJsonPath('user_id', $user->id)
            ->assertJsonPath('rating', 5)
            ->assertJsonPath('comment', 'Great car.');

        $this->assertDatabaseHas('reviews', [
            'car_id' => $car->id,
            'user_id' => $user->id,
            'rating' => 5,
            'comment' => 'Great car.',
        ]);
    }

    public function test_review_requires_authenticated_user(): void
    {
        $car = $this->createCar();

        $this->postJson('/api/reviews', [
            'car_id' => $car->id,
            'rating' => 4,
        ])
            ->assertUnauthorized();

        $this->assertDatabaseMissing('reviews', [
            'car_id' => $car->id,
            'rating' => 4,
        ]);
    }

    public function test_review_rating_must_be_between_one_and_five(): void
    {
        $car = $this->createCar();

        Sanctum::actingAs(User::factory()->create());

        $this->postJson('/api/reviews', [
            'car_id' => $car->id,
            'rating' => 6,
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('rating');
    }

    public function test_car_show_returns_review_summary(): void
    {
        $car = $this->createCar();
        $firstUser = User::factory()->create();
        $secondUser = User::factory()->create();

        Review::query()->create(['user_id' => $firstUser->id, 'car_id' => $car->id, 'rating' => 4, 'comment' => 'Nice.']);
        Review::query()->create(['user_id' => $secondUser->id, 'car_id' => $car->id, 'rating' => 2, 'comment' => 'Okay.']);

        $this->getJson("/api/cars/{$car->id}")
            ->assertOk()
            ->assertJsonPath('average_rating', 3)
            ->assertJsonPath('reviews_count', 2)
            ->assertJsonPath('user_rating', null)
            ->assertJsonCount(2, 'reviews');
    }

    public function test_car_show_returns_only_current_users_rating(): void
    {
        $car = $this->createCar();
        $ratedUser = User::factory()->create();
        $freshUser = User::factory()->create();

        Review::query()->create([
            'user_id' => $ratedUser->id,
            'car_id' => $car->id,
            'rating' => 5,
        ]);

        Sanctum::actingAs($freshUser);

        $this->getJson("/api/cars/{$car->id}")
            ->assertOk()
            ->assertJsonPath('average_rating', 5)
            ->assertJsonPath('reviews_count', 1)
            ->assertJsonPath('user_rating', null);

        Sanctum::actingAs($ratedUser);

        $this->getJson("/api/cars/{$car->id}")
            ->assertOk()
            ->assertJsonPath('user_rating', 5);
    }

    public function test_user_rating_is_updated_instead_of_duplicated(): void
    {
        $user = User::factory()->create();
        $car = $this->createCar();

        Sanctum::actingAs($user);

        $this->postJson('/api/reviews', [
            'car_id' => $car->id,
            'rating' => 2,
            'comment' => 'First.',
        ])->assertCreated();

        $this->postJson('/api/reviews', [
            'car_id' => $car->id,
            'rating' => 4,
            'comment' => 'Changed.',
        ])
            ->assertCreated()
            ->assertJsonPath('rating', 4)
            ->assertJsonPath('comment', 'Changed.');

        $this->assertSame(1, Review::query()
            ->where('user_id', $user->id)
            ->where('car_id', $car->id)
            ->count());

        $this->assertDatabaseHas('reviews', [
            'user_id' => $user->id,
            'car_id' => $car->id,
            'rating' => 4,
            'comment' => 'Changed.',
        ]);
    }

    public function test_delete_review_removes_only_current_users_rating_for_car(): void
    {
        $car = $this->createCar();
        $otherCar = $this->createCar();
        $user = User::factory()->create();
        $otherUser = User::factory()->create();

        Review::query()->create(['user_id' => $user->id, 'car_id' => $car->id, 'rating' => 5]);
        Review::query()->create(['user_id' => $otherUser->id, 'car_id' => $car->id, 'rating' => 3]);
        Review::query()->create(['user_id' => $user->id, 'car_id' => $otherCar->id, 'rating' => 4]);

        Sanctum::actingAs($user);

        $this->deleteJson("/api/reviews/{$car->id}")
            ->assertOk()
            ->assertJsonPath('message', 'Rating removed successfully.');

        $this->assertDatabaseMissing('reviews', [
            'user_id' => $user->id,
            'car_id' => $car->id,
        ]);

        $this->assertDatabaseHas('reviews', [
            'user_id' => $otherUser->id,
            'car_id' => $car->id,
            'rating' => 3,
        ]);

        $this->assertDatabaseHas('reviews', [
            'user_id' => $user->id,
            'car_id' => $otherCar->id,
            'rating' => 4,
        ]);
    }

    public function test_admin_reviews_include_client_and_car_details(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $user = User::factory()->create(['name' => 'Samira Client']);
        $car = $this->createCar(['brand' => 'Toyota', 'model' => 'Yaris']);

        Review::query()->create([
            'user_id' => $user->id,
            'car_id' => $car->id,
            'rating' => 5,
            'comment' => 'Excellent.',
        ]);

        Sanctum::actingAs($admin);

        $this->getJson('/api/admin/reviews')
            ->assertOk()
            ->assertJsonPath('0.client_name', 'Samira Client')
            ->assertJsonPath('0.user_name', 'Samira Client')
            ->assertJsonPath('0.car_brand', 'Toyota')
            ->assertJsonPath('0.car_model', 'Yaris')
            ->assertJsonPath('0.rating', 5)
            ->assertJsonPath('0.comment', 'Excellent.')
            ->assertJsonPath('0.user.name', 'Samira Client')
            ->assertJsonPath('0.car.brand', 'Toyota');
    }

    private function createCar(array $attributes = []): Car
    {
        $category = Category::query()->create(['name' => 'Economy']);
        $agency = Agency::query()->create([
            'name' => 'Casa Center',
            'city' => 'Casablanca',
            'address' => '1 Main Street',
            'phone' => '0600000000',
            'status' => 'active',
        ]);

        return Car::query()->create(array_merge([
            'brand' => 'Dacia',
            'model' => 'Logan',
            'year' => 2024,
            'matricule' => fake()->unique()->bothify('####-??-##'),
            'price_per_day' => 250,
            'status' => 'available',
            'category_id' => $category->id,
            'agency_id' => $agency->id,
        ], $attributes));
    }
}
