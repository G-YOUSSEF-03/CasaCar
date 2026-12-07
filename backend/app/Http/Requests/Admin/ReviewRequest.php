<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class ReviewRequest extends FormRequest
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
            'rating' => [$required, 'integer', 'between:1,5'],
            'comment' => ['nullable', 'string'],
        ];
    }
}
