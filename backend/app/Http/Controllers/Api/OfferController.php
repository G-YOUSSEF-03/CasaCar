<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Offer;
use Illuminate\Http\JsonResponse;

class OfferController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(
            Offer::query()
                ->with(['car.category', 'car.agency'])
                ->whereIn('status', ['active', 'Active', 'actif', 'Actif', 'enabled', 'published'])
                ->latest()
                ->get()
        );
    }
}
