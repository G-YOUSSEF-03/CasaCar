<?php

namespace Tests\Feature;

use App\Models\Agency;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class AgencyApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_agency_show_returns_edit_page_fields(): void
    {
        $agency = Agency::query()->create([
            'name' => 'Casa Center',
            'city' => 'Casablanca',
            'address' => '1 Main Street',
            'phone' => '0600000000',
            'email' => 'center@casacar.test',
            'status' => 'active',
            'opening_hours' => '[{"days":"Lundi - Dimanche","hours":"08:00 - 20:00"}]',
            'services' => ['parking_gratuit', 'wifi_gratuit'],
            'description' => 'Main agency',
            'image' => 'agencies/center.jpg',
        ]);

        $this->getJson("/api/agencies/{$agency->id}")
            ->assertOk()
            ->assertJsonPath('id', $agency->id)
            ->assertJsonPath('name', 'Casa Center')
            ->assertJsonPath('city', 'Casablanca')
            ->assertJsonPath('address', '1 Main Street')
            ->assertJsonPath('phone', '0600000000')
            ->assertJsonPath('email', 'center@casacar.test')
            ->assertJsonPath('status', 'active')
            ->assertJsonPath('opening_hours', '[{"days":"Lundi - Dimanche","hours":"08:00 - 20:00"}]')
            ->assertJsonPath('schedules', '[{"days":"Lundi - Dimanche","hours":"08:00 - 20:00"}]')
            ->assertJsonPath('services.0', 'parking_gratuit')
            ->assertJsonPath('description', 'Main agency')
            ->assertJsonPath('image', 'agencies/center.jpg')
            ->assertJsonPath('image_url', url('storage/agencies/center.jpg'));
    }

    public function test_admin_can_update_agency_from_public_api_path(): void
    {
        Sanctum::actingAs(User::factory()->create(['role' => 'admin']));

        $agency = Agency::query()->create([
            'name' => 'Casa Center',
            'city' => 'Casablanca',
            'address' => '1 Main Street',
            'phone' => '0600000000',
            'status' => 'active',
            'image' => 'agencies/center.jpg',
        ]);

        $this->putJson("/api/agencies/{$agency->id}", [
            'name' => 'Casa Maarif',
            'city' => 'Casablanca',
            'address' => '2 Maarif Street',
            'phone' => '0611111111',
            'email' => 'maarif@casacar.test',
            'status' => 'active',
            'opening_hours' => '[{"days":"Lundi - Vendredi","hours":"09:00 - 18:00"}]',
            'services' => ['navette_gratuite'],
            'description' => 'Updated agency',
        ])
            ->assertOk()
            ->assertJsonPath('name', 'Casa Maarif')
            ->assertJsonPath('services.0', 'navette_gratuite')
            ->assertJsonPath('description', 'Updated agency')
            ->assertJsonPath('image', 'agencies/center.jpg')
            ->assertJsonPath('image_url', url('storage/agencies/center.jpg'));

        $this->assertDatabaseHas('agencies', [
            'id' => $agency->id,
            'name' => 'Casa Maarif',
            'image' => 'agencies/center.jpg',
        ]);
    }
}
