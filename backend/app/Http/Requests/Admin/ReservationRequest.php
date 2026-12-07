<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class ReservationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $required = $this->isMethod('post') ? 'required' : 'sometimes';

        return [
            'user_id' => [$required, 'exists:users,id'],
            'car_id' => [$required, 'exists:cars,id'],
            'pickup_agency_id' => [$required, 'exists:agencies,id'],
            'return_agency_id' => [$required, 'exists:agencies,id'],
            'start_date' => [$required, 'date'],
            'end_date' => [$required, 'date', 'after_or_equal:start_date'],
            'start_time' => ['nullable', 'date_format:H:i'],
            'end_time' => ['nullable', 'date_format:H:i'],
            'driver_name' => [$required, 'string', 'max:255'],
            'driver_email' => [$required, 'email', 'max:255'],
            'driver_phone' => [$required, 'string', 'max:50'],
            'driver_age' => [$required, 'integer', 'min:18'],
            'special_requests' => ['nullable', 'string'],
            'total_price' => [$required, 'numeric', 'min:0'],
            'status' => ['nullable', 'string', 'max:50'],
        ];
    }

    public function messages(): array
    {
        return [
            'driver_age.min' => 'Age not valid',
        ];
    }
}
