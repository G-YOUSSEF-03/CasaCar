<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Reservation extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'car_id',
        'pickup_agency_id',
        'return_agency_id',
        'start_date',
        'end_date',
        'start_time',
        'end_time',
        'driver_name',
        'driver_email',
        'driver_phone',
        'driver_age',
        'special_requests',
        'total_price',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'start_date' => 'date',
            'end_date' => 'date',
            'total_price' => 'decimal:2',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function car(): BelongsTo
    {
        return $this->belongsTo(Car::class);
    }

    public function pickupAgency(): BelongsTo
    {
        return $this->belongsTo(Agency::class, 'pickup_agency_id');
    }

    public function returnAgency(): BelongsTo
    {
        return $this->belongsTo(Agency::class, 'return_agency_id');
    }

    public function payment(): HasOne
    {
        return $this->hasOne(Payment::class);
    }
}
