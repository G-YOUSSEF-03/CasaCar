<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\OfferRequest;
use App\Models\Offer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class OfferController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Offer::query()->with('car.category');

        if ($search = $request->query('search')) {
            $query->where(function ($query) use ($search): void {
                $query
                    ->where('title', 'like', "%{$search}%")
                    ->orWhere('code', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($status = $request->query('status')) {
            $query->where('status', $status);
        }

        if ($type = $request->query('type')) {
            $query->where('type', $type);
        }

        if ($category = $request->query('category')) {
            $query->whereJsonContains('applicable_categories', $category);
        }

        $query->latest();

        if ($request->has('page') || $request->has('per_page')) {
            return response()->json($query->paginate((int) $request->query('per_page', 10)));
        }

        return response()->json($query->get());
    }

    public function store(OfferRequest $request): JsonResponse
    {
        return response()->json(Offer::create($request->validated())->load('car'), 201);
    }

    public function show(Offer $offer): JsonResponse
    {
        return response()->json($offer->load('car'));
    }

    public function update(OfferRequest $request, Offer $offer): JsonResponse
    {
        $offer->update($request->validated());

        return response()->json($offer->load('car'));
    }

    public function destroy(Offer $offer): JsonResponse
    {
        $offer->delete();

        return response()->json(['message' => 'Offer deleted successfully.']);
    }
}
