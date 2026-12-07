<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\CarRequest;
use App\Models\Car;
use App\Models\Review;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CarController extends Controller
{
    public function index(): JsonResponse
    {
        $cars = Car::query()
            ->with(['category', 'agency', 'offers', 'carImages'])
            ->latest()
            ->get();

        return response()->json($cars);
    }

    public function show(Request $request, $id): JsonResponse
    {
        $car = Car::query()
            ->with(['category', 'agency', 'offers', 'reviews.user', 'carImages'])
            ->withAvg('reviews as average_rating', 'rating')
            ->withCount('reviews as reviews_count')
            ->findOrFail($id);

        $car->setAttribute('user_rating', null);

        if ($user = $request->user('sanctum')) {
            $car->setAttribute(
                'user_rating',
                Review::query()
                    ->where('user_id', $user->id)
                    ->where('car_id', $car->id)
                    ->value('rating')
            );
        }

        return response()->json($car);
    }

    public function update(CarRequest $request, Car $car): JsonResponse
    {
        $data = collect($request->validated())
            ->except(['image', 'images', 'image_url', 'photo'])
            ->all();

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('cars', 'public');
        }

        $car->update($data);

        if ($request->hasFile('image')) {
            $car->carImages()->where('is_primary', true)->update(['is_primary' => false]);
            $car->carImages()->create([
                'image_path' => $car->image,
                'is_primary' => true,
            ]);
        }

        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $image) {
                $car->carImages()->create([
                    'image_path' => $image->store('cars', 'public'),
                    'is_primary' => false,
                ]);
            }
        }

        return response()->json($car->load(['category', 'agency', 'carImages']));
    }
}
