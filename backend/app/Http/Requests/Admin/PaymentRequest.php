<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class PaymentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $required = $this->isMethod('post') ? 'required' : 'sometimes';
        $paymentId = $this->route('payment')?->id;

        return [
            'reservation_id' => [$required, 'exists:reservations,id'],
            'amount' => [$required, 'numeric', 'min:0'],
            'method' => [$required, 'string', 'max:100'],
            'status' => ['nullable', 'string', 'max:50'],
            'transaction_reference' => ['nullable', 'string', 'max:255', Rule::unique('payments', 'transaction_reference')->ignore($paymentId)],
        ];
    }
}
