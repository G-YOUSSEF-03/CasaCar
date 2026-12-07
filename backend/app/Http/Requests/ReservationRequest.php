<?php

namespace App\Http\Requests;

use App\Models\Car;
use Illuminate\Foundation\Http\FormRequest;

class ReservationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'vehicle_id' => ['nullable', 'exists:cars,id'],
            'car_id' => ['required', 'exists:cars,id'],
            'pickup_agency_id' => ['required', 'exists:agencies,id'],
            'return_agency_id' => ['required', 'exists:agencies,id'],
            'start_date' => ['required', 'date', 'after_or_equal:today'],
            'end_date' => ['required', 'date', 'after:start_date'],
            'start_time' => ['nullable', 'date_format:H:i'],
            'end_time' => ['nullable', 'date_format:H:i'],
            'driver_name' => ['required', 'string', 'max:255'],
            'driver_email' => ['required', 'email', 'max:255'],
            'driver_phone' => ['required', 'string', 'max:50'],
            'driver_age' => ['required', 'integer', 'min:18'],
            'special_requests' => ['nullable', 'string'],
            'total_price' => ['required', 'numeric', 'min:0'],
        ];
    }

    protected function prepareForValidation(): void
    {
        $carId = $this->input('car_id') ?: $this->input('vehicle_id');
        $car = $carId ? Car::query()->find($carId) : null;

        $this->merge([
            'car_id' => $carId,
            'pickup_agency_id' => $this->input('pickup_agency_id') ?: $car?->agency_id,
            'return_agency_id' => $this->input('return_agency_id') ?: $car?->agency_id,
            'driver_age' => $this->input('driver_age') ?: $this->input('age'),
        ]);
    }

    public function messages(): array
    {
        return [
            'driver_age.min' => 'Age not valid',
        ];
    }
}
