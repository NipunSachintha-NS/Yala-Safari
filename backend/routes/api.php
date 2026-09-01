<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\PackageController;
use App\Http\Controllers\Api\BookingController;

Route::get('/packages', [PackageController::class, 'index']);
Route::post('/bookings', [BookingController::class, 'store']);
Route::get('/bookings/lookup/{ref}', [BookingController::class, 'showByRef']);
Route::get('/erp/bookings', [BookingController::class, 'index']);
Route::put('/erp/bookings/{id}', [BookingController::class, 'update']);
