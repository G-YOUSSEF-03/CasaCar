<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class AgencyRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        if (! $this->has('opening_hours') && $this->has('schedules')) {
            $this->merge([
                'opening_hours' => $this->input('schedules'),
            ]);
        }

        if ($this->has('services') && is_string($this->input('services'))) {
            $services = json_decode($this->input('services'), true);

            if (json_last_error() === JSON_ERROR_NONE) {
                $this->merge([
                    'services' => $services,
                ]);
            }
        }
    }

    public function rules(): array
    {
        $required = $this->route('agency') ? 'sometimes' : 'required';

        return [
            'name' => [$required, 'string', 'max:255'],
            'address' => [$required, 'string', 'max:255'],
            'city' => [$required, 'string', 'max:255'],
            'phone' => [$required, 'string', 'max:50'],
            'email' => ['nullable', 'email', 'max:255'],
            'opening_hours' => ['nullable', 'string'],
            'schedules' => ['nullable'],
            'services' => ['nullable', 'array'],
            'services.*' => ['string'],
            'description' => ['nullable', 'string'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'image_url' => ['nullable', 'string'],
            'status' => ['nullable', 'string', 'max:50'],
        ];
    }
}
