<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Car;
use App\Models\Favorite;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FavoriteController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $favorites = $request->user()
            ->favorites()
            ->with(['car.category', 'car.agency'])
            ->latest()
            ->get();

        return response()->json($favorites);
    }

    public function store(Request $request, Car $car): JsonResponse
    {
        $favorite = Favorite::firstOrCreate([
            'user_id' => $request->user()->id,
            'car_id' => $car->id,
        ]);

        return response()->json($favorite->load('car'), 201);
    }

    public function destroy(Request $request, Car $car): JsonResponse
    {
        Favorite::query()
            ->where('user_id', $request->user()->id)
            ->where('car_id', $car->id)
            ->delete();

        return response()->json(['message' => 'Favorite removed successfully.']);
    }
}
