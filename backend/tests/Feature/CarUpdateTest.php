<?php

namespace Tests\Feature;

use App\Models\Agency;
use App\Models\Car;
use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class CarUpdateTest extends TestCase
{
    use RefreshDatabase;

    public function test_car_store_uploads_image_and_returns_image_url(): void
    {
        Storage::fake('public');
        Sanctum::actingAs(User::factory()->create(['role' => 'admin']));

        [$category, $agency] = $this->createCategoryAndAgency();

        $response = $this->post('/api/admin/cars', [
            'brand' => 'Dacia',
            'model' => 'Duster',
            'year' => 2025,
            'matricule' => '98765-B-6',
            'price_per_day' => 350,
            'status' => 'available',
            'category_id' => $category->id,
            'agency_id' => $agency->id,
            'fuel' => 'Diesel',
            'transmission' => 'Manuelle',
            'image' => UploadedFile::fake()->createWithContent('duster.jpg', $this->jpegContent()),
        ]);

        $response
            ->assertCreated()
            ->assertJsonPath('image_url', fn (?string $url) => str_contains($url ?? '', '/storage/cars/'));

        $car = Car::query()->firstOrFail();

        $this->assertStringStartsWith('cars/', $car->image);
        Storage::disk('public')->assertExists($car->image);
        $this->assertDatabaseHas('car_images', [
            'car_id' => $car->id,
            'image_path' => $car->image,
            'is_primary' => true,
        ]);
    }

    public function test_car_update_without_new_image_keeps_existing_image_and_gallery(): void
    {
        Sanctum::actingAs(User::factory()->create(['role' => 'admin']));

        [$category, $agency] = $this->createCategoryAndAgency();

        $car = Car::query()->create([
            'brand' => 'Toyota',
            'model' => 'RAV4',
            'year' => 2024,
            'matricule' => '12345-A-6',
            'price_per_day' => 500,
            'image' => 'cars/existing.jpg',
            'status' => 'available',
            'category_id' => $category->id,
            'agency_id' => $agency->id,
            'fuel' => 'Essence',
            'transmission' => 'Automatique',
        ]);

        $car->carImages()->create([
            'image_path' => 'cars/existing.jpg',
            'is_primary' => true,
        ]);

        $response = $this->putJson("/api/cars/{$car->id}", [
            'brand' => 'Toyota',
            'model' => 'RAV4 Hybrid',
            'year' => 2024,
            'matricule' => '12345-A-6',
            'price_per_day' => 550,
            'status' => 'available',
            'category_id' => $category->id,
            'agency_id' => $agency->id,
            'fuel' => 'Hybride',
            'transmission' => 'Automatique',
            'image' => null,
            'images' => [],
            'image_url' => null,
            'photo' => null,
        ]);

        $response
            ->assertOk()
            ->assertJsonPath('image', 'cars/existing.jpg')
            ->assertJsonPath('main_image', 'cars/existing.jpg')
            ->assertJsonPath('image_url', url('storage/cars/existing.jpg'))
            ->assertJsonPath('images.0', 'cars/existing.jpg');

        $car->refresh();

        $this->assertSame('RAV4 Hybrid', $car->model);
        $this->assertSame('cars/existing.jpg', $car->image);
        $this->assertSame(['cars/existing.jpg'], $car->images);
        $this->assertDatabaseHas('car_images', [
            'car_id' => $car->id,
            'image_path' => 'cars/existing.jpg',
            'is_primary' => true,
        ]);
        $this->assertSame(1, $car->carImages()->count());
    }

    public function test_car_update_uploads_new_image_and_keeps_old_image_record(): void
    {
        Storage::fake('public');
        Sanctum::actingAs(User::factory()->create(['role' => 'admin']));

        [$category, $agency] = $this->createCategoryAndAgency();

        $car = Car::query()->create([
            'brand' => 'Toyota',
            'model' => 'RAV4',
            'year' => 2024,
            'matricule' => '12345-A-6',
            'price_per_day' => 500,
            'image' => 'cars/existing.jpg',
            'status' => 'available',
            'category_id' => $category->id,
            'agency_id' => $agency->id,
        ]);

        $car->carImages()->create([
            'image_path' => 'cars/existing.jpg',
            'is_primary' => true,
        ]);

        $response = $this->put("/api/cars/{$car->id}", [
            'model' => 'RAV4 Hybrid',
            'image' => UploadedFile::fake()->createWithContent('replacement.jpg', $this->jpegContent()),
        ]);

        $response
            ->assertOk()
            ->assertJsonPath('model', 'RAV4 Hybrid')
            ->assertJsonPath('image_url', fn (?string $url) => str_contains($url ?? '', '/storage/cars/'));

        $car->refresh();

        $this->assertStringStartsWith('cars/', $car->image);
        $this->assertNotSame('cars/existing.jpg', $car->image);
        Storage::disk('public')->assertExists($car->image);
        $this->assertDatabaseHas('car_images', [
            'car_id' => $car->id,
            'image_path' => 'cars/existing.jpg',
            'is_primary' => false,
        ]);
        $this->assertDatabaseHas('car_images', [
            'car_id' => $car->id,
            'image_path' => $car->image,
            'is_primary' => true,
        ]);
    }

    private function createCategoryAndAgency(): array
    {
        return [
            Category::query()->create([
                'name' => 'SUV',
            ]),
            Agency::query()->create([
                'name' => 'Casa Center',
                'address' => '1 Main Street',
                'city' => 'Casablanca',
                'phone' => '0600000000',
            ]),
        ];
    }

    private function jpegContent(): string
    {
        return base64_decode('/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAX/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIQAxAAAAH/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAEFAqf/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oACAEDAQE/ASP/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oACAECAQE/ASP/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAY/Al//xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAE/IV//2gAMAwEAAgADAAAAEP/EFBQRAQAAAAAAAAAAAAAAAAAAABD/2gAIAQMBAT8QH//EFBQRAQAAAAAAAAAAAAAAAAAAABD/2gAIAQIBAT8QH//EFBQBAQAAAAAAAAAAAAAAAAAAABD/2gAIAQEAAT8QH//Z') ?: '';
    }
}
