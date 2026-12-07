<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class OfferRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $required = $this->isMethod('post') ? 'required' : 'sometimes';
        $offerId = $this->route('offer')?->id;

        return [
            'car_id' => [$required, 'exists:cars,id'],
            'title' => [$required, 'string', 'max:255'],
            'code' => ['nullable', 'string', 'max:50', Rule::unique('offers', 'code')->ignore($offerId)],
            'description' => ['nullable', 'string'],
            'discount_percent' => [$required, 'integer', 'between:0,100'],
            'discount_value' => ['nullable', 'numeric', 'min:0'],
            'old_price' => [$required, 'numeric', 'min:0'],
            'new_price' => [$required, 'numeric', 'min:0'],
            'type' => ['nullable', 'string', 'max:100'],
            'duration' => ['nullable', 'string', 'max:100'],
            'start_date' => ['nullable', 'date'],
            'end_date' => ['nullable', 'date', 'after_or_equal:start_date'],
            'status' => ['nullable', 'string', 'max:50'],
            'usage_limit' => ['nullable', 'integer', 'min:1'],
            'minimum_amount' => ['nullable', 'numeric', 'min:0'],
            'applicable_categories' => ['nullable', 'array'],
            'applicable_categories.*' => ['string', 'max:100'],
        ];
    }
}
