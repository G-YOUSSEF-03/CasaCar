<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class CarRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge($this->normalizedAliases());

        if ($this->has('equipments') && is_string($this->input('equipments'))) {
            $equipments = json_decode($this->input('equipments'), true);

            if (json_last_error() === JSON_ERROR_NONE) {
                $this->merge([
                    'equipments' => $equipments,
                ]);
            }
        }
    }

    public function rules(): array
    {
        $carId = $this->route('car')?->id;
        $required = $carId ? 'sometimes' : 'required';

        return [
            'brand' => [$required, 'string', 'max:255'],
            'model' => [$required, 'string', 'max:255'],
            'year' => [$required, 'integer', 'between:1950,'.(now()->year + 1)],
            'matricule' => [$required, 'string', 'max:50', Rule::unique('cars', 'matricule')->ignore($carId)],
            'price_per_day' => [$required, 'numeric', 'min:0'],
            'image' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,avif', 'max:5120'],
            'images' => ['nullable', 'array'],
            'images.*' => ['file', 'mimes:jpg,jpeg,png,webp,avif', 'max:5120'],
            'status' => ['nullable', Rule::in(['available', 'disponible', 'reserved', 'maintenance'])],
            'category_id' => [$required, 'exists:categories,id'],
            'agency_id' => [$required, 'exists:agencies,id'],
            'fuel' => ['nullable', 'string', 'max:100'],
            'transmission' => ['nullable', 'string', 'max:100'],
            'seats' => ['nullable', 'integer', 'between:1,12'],
            'bags' => ['nullable', 'integer', 'between:0,12'],
            'doors' => ['nullable', 'integer', 'between:1,8'],
            'power' => ['nullable', 'string', 'max:100'],
            'consumption' => ['nullable', 'string', 'max:100'],
            'equipments' => ['nullable', 'array'],
            'equipments.*' => ['string'],
            'description' => ['nullable', 'string'],
        ];
    }

    private function normalizedAliases(): array
    {
        $aliases = [
            'category_id' => ['category'],
            'agency_id' => ['agency'],
            'fuel' => ['carburant', 'fuel_type'],
            'bags' => ['luggage'],
            'power' => ['puissance'],
            'price_per_day' => ['price'],
        ];

        $data = [];

        foreach ($aliases as $target => $sources) {
            if ($this->has($target)) {
                continue;
            }

            foreach ($sources as $source) {
                if (! $this->has($source)) {
                    continue;
                }

                $data[$target] = $this->aliasValue($this->input($source));
                break;
            }
        }

        return $data;
    }

    private function aliasValue(mixed $value): mixed
    {
        if (is_array($value)) {
            return $value['id'] ?? $value['value'] ?? null;
        }

        if (is_string($value)) {
            $decoded = json_decode($value, true);

            if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
                return $decoded['id'] ?? $decoded['value'] ?? $value;
            }
        }

        return $value;
    }
}
