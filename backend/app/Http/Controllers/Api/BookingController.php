<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\SafariPackage;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;

class BookingController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'safari_package_id' => 'required|exists:safari_packages,id',
            'customer_name' => 'required|string|max:255',
            'customer_phone' => 'required|string|max:50',
            'customer_email' => 'nullable|email|max:255',
            'safari_date' => 'required|date|after:today',
            'guest_count' => 'required|integer|min:1|max:12',
            'pickup_location' => 'nullable|string|max:255',
        ]);

        $package = SafariPackage::findOrFail($validated['safari_package_id']);
        $ref = 'LYS-' . date('Y') . '-' . strtoupper(Str::random(5));

        $totalPrice = $validated['guest_count'] > 6
            ? $package->base_price * 2
            : $package->base_price;

        $booking = Booking::create([
            'booking_ref' => $ref,
            'safari_package_id' => $package->id,
            'customer_name' => $validated['customer_name'],
            'customer_phone' => $validated['customer_phone'],
            'customer_email' => $validated['customer_email'] ?? null,
            'safari_date' => $validated['safari_date'],
            'guest_count' => $validated['guest_count'],
            'pickup_location' => $validated['pickup_location'] ?? 'Palatupana Gate',
            'total_price' => $totalPrice,
            'status' => 'Pending',
            'source' => 'Web_Portal',
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Reservation created successfully',
            'data' => $booking->load('package'),
        ], 201);
    }
}
