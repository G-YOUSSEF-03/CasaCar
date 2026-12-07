<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ReviewRequest;
use App\Models\Review;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function store(ReviewRequest $request): JsonResponse
    {
        $data = $request->validated();
        $userId = $request->user()->id;

        $review = Review::query()->updateOrCreate(
            [
                'user_id' => $userId,
                'car_id' => $data['car_id'],
            ],
            [
                'rating' => $data['rating'],
                'comment' => $data['comment'] ?? null,
            ]
        );

        return response()->json($review->load(['user', 'car']), 201);
    }

    public function destroy(Request $request, int $carId): JsonResponse
    {
        Review::query()
            ->where('user_id', $request->user()->id)
            ->where('car_id', $carId)
            ->delete();

        return response()->json(['message' => 'Rating removed successfully.']);
    }
}
