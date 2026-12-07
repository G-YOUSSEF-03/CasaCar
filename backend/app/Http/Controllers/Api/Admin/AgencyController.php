<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\AgencyRequest;
use App\Models\Agency;
use Illuminate\Http\JsonResponse;

class AgencyController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Agency::query()->withCount('cars')->latest()->get());
    }

    public function store(AgencyRequest $request): JsonResponse
    {
        $data = $this->agencyData($request);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('agencies', 'public');
        }

        return response()->json(Agency::create($data), 201);
    }

    public function show(Agency $agency): JsonResponse
    {
        return response()->json($agency->load('cars'));
    }

    public function update(AgencyRequest $request, Agency $agency): JsonResponse
    {
        $data = $this->agencyData($request);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('agencies', 'public');
        }

        $agency->update($data);

        return response()->json($agency->refresh());
    }

    public function destroy(Agency $agency): JsonResponse
    {
        $agency->delete();

        return response()->json(['message' => 'Agency deleted successfully.']);
    }

    private function agencyData(AgencyRequest $request): array
    {
        return collect($request->validated())
            ->except(['image', 'image_url', 'schedules'])
            ->all();
    }
}
