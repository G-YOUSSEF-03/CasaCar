<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Car;
use App\Models\Payment;
use App\Models\Reservation;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function __invoke(): JsonResponse
    {
        $totalReservations = Reservation::query()->count();

        $reservationsByStatus = Reservation::query()
            ->select('status', DB::raw('COUNT(*) as total'))
            ->groupBy('status')
            ->orderBy('status')
            ->get()
            ->map(fn (Reservation $reservation): array => [
                'status' => $reservation->status,
                'count' => (int) $reservation->total,
                'percent' => $totalReservations > 0
                    ? round(((int) $reservation->total / $totalReservations) * 100)
                    : 0,
            ]);

        $startDate = now()->subDays(6)->startOfDay();

        $reservationsByDate = Reservation::query()
            ->selectRaw('DATE(created_at) as reservation_date, COUNT(*) as total')
            ->where('created_at', '>=', $startDate)
            ->groupBy('reservation_date')
            ->pluck('total', 'reservation_date');

        $reservationsEvolution = collect(range(0, 6))->map(function (int $offset) use ($startDate, $reservationsByDate): array {
            $date = $startDate->copy()->addDays($offset);

            return [
                'date' => $date->toDateString(),
                'day' => $date->locale('fr')->isoFormat('dd'),
                'count' => (int) ($reservationsByDate[$date->toDateString()] ?? 0),
            ];
        });

        $recentReservations = Reservation::query()
            ->with(['user', 'car.category', 'payment'])
            ->latest()
            ->limit(5)
            ->get();

        $popularVehicles = Car::query()
            ->with('category')
            ->withCount('reservations')
            ->orderByDesc('reservations_count')
            ->limit(5)
            ->get();

        return response()->json([
            'totalVehicles' => Car::query()->count(),
            'totalReservations' => $totalReservations,
            'totalClients' => User::query()->where('role', '!=', 'admin')->count(),
            'totalRevenue' => Payment::query()
                ->whereIn('status', ['paid', 'completed', 'success', 'succeeded'])
                ->sum('amount'),
            'reservationsByStatus' => $reservationsByStatus,
            'reservationsEvolution' => $reservationsEvolution,
            'recentReservations' => $recentReservations,
            'popularVehicles' => $popularVehicles,
        ]);
    }
}
