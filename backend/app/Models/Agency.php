<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Agency extends Model
{
    use HasFactory;

    protected $appends = [
        'image_url',
        'schedules',
    ];

    protected $fillable = [
        'name',
        'address',
        'city',
        'phone',
        'email',
        'opening_hours',
        'services',
        'description',
        'image',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'services' => 'array',
        ];
    }

    public function cars(): HasMany
    {
        return $this->hasMany(Car::class);
    }

    public function pickupReservations(): HasMany
    {
        return $this->hasMany(Reservation::class, 'pickup_agency_id');
    }

    public function returnReservations(): HasMany
    {
        return $this->hasMany(Reservation::class, 'return_agency_id');
    }

    public function getImageUrlAttribute(): ?string
    {
        if (blank($this->image)) {
            return null;
        }

        if (str($this->image)->startsWith(['http://', 'https://'])) {
            return $this->image;
        }

        return asset('storage/'.$this->publicStoragePath($this->image));
    }

    public function getSchedulesAttribute(): ?string
    {
        return $this->opening_hours;
    }

    private function publicStoragePath(string $path): string
    {
        return str($path)->replaceStart('/storage/', '')->replaceStart('storage/', '')->toString();
    }
}
