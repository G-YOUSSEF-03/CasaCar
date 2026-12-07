<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Offer extends Model
{
    use HasFactory;

    protected $fillable = [
        'car_id',
        'title',
        'code',
        'description',
        'discount_percent',
        'discount_value',
        'old_price',
        'new_price',
        'type',
        'duration',
        'start_date',
        'end_date',
        'status',
        'usage_limit',
        'minimum_amount',
        'applicable_categories',
    ];

    protected function casts(): array
    {
        return [
            'discount_value' => 'decimal:2',
            'old_price' => 'decimal:2',
            'new_price' => 'decimal:2',
            'start_date' => 'date',
            'end_date' => 'date',
            'minimum_amount' => 'decimal:2',
            'applicable_categories' => 'array',
        ];
    }

    public function car(): BelongsTo
    {
        return $this->belongsTo(Car::class);
    }
}
