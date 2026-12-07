<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

class UserRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $required = $this->isMethod('post') ? 'required' : 'sometimes';
        $passwordRule = $this->isMethod('post') ? ['required', Password::min(8)] : ['nullable', Password::min(8)];
        $userId = $this->route('user')?->id;

        return [
            'name' => [$required, 'string', 'max:255'],
            'email' => [$required, 'email', 'max:255', Rule::unique('users', 'email')->ignore($userId)],
            'password' => $passwordRule,
            'role' => ['nullable', Rule::in(['client', 'admin'])],
        ];
    }
}
