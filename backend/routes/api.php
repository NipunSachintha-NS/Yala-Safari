<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\OwnerAuthController;
use App\Http\Controllers\Api\OwnerOperationsController;
use App\Http\Controllers\Api\PackageController;
use App\Http\Controllers\Api\InquiryController;

Route::get('/packages', [PackageController::class, 'index']);
Route::post('/bookings', [BookingController::class, 'store']);
Route::get('/bookings/lookup/{ref}', [BookingController::class, 'showByRef']);

// Public login endpoint
Route::post('/owner/login', [OwnerAuthController::class, 'login']);

// Protected endpoints requiring Sanctum Bearer token
Route::middleware('auth:sanctum')->prefix('owner')->group(function () {
    Route::post('/logout', [OwnerAuthController::class, 'logout']);
    Route::get('/bookings', [OwnerOperationsController::class, 'getBookings']);
    Route::patch('/bookings/{id}/status', [OwnerOperationsController::class, 'updateStatus']);
    Route::patch('/bookings/{id}/assign', [OwnerOperationsController::class, 'assignJeep']);
    Route::get('/fleet', [OwnerOperationsController::class, 'getFleet']);
    Route::get('/inquiries', [InquiryController::class, 'index']);
    Route::patch('/inquiries/{id}/toggle-resolve', [InquiryController::class, 'toggleResolve']);
    Route::patch('/packages/{id}', [PackageController::class, 'update']);
});

// Public guest endpoint
Route::post('/inquiries', [InquiryController::class, 'store']);


Route::prefix('owner')->group(function () {
    Route::get('/fleet', [OwnerOperationsController::class, 'getFleet']);
    Route::post('/fleet', [OwnerOperationsController::class, 'storeJeep']);
    Route::patch('/fleet/{id}', [OwnerOperationsController::class, 'updateJeep']);
    Route::delete('/fleet/{id}', [OwnerOperationsController::class, 'destroyJeep']);

    Route::get('/inquiries', [InquiryController::class, 'index']);
    Route::patch('/inquiries/{id}/toggle-resolve', [InquiryController::class, 'toggleResolved']);

});
