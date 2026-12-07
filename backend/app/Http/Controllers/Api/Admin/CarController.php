<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\CarRequest;
use App\Models\Car;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class CarController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Car::query()->with(['category', 'agency', 'carImages'])->latest()->get());
    }

    public function store(CarRequest $request): JsonResponse
    {
        $data = collect($request->validated())
            ->except(['images'])
            ->all();

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('cars', 'public');
        }

        $car = Car::create($data);

        if (filled($car->image)) {
            $car->carImages()->create([
                'image_path' => $car->image,
                'is_primary' => true,
            ]);
        }

        return response()->json($car->load(['category', 'agency', 'carImages']), 201);
    }

    public function show(Car $car): JsonResponse
    {
        return response()->json($car->load(['category', 'agency', 'offers', 'reviews.user', 'carImages']));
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

    public function destroy(Car $car): JsonResponse
    {
        $this->deleteCarImage($car);
        $car->delete();

        return response()->json(['message' => 'Car deleted successfully.']);
    }

    private function deleteCarImage(Car $car): void
    {
        $paths = $car->carImages()->pluck('image_path')
            ->push($car->image)
            ->filter()
            ->unique();

        foreach ($paths as $image) {
            if (Storage::disk('public')->exists($this->publicStoragePath($image))) {
                Storage::disk('public')->delete($this->publicStoragePath($image));
            }
        }
    }

    private function publicStoragePath(string $path): string
    {
        return str($path)->replaceStart('/storage/', '')->replaceStart('storage/', '')->toString();
    }
}
