<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\PaymentRequest;
use App\Models\Payment;
use Illuminate\Http\JsonResponse;

class PaymentController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Payment::query()->with(['reservation.user', 'reservation.car'])->latest()->get());
    }

    public function store(PaymentRequest $request): JsonResponse
    {
        return response()->json(Payment::create($request->validated())->load('reservation'), 201);
    }

    public function show(Payment $payment): JsonResponse
    {
        return response()->json($payment->load('reservation.user'));
    }

    public function update(PaymentRequest $request, Payment $payment): JsonResponse
    {
        $payment->update($request->validated());

        return response()->json($payment->load('reservation'));
    }

    public function destroy(Payment $payment): JsonResponse
    {
        $payment->delete();

        return response()->json(['message' => 'Payment deleted successfully.']);
    }
}
