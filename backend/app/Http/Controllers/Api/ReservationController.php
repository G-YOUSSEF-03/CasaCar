<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ReservationRequest;
use App\Models\Reservation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReservationController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $reservations = $request->user()
            ->reservations()
            ->with(['car.category', 'pickupAgency', 'returnAgency', 'payment'])
            ->latest()
            ->get();

        return response()->json($reservations);
    }

    public function store(ReservationRequest $request): JsonResponse
    {
        $reservation = Reservation::create($request->validated() + [
            'user_id' => $request->user()->id,
            'status' => 'pending',
        ]);

        return response()->json(
            $reservation->load(['car.category', 'pickupAgency', 'returnAgency']),
            201
        );
    }

    public function show(Request $request, Reservation $reservation): JsonResponse
    {
        abort_if($reservation->user_id !== $request->user()->id, 403);

        return response()->json($reservation->load(['car.category', 'pickupAgency', 'returnAgency', 'payment']));
    }
}
