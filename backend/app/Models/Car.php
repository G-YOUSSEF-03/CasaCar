<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Car extends Model
{
    use HasFactory;

    protected $appends = [
        'main_image',
        'image_url',
        'images',
    ];

    protected $hidden = [
        'carImages',
    ];

    protected $fillable = [
        'brand',
        'model',
        'year',
        'matricule',
        'price_per_day',
        'image',
        'status',
        'category_id',
        'agency_id',
        'fuel',
        'transmission',
        'seats',
        'bags',
        'doors',
        'power',
        'consumption',
        'equipments',
        'description',
    ];

    protected function casts(): array
    {
        return [
            'price_per_day' => 'decimal:2',
            'equipments' => 'array',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function agency(): BelongsTo
    {
        return $this->belongsTo(Agency::class);
    }

    public function offers(): HasMany
    {
        return $this->hasMany(Offer::class);
    }

    public function carImages(): HasMany
    {
        return $this->hasMany(CarImage::class);
    }

    public function reservations(): HasMany
    {
        return $this->hasMany(Reservation::class);
    }

    public function favorites(): HasMany
    {
        return $this->hasMany(Favorite::class);
    }

    public function favoredByUsers(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'favorites')->withTimestamps();
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    public function getMainImageAttribute(): ?string
    {
        return $this->image;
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

    public function getImagesAttribute(): array
    {
        $images = $this->relationLoaded('carImages')
            ? $this->carImages
            : $this->carImages()->get();

        return $images
            ->sortByDesc('is_primary')
            ->pluck('image_path')
            ->values()
            ->all();
    }

    private function publicStoragePath(string $path): string
    {
        return str($path)->replaceStart('/storage/', '')->replaceStart('storage/', '')->toString();
    }
}
