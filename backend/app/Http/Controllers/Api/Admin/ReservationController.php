<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ReservationRequest;
use App\Models\Reservation;
use Illuminate\Http\JsonResponse;

class ReservationController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(
            Reservation::query()
                ->with(['user', 'car', 'pickupAgency', 'returnAgency', 'payment'])
                ->latest()
                ->get()
        );
    }

    public function store(ReservationRequest $request): JsonResponse
    {
        return response()->json(
            Reservation::create($request->validated())->load(['user', 'car', 'pickupAgency', 'returnAgency']),
            201
        );
    }

    public function show(Reservation $reservation): JsonResponse
    {
        return response()->json($reservation->load(['user', 'car', 'pickupAgency', 'returnAgency', 'payment']));
    }

    public function update(ReservationRequest $request, Reservation $reservation): JsonResponse
    {
        $reservation->update($request->validated());

        return response()->json($reservation->load(['user', 'car', 'pickupAgency', 'returnAgency', 'payment']));
    }

    public function destroy(Reservation $reservation): JsonResponse
    {
        $reservation->delete();

        return response()->json(['message' => 'Reservation deleted successfully.']);
    }
}
