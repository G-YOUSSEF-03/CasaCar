<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ReviewRequest;
use App\Models\Review;
use Illuminate\Http\JsonResponse;

class ReviewController extends Controller
{
    public function index(): JsonResponse
    {
        $reviews = Review::query()
            ->with(['user', 'car.agency'])
            ->latest()
            ->get()
            ->map(function (Review $review): array {
                return [
                    'id' => $review->id,
                    'user_id' => $review->user_id,
                    'client_name' => $review->user?->name,
                    'user_name' => $review->user?->name,
                    'car_id' => $review->car_id,
                    'car_brand' => $review->car?->brand,
                    'car_model' => $review->car?->model,
                    'rating' => $review->rating,
                    'comment' => $review->comment,
                    'created_at' => $review->created_at,
                    'user' => $review->user,
                    'car' => $review->car,
                ];
            });

        return response()->json($reviews);
    }

    public function store(ReviewRequest $request): JsonResponse
    {
        return response()->json(Review::create($request->validated())->load(['user', 'car']), 201);
    }

    public function show(Review $review): JsonResponse
    {
        return response()->json($review->load(['user', 'car']));
    }

    public function update(ReviewRequest $request, Review $review): JsonResponse
    {
        $review->update($request->validated());

        return response()->json($review->load(['user', 'car']));
    }

    public function destroy(Review $review): JsonResponse
    {
        $review->delete();

        return response()->json(['message' => 'Review deleted successfully.']);
    }
}
