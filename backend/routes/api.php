<?php

use App\Http\Controllers\Api\Admin\AgencyController as AdminAgencyController;
use App\Http\Controllers\Api\Admin\CarController as AdminCarController;
use App\Http\Controllers\Api\Admin\CategoryController as AdminCategoryController;
use App\Http\Controllers\Api\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Api\Admin\OfferController as AdminOfferController;
use App\Http\Controllers\Api\Admin\PaymentController as AdminPaymentController;
use App\Http\Controllers\Api\Admin\ReservationController as AdminReservationController;
use App\Http\Controllers\Api\Admin\ReviewController as AdminReviewController;
use App\Http\Controllers\Api\Admin\UserController as AdminUserController;
use App\Http\Controllers\Api\AgencyController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CarController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\FavoriteController;
use App\Http\Controllers\Api\OfferController;
use App\Http\Controllers\Api\ReservationController;
use App\Http\Controllers\Api\ReviewController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::apiResource('cars', CarController::class)->only(['index', 'show']);
Route::get('/categories', [CategoryController::class, 'index']);
Route::apiResource('agencies', AgencyController::class)->only(['index', 'show']);
Route::get('/offers', [OfferController::class, 'index']);

Route::middleware('auth:sanctum')->group(function (): void {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);

    Route::get('/favorites', [FavoriteController::class, 'index']);
    Route::post('/favorites/{car}', [FavoriteController::class, 'store']);
    Route::delete('/favorites/{car}', [FavoriteController::class, 'destroy']);

    Route::get('/reservations', [ReservationController::class, 'index']);
    Route::post('/reservations', [ReservationController::class, 'store']);
    Route::get('/reservations/{reservation}', [ReservationController::class, 'show']);

    Route::post('/reviews', [ReviewController::class, 'store']);
    Route::delete('/reviews/{carId}', [ReviewController::class, 'destroy']);

    Route::middleware('admin')->group(function (): void {
        Route::apiResource('cars', CarController::class)->only(['update']);
        Route::post('/agencies/{agency}', [AgencyController::class, 'update']);
        Route::apiResource('agencies', AgencyController::class)->only(['store', 'update', 'destroy']);
    });

    Route::middleware('admin')->prefix('admin')->group(function (): void {
        Route::get('/dashboard', AdminDashboardController::class);
        Route::post('/cars/{car}', [AdminCarController::class, 'update']);
        Route::apiResource('cars', AdminCarController::class);
        Route::apiResource('categories', AdminCategoryController::class);
        Route::apiResource('agencies', AdminAgencyController::class);
        Route::apiResource('offers', AdminOfferController::class);
        Route::apiResource('reservations', AdminReservationController::class);
        Route::apiResource('users', AdminUserController::class);
        Route::apiResource('payments', AdminPaymentController::class);
        Route::apiResource('reviews', AdminReviewController::class);
    });
});
